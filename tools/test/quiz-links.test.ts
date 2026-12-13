import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildSite } from '../src/build/site.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-quiz-links');
let site: string;
let n = 0;

const lesson = (title: string): string =>
  `---\ntitle: ${title}\nminutes: 3\nverified: 2026-12-13\n---\n\nNội dung.\n`;
const quiz = (prompt: string, explain: string): string =>
  [
    'title: Kiểm tra',
    'questions:',
    '  - id: q1',
    `    prompt: ${JSON.stringify(prompt)}`,
    '    options:',
    '      - text: "A"',
    '        correct: true',
    `        explain: ${JSON.stringify(explain)}`,
    '      - { text: "B", explain: "Sai. Vì B." }',
    '      - { text: "C", explain: "Sai. Vì C." }',
    '',
  ].join('\n');

beforeAll(() => {
  mkdirSync(TMP_ROOT, { recursive: true });
  site = mkdtempSync(join(TMP_ROOT, 'site '));
  const c = join(site, 'courses', '01-q');
  mkdirSync(join(c, 'lessons'), { recursive: true });
  writeFileSync(join(c, 'course.md'), '---\ntitle: Q\ndescription: d\norder: 1\n---\n');
  writeFileSync(join(c, 'lessons', '01-mot.md'), lesson('Một'));
  writeFileSync(join(c, 'lessons', '02-hai.md'), lesson('Hai'));
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

async function build(q: string): Promise<string> {
  writeFileSync(join(site, 'courses', '01-q', 'quiz.yaml'), q);
  const out = join(TMP_ROOT, `out ${++n}`);
  await buildSite({ siteDir: site, outDir: out });
  return readFileSync(join(out, '01-q', 'quiz.html'), 'utf8');
}

describe('quiz.yaml links', () => {
  it('resolves a relative link to a lesson to the built page, relative to the quiz page', async () => {
    const html = await build(quiz('Xem [bài hai](lessons/02-hai.md#muc) trước.', 'Đúng. Xem [bài một](lessons/01-mot.md).'));
    expect(html).toContain('<a href="02-hai.html#muc">bài hai</a>');
    expect(html).toContain('<a href="01-mot.html">bài một</a>');
    // (the JSON payload for the widget keeps the raw text; the markup the reader sees does not)
    const shown = html.replace(/<script[\s\S]*?<\/script>/g, '');
    expect(shown).not.toContain('.md)');
    expect(shown).not.toContain('href="lessons/');
  });

  it('leaves external links and code spans alone', async () => {
    const html = await build(quiz('Mở [Anthropic](https://www.anthropic.com) và gõ `[x](y.md)`.', 'Đúng. Vì A.'));
    expect(html).toContain('<a href="https://www.anthropic.com">Anthropic</a>');
    expect(html).toContain('<code>[x](y.md)</code>');
  });

  it('fails the build on a broken link, naming quiz.yaml', async () => {
    await expect(build(quiz('Xem [đâu](lessons/khong-co.md).', 'Đúng. Vì A.'))).rejects.toThrow(/quiz\.yaml.*khong-co\.md/);
  });

  it('still escapes raw HTML in quiz text', async () => {
    const html = await build(quiz('Gõ <b>đậm</b>?', 'Đúng. Vì A.'));
    expect(html).toContain('&lt;b&gt;');
    expect(html).not.toContain('<b>đậm</b>');
  });
});
