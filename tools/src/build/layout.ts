import { join, resolve } from 'node:path';
import { relPath } from '../paths.js';
import { STYLESHEETS } from './assets.js';
import type { Course, Lesson } from './course.js';
import { GUIDES_OUT } from './links.js';

export const SITE_TITLE = 'Làm chủ Claude thực chiến';
export const FOOTER_TEXT =
  'Nội dung tham khảo từ Anthropic Academy, viết lại bằng tiếng Việt. Không phải tài liệu chính thức của Anthropic.';

const QUIZ_LABEL = 'Bài kiểm tra cuối khóa';

/** The shared setup guide (`site/guides/cai-dat.md`): linked from the header of every page and from the home page. */
export const SETUP_GUIDE_SLUG = 'cai-dat';
export const SETUP_GUIDE_LABEL = 'Hướng dẫn cài đặt';
const SETUP_GUIDE_FILE = `${GUIDES_OUT}/${SETUP_GUIDE_SLUG}.html`;

export type NavLink = { href: string; title: string };

export type PageOptions = {
  title: string;
  course?: Course;
  lesson?: Lesson;
  bodyHtml: string;
  pageFile: string;
  outDir: string;
  prev?: NavLink;
  next?: NavLink;
  toc: { id: string; text: string }[];
  widgets: string[];
  /** Course has a quiz.yaml: the sidebar ends with the quiz link. */
  hasQuiz?: boolean;
  /** This page is the quiz page (current item in sidebar and breadcrumb). */
  isQuiz?: boolean;
  /** The site has the setup guide: the header links to it. */
  hasSetupGuide?: boolean;
};

/** `2026-12-13` → `13/12/2026`: how dates read in Vietnamese. Frontmatter stays ISO. */
export function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sidebar(o: PageOptions): string {
  const { course, lesson } = o;
  if (!course) return '';
  const items = course.lessons
    .map((l) => {
      const href = relPath(o.pageFile, join(o.outDir, course.slug, `${l.slug}.html`));
      const current = lesson && lesson.slug === l.slug ? ' aria-current="page"' : '';
      return `<li><a href="${escapeHtml(href)}"${current}><span class="lesson-list-title">${escapeHtml(l.title)}</span> <span class="meta">${l.minutes} phút</span></a></li>`;
    })
    .join('\n');
  const quiz =
    o.hasQuiz || o.isQuiz
      ? `\n<li><a href="${escapeHtml(relPath(o.pageFile, join(o.outDir, course.slug, 'quiz.html')))}"${o.isQuiz ? ' aria-current="page"' : ''}>${QUIZ_LABEL}</a></li>`
      : '';
  return `<aside class="sidebar" aria-label="Nội dung khóa">
<h2 class="sidebar-title">Nội dung khóa</h2>
<ol class="lesson-list">
${items}${quiz}
</ol>
</aside>`;
}

function breadcrumb(o: PageOptions): string {
  const home = relPath(o.pageFile, join(o.outDir, 'index.html'));
  const crumbs = [`<li><a href="${escapeHtml(home)}">Khóa học</a></li>`];
  if (o.course) {
    const courseHref = relPath(o.pageFile, join(o.outDir, o.course.slug, 'index.html'));
    if (o.lesson || o.isQuiz) {
      crumbs.push(`<li><a href="${escapeHtml(courseHref)}">${escapeHtml(o.course.title)}</a></li>`);
      crumbs.push(`<li aria-current="page">${escapeHtml(o.lesson?.title ?? o.title)}</li>`);
    } else {
      crumbs.push(`<li aria-current="page">${escapeHtml(o.course.title)}</li>`);
    }
  } else if (o.title !== SITE_TITLE) {
    crumbs.push(`<li aria-current="page">${escapeHtml(o.title)}</li>`);
  }
  return `<nav class="breadcrumb" aria-label="Đường dẫn"><ol>${crumbs.join('')}</ol></nav>`;
}

/** Header link to the setup guide, relative to this page; the guide's own page marks it as current. */
function setupNav(o: PageOptions): string {
  if (!o.hasSetupGuide) return '';
  const target = join(o.outDir, SETUP_GUIDE_FILE);
  const href = escapeHtml(relPath(o.pageFile, target));
  const current = resolve(o.pageFile) === resolve(target) ? ' aria-current="page"' : '';
  return `<nav class="site-nav" aria-label="Hướng dẫn chung"><a href="${href}"${current}>${SETUP_GUIDE_LABEL}</a></nav>`;
}

function toc(entries: PageOptions['toc']): string {
  if (entries.length === 0) return '';
  const items = entries
    .map((e) => `<li><a href="#${escapeHtml(e.id)}">${escapeHtml(e.text)}</a></li>`)
    .join('\n');
  return `<nav class="toc" aria-label="Mục lục">
<p class="meta">Mục lục</p>
<ol>
${items}
</ol>
</nav>`;
}

function pageNav(o: PageOptions): string {
  if (!o.prev && !o.next) return '';
  const prev = o.prev
    ? `<a class="page-nav-prev" rel="prev" href="${escapeHtml(o.prev.href)}"><span class="page-nav-label">Bài trước</span><span class="page-nav-title">${escapeHtml(o.prev.title)}</span></a>`
    : '';
  const next = o.next
    ? `<a class="page-nav-next" rel="next" href="${escapeHtml(o.next.href)}"><span class="page-nav-label">Bài tiếp</span><span class="page-nav-title">${escapeHtml(o.next.title)}</span></a>`
    : '';
  return `<nav class="page-nav" aria-label="Chuyển bài">\n${prev}\n${next}\n</nav>`;
}

export function renderPage(o: PageOptions): string {
  const at = (target: string): string => escapeHtml(relPath(o.pageFile, join(o.outDir, target)));
  const css = STYLESHEETS.map((s) => `<link rel="stylesheet" href="${at(s)}">`).join('\n');
  const scripts = o.widgets
    .map((w) => `<script src="${at(`assets/js/${w}.js`)}" defer></script>`)
    .join('\n');
  const docTitle = o.title === SITE_TITLE ? SITE_TITLE : `${o.title} · ${SITE_TITLE}`;
  const meta = o.lesson
    ? `<p class="meta">${o.lesson.minutes} phút · Kiểm tra lần cuối <time datetime="${escapeHtml(o.lesson.verified)}">${escapeHtml(formatDate(o.lesson.verified))}</time></p>`
    : '';
  const side = sidebar(o);

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(docTitle)}</title>
${css}
</head>
<body>
<a class="skip-link" href="#noi-dung">Bỏ qua, tới nội dung</a>
<header class="site-header">
<div class="site-header-inner">
<a class="site-title" href="${at('index.html')}">${SITE_TITLE}</a>
${breadcrumb(o)}
${setupNav(o)}
</div>
</header>
<div class="${side ? 'page page-with-sidebar' : 'page'}">
<main class="main" id="noi-dung">
<h1>${escapeHtml(o.title)}</h1>
${meta}
${toc(o.toc)}
<div class="prose">
${o.bodyHtml}
</div>
${pageNav(o)}
</main>
${side}
</div>
<footer class="site-footer">
<p>${FOOTER_TEXT}</p>
</footer>
${scripts}
</body>
</html>
`;
}
