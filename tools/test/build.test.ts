import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { main as buildCli } from '../src/build/cli.js';
import { loadCourse } from '../src/build/course.js';
import { formatDate } from '../src/build/layout.js';
import { createRenderContext, renderMarkdown, renderMarkdownWithToc } from '../src/build/markdown.js';
import { BUILD_MARKER, buildSite } from '../src/build/site.js';

const here = dirname(fileURLToPath(import.meta.url));
const FIXTURE_SITE = join(here, 'fixtures', 'site');
const TMP_ROOT = join(here, '.tmp');

let outDir: string;
const read = (rel: string): string => readFileSync(join(outDir, rel), 'utf8');
const readdirOf = (d: string): string[] => (existsSync(d) ? readdirSync(d) : []);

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

  it('renders the course.md body through Markdown, below the description', () => {
    const c = read('99-demo/index.html');
    const intro = '<p>Phần giới thiệu của khóa, có <strong>chữ đậm</strong> và link tới <a href="01-a.html">bài một</a>.</p>';
    expect(c).toContain(intro);
    expect(c.indexOf('Khóa mẫu dùng cho kiểm thử bộ build.')).toBeLessThan(c.indexOf(intro));
    expect(c.indexOf(intro)).toBeLessThan(c.indexOf('Các bài'));
  });

  it('shows the verified date as dd/mm/yyyy (frontmatter stays ISO)', () => {
    expect(formatDate('2026-12-13')).toBe('13/12/2026');
    const a = read('99-demo/01-a.html');
    expect(a).toContain('Kiểm tra lần cuối <time datetime="2026-12-13">13/12/2026</time>');
    expect(a).not.toMatch(/>2026-12-13</);
  });

  it('builds an empty site as just the home page', async () => {
    const empty = join(dirname(outDir), 'rong');
    const res = await buildSite({ siteDir: join(dirname(outDir), 'khong-co'), outDir: empty });
    expect(res.pages).toEqual(['index.html']);
  });
});

describe('setup guide links (header and home)', () => {
  let site: string;
  let out: string;
  const get = (rel: string): string => readFileSync(join(out, rel), 'utf8');
  const link = (html: string): string | undefined =>
    /<nav class="site-nav"[^>]*><a href="([^"]+)"/.exec(html)?.[1];

  beforeAll(async () => {
    mkdirSync(TMP_ROOT, { recursive: true });
    site = mkdtempSync(join(TMP_ROOT, 'site cài đặt-'));
    cpSync(FIXTURE_SITE, site, { recursive: true });
    mkdirSync(join(site, 'guides'));
    writeFileSync(join(site, 'guides', 'cai-dat.md'), '---\ntitle: Hướng dẫn cài đặt\nminutes: 10\nverified: 2026-12-13\n---\n\nNội dung.\n');
    out = join(site, '..', `${site.split(/[\\/]/).pop()}-out`);
    await buildSite({ siteDir: site, outDir: out });
  });

  it('puts a "Hướng dẫn cài đặt" link in the header of every page, relative from every depth', () => {
    expect(link(get('index.html'))).toBe('huong-dan/cai-dat.html');
    expect(link(get('99-demo/index.html'))).toBe('../huong-dan/cai-dat.html');
    expect(link(get('99-demo/01-a.html'))).toBe('../huong-dan/cai-dat.html');
    expect(link(get('huong-dan/cai-dat.html'))).toBe('cai-dat.html');
    expect(get('index.html')).toMatch(/<nav class="site-nav"[^>]*><a href="[^"]+">Hướng dẫn cài đặt<\/a><\/nav>/);
    // the header sits inside .site-header, before the page body
    expect(get('99-demo/01-a.html').indexOf('class="site-nav"')).toBeLessThan(get('99-demo/01-a.html').indexOf('<main'));
  });

  it('marks the link as current on the guide itself only', () => {
    expect(get('huong-dan/cai-dat.html')).toMatch(/<a href="cai-dat\.html" aria-current="page">Hướng dẫn cài đặt<\/a>/);
    expect(get('index.html')).not.toMatch(/site-nav[^]*?aria-current="page">Hướng dẫn/);
  });

  it('adds a "Bắt đầu" block on the home page, above the course list, linking to the guide', () => {
    const home = get('index.html');
    expect(home).toMatch(/<h2 id="bat-dau">Bắt đầu<\/h2>/);
    expect(home).toMatch(/class="start-here"[^]*<a class="btn btn-primary" href="huong-dan\/cai-dat\.html">Hướng dẫn cài đặt<\/a>/);
    expect(home.indexOf('class="start-here"')).toBeLessThan(home.indexOf('class="course-cards"'));
    expect(get('99-demo/index.html')).not.toContain('start-here');
  });

  it('adds neither link when the site has no setup guide', () => {
    for (const p of ['index.html', '99-demo/index.html', '99-demo/01-a.html']) {
      expect(read(p), p).not.toContain('site-nav');
      expect(read(p), p).not.toContain('start-here');
    }
  });

  it('keeps the links when the site also has a quiz page', async () => {
    const q = join(site, 'courses', '99-demo');
    writeFileSync(join(q, 'quiz.yaml'), readFileSync(join(here, 'fixtures', 'site-quiz', 'courses', readdirSync(join(here, 'fixtures', 'site-quiz', 'courses'))[0]!, 'quiz.yaml'), 'utf8'));
    const out2 = `${out}-quiz`;
    await buildSite({ siteDir: site, outDir: out2 });
    expect(readFileSync(join(out2, '99-demo', 'quiz.html'), 'utf8')).toContain('<a href="../huong-dan/cai-dat.html">Hướng dẫn cài đặt</a>');
  });
});

describe('stale output', () => {
  it('a removed lesson disappears from the output (html and md)', async () => {
    const site = mkdtempSync(join(TMP_ROOT, 'site-'));
    cpSync(FIXTURE_SITE, site, { recursive: true });
    const out = join(site, '..', `${site.split(/[\\/]/).pop()}-out`);
    await buildSite({ siteDir: site, outDir: out });
    expect(existsSync(join(out, '99-demo', '02-b.html'))).toBe(true);
    expect(existsSync(join(out, '99-demo', 'md', '02-b.md'))).toBe(true);
    expect(existsSync(join(out, BUILD_MARKER))).toBe(true);
    rmSync(join(site, 'courses', '99-demo', 'lessons', '02-b.md'));
    const res = await buildSite({ siteDir: site, outDir: out });
    expect(res.pages).not.toContain('99-demo/02-b.html');
    expect(existsSync(join(out, '99-demo', '02-b.html'))).toBe(false);
    expect(existsSync(join(out, '99-demo', 'md', '02-b.md'))).toBe(false);
    expect(existsSync(join(out, '99-demo', '01-a.html'))).toBe(true);
    // no temp folders left next to the output
    expect(readdirOf(dirname(out)).filter((n) => n.includes('dang-build'))).toEqual([]);
  });

  it('refuses to replace a non-empty folder that has no build marker, and leaves it untouched', async () => {
    const foreign = mkdtempSync(join(TMP_ROOT, 'la-'));
    writeFileSync(join(foreign, 'ghi-chu.txt'), 'đừng xóa');
    await expect(buildSite({ siteDir: FIXTURE_SITE, outDir: foreign })).rejects.toThrow(BUILD_MARKER);
    expect(readFileSync(join(foreign, 'ghi-chu.txt'), 'utf8')).toBe('đừng xóa');
    expect(existsSync(join(foreign, 'index.html'))).toBe(false);
  });

  it('refuses an output folder that contains the sources', async () => {
    await expect(buildSite({ siteDir: FIXTURE_SITE, outDir: dirname(FIXTURE_SITE) })).rejects.toThrow(/chứa cả thư mục nguồn/);
  });
});

describe('code blocks', () => {
  const ctx = () =>
    createRenderContext({
      course: loadCourse(join(FIXTURE_SITE, 'courses', '99-demo')),
      sourceFile: join(FIXTURE_SITE, 'courses', '99-demo', 'lessons', '01-a.md'),
      bodyLine: 6,
      siteDir: FIXTURE_SITE,
      pageFile: join(outDir, '99-demo', 'x.html'),
      outDir,
    });

  it('highlights powershell, console, tsx, jsx and diff without warnings', async () => {
    const c = ctx();
    const fences = {
      powershell: 'Get-ChildItem -Path "C:\\"',
      console: '$ pnpm build\nĐã build 3 trang',
      tsx: 'const a = <b>x</b>;',
      jsx: 'const a = <b>x</b>;',
      diff: '- cũ\n+ mới',
    };
    for (const [lang, code] of Object.entries(fences)) {
      const html = await renderMarkdown(`\`\`\`${lang}\n${code}\n\`\`\`\n`, c);
      expect(html, lang).toContain('class="shiki');
      expect(html, lang).toMatch(/style="color:var\(--code-token-[a-z-]+\)"/);
    }
    expect(c.warnings).toEqual([]);
  });

  it('warns about an unknown fence language, naming the source file, line and language', async () => {
    const c = ctx();
    const { html } = await renderMarkdownWithToc('Mở đầu.\n\n```kotlin\nval x = 1\n```\n', c);
    expect(html).toContain('val x = 1');
    expect(c.warnings).toHaveLength(1);
    expect(c.warnings[0]).toMatch(/99-demo\/lessons\/01-a\.md:8: ngôn ngữ code "kotlin"/);
  });

  it('buildSite returns the warnings and the CLI prints them', async () => {
    const site = mkdtempSync(join(TMP_ROOT, 'site-warn-'));
    cpSync(FIXTURE_SITE, site, { recursive: true });
    const lesson = join(site, 'courses', '99-demo', 'lessons', '02-b.md');
    writeFileSync(lesson, readFileSync(lesson, 'utf8') + '\n```kotlin\nval x = 1\n```\n');
    const out = `${site}-out`;
    const res = await buildSite({ siteDir: site, outDir: out });
    expect(res.warnings.some((w) => /02-b\.md:\d+: ngôn ngữ code "kotlin"/.test(w))).toBe(true);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      await buildCli(['node', 'cli', '--site', site, '--out', out]);
      expect(warn.mock.calls.map((c) => String(c[0])).join('\n')).toMatch(/cảnh báo: .*02-b\.md:\d+: ngôn ngữ code "kotlin"/);
      expect(log.mock.calls.map((c) => String(c[0])).join('\n')).toMatch(/1 cảnh báo/);
    } finally {
      warn.mockRestore();
      log.mockRestore();
    }
  });
});

describe('renderMarkdown', () => {
  it('emits script tags only through renderPage widgets (no module scripts)', async () => {
    const course = loadCourse(join(FIXTURE_SITE, 'courses', '99-demo'));
    const html = await renderMarkdown(
      '## Tiêu đề Đặc Biệt\n\ntext',
      createRenderContext({
        course,
        sourceFile: join(course.dir, 'lessons', '01-a.md'),
        siteDir: FIXTURE_SITE,
        pageFile: join(outDir, '99-demo', 'x.html'),
        outDir,
      }),
    );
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
