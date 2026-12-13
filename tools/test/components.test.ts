import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Course } from '../src/build/course.js';
import { exportMarkdown } from '../src/build/export-md.js';
import { renderMarkdown, type RenderContext } from '../src/build/markdown.js';
import { buildSite } from '../src/build/site.js';
import { LESSONS_DIR, readWidgetBlocks } from '../../site/widgets/test/helpers.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-components');
let courseDir: string;
let ctx: RenderContext;

const SVG = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "x.dtd">
<!-- comment -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><title>Sơ đồ thử</title><rect width="10" height="10"/></svg>`;

const mkCtx = (): RenderContext => ({
  course: { slug: 'demo', dir: courseDir, lessons: [] } as unknown as Course,
  pageFile: join(TMP_ROOT, 'out', 'demo', '01-a.html'),
  outDir: join(TMP_ROOT, 'out'),
  widgets: new Set(),
  mdExport: false,
});

beforeAll(() => {
  mkdirSync(TMP_ROOT, { recursive: true });
  courseDir = mkdtempSync(join(TMP_ROOT, 'khóa '));
  mkdirSync(join(courseDir, 'diagrams'));
  writeFileSync(join(courseDir, 'diagrams', 'x.svg'), SVG);
  ctx = mkCtx();
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

describe('callout', () => {
  it('renders default titles and class', async () => {
    const html = await renderMarkdown('::: callout tip\nNội dung **đậm**.\n:::\n', ctx);
    expect(html).toContain('<aside class="callout callout-tip" role="note">');
    expect(html).toContain('<span class="callout-title">Mẹo</span>');
    expect(html).toContain('<strong>đậm</strong>');
  });
  it('uses all default titles', async () => {
    const want: Record<string, string> = {
      note: 'Ghi chú', tip: 'Mẹo', warning: 'Cảnh báo', security: 'Bảo mật', verify: 'Cần kiểm chứng',
    };
    for (const [t, title] of Object.entries(want)) {
      const html = await renderMarkdown(`::: callout ${t}\nx\n:::\n`, ctx);
      expect(html).toContain(`<span class="callout-title">${title}</span>`);
    }
  });
  it('uses and escapes a custom title', async () => {
    const html = await renderMarkdown('::: callout note Tiêu đề <b>&\nx\n:::\n', ctx);
    expect(html).toContain('<span class="callout-title">Tiêu đề &lt;b&gt;&amp;</span>');
  });
  it('fails on unknown type naming file and type', async () => {
    await expect(renderMarkdown('::: callout danger\nx\n:::\n', ctx)).rejects.toThrow(/01-a\.html.*danger|danger.*01-a\.html/);
  });
});

describe('figure', () => {
  it('inlines the svg cleaned, with role=img and caption', async () => {
    const html = await renderMarkdown('::: figure diagrams/x.svg\nChú thích có *nghiêng*.\n:::\n', ctx);
    expect(html).toContain('<figure class="figure">');
    expect(html).toContain('<svg');
    expect(html).toContain('role="img"');
    expect(html).toContain('<title>Sơ đồ thử</title>');
    expect(html).not.toContain('<?xml');
    expect(html).not.toContain('DOCTYPE');
    expect(html).not.toContain('<!--');
    expect(html).not.toContain('<img');
    expect(html).toContain('<figcaption>Chú thích có <em>nghiêng</em>.</figcaption>');
  });
  it('fails on a missing svg naming the path', async () => {
    await expect(renderMarkdown('::: figure diagrams/none.svg\nc\n:::\n', ctx)).rejects.toThrow(/diagrams\/none\.svg/);
  });
});

const embedded = (html: string): unknown => {
  const m = /<script type="application\/json">([\s\S]*?)<\/script>/.exec(html);
  return JSON.parse(m![1]!);
};

describe('widget', () => {
  it('round-trips a <!-- string through JSON.parse', async () => {
    const html = await renderMarkdown('::: widget demo\nfb\n\n{"c": "x <!-- y </SCRIPT> z"}\n:::\n', ctx);
    expect(html).not.toContain('<!-- y');
    expect(embedded(html)).toEqual({ c: 'x <!-- y </SCRIPT> z' });
  });
  const src = '::: widget markov\nBảng chuyển trạng thái, đọc được khi tắt JS.\n\n{"a": 1, "s": "</script>"}\n:::\n';
  it('renders fallback, config, and registers the widget', async () => {
    const c = mkCtx();
    const html = await renderMarkdown(src, c);
    expect(html).toContain('<div class="widget" data-widget="markov">');
    expect(html).toContain('<script type="application/json">');
    expect(html).not.toContain('"</script>"');
    expect(embedded(html)).toEqual({ a: 1, s: '</script>' });
    expect(html).toMatch(/<div class="widget-fallback">[\s\S]*Bảng chuyển trạng thái[\s\S]*<\/div>/);
    expect(c.widgets.has('markov')).toBe(true);
  });
  it('defaults config to {} and still has a non-empty fallback', async () => {
    const html = await renderMarkdown('::: widget demo\nChỉ có fallback.\n:::\n', ctx);
    expect(html).toContain('<script type="application/json">{}</script>');
    expect(html).toContain('Chỉ có fallback.');
  });
  it('splits a fallback line followed directly by JSON (no blank line), as the course-1 blocks are written', async () => {
    const one = '::: widget markov\nMột cỗ máy đoán chữ nhỏ.\n{"messages": ["a b"], "start": "a"}\n:::\n';
    const html = await renderMarkdown(one, ctx);
    expect(embedded(html)).toEqual({ messages: ['a b'], start: 'a' });
    expect(html).toMatch(/<div class="widget-fallback"><p>Một cỗ máy đoán chữ nhỏ\.<\/p>\s*<\/div>/);
    const multi = '::: widget steer-scenarios\nBa tình huống.\n{\n "scenarios": [\n  {"title": "t"}\n ]\n}\n:::\n';
    expect(embedded(await renderMarkdown(multi, ctx))).toEqual({ scenarios: [{ title: 't' }] });
    const md = exportMarkdown(one, ctx);
    expect(md).toContain('Một cỗ máy đoán chữ nhỏ.');
    expect(md).not.toContain('"messages"');
  });
  it('renders every real course-1 widget block with its full config and a fallback without JSON', async () => {
    const real = readWidgetBlocks();
    expect(Object.keys(real).length).toBe(7);
    for (const file of readdirSync(LESSONS_DIR).filter((f) => f.endsWith('.md'))) {
      const src = readFileSync(join(LESSONS_DIR, file), 'utf8');
      for (const m of src.matchAll(/^::: widget (\S+)\n[\s\S]*?^:::$/gm)) {
        const html = await renderMarkdown(`${m[0]}\n`, ctx);
        const key = `${file.slice(0, -3)}/${m[1]}`;
        expect(embedded(html), key).toEqual(real[key]!.config);
        const fallback = /<div class="widget-fallback">([\s\S]*?)<\/div>/.exec(html)![1]!;
        expect(fallback, key).not.toMatch(/"\w+":/);
      }
    }
  });
  it('keeps a fallback line that merely starts with [ (a link) as fallback', async () => {
    const html = await renderMarkdown('::: widget demo\nXem bản tĩnh:\n[đây](x.html)\n:::\n', ctx);
    expect(html).toContain('<script type="application/json">{}</script>');
    expect(html).toContain('<a href="x.html">đây</a>');
  });
  it('fails on invalid JSON with file and widget name', async () => {
    await expect(renderMarkdown('::: widget demo\nfb\n\n{oops\n:::\n', ctx)).rejects.toThrow(/01-a\.html[\s\S]*demo|demo[\s\S]*01-a\.html/);
  });
  it('rejects bad widget names', async () => {
    await expect(renderMarkdown('::: widget Bad_Name\nfb\n:::\n', ctx)).rejects.toThrow(/Bad_Name/);
  });
});

describe('exportMarkdown', () => {
  it('converts callout, figure, widget and leaves no ::: line', () => {
    const src = [
      'Mở đầu.', '',
      '::: callout warning Cẩn thận', 'Dòng một.', '', 'Dòng hai.', ':::', '',
      '::: callout security', 'Đừng lộ khóa.', ':::', '',
      '::: figure diagrams/x.svg', 'Chú thích.', ':::', '',
      '::: widget markov', 'Fallback ở đây.', '', '{"a":1}', ':::', '',
      'Hết.',
    ].join('\n');
    const out = exportMarkdown(src, ctx);
    expect(out).toContain('> [!WARNING]\n> **Cẩn thận**\n>\n> Dòng một.\n>\n> Dòng hai.');
    expect(out).toContain('> [!CAUTION]\n> Đừng lộ khóa.');
    expect(out).toContain('![Chú thích.](diagrams/x.svg)');
    expect(out).toContain('> **Phần tương tác:** mở bản HTML của bài này để dùng.\n\nFallback ở đây.');
    expect(out).not.toContain('{"a":1}');
    expect(out.split('\n').some((l) => l.startsWith(':::'))).toBe(false);
  });
  it('maps every callout type to a GitHub alert', () => {
    const m: Record<string, string> = { note: 'NOTE', tip: 'TIP', warning: 'WARNING', security: 'CAUTION', verify: 'IMPORTANT' };
    for (const [t, a] of Object.entries(m)) expect(exportMarkdown(`::: callout ${t}\nx\n:::`, ctx)).toContain(`> [!${a}]`);
  });
  it('does not touch ::: inside fenced code', () => {
    const src = '```md\n::: callout tip\nx\n:::\n```\n\n~~~\n::: widget a\n~~~\n';
    expect(exportMarkdown(src, ctx)).toBe(src);
  });
  it('keeps fenced code inside a callout', () => {
    const out = exportMarkdown('::: callout tip\n```\n:::\n```\n:::\n', ctx);
    expect(out).toContain('> ```\n> :::\n> ```');
  });
});

describe('buildSite md export', () => {
  it('writes md/<lesson>.md and copies diagrams', async () => {
    const site = join(TMP_ROOT, 'site');
    const cdir = join(site, 'courses', '99-demo');
    mkdirSync(join(cdir, 'lessons'), { recursive: true });
    mkdirSync(join(cdir, 'diagrams'));
    writeFileSync(join(cdir, 'diagrams', 'x.svg'), SVG);
    writeFileSync(join(cdir, 'course.md'), '---\ntitle: Demo\ndescription: d\norder: 99\n---\n');
    writeFileSync(
      join(cdir, 'lessons', '01-a.md'),
      '---\ntitle: Bài\nminutes: 3\nverified: 2026-12-13\n---\n\n::: callout note\nHi\n:::\n\n::: figure diagrams/x.svg\nCap\n:::\n',
    );
    const out = join(TMP_ROOT, 'built');
    await buildSite({ siteDir: site, outDir: out });
    const md = readFileSync(join(out, '99-demo', 'md', '01-a.md'), 'utf8');
    expect(md).toContain('> [!NOTE]');
    expect(md).toContain('![Cap](diagrams/x.svg)');
    expect(md.split('\n').some((l) => l.startsWith(':::'))).toBe(false);
    expect(existsSync(join(out, '99-demo', 'md', 'diagrams', 'x.svg'))).toBe(true);
  });
});
