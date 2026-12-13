import { existsSync, readdirSync, statSync } from 'node:fs';
import { cp, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { relPath } from '../paths.js';
import { displayPath, readSource } from '../text.js';
import { copyAssets } from './assets.js';
import { bundleWidgets } from './bundle.js';
import type { WidgetUse } from './components/index.js';
import { loadCourse, parseFile, type Course } from './course.js';
import { exportMarkdown } from './export-md.js';
import { SETUP_GUIDE_LABEL, SETUP_GUIDE_SLUG, SITE_TITLE, escapeHtml, renderPage } from './layout.js';
import { DOWNLOAD_FILE, DOWNLOADS_DIR, GUIDES_OUT, outputOf } from './links.js';
import { createInlineRenderer, createRenderContext, renderMarkdownWithToc, type RenderContext } from './markdown.js';
import { QUIZ_LINK_TEXT, parseQuiz, renderQuizPage } from './quiz.js';

export type BuildOptions = { siteDir: string; outDir: string };
export type BuildResult = { pages: string[]; warnings: string[] };

/** Extra links on a course page (the quiz link). */
export type CourseLink = { href: string; text: string };

/**
 * Marks a folder as build output. The build replaces the whole output folder, so it refuses
 * to replace a non-empty folder without this file (a mistyped `--out` must not wipe anything).
 */
export const BUILD_MARKER = '.khoa-hoc-build';
const MARKER_TEXT =
  'Thư mục này do `pnpm build` tạo ra từ site/. Mỗi lần build xóa và tạo lại toàn bộ thư mục; đừng sửa tay.\n';

const totalMinutes = (c: Course): number => c.lessons.reduce((n, l) => n + l.minutes, 0);

/** Course folders: `site/courses/<name>/`, not starting with `_`. */
function courseFolders(siteDir: string): string[] {
  const root = join(siteDir, 'courses');
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .filter((n) => !n.startsWith('_') && !n.startsWith('.') && statSync(join(root, n)).isDirectory())
    .sort();
}

/** Courses with a course.md. A folder without one is skipped with a warning (it may only hold downloads/ so far). */
function discoverCourses(siteDir: string, warnings: string[]): Course[] {
  const courses: Course[] = [];
  for (const n of courseFolders(siteDir)) {
    const dir = join(siteDir, 'courses', n);
    if (existsSync(join(dir, 'course.md'))) courses.push(loadCourse(dir));
    else warnings.push(`courses/${n}: chưa có course.md, bỏ qua (chỉ chép ${DOWNLOADS_DIR}/ nếu có)`);
  }
  return courses.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

/**
 * `site/courses/<c>/downloads/*` → `<out>/<c>/downloads/*`, byte for byte (zip of the lab app…),
 * for every course folder, so a lesson or a guide can link to it even before the course has pages.
 */
async function copyDownloads(siteDir: string, outDir: string, warnings: string[]): Promise<void> {
  for (const n of courseFolders(siteDir)) {
    const src = join(siteDir, 'courses', n, DOWNLOADS_DIR);
    if (!existsSync(src) || !statSync(src).isDirectory()) continue;
    for (const f of readdirSync(src).sort()) {
      if (f.startsWith('.') || f.startsWith('_')) continue;
      if (!DOWNLOAD_FILE.test(f) || !statSync(join(src, f)).isFile()) {
        warnings.push(`courses/${n}/${DOWNLOADS_DIR}/${f}: tên file phải khớp ${DOWNLOAD_FILE} và là file thường, bỏ qua`);
        continue;
      }
      await mkdir(join(outDir, n, DOWNLOADS_DIR), { recursive: true });
      await cp(join(src, f), join(outDir, n, DOWNLOADS_DIR, f));
    }
  }
}

type Guide = { slug: string; file: string; title: string; body: string; bodyLine: number };

/** Shared guides: `site/guides/<slug>.md` → `huong-dan/<slug>.html` (`cai-dat` is also linked from the header and the home page). */
function discoverGuides(siteDir: string): Guide[] {
  const dir = join(siteDir, 'guides');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((n) => /^[a-z0-9][a-z0-9-]*\.md$/.test(n))
    .sort()
    .map((n) => {
      const file = join(dir, n);
      const { data, content, bodyLine } = parseFile(file);
      if (typeof data.title !== 'string' || data.title.trim() === '') {
        throw new Error(`${displayPath(file)}: thiếu hoặc sai frontmatter "title" (cần chuỗi không rỗng)`);
      }
      return { slug: n.slice(0, -3), file, title: data.title.trim(), body: content, bodyLine };
    });
}

/** "Bắt đầu" block on the home page: points at the setup guide (only when the guide exists). */
function startBlock(pageFile: string, outDir: string): string {
  const href = relPath(pageFile, join(outDir, GUIDES_OUT, `${SETUP_GUIDE_SLUG}.html`));
  return `<section class="start-here" aria-labelledby="bat-dau">
<h2 id="bat-dau">Bắt đầu</h2>
<p>Khóa 1 đến khóa 3 chỉ cần tài khoản claude.ai. Từ khóa 4, bạn cài thêm vài công cụ trên máy và dùng gói Claude Pro trở lên.</p>
<p><a class="btn btn-primary" href="${escapeHtml(href)}">${SETUP_GUIDE_LABEL}</a></p>
</section>`;
}

function homeBody(courses: Course[], pageFile: string, outDir: string, hasSetupGuide: boolean): string {
  const start = hasSetupGuide ? `${startBlock(pageFile, outDir)}\n` : '';
  if (courses.length === 0) return `${start}<p>Chưa có khóa học nào.</p>`;
  const cards = courses
    .map((c) => {
      const href = relPath(pageFile, join(outDir, c.slug, 'index.html'));
      return `<li class="course-card">
<h2><a href="${escapeHtml(href)}">${escapeHtml(c.title)}</a></h2>
<p>${escapeHtml(c.description)}</p>
<p class="meta">${c.lessons.length} bài · ${totalMinutes(c)} phút</p>
</li>`;
    })
    .join('\n');
  return `${start}<ul class="course-cards">\n${cards}\n</ul>`;
}

function courseBody(
  c: Course,
  all: Course[],
  pageFile: string,
  outDir: string,
  links: CourseLink[],
  introHtml: string,
): string {
  const parts: string[] = [`<p>${escapeHtml(c.description)}</p>`];
  if (introHtml.trim() !== '') parts.push(introHtml.trimEnd());
  parts.push(`<p class="meta">${c.lessons.length} bài · ${totalMinutes(c)} phút</p>`);
  if (c.prerequisites.length > 0) {
    const items = c.prerequisites
      .map((slug) => {
        const p = all.find((x) => x.slug === slug);
        if (!p) return `<li>${escapeHtml(slug)}</li>`;
        const href = relPath(pageFile, join(outDir, p.slug, 'index.html'));
        return `<li><a href="${escapeHtml(href)}">${escapeHtml(p.title)}</a></li>`;
      })
      .join('\n');
    parts.push(`<h2 id="dieu-kien-tien-quyet">Điều kiện tiên quyết</h2>\n<ul>\n${items}\n</ul>`);
  }
  const lessons = c.lessons
    .map((l) => {
      const href = relPath(pageFile, join(outDir, c.slug, `${l.slug}.html`));
      return `<li><a href="${escapeHtml(href)}"><span class="lesson-list-title">${escapeHtml(l.title)}</span> <span class="meta">${l.minutes} phút</span></a></li>`;
    })
    .join('\n');
  parts.push(`<h2 id="cac-bai">Các bài</h2>\n<ol class="lesson-list">\n${lessons}\n</ol>`);
  if (links.length > 0) {
    const items = links.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.text)}</a></li>`).join('\n');
    parts.push(`<ul>\n${items}\n</ul>`);
  }
  return parts.join('\n');
}

/**
 * Every `::: widget <name>` needs `site/widgets/src/<name>.ts`, and that module's pure
 * `parseConfig(json)` must accept the block's config: a bad config fails here, not in a browser.
 */
async function checkWidgets(uses: WidgetUse[], widgetsDir: string): Promise<void> {
  for (const u of uses) {
    const file = join(widgetsDir, `${u.name}.ts`);
    if (!existsSync(file)) {
      throw new Error(`${u.where}: widget "${u.name}" không có mã nguồn ${displayPath(file)}`);
    }
    const mod = (await import(pathToFileURL(file).href)) as { parseConfig?: (json: unknown) => unknown };
    if (typeof mod.parseConfig !== 'function') {
      throw new Error(`${u.where}: ${displayPath(file)} không export hàm parseConfig(json)`);
    }
    try {
      mod.parseConfig(u.config);
    } catch (err) {
      throw new Error(`${u.where}: widget "${u.name}" có cấu hình sai: ${(err as Error).message}`);
    }
  }
}

/** Refuses an existing, non-empty output folder that is not ours. */
function assertReplaceable(outDir: string, siteDir: string): void {
  const inside = relative(resolve(outDir), resolve(siteDir));
  if (inside === '' || (!inside.startsWith('..') && !isAbsolute(inside))) {
    throw new Error(`${outDir}: thư mục đầu ra chứa cả thư mục nguồn ${siteDir}; chọn --out khác`);
  }
  if (!existsSync(outDir)) return;
  if (!statSync(outDir).isDirectory()) throw new Error(`${outDir}: đã có và không phải thư mục`);
  const names = readdirSync(outDir);
  if (names.length > 0 && !names.includes(BUILD_MARKER)) {
    throw new Error(
      `${outDir}: thư mục đã có nội dung nhưng không có file ${BUILD_MARKER}, nên không phải đầu ra của build. ` +
        'Build không xóa thư mục lạ; chọn --out khác hoặc tự dọn thư mục này.',
    );
  }
}

/**
 * Builds the whole site into a fresh sibling folder, then swaps it in place of `outDir`:
 * nothing from an earlier build (a removed lesson, a renamed diagram) survives.
 */
export async function buildSite(opts: BuildOptions): Promise<BuildResult> {
  const siteDir = resolve(opts.siteDir);
  const outDir = resolve(opts.outDir);
  assertReplaceable(outDir, siteDir);
  await mkdir(dirname(outDir), { recursive: true });
  const tmp = join(dirname(outDir), `.${basename(outDir)}.dang-build-${process.pid}`);
  await rm(tmp, { recursive: true, force: true });
  try {
    const result = await buildInto(siteDir, tmp);
    if (existsSync(outDir)) {
      const old = `${tmp}-cu`;
      await rm(old, { recursive: true, force: true });
      await rename(outDir, old);
      await rename(tmp, outDir);
      await rm(old, { recursive: true, force: true });
    } else {
      await rename(tmp, outDir);
    }
    return result;
  } catch (err) {
    await rm(tmp, { recursive: true, force: true });
    throw err;
  }
}

async function buildInto(siteDir: string, outDir: string): Promise<BuildResult> {
  const pages: string[] = [];
  const warnings: string[] = [];
  const courses = discoverCourses(siteDir, warnings);
  const guides = discoverGuides(siteDir);
  const widgetsDir = join(siteDir, 'widgets', 'src');
  const hasSetupGuide = guides.some((g) => g.slug === SETUP_GUIDE_SLUG);

  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, BUILD_MARKER), MARKER_TEXT, 'utf8');
  await copyAssets(outDir);
  await bundleWidgets(outDir, widgetsDir);
  await copyDownloads(siteDir, outDir, warnings);

  const write = async (file: string, text: string, page = true): Promise<void> => {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, text, 'utf8');
    if (page) pages.push(relPath(join(outDir, 'index.html'), file));
  };

  /** Renders one Markdown source; collects its warnings and checks its widgets. */
  const render = async (
    src: string,
    o: Omit<Parameters<typeof createRenderContext>[0], 'siteDir' | 'outDir'>,
  ): Promise<{ html: string; toc: { id: string; text: string }[]; ctx: RenderContext }> => {
    const ctx = createRenderContext({ ...o, siteDir, outDir });
    const { html, toc } = await renderMarkdownWithToc(src, ctx);
    await checkWidgets(ctx.widgetUses, widgetsDir);
    warnings.push(...ctx.warnings);
    return { html, toc, ctx };
  };

  /** GitHub-friendly copy of the same source (links rewritten for the export's location). */
  const writeMd = async (title: string, src: string, ctx: RenderContext): Promise<void> => {
    const exportCtx: RenderContext = { ...ctx, widgets: new Set(), widgetUses: [], warnings: [] };
    await write(ctx.mdFile!, `# ${title}\n\n${exportMarkdown(src, exportCtx).trim()}\n`, false);
  };

  const homeFile = join(outDir, 'index.html');
  await write(
    homeFile,
    renderPage({
      title: SITE_TITLE,
      bodyHtml: homeBody(courses, homeFile, outDir, hasSetupGuide),
      pageFile: homeFile,
      outDir,
      toc: [],
      widgets: [],
      hasSetupGuide,
    }),
  );

  for (const course of courses) {
    if (course.lessons.length === 0) warnings.push(`${course.slug}: khóa chưa có bài nào`);
    for (const slug of course.prerequisites) {
      if (!courses.some((c) => c.slug === slug)) warnings.push(`${course.slug}: không tìm thấy khóa tiên quyết "${slug}"`);
    }

    const quizSrc = join(course.dir, 'quiz.yaml');
    const quiz = existsSync(quizSrc) ? parseQuiz(readSource(quizSrc), displayPath(quizSrc)) : undefined;
    const quizFile = join(outDir, course.slug, 'quiz.html');
    const indexFile = join(outDir, course.slug, 'index.html');
    const intro = await render(course.body, {
      sourceFile: course.file,
      bodyLine: course.bodyLine,
      course,
      pageFile: indexFile,
    });
    await write(
      indexFile,
      renderPage({
        title: course.title,
        course,
        bodyHtml: courseBody(
          course,
          courses,
          indexFile,
          outDir,
          quiz ? [{ href: relPath(indexFile, quizFile), text: QUIZ_LINK_TEXT }] : [],
          intro.html,
        ),
        pageFile: indexFile,
        outDir,
        toc: [],
        widgets: [...intro.ctx.widgets],
        hasQuiz: quiz !== undefined,
        hasSetupGuide,
      }),
    );
    if (quiz) {
      // quiz.yaml text is Markdown: its relative links are resolved from the course folder, like lesson links.
      const quizCtx = createRenderContext({ sourceFile: quizSrc, siteDir, outDir, course, pageFile: quizFile });
      await write(quizFile, renderQuizPage(course, quiz, quizFile, outDir, await createInlineRenderer(quizCtx), hasSetupGuide));
    }

    const diagrams = join(course.dir, 'diagrams');
    if (existsSync(diagrams)) await cp(diagrams, join(outDir, course.slug, 'md', 'diagrams'), { recursive: true });

    for (const [i, lesson] of course.lessons.entries()) {
      const out = outputOf(lesson.file, siteDir)!;
      const pageFile = join(outDir, out.html);
      const { html, toc, ctx } = await render(lesson.body, {
        sourceFile: lesson.file,
        bodyLine: lesson.bodyLine,
        course,
        pageFile,
        mdFile: join(outDir, out.md),
      });
      await writeMd(lesson.title, lesson.body, ctx);
      const link = (l: (typeof course.lessons)[number]) => ({
        href: relPath(pageFile, join(outDir, course.slug, `${l.slug}.html`)),
        title: l.title,
      });
      await write(
        pageFile,
        renderPage({
          title: lesson.title,
          course,
          lesson,
          bodyHtml: html,
          pageFile,
          outDir,
          prev: i > 0 ? link(course.lessons[i - 1]!) : undefined,
          next:
            i < course.lessons.length - 1
              ? link(course.lessons[i + 1]!)
              : quiz
                ? { href: relPath(pageFile, quizFile), title: QUIZ_LINK_TEXT }
                : undefined,
          hasQuiz: quiz !== undefined,
          hasSetupGuide,
          toc,
          widgets: [...ctx.widgets],
        }),
      );
    }
  }

  for (const guide of guides) {
    const pageFile = join(outDir, GUIDES_OUT, `${guide.slug}.html`);
    const { html, toc, ctx } = await render(guide.body, {
      sourceFile: guide.file,
      bodyLine: guide.bodyLine,
      pageFile,
      mdFile: join(outDir, GUIDES_OUT, 'md', `${guide.slug}.md`),
    });
    await writeMd(guide.title, guide.body, ctx);
    await write(
      pageFile,
      renderPage({ title: guide.title, bodyHtml: html, pageFile, outDir, toc, widgets: [...ctx.widgets], hasSetupGuide }),
    );
  }

  return { pages, warnings };
}
