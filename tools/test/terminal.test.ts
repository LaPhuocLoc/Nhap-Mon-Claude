import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Course } from '../src/build/course.js';
import { exportMarkdown } from '../src/build/export-md.js';
import { createRenderContext, renderMarkdown, type RenderContext } from '../src/build/markdown.js';
import { formatTranscript } from '../src/capture/transcript.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-terminal');
let courseDir: string;

const meta = { cmd: 'pnpm check', cwd: 'labs/pocket-ledger', date: '2026-12-14', tool: 'pnpm' };
const put = (name: string, text: string): void => writeFileSync(join(courseDir, 'captures', name), text);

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
  courseDir = mkdtempSync(join(TMP_ROOT, 'khóa học '));
  mkdirSync(join(courseDir, 'captures'));
  put('ok.txt', formatTranscript(meta, '✓ 12 test qua\n✗ 1 test hỏng\n'));
  put('xss.txt', formatTranscript({ ...meta, cmd: 'echo "<script>x</script>" & ls' }, '<img src=x onerror=alert(1)> & "q" \'s\'\n'));
  put('ansi.txt', formatTranscript(meta, '\u001b[31mđỏ\u001b[0m bình thường\n'));
  put('crlf.txt', '<!-- {"cmd":"x","cwd":".","date":"2026-12-14","tool":"x"} -->\r\ndòng 1\r\ndòng 2\r\n');
  put('backticks.txt', formatTranscript(meta, 'xem ```code``` này\n````\n'));
  put('khong-meta.txt', 'chỉ có output\n');
  put('rong.txt', formatTranscript(meta, ''));
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

const block = (path: string, note = ''): string => `::: terminal ${path}\n${note}:::\n`;

describe('terminal HTML', () => {
  it('shows a title bar with command and date, then a $ prompt line and the output', async () => {
    const html = await renderMarkdown(block('captures/ok.txt'), mkCtx());
    expect(html).toContain('<div class="terminal" role="group" aria-label="Terminal: pnpm check"');
    expect(html).toContain('<div class="terminal-bar">');
    expect(html).toContain('<span class="terminal-title">pnpm check</span>');
    expect(html).toContain('<time class="terminal-date" datetime="2026-12-14">14/12/2026</time>');
    expect(html).toContain('<pre class="terminal-body" tabindex="0"><code><span class="prompt">$ </span>pnpm check\n✓ 12 test qua\n✗ 1 test hỏng</code></pre>');
    expect(html).toContain('data-cwd="labs/pocket-ledger"');
  });

  it('escapes the command, the output and the quotes', async () => {
    const html = await renderMarkdown(block('captures/xss.txt'), mkCtx());
    expect(html).not.toMatch(/<script|<img/);
    expect(html).toContain('echo &quot;&lt;script&gt;x&lt;/script&gt;&quot; &amp; ls');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt; &amp; &quot;q&quot;');
  });

  it('removes ANSI escape codes that are still in the file', async () => {
    const html = await renderMarkdown(block('captures/ansi.txt'), mkCtx());
    expect(html).toContain('đỏ bình thường');
    expect(html).not.toContain('\u001b');
    expect(html).not.toContain('[31m');
  });

  it('reads CRLF files as LF', async () => {
    const html = await renderMarkdown(block('captures/crlf.txt'), mkCtx());
    expect(html).toContain('x\ndòng 1\ndòng 2</code>');
    expect(html).not.toContain('\r');
  });

  it('renders an empty output as just the prompt line', async () => {
    const html = await renderMarkdown(block('captures/rong.txt'), mkCtx());
    expect(html).toContain('<span class="prompt">$ </span>pnpm check</code>');
  });

  it('renders the annotation as Markdown after the terminal', async () => {
    const html = await renderMarkdown(block('captures/ok.txt', 'Dòng **cuối** báo 1 lỗi.\n'), mkCtx());
    const after = html.slice(html.indexOf('</pre>'));
    expect(after).toContain('<div class="terminal-note">');
    expect(after).toContain('<strong>cuối</strong>');
    expect(html).not.toContain('terminal-note"></div>');
  });

  it('has no note element without an annotation', async () => {
    expect(await renderMarkdown(block('captures/ok.txt'), mkCtx())).not.toContain('terminal-note');
  });

  it('needs no widget script', async () => {
    const ctx = mkCtx();
    await renderMarkdown(block('captures/ok.txt'), ctx);
    expect(ctx.widgets.size).toBe(0);
  });
});

describe('terminal errors', () => {
  it('names file:line and the missing capture file', async () => {
    await expect(renderMarkdown('Đoạn.\n\n' + block('captures/khong-co.txt'), mkCtx())).rejects.toThrow(
      /lessons\/01-a\.md:7: .*khong-co\.txt.*pnpm capture/,
    );
  });
  it('names file:line and the broken meta', async () => {
    await expect(renderMarkdown(block('captures/khong-meta.txt'), mkCtx())).rejects.toThrow(
      /lessons\/01-a\.md:5: .*dòng đầu/,
    );
  });
  it('needs a path', async () => {
    await expect(renderMarkdown('::: terminal\n:::\n', mkCtx())).rejects.toThrow(/01-a\.md:5: .*terminal.*đường dẫn/);
  });
  it('refuses a path outside the course folder', async () => {
    await expect(renderMarkdown(block('../../x.txt'), mkCtx())).rejects.toThrow(/ngoài thư mục khóa/);
  });
  it('only accepts a .txt under captures/', async () => {
    await expect(renderMarkdown(block('diagrams/x.svg'), mkCtx())).rejects.toThrow(/captures\/<tên>\.txt/);
  });
});

describe('terminal Markdown export', () => {
  it('is a console block: $ command, then the output', () => {
    const md = exportMarkdown(block('captures/ok.txt'), mkCtx()).trim();
    expect(md).toBe('```console\n$ pnpm check\n✓ 12 test qua\n✗ 1 test hỏng\n```');
  });
  it('uses a longer fence when the output contains backticks', () => {
    const md = exportMarkdown(block('captures/backticks.txt'), mkCtx()).trim();
    expect(md.startsWith('`````console\n')).toBe(true);
    expect(md.endsWith('\n`````')).toBe(true);
  });
  it('puts the annotation after the block', () => {
    const md = exportMarkdown(block('captures/ok.txt', 'Một dòng ghi chú.\n'), mkCtx()).trim();
    expect(md).toMatch(/```\n\nMột dòng ghi chú\.$/);
  });
  it('reports the same errors as the HTML build', () => {
    expect(() => exportMarkdown(block('captures/khong-co.txt'), mkCtx())).toThrow(/01-a\.md:5: .*khong-co/);
  });
});
