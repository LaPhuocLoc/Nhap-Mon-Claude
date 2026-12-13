import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import matter from 'gray-matter';
import YAML from 'yaml';
import { loadLesson } from '../build/course.js';
import { DOWNLOAD_FILE, DOWNLOADS_DIR, LinkError, findLinks, resolveLink } from '../build/links.js';
import { OS_NESTED_HELP, parseOsTabs } from '../build/components/os-tabs.js';
import { capturePath } from '../build/components/terminal.js';
import { parseQuiz, parseYamlQuestions } from '../build/quiz.js';
import { readTranscript } from '../capture/transcript.js';
import { readSource } from '../text.js';

export type LintIssue = { file: string; line: number; rule: string; message: string };

export const BANNED = [
  'CONFIDENTIAL',
  'sjwc',
  'csrfmiddlewaretoken',
  'lewis',
  'Meridian',
  'Minh Việt',
  'An Phát',
  '#d97757',
  '#c6613f',
];
// Model-shaped IDs only: claude-code-action, claude-agent-sdk, ... are not models.
const MODEL_RE = /claude-(?:(?:fable|opus|sonnet|haiku|instant)-[\w.-]+|\d[\w.-]*)/g;
const COURSE_DIR = /^\d+-[a-z0-9-]+$/;
const LESSON_FILE = /^\d+-[a-z0-9-]+\.md$/;
const SVG_FILE = /^[a-z0-9-]+\.svg$/;

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const posix = (p: string): string => p.split(sep).join('/');
const cleanModelId = (s: string): string => s.replace(/[.-]+$/, '');
const readText = (f: string): string => readSource(f).normalize('NFC');

/** Whole-word (Unicode-aware, Vietnamese letters count as letters) matcher. */
export function wordRegex(term: string): RegExp {
  return new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(term.normalize('NFC'))}(?![\\p{L}\\p{N}])`, 'giu');
}

export type GlossaryEntry = { bad: string; good: string };

export function parseGlossary(text: string): GlossaryEntry[] {
  const out: GlossaryEntry[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line.startsWith('|')) continue;
    const cells = line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim().replace(/^[`"“]+|[`"”]+$/g, ''));
    if (cells.length < 2) continue;
    const [bad, good] = cells as [string, string];
    if (/^[-: ]+$/.test(bad) || bad.toLowerCase() === 'không dùng' || bad === '' || /^[—–-]$/.test(bad)) continue;
    out.push({ bad, good });
  }
  return out;
}

export function parseModels(text: string): Set<string> {
  return new Set((text.match(MODEL_RE) ?? []).map(cleanModelId));
}

/** Per line: true when the whole line sits inside a fenced code block (fence lines included). */
function fencedLines(lines: string[]): boolean[] {
  let fence: string | null = null;
  return lines.map((l) => {
    const m = /^ {0,3}(`{3,}|~{3,})/.exec(l);
    if (fence) {
      if (m && m[1]![0] === fence[0] && m[1]!.length >= fence.length && /^ {0,3}[`~]+\s*$/.test(l)) fence = null;
      return true;
    }
    if (m) {
      fence = m[1]!;
      return true;
    }
    return false;
  });
}

const blankInlineCode = (l: string): string => l.replace(/(`+)[\s\S]*?\1/g, (s) => ' '.repeat(s.length));

type Ctx = { models: Set<string>; glossary: GlossaryEntry[]; glossaryRes: RegExp[] };

function lintText(rel: string, text: string, ctx: Ctx, opts: { glossary: boolean; placeholder: boolean }): LintIssue[] {
  const issues: LintIssue[] = [];
  const lines = text.split('\n');
  const fenced = fencedLines(lines);
  const bannedRes = BANNED.map((b) => ({ b, re: new RegExp(escapeRe(b), 'i') }));
  lines.forEach((line, i) => {
    const n = i + 1;
    for (const { b, re } of bannedRes) {
      if (re.test(line)) issues.push({ file: rel, line: n, rule: 'banned', message: `chứa chuỗi cấm "${b}"` });
    }
    for (const m of line.match(MODEL_RE) ?? []) {
      const id = cleanModelId(m);
      if (!ctx.models.has(id)) {
        issues.push({ file: rel, line: n, rule: 'model-id', message: `ID model "${id}" không có trong shared/models.md` });
      }
    }
    if (opts.placeholder && line.includes('{{BLOCK:')) {
      issues.push({ file: rel, line: n, rule: 'placeholder', message: 'còn sót placeholder {{BLOCK:…}}' });
    }
    if (opts.glossary && !fenced[i]) {
      const prose = blankInlineCode(line);
      ctx.glossary.forEach((g, gi) => {
        const m = prose.match(ctx.glossaryRes[gi]!);
        if (m) {
          issues.push({
            file: rel,
            line: n,
            rule: 'glossary',
            message: `dùng "${m[0]}"; thuật ngữ chuẩn là "${g.good}"`,
          });
        }
      });
    }
  });
  return issues;
}

/** `::: widget` blocks whose first paragraph is JSON (or empty): no fallback text. */
function lintWidgets(rel: string, lines: string[], fenced: boolean[]): LintIssue[] {
  const issues: LintIssue[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i]) continue;
    const open = /^(:{3,})\s*widget(\s|$)/.exec(lines[i]!);
    if (!open) continue;
    const body: string[] = [];
    for (let j = i + 1; j < lines.length && !/^:{3,}\s*$/.test(lines[j]!); j++) body.push(lines[j]!);
    const first = body.find((l) => l.trim() !== '');
    if (first === undefined || /^\s*[{[]/.test(first)) {
      issues.push({ file: rel, line: i + 1, rule: 'widget-fallback', message: 'widget không có đoạn fallback (văn bản thay thế khi tắt JS)' });
    }
  }
  return issues;
}

/** Relative links and images, resolved exactly as the build resolves them (tools/src/build/links.ts). */
function lintLinks(
  rel: string,
  absFile: string,
  lines: string[],
  fenced: boolean[],
  siteDir: string,
  courseDir: string,
): LintIssue[] {
  const issues: LintIssue[] = [];
  lines.forEach((l, i) => {
    if (fenced[i]) return;
    for (const { href } of findLinks(l)) {
      try {
        resolveLink(href, absFile, siteDir);
      } catch (err) {
        if (!(err instanceof LinkError)) throw err;
        issues.push({ file: rel, line: i + 1, rule: 'links', message: err.message });
      }
    }
    const fig = /^:{3,}\s*figure\s+(\S+)/.exec(l);
    if (fig && !existsSync(resolve(courseDir, fig[1]!))) {
      issues.push({ file: rel, line: i + 1, rule: 'links', message: `figure trỏ tới SVG không tồn tại: ${fig[1]}` });
    }
  });
  return issues;
}

/** Exactly one `::: quickcheck` per lesson, with 1–6 valid questions. */
export const QUICKCHECK_MAX = 6;
function lintQuickcheck(rel: string, lines: string[], fenced: boolean[]): LintIssue[] {
  const blocks: { line: number; body: string[] }[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i] || !/^:{3,}\s*quickcheck(\s|$)/.test(lines[i]!)) continue;
    const body: string[] = [];
    let j = i + 1;
    for (; j < lines.length && !/^:{3,}\s*$/.test(lines[j]!); j++) body.push(lines[j]!);
    blocks.push({ line: i + 1, body });
    i = j;
  }
  const issue = (line: number, message: string): LintIssue => ({ file: rel, line, rule: 'quickcheck', message });
  if (blocks.length === 0) return [issue(1, 'bài chưa có khối ::: quickcheck (cần đúng một khối, 1–6 câu)')];
  const issues: LintIssue[] = [];
  if (blocks.length > 1) {
    issues.push(issue(blocks[1]!.line, `bài có ${blocks.length} khối ::: quickcheck; chỉ được có một`));
  }
  for (const b of blocks) {
    try {
      const n = parseYamlQuestions(b.body.join('\n'), 'quickcheck').length;
      if (n > QUICKCHECK_MAX) issues.push(issue(b.line, `quickcheck có ${n} câu; tối đa ${QUICKCHECK_MAX}`));
    } catch (err) {
      issues.push(issue(b.line, (err as Error).message));
    }
  }
  return issues;
}

/** Blocks `::: <name> …` outside code fences: opening line (1-based), text after the name, and body lines. */
function containerBlocks(
  lines: string[],
  fenced: boolean[],
  name: string,
): { line: number; params: string; body: string[] }[] {
  const out: { line: number; params: string; body: string[] }[] = [];
  const open = new RegExp(`^(:{3,})\\s*${name}(?:\\s+(.*))?$`);
  for (let i = 0; i < lines.length; i++) {
    const m = fenced[i] ? null : open.exec(lines[i]!.trimEnd());
    if (!m) continue;
    const body: string[] = [];
    let j = i + 1;
    // A longer opening marker (`::::`) may hold shorter blocks inside; it ends at a marker at least as long.
    const closes = (l: string): boolean => {
      const c = /^(:{3,})\s*$/.exec(l);
      return c !== null && c[1]!.length >= m[1]!.length;
    };
    for (; j < lines.length && (fenced[j] || !closes(lines[j]!)); j++) body.push(lines[j]!);
    out.push({ line: i + 1, params: (m[2] ?? '').trim(), body });
    i = j;
  }
  return out;
}

/** Each `::: os-tabs` has exactly one @macos and one @windows section, each with a known status label. */
function lintOsTabs(rel: string, lines: string[], fenced: boolean[]): LintIssue[] {
  const issues: LintIssue[] = [];
  for (const b of containerBlocks(lines, fenced, 'os-tabs')) {
    try {
      parseOsTabs(b.body);
    } catch (err) {
      issues.push({ file: rel, line: b.line, rule: 'os-tabs', message: (err as Error).message });
    }
  }
  return issues;
}

/**
 * A bare `:::` with no block open (markdown-it prints it as text). Only checked in files that use os-tabs,
 * where it is the usual leftover of a nested block closing os-tabs early.
 */
function lintStrayClosers(rel: string, lines: string[], fenced: boolean[]): LintIssue[] {
  if (!lines.some((l, i) => !fenced[i] && /^:{3,}\s*os-tabs(\s|$)/.test(l))) return [];
  const issues: LintIssue[] = [];
  let open = 0;
  lines.forEach((l, i) => {
    if (fenced[i]) return;
    const closer = /^(:{3,})\s*$/.exec(l);
    if (open === 0) {
      const o = /^(:{3,})\s*[a-z][a-z0-9-]*(?:\s|$)/.exec(l);
      if (o) open = o[1]!.length;
      else if (closer) {
        issues.push({
          file: rel,
          line: i + 1,
          rule: 'container',
          message: `\`${closer[1]}\` thừa, không đóng khối nào; nếu khối ở trên nằm trong os-tabs, ${OS_NESTED_HELP}`,
        });
      }
    } else if (closer && closer[1]!.length >= open) {
      open = 0;
    }
  });
  return issues;
}

/** Each `::: terminal captures/<tên>.txt` points to a transcript that exists and starts with valid meta. */
function lintTerminals(rel: string, lines: string[], fenced: boolean[], baseDir: string): LintIssue[] {
  const issues: LintIssue[] = [];
  for (const b of containerBlocks(lines, fenced, 'terminal')) {
    try {
      readTranscript(capturePath(b.params, baseDir, '').abs, '');
    } catch (err) {
      issues.push({ file: rel, line: b.line, rule: 'terminal', message: (err as Error).message.replace(/^: /, '') });
    }
  }
  return issues;
}

/** Diagrams are inlined into the page: no script, no event handlers, and a <title> for screen readers. */
function lintSvg(rel: string, text: string): LintIssue[] {
  const issues: LintIssue[] = [];
  const lineAt = (i: number): number => text.slice(0, i).split('\n').length;
  const checks: [RegExp, string][] = [
    [/<script\b/gi, 'SVG chứa <script>'],
    [/\son[a-z]+\s*=/gi, 'SVG chứa thuộc tính sự kiện on…='],
    [/javascript:/gi, 'SVG chứa "javascript:"'],
    [/<foreignObject\b/gi, 'SVG chứa <foreignObject>'],
  ];
  for (const [re, message] of checks) {
    for (const m of text.matchAll(re)) issues.push({ file: rel, line: lineAt(m.index!), rule: 'svg', message });
  }
  if (!/<title\b[^>]*>[^<]*\S[^<]*<\/title>/i.test(text)) {
    issues.push({ file: rel, line: 1, rule: 'svg', message: 'SVG thiếu <title> (tên của hình cho trình đọc màn hình)' });
  }
  return issues;
}

function lintSvgIds(rel: string, lines: string[], fenced: boolean[], courseDir: string): LintIssue[] {
  const issues: LintIssue[] = [];
  const seen = new Map<string, string>();
  lines.forEach((l, i) => {
    const fig = fenced[i] ? null : /^:{3,}\s*figure\s+(\S+)/.exec(l);
    if (!fig) return;
    const abs = resolve(courseDir, fig[1]!);
    if (!existsSync(abs)) return;
    const ids = new Set([...readText(abs).matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]!));
    for (const id of ids) {
      const prev = seen.get(id);
      if (prev !== undefined) {
        issues.push({
          file: rel,
          line: i + 1,
          rule: 'svg-ids',
          message: `id="${id}" trùng giữa ${prev} và ${fig[1]} (SVG inline dùng chung một không gian id)`,
        });
      } else {
        seen.set(id, fig[1]!);
      }
    }
  });
  return issues;
}

function checkCourseFrontmatter(file: string): string | null {
  try {
    const { data } = matter(readText(file), { engines: { yaml: (s: string) => YAML.parse(s, { schema: 'core' }) ?? {} } });
    for (const k of ['title', 'description']) {
      if (typeof data[k] !== 'string' || data[k].trim() === '') return `thiếu hoặc sai frontmatter "${k}"`;
    }
    if (typeof data.order !== 'number') return 'thiếu hoặc sai frontmatter "order"';
    return null;
  } catch (err) {
    return `frontmatter không đọc được: ${(err as Error).message}`;
  }
}

function checkGuideFrontmatter(file: string): string | null {
  try {
    const { data } = matter(readText(file), { engines: { yaml: (s: string) => YAML.parse(s, { schema: 'core' }) ?? {} } });
    if (typeof data.title !== 'string' || data.title.trim() === '') return 'thiếu hoặc sai frontmatter "title"';
    return null;
  } catch (err) {
    return `frontmatter không đọc được: ${(err as Error).message}`;
  }
}

const GUIDE_FILE = /^[a-z0-9][a-z0-9-]*\.md$/;

/** `site/guides/*.md`: the lesson rules that make sense outside a course. */
function lintGuides(siteDir: string, ctx: Ctx): LintIssue[] {
  const dir = join(siteDir, 'guides');
  if (!isDir(dir)) return [];
  const issues: LintIssue[] = [];
  for (const n of visible(readdirSync(dir))) {
    if (!n.endsWith('.md')) continue;
    const abs = join(dir, n);
    const rel = posix(relative(siteDir, abs));
    if (!GUIDE_FILE.test(n)) {
      issues.push({ file: rel, line: 1, rule: 'ascii-slug', message: `tên file hướng dẫn "${n}" phải khớp ${GUIDE_FILE} (build sẽ bỏ qua file này)` });
    }
    const err = checkGuideFrontmatter(abs);
    if (err) issues.push({ file: rel, line: 1, rule: 'frontmatter', message: err });
    const text = readText(abs);
    const lines = text.split('\n');
    const fenced = fencedLines(lines);
    issues.push(...lintText(rel, text, ctx, { glossary: true, placeholder: true }));
    issues.push(...lintWidgets(rel, lines, fenced));
    issues.push(...lintLinks(rel, abs, lines, fenced, siteDir, dir));
    issues.push(...lintOsTabs(rel, lines, fenced), ...lintStrayClosers(rel, lines, fenced));
    issues.push(...lintTerminals(rel, lines, fenced, dir));
  }
  return issues;
}

const isDir = (p: string): boolean => existsSync(p) && statSync(p).isDirectory();
const visible = (names: string[]): string[] => names.filter((n) => !n.startsWith('_')).sort();

export function lintSite(siteDir: string): LintIssue[] {
  const coursesDir = join(siteDir, 'courses');
  const sharedRead = (n: string): string => (existsSync(join(siteDir, 'shared', n)) ? readText(join(siteDir, 'shared', n)) : '');
  const glossary = parseGlossary(sharedRead('glossary.md'));
  const ctx: Ctx = {
    models: parseModels(sharedRead('models.md')),
    glossary,
    glossaryRes: glossary.map((g) => wordRegex(g.bad)),
  };
  const issues: LintIssue[] = [];
  const relOf = (abs: string): string => posix(relative(siteDir, abs));

  for (const cname of isDir(coursesDir) ? visible(readdirSync(coursesDir)) : []) {
    const cdir = join(coursesDir, cname);
    if (!isDir(cdir)) continue;
    const add = (abs: string, line: number, rule: string, message: string): void => {
      issues.push({ file: relOf(abs), line, rule, message });
    };
    if (!COURSE_DIR.test(cname)) add(cdir, 1, 'ascii-slug', `tên thư mục khóa "${cname}" phải khớp ${COURSE_DIR}`);

    const downloadsDir = join(cdir, DOWNLOADS_DIR);
    if (isDir(downloadsDir)) {
      for (const n of visible(readdirSync(downloadsDir))) {
        if (n.startsWith('.')) continue;
        if (!DOWNLOAD_FILE.test(n)) add(join(downloadsDir, n), 1, 'ascii-slug', `tên file tải về "${n}" phải khớp ${DOWNLOAD_FILE}`);
      }
    }

    const courseFile = join(cdir, 'course.md');
    // A course folder that so far only holds downloads/ (the build copies it and skips the folder).
    const onlyDownloads = visible(readdirSync(cdir)).every((n) => n === DOWNLOADS_DIR || n.startsWith('.'));
    if (!existsSync(courseFile) && onlyDownloads) continue;
    if (existsSync(courseFile)) {
      const err = checkCourseFrontmatter(courseFile);
      if (err) add(courseFile, 1, 'frontmatter', err);
      const text = readText(courseFile);
      const lines = text.split('\n');
      issues.push(...lintText(relOf(courseFile), text, ctx, { glossary: true, placeholder: true }));
      const fenced = fencedLines(lines);
      issues.push(...lintLinks(relOf(courseFile), courseFile, lines, fenced, siteDir, cdir));
      issues.push(...lintOsTabs(relOf(courseFile), lines, fenced), ...lintStrayClosers(relOf(courseFile), lines, fenced));
      issues.push(...lintTerminals(relOf(courseFile), lines, fenced, cdir));
    } else {
      add(courseFile, 1, 'frontmatter', 'không có course.md');
    }

    const lessonsDir = join(cdir, 'lessons');
    if (isDir(lessonsDir)) {
      for (const n of visible(readdirSync(lessonsDir))) {
        if (!n.endsWith('.md')) continue;
        const abs = join(lessonsDir, n);
        const rel = relOf(abs);
        if (!LESSON_FILE.test(n)) add(abs, 1, 'ascii-slug', `tên file bài "${n}" phải khớp ${LESSON_FILE} (build sẽ bỏ qua file này)`);
        try {
          loadLesson(abs);
        } catch (err) {
          add(abs, 1, 'frontmatter', (err as Error).message.replace(abs + ': ', ''));
        }
        const text = readText(abs);
        const lines = text.split('\n');
        const fenced = fencedLines(lines);
        issues.push(...lintText(rel, text, ctx, { glossary: true, placeholder: true }));
        issues.push(...lintWidgets(rel, lines, fenced));
        issues.push(...lintLinks(rel, abs, lines, fenced, siteDir, cdir));
        issues.push(...lintSvgIds(rel, lines, fenced, cdir));
        issues.push(...lintOsTabs(rel, lines, fenced), ...lintStrayClosers(rel, lines, fenced));
        issues.push(...lintTerminals(rel, lines, fenced, cdir));
        if (LESSON_FILE.test(n)) issues.push(...lintQuickcheck(rel, lines, fenced));
      }
    }

    const diagDir = join(cdir, 'diagrams');
    if (isDir(diagDir)) {
      for (const n of visible(readdirSync(diagDir))) {
        if (!n.endsWith('.svg')) continue;
        const abs = join(diagDir, n);
        if (!SVG_FILE.test(n)) add(abs, 1, 'ascii-slug', `tên file SVG "${n}" phải khớp ${SVG_FILE}`);
        const svg = readText(abs);
        issues.push(...lintText(relOf(abs), svg, ctx, { glossary: false, placeholder: false }));
        issues.push(...lintSvg(relOf(abs), svg));
      }
    }

    const quiz = join(cdir, 'quiz.yaml');
    if (existsSync(quiz)) {
      const qtext = readText(quiz);
      issues.push(...lintText(relOf(quiz), qtext, ctx, { glossary: false, placeholder: false }));
      // Question and answer text is Markdown: its links are resolved as in lessons (from the course folder).
      issues.push(...lintLinks(relOf(quiz), quiz, qtext.split('\n'), qtext.split('\n').map(() => false), siteDir, cdir));
      try {
        parseQuiz(qtext, 'quiz.yaml');
      } catch (err) {
        add(quiz, 1, 'quiz', (err as Error).message);
      }
    }
  }
  issues.push(...lintGuides(siteDir, ctx));
  return issues;
}
