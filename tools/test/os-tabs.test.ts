import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { parseOsTabs } from '../src/build/components/os-tabs.js';
import type { Course } from '../src/build/course.js';
import { exportMarkdown } from '../src/build/export-md.js';
import { createRenderContext, renderMarkdown, type RenderContext } from '../src/build/markdown.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-os-tabs');
let courseDir: string;
let ctx: RenderContext;

const mkCtx = (): RenderContext =>
  createRenderContext({
    course: { slug: 'demo', dir: courseDir, lessons: [] } as unknown as Course,
    sourceFile: join(courseDir, 'lessons', '01-a.md'),
    bodyLine: 5,
    siteDir: TMP_ROOT,
    pageFile: join(TMP_ROOT, 'out', 'demo', '01-a.html'),
    outDir: join(TMP_ROOT, 'out'),
  });

beforeAll(() => {
  mkdirSync(TMP_ROOT, { recursive: true });
  courseDir = mkdtempSync(join(TMP_ROOT, 'khóa '));
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

const BLOCK = [
  '::: os-tabs',
  '@macos ✓ 2026-12-14',
  '```bash',
  'pnpm install && pnpm dev',
  '```',
  '',
  '@windows chưa kiểm thử',
  '```powershell',
  'pnpm install; pnpm dev',
  '```',
  ':::',
  '',
].join('\n');

describe('parseOsTabs', () => {
  it('returns macOS then Windows, with the status of each', () => {
    const lines = BLOCK.split('\n').slice(1, -2);
    const t = parseOsTabs(lines);
    expect(t.map((s) => s.os)).toEqual(['macos', 'windows']);
    expect(t[0]!.status).toEqual({ kind: 'date', text: '✓ 2026-12-14', ok: true });
    expect(t[1]!.status).toEqual({ kind: 'untested', text: 'chưa kiểm thử', ok: false });
    expect(t[0]!.lines.join('\n')).toContain('pnpm install && pnpm dev');
  });

  it('puts macOS first even when Windows is written first', () => {
    const t = parseOsTabs(['@windows ✓ CI', 'a', '@macos ✓ 2026-12-14', 'b']);
    expect(t.map((s) => s.os)).toEqual(['macos', 'windows']);
    expect(t[1]!.status.text).toBe('✓ CI');
  });

  it('does not take a marker inside a fenced code block for a section', () => {
    const t = parseOsTabs(['@macos ✓ 2026-12-14', '```text', '@windows nope', '```', '@windows ✓ CI', 'x']);
    expect(t).toHaveLength(2);
    expect(t[0]!.lines.join('\n')).toContain('@windows nope');
  });

  it.each([
    [['@macos ✓ 2026-12-14', 'a'], /thiếu.*@windows/],
    [['@windows ✓ CI', 'a'], /thiếu.*@macos/],
    [['@macos ✓ CI', 'a', '@macos ✓ CI', 'b', '@windows ✓ CI', 'c'], /nhiều hơn một.*@macos/],
    [['@macos ✓ CI', 'a', '@linux chưa kiểm thử', 'b', '@windows ✓ CI', 'c'], /@linux/],
    [['@macos', 'a', '@windows ✓ CI', 'c'], /nhãn kiểm thử/],
    [['@macos đã test', 'a', '@windows ✓ CI', 'c'], /nhãn kiểm thử/],
    [['@macos ✓ 2026-02-31', 'a', '@windows ✓ CI', 'c'], /ngày/],
    [['Lời dẫn', '@macos ✓ CI', 'a', '@windows ✓ CI', 'c'], /trước @macos|trước phần đầu/],
    [['@macos ✓ CI', '', '@windows ✓ CI', 'c'], /trống/],
    [[], /@macos/],
  ])('rejects %j', (lines, re) => {
    expect(() => parseOsTabs(lines as string[])).toThrow(re);
  });
});

describe('parseOsTabs: markers and nesting', () => {
  it.each(['@mac', '@win', '@MacOS', '@Windows', '@osx', '@powershell', '@linux'])('reports the near-miss %s', (m) => {
    expect(() => parseOsTabs(['@macos ✓ CI', 'a', `${m} ✓ CI`, 'b', '@windows ✓ CI', 'c'])).toThrow(
      new RegExp(`${m}.*@macos.*@windows|${m}`),
    );
  });

  it('leaves other @-lines alone: they are prose', () => {
    const t = parseOsTabs([
      '@macos ✓ CI',
      '@anthropic-ai/claude-code là tên gói.',
      '@everyone xem thử.',
      '',
      '@windows ✓ CI',
      'x',
    ]);
    expect(t[0]!.lines.join('\n')).toContain('@anthropic-ai/claude-code');
    expect(t[0]!.lines.join('\n')).toContain('@everyone');
  });

  const HINT = /dùng `::::` cho os-tabs khi bên trong có khối `:::`/;
  it('a nested block with the same marker length ends the os-tabs early: says to use ::::', () => {
    // what the build hands over for `::: os-tabs` … `::: terminal x` … `:::` (the first bare `:::` closed it)
    expect(() => parseOsTabs(['@macos ✓ CI', 'a', '::: terminal captures/x.txt'])).toThrow(HINT);
    expect(() => parseOsTabs(['@macos ✓ CI', 'a', ':::: callout note', 'b'])).toThrow(HINT);
  });

  it('a balanced nested block (os-tabs opened with ::::) is fine', () => {
    const t = parseOsTabs(['@macos ✓ CI', '::: terminal captures/x.txt', ':::', '', '@windows ✓ CI', 'b']);
    expect(t).toHaveLength(2);
  });

  it('a container line inside a code fence is just code', () => {
    expect(() => parseOsTabs(['@macos ✓ CI', '```text', '::: terminal x', '```', '@windows ✓ CI', 'b'])).not.toThrow();
  });
});

describe('os-tabs: nested block in a lesson', () => {
  it('fails with the hint when the nested block uses the same marker length', async () => {
    const src = '::: os-tabs\n@macos ✓ CI\n::: terminal captures/x.txt\n:::\n@windows ✓ CI\nb\n:::\n';
    await expect(renderMarkdown(src, mkCtx())).rejects.toThrow(/01-a\.md:5: .*dùng `::::` cho os-tabs/);
  });
});

describe('os-tabs HTML', () => {
  it('shows both panels with headings and status, so it works without JavaScript', async () => {
    const c = mkCtx();
    const html = await renderMarkdown(BLOCK, c);
    expect(html).toContain('<div class="os-tabs" data-widget="os-tabs">');
    expect(html).toMatch(/<section class="os-panel" data-os="macos" data-label="macOS ✓ 2026-12-14">/);
    expect(html).toMatch(/<section class="os-panel" data-os="windows" data-label="Windows chưa kiểm thử">/);
    expect(html).toContain('<p class="os-heading">');
    expect(html).toContain('<span class="os-name">macOS</span>');
    expect(html).toContain('<span class="os-name">Windows (PowerShell)</span>');
    expect(html).toContain('<span class="os-status os-status-ok">✓ 2026-12-14</span>');
    expect(html).toContain('<span class="os-status os-status-untested">chưa kiểm thử</span>');
    expect(html.indexOf('data-os="macos"')).toBeLessThan(html.indexOf('data-os="windows"'));
    expect(html).not.toContain('hidden');
    // the fenced code is the usual highlighted code block
    expect(html).toContain('class="shiki');
    expect(html).toContain('pnpm');
  });

  it('asks for the os-tabs widget bundle and registers a use for the build check', async () => {
    const c = mkCtx();
    await renderMarkdown(BLOCK, c);
    expect([...c.widgets]).toContain('os-tabs');
    expect(c.widgetUses.map((u) => u.name)).toContain('os-tabs');
  });

  it('names each tab by its OS and status, in data attributes the widget reads', async () => {
    const html = await renderMarkdown(BLOCK, mkCtx());
    expect(html).toContain('data-label="macOS ✓ 2026-12-14"');
    expect(html).toContain('data-label="Windows chưa kiểm thử"');
  });

  it('renders inner markdown, escaping HTML', async () => {
    const src = '::: os-tabs\n@macos ✓ CI\nMở **Terminal** <b>\n\n@windows ✓ CI\nMở PowerShell\n:::\n';
    const html = await renderMarkdown(src, mkCtx());
    expect(html).toContain('<strong>Terminal</strong>');
    expect(html).toContain('&lt;b&gt;');
  });

  it('fails with file:line of the opening line, naming the problem', async () => {
    await expect(renderMarkdown('Đoạn.\n\n::: os-tabs\n@macos ✓ CI\nx\n:::\n', mkCtx())).rejects.toThrow(
      /lessons\/01-a\.md:7: .*@windows/,
    );
  });
});

describe('os-tabs Markdown export', () => {
  it('writes a bold heading per OS, with the status', () => {
    const md = exportMarkdown(BLOCK, mkCtx());
    expect(md).toContain('**macOS** (✓ 2026-12-14)');
    expect(md).toContain('**Windows (PowerShell)** (chưa kiểm thử)');
    expect(md).not.toContain(':::');
    expect(md).not.toContain('@macos');
    expect(md.indexOf('**macOS**')).toBeLessThan(md.indexOf('```bash'));
    expect(md.indexOf('```bash')).toBeLessThan(md.indexOf('**Windows (PowerShell)**'));
    expect(md.indexOf('**Windows (PowerShell)**')).toBeLessThan(md.indexOf('```powershell'));
    // headings stand on their own lines, separated from the code by a blank line
    expect(md).toMatch(/\*\*macOS\*\* \(✓ 2026-12-14\)\n\n```bash/);
  });

  it('reports the same errors as the HTML build', () => {
    expect(() => exportMarkdown('::: os-tabs\n@macos ✓ CI\nx\n:::\n', mkCtx())).toThrow(/01-a\.md:5: .*@windows/);
  });
});
