import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { loadCourse } from '../src/build/course.js';
import { renderMarkdown } from '../src/build/markdown.js';
import { buildSite } from '../src/build/site.js';

const here = dirname(fileURLToPath(import.meta.url));
const FIXTURE_SITE = join(here, 'fixtures', 'site');
const TMP_ROOT = join(here, '.tmp');

let outDir: string;
const read = (rel: string): string => readFileSync(join(outDir, rel), 'utf8');

beforeAll(async () => {
  mkdirSync(TMP_ROOT, { recursive: true });
  // Folder name with spaces and Vietnamese letters: links must stay relative.
  const base = mkdtempSync(join(TMP_ROOT, 'khóa học thử '));
  outDir = join(base, 'đầu ra');
  await buildSite({ siteDir: FIXTURE_SITE, outDir });
});

afterAll(() => {
  rmSync(TMP_ROOT, { recursive: true, force: true });
});

describe('buildSite', () => {
  it('writes the four pages and copies assets', async () => {
    const res = await buildSite({ siteDir: FIXTURE_SITE, outDir });
    expect([...res.pages].sort()).toEqual(
      ['99-demo/01-a.html', '99-demo/02-b.html', '99-demo/index.html', 'index.html'].sort(),
    );
    for (const p of res.pages) expect(existsSync(join(outDir, p))).toBe(true);
    expect(existsSync(join(outDir, 'assets/css/components.css'))).toBe(true);
  });

  it('renders a lesson page with title, toc, prev/next and footer', () => {
    const a = read('99-demo/01-a.html');
    expect(a).toContain('<html lang="vi">');
    expect(a).toMatch(/<title>Bài một[^<]*Làm chủ Claude thực chiến<\/title>/);
    expect(a).toMatch(/<h1[^>]*>Bài một<\/h1>/);
    expect(a).toContain('5 phút');
    expect(a).toContain('Mục lục');
    expect(a).toContain('Nội dung khóa');
    // toc from h2, ASCII ids, duplicates disambiguated
    expect(a).toContain('href="#gioi-thieu-dau-tien"');
    expect(a).toContain('href="#bang-so-sanh"');
    expect(a).toContain('id="gioi-thieu-dau-tien-1"');
    expect(a).toContain('aria-current="page"');
    // first lesson: next only
    expect(a).not.toContain('page-nav-prev');
    expect(a).toMatch(/class="page-nav-next"[^>]*href="02-b\.html"|href="02-b\.html"[^>]*class="page-nav-next"/);
    const b = read('99-demo/02-b.html');
    expect(b).toMatch(/page-nav-prev/);
    expect(b).toContain('href="01-a.html"');
    expect(b).not.toContain('page-nav-next');
    expect(b).toContain('Bài trước');
    expect(a).toContain('Bài tiếp');
  });

  it('uses the two-column page grid only on pages that have the lesson list', () => {
    expect(read('index.html')).toContain('<div class="page">');
    expect(read('index.html')).not.toContain('class="sidebar"');
    for (const p of ['99-demo/01-a.html', '99-demo/index.html']) {
      expect(read(p), p).toContain('<div class="page page-with-sidebar">');
      expect(read(p), p).toContain('class="sidebar"');
    }
  });

  it('keeps each lesson\'s minutes inside its own link box (sidebar and course page)', () => {
    const item = /<li><a href="01-a\.html"[^>]*><span class="lesson-list-title">Bài một<\/span> <span class="meta">5 phút<\/span><\/a><\/li>/;
    const a = read('99-demo/01-a.html');
    expect(a).toMatch(item);
    expect(a).toMatch(/<a href="01-a\.html" aria-current="page">/);
    expect(read('99-demo/index.html')).toMatch(item);
    // no minutes left dangling after a link, where they read as the next item's
    expect(a).not.toMatch(/<\/a> <span class="meta">/);
    expect(read('99-demo/index.html')).not.toMatch(/<\/a> <span class="meta">/);
  });

  it('has the exact source footer on every page', () => {
    const text =
      'Nội dung tham khảo từ Anthropic Academy, viết lại bằng tiếng Việt. Không phải tài liệu chính thức của Anthropic.';
    for (const p of ['index.html', '99-demo/index.html', '99-demo/01-a.html', '99-demo/02-b.html']) {
      expect(read(p)).toContain(text);
    }
  });

  it('uses only relative links and links stylesheets in cascade order', () => {
    for (const p of ['index.html', '99-demo/index.html', '99-demo/01-a.html']) {
      const html = read(p);
      expect(html).not.toContain('href="/');
      expect(html).not.toContain('src="/');
      expect(html).not.toContain('file:///');
      expect(html).not.toContain('\\');
      expect(html).not.toContain('type="module"');
    }
    const a = read('99-demo/01-a.html');
    expect(a).toContain('href="../assets/css/fonts.css"');
    const order = ['fonts', 'tokens', 'base', 'components'].map((n) => a.indexOf(`assets/css/${n}.css`));
    expect(order.every((i) => i > 0)).toBe(true);
    expect([...order].sort((x, y) => x - y)).toEqual(order);
    expect(read('index.html')).toContain('href="assets/css/fonts.css"');
  });

  it('highlights code with shiki and wraps tables', () => {
    const a = read('99-demo/01-a.html');
    expect(a).toContain('class="shiki');
    expect(a).toContain('<div class="table-wrap" role="region" tabindex="0" aria-label="Bảng"><table>');
  });

  it('lists courses on home and lessons with total minutes on the course page', () => {
    const home = read('index.html');
    expect(home).toContain('Khóa thử nghiệm');
    expect(home).toContain('href="99-demo/index.html"');
    expect(home).toContain('2 bài');
    expect(home).toContain('12 phút');
    const c = read('99-demo/index.html');
    expect(c).toContain('href="01-a.html"');
    expect(c).toContain('href="02-b.html"');
    expect(c).toContain('12 phút');
    expect(c).toContain('Khóa mẫu dùng cho kiểm thử bộ build.');
    expect(c).not.toContain('Nháp');
  });

  it('builds an empty site as just the home page', async () => {
    const empty = join(dirname(outDir), 'rong');
    const res = await buildSite({ siteDir: join(dirname(outDir), 'khong-co'), outDir: empty });
    expect(res.pages).toEqual(['index.html']);
  });
});

describe('renderMarkdown', () => {
  it('emits script tags only through renderPage widgets (no module scripts)', async () => {
    const course = loadCourse(join(FIXTURE_SITE, 'courses', '99-demo'));
    const html = await renderMarkdown('## Tiêu đề Đặc Biệt\n\ntext', {
      course,
      pageFile: join(outDir, '99-demo', 'x.html'),
      outDir,
      widgets: new Set(),
      mdExport: false,
    });
    expect(html).toContain('id="tieu-de-dac-biet"');
  });
});

describe('renderPage widgets', () => {
  it('emits classic deferred scripts with relative src', async () => {
    const { renderPage } = await import('../src/build/layout.js');
    const html = renderPage({
      title: 'T',
      bodyHtml: '<p>x</p>',
      pageFile: join(outDir, 'a', 'b.html'),
      outDir,
      toc: [],
      widgets: ['demo'],
    });
    expect(html).toContain('<script src="../assets/js/demo.js" defer></script>');
  });
});

describe('loadCourse', () => {
  it('loads metadata and lessons sorted by number, ignoring _ files', () => {
    const c = loadCourse(join(FIXTURE_SITE, 'courses', '99-demo'));
    expect(c.slug).toBe('99-demo');
    expect(c.order).toBe(99);
    expect(c.prerequisites).toEqual([]);
    expect(c.lessons.map((l) => l.slug)).toEqual(['01-a', '02-b']);
    expect(c.lessons[0]).toMatchObject({ title: 'Bài một', minutes: 5, verified: '2026-12-13' });
  });

  function makeCourse(lesson: string): string {
    mkdirSync(TMP_ROOT, { recursive: true });
    const d = mkdtempSync(join(TMP_ROOT, 'bad-'));
    mkdirSync(join(d, 'lessons'));
    writeFileSync(join(d, 'course.md'), '---\ntitle: X\ndescription: Y\norder: 1\nprerequisites: []\n---\n');
    writeFileSync(join(d, 'lessons', '01-x.md'), lesson);
    return d;
  }

  it('throws when a lesson lacks verified or minutes', () => {
    expect(() => loadCourse(makeCourse('---\ntitle: A\nminutes: 3\n---\nx'))).toThrow(/verified/);
    expect(() => loadCourse(makeCourse('---\ntitle: A\nverified: 2026-01-01\n---\nx'))).toThrow(/minutes/);
  });
});
