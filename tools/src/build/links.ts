import { existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { relPath } from '../paths.js';

/**
 * One meaning for a relative link, whatever reads it.
 *
 * Authors write links relative to the SOURCE file (`site/…`), the way an editor previews them:
 *   `02-bai.md`                         another lesson of the same course
 *   `../diagrams/x.svg`                 a diagram of the course
 *   `../../02-khoa/lessons/03-bai.md`   a lesson of another course
 *   `../course.md`                      a course page
 *   `../../../guides/cai-dat.md`        a shared guide (from a lesson; `../../guides/…` from course.md)
 *   `../downloads/pocket-ledger.zip`    a file to download, copied as is (works even before course.md exists)
 *
 * The HTML pages and the Markdown export live at other places, so every link is mapped to the
 * output file it stands for, then made relative to the page that contains it.
 */

export class LinkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LinkError';
  }
}

/** Output files of one source file, relative to the output root, `/`-separated. */
export type OutputPaths = { html: string; md: string };

const LESSON_FILE = /^\d+-[a-z0-9-]+\.md$/;
const SLUG_MD = /^[a-z0-9][a-z0-9-]*\.md$/;
const COURSE_DIR = /^[^_]/;

export const GUIDES_OUT = 'huong-dan';

/** Files a course offers for download: `site/courses/<c>/downloads/<name>` → `<c>/downloads/<name>`. */
export const DOWNLOADS_DIR = 'downloads';
export const DOWNLOAD_FILE = /^[a-z0-9][a-z0-9.-]*$/;

const toPosix = (p: string): string => p.split(sep).join('/');

/** Where a published source file ends up, or undefined when it is not published. */
export function outputOf(absSource: string, siteDir: string): OutputPaths | undefined {
  const rel = toPosix(relative(resolve(siteDir), resolve(absSource)));
  if (rel.startsWith('..')) return undefined;
  const p = rel.split('/');
  if (p[0] === 'courses' && p.length >= 3 && COURSE_DIR.test(p[1]!)) {
    const course = p[1]!;
    if (p.length === 4 && p[2] === DOWNLOADS_DIR && DOWNLOAD_FILE.test(p[3]!)) {
      // Copied for every course folder, with or without course.md (see copyDownloads in site.ts).
      const file = `${course}/${DOWNLOADS_DIR}/${p[3]}`;
      return { html: file, md: file };
    }
    if (!existsSync(join(siteDir, 'courses', course, 'course.md'))) return undefined;
    if (p.length === 3 && p[2] === 'course.md') {
      const html = `${course}/index.html`;
      return { html, md: html };
    }
    if (p.length === 4 && p[2] === 'lessons' && LESSON_FILE.test(p[3]!)) {
      const slug = p[3]!.slice(0, -3);
      return { html: `${course}/${slug}.html`, md: `${course}/md/${slug}.md` };
    }
    if (p.length === 4 && p[2] === 'diagrams' && !p[3]!.startsWith('_')) {
      // Diagrams are copied once, next to the Markdown export; HTML pages link to that copy.
      const file = `${course}/md/diagrams/${p[3]}`;
      return { html: file, md: file };
    }
    return undefined;
  }
  if (p[0] === 'guides' && p.length === 2 && SLUG_MD.test(p[1]!)) {
    const slug = p[1]!.slice(0, -3);
    return { html: `${GUIDES_OUT}/${slug}.html`, md: `${GUIDES_OUT}/md/${slug}.md` };
  }
  return undefined;
}

export type ResolvedLink = { external: true } | { external: false; target: OutputPaths; hash: string };

/** Links that leave the site (`https:`, `mailto:` …) or stay on the page (`#id`) are not touched. */
const EXTERNAL = /^([a-z][a-z0-9+.-]*:|#|\/\/)/i;

/** Resolves `href` as written in `fromFile` (a source file under `siteDir`). Throws LinkError. */
export function resolveLink(href: string, fromFile: string, siteDir: string): ResolvedLink {
  if (href === '' || EXTERNAL.test(href)) return { external: true };
  if (href.startsWith('/') || href.startsWith('\\')) {
    throw new LinkError(`link tuyệt đối "${href}" không chạy qua file://; viết đường dẫn tương đối tới file nguồn`);
  }
  const hashAt = href.indexOf('#');
  const hash = hashAt >= 0 ? href.slice(hashAt) : '';
  let path = (hashAt >= 0 ? href.slice(0, hashAt) : href).split('?')[0]!;
  try {
    path = decodeURIComponent(path);
  } catch {
    /* keep raw */
  }
  const abs = resolve(dirname(fromFile), path);
  if (!existsSync(abs) || statSync(abs).isDirectory()) {
    throw new LinkError(`link trỏ tới file không tồn tại: ${href}`);
  }
  const target = outputOf(abs, siteDir);
  if (!target) {
    throw new LinkError(
      `link "${href}" trỏ tới file không được xuất bản (chỉ link tới bài trong lessons/, course.md, diagrams/, downloads/ hoặc guides/)`,
    );
  }
  return { external: false, target, hash };
}

/** `href` for a page at `pageFile` (absolute) linking to `target`. */
export function hrefFrom(pageFile: string, outDir: string, target: string, hash = ''): string {
  return relPath(pageFile, join(outDir, target)) + hash;
}

export type LinkSpan = { start: number; end: number; href: string };

const INLINE_LINK = /(!?\[[^\]]*\]\(\s*<?)([^)\s>]+)(>?(?:\s+"[^"]*")?\s*\))/g;
const REF_DEF = /^( {0,3}\[[^\]]+\]:\s*<?)([^\s>]+)/;

/**
 * Link targets written in one Markdown line: inline links and images, and reference definitions.
 * Targets inside inline code spans are ignored.
 */
export function findLinks(line: string): LinkSpan[] {
  const code: [number, number][] = [];
  for (const m of line.matchAll(/(`+)[\s\S]*?\1/g)) code.push([m.index!, m.index! + m[0].length]);
  const inCode = (i: number): boolean => code.some(([a, b]) => i >= a && i < b);
  const out: LinkSpan[] = [];
  const def = REF_DEF.exec(line);
  if (def && !inCode(0)) out.push({ start: def[1]!.length, end: def[1]!.length + def[2]!.length, href: def[2]! });
  for (const m of line.matchAll(INLINE_LINK)) {
    const start = m.index! + m[1]!.length;
    if (inCode(m.index!)) continue;
    out.push({ start, end: start + m[2]!.length, href: m[2]! });
  }
  return out;
}
