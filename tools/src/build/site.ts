import { existsSync, readdirSync, statSync } from 'node:fs';
import { cp, mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { relPath } from '../paths.js';
import { copyAssets } from './assets.js';
import { bundleWidgets } from './bundle.js';
import { QUIZ_LINK_TEXT, parseQuiz, renderQuizPage } from './quiz.js';
import { loadCourse, type Course } from './course.js';
import { SITE_TITLE, escapeHtml, renderPage } from './layout.js';
import { exportMarkdown } from './export-md.js';
import { renderMarkdownWithToc, type RenderContext } from './markdown.js';

export type BuildOptions = { siteDir: string; outDir: string };
export type BuildResult = { pages: string[]; warnings: string[] };

/** Extra links on a course page (Task 5 adds the quiz link through this). */
export type CourseLink = { href: string; text: string };

const totalMinutes = (c: Course): number => c.lessons.reduce((n, l) => n + l.minutes, 0);

function discoverCourses(siteDir: string): Course[] {
  const root = join(siteDir, 'courses');
  if (!existsSync(root)) return [];
  const courses = readdirSync(root)
    .filter((n) => !n.startsWith('_') && statSync(join(root, n)).isDirectory())
    .filter((n) => existsSync(join(root, n, 'course.md')))
    .map((n) => loadCourse(join(root, n)));
  return courses.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

function homeBody(courses: Course[], pageFile: string, outDir: string): string {
  if (courses.length === 0) return '<p>Chưa có khóa học nào.</p>';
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
  return `<ul class="course-cards">\n${cards}\n</ul>`;
}

function courseBody(c: Course, all: Course[], pageFile: string, outDir: string, links: CourseLink[]): string {
  const parts: string[] = [`<p>${escapeHtml(c.description)}</p>`];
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

export async function buildSite(opts: BuildOptions): Promise<BuildResult> {
  const { siteDir, outDir } = opts;
  const pages: string[] = [];
  const warnings: string[] = [];
  const courses = discoverCourses(siteDir);

  await copyAssets(outDir);
  await bundleWidgets(outDir, join(siteDir, 'widgets', 'src'));

  const write = async (file: string, html: string): Promise<void> => {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html, 'utf8');
    pages.push(relPath(join(outDir, 'index.html'), file));
  };

  const homeFile = join(outDir, 'index.html');
  await write(
    homeFile,
    renderPage({
      title: SITE_TITLE,
      bodyHtml: homeBody(courses, homeFile, outDir),
      pageFile: homeFile,
      outDir,
      toc: [],
      widgets: [],
    }),
  );

  for (const course of courses) {
    if (course.lessons.length === 0) warnings.push(`${course.slug}: khóa chưa có bài nào`);
    for (const slug of course.prerequisites) {
      if (!courses.some((c) => c.slug === slug)) warnings.push(`${course.slug}: không tìm thấy khóa tiên quyết "${slug}"`);
    }

    const quizSrc = join(course.dir, 'quiz.yaml');
    const quiz = existsSync(quizSrc) ? parseQuiz(readFileSync(quizSrc, 'utf8'), quizSrc) : undefined;
    const quizFile = join(outDir, course.slug, 'quiz.html');
    const indexFile = join(outDir, course.slug, 'index.html');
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
        ),
        pageFile: indexFile,
        outDir,
        toc: [],
        widgets: [],
        hasQuiz: quiz !== undefined,
      }),
    );
    if (quiz) await write(quizFile, renderQuizPage(course, quiz, quizFile, outDir));

    const diagrams = join(course.dir, 'diagrams');
    if (existsSync(diagrams)) await cp(diagrams, join(outDir, course.slug, 'md', 'diagrams'), { recursive: true });

    for (const [i, lesson] of course.lessons.entries()) {
      const pageFile = join(outDir, course.slug, `${lesson.slug}.html`);
      const ctx: RenderContext = { course, pageFile, outDir, widgets: new Set(), mdExport: false };
      const { html, toc } = await renderMarkdownWithToc(lesson.body, ctx);
      // GitHub-friendly copy of the same source: khoa-hoc/<course>/md/<lesson>.md
      const mdFile = join(outDir, course.slug, 'md', `${lesson.slug}.md`);
      await mkdir(dirname(mdFile), { recursive: true });
      await writeFile(
        mdFile,
        `# ${lesson.title}\n\n${exportMarkdown(lesson.body.trim(), { ...ctx, widgets: new Set(), mdExport: true })}\n`,
        'utf8',
      );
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
          prev: i > 0 ? link(course.lessons[i - 1]) : undefined,
          next:
            i < course.lessons.length - 1
              ? link(course.lessons[i + 1])
              : quiz
                ? { href: relPath(pageFile, quizFile), title: QUIZ_LINK_TEXT }
                : undefined,
          hasQuiz: quiz !== undefined,
          toc,
          widgets: [...ctx.widgets],
        }),
      );
    }
  }

  return { pages, warnings };
}
