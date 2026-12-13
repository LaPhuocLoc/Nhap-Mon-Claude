import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { buildAgyPrompt } from '../src/write/agy.js';
import { MergeError, findPlaceholders, mergeDraft, parseBlocks } from '../src/write/blocks.js';
import { runWrite } from '../src/write/cli.js';

const BLOCKS_MD = `<!-- BLOCK:w-one -->
::: widget one
nội dung một
:::
<!-- /BLOCK -->

<!-- BLOCK:code-two -->
\`\`\`py
print(1)
\`\`\`
<!-- /BLOCK -->
`;
const blocks = parseBlocks(BLOCKS_MD);
const good = `## Mở đầu\nMình nói với bạn.\n\n{{BLOCK:w-one}}\n\n## Hai\nChữ.\n{{BLOCK:code-two}}\n`;

const err = (fn: () => unknown): MergeError => {
  try { fn(); } catch (e) { return e as MergeError; }
  throw new Error('expected throw');
};

describe('blocks', () => {
  it('parseBlocks reads ids and content', () => {
    expect([...blocks.keys()]).toEqual(['w-one', 'code-two']);
    expect(blocks.get('w-one')).toBe('::: widget one\nnội dung một\n:::');
  });
  it('findPlaceholders', () => {
    expect(findPlaceholders(good)).toEqual(['w-one', 'code-two']);
  });
  it('merge succeeds and replaces placeholder lines', () => {
    const out = mergeDraft(good, blocks);
    expect(out).toContain('::: widget one\nnội dung một\n:::');
    expect(out).toContain('print(1)');
    expect(out).not.toContain('{{BLOCK');
  });
  it('missing id is named', () => {
    const e = err(() => mergeDraft('## A\nx\n{{BLOCK:w-one}}\n', blocks));
    expect(e).toBeInstanceOf(MergeError);
    expect(e.message).toContain('thiếu placeholder: code-two');
  });
  it('duplicate id errors', () => {
    const e = err(() => mergeDraft(good + '{{BLOCK:w-one}}\n', blocks));
    expect(e.message).toContain('lặp 2 lần: w-one');
  });
  it('unknown placeholder errors', () => {
    const e = err(() => mergeDraft(good + '{{BLOCK:ghost}}\n', blocks));
    expect(e.message).toContain('placeholder lạ');
    expect(e.message).toContain('ghost');
  });
  it('lists every problem', () => {
    const e = err(() => mergeDraft('{{BLOCK:x}}\n{{BLOCK:w-one}}\n{{BLOCK:w-one}}', blocks));
    expect(e.problems).toHaveLength(3);
  });
  it('agy editing inside a block has no effect (block from blocks.md)', () => {
    const out = mergeDraft(good.replace('{{BLOCK:w-one}}', '{{BLOCK:w-one}}\nNội dung đã bị sửa'), blocks);
    expect(out).toContain('nội dung một');
  });
  it('placeholder inline in a sentence errors', () => {
    const e = err(() => mergeDraft('Xem {{BLOCK:w-one}} nhé\n{{BLOCK:code-two}}', blocks));
    expect(e.message).toContain('w-one');
  });
});

describe('block fidelity and malformed placeholders', () => {
  const tricky = '```txt\nline  \n\n\n\nafter two blanks   \n```\n\n\n| a | b |\n|---|---|';
  const bm = parseBlocks(`<!-- BLOCK:t -->\n${tricky}\n<!-- /BLOCK -->\n`);
  it('block content is byte-identical after merge', () => {
    expect(bm.get('t')).toBe(tricky);
    const out = mergeDraft('## A\n\n\n\ntext\n\n{{BLOCK:t}}\n\n\n\nend\n', bm);
    expect(out.includes(tricky)).toBe(true);
    expect(out).not.toMatch(/text\n\n\n/);
  });
  const one = parseBlocks('<!-- BLOCK:x -->\nX\n<!-- /BLOCK -->');
  it.each([
    ['spaced', '{{ BLOCK:x }}'],
    ['lowercase', '{{block:x}}'],
    ['uppercase id', '{{BLOCK:X}}'],
  ])('malformed placeholder (%s) fails loudly', (_n, ph) => {
    const e = err(() => mergeDraft(`## A\n${ph}\n`, one));
    expect(e).toBeInstanceOf(MergeError);
    expect(e.message).toContain('x');
    if (!ph.includes('X')) expect(e.message).toContain(`placeholder bị sửa dạng: ${ph}`);
  });
  it('backticked placeholder fails loudly', () => {
    const e = err(() => mergeDraft('## A\n`{{BLOCK:x}}`\n', one));
    expect(e.message).toContain('không nằm riêng một dòng: x');
  });
  it('names the draft file and the lines of each problem', () => {
    const e = err(() => mergeDraft('## A\n{{BLOCK:x}}\n\nVăn.\n{{BLOCK:x}}\n{{ BLOCK:y }}\n', one, 'courses/c/_work/01-a/draft.md'));
    expect(e.problems).toContain('courses/c/_work/01-a/draft.md:2, 5: placeholder bị lặp 2 lần: x');
    expect(e.problems).toContain('courses/c/_work/01-a/draft.md:6: placeholder bị sửa dạng: {{ BLOCK:y }}');
    const missing = err(() => mergeDraft('## A\n', one, 'courses/c/_work/01-a/draft.md'));
    expect(missing.problems).toEqual(['courses/c/_work/01-a/draft.md: thiếu placeholder: x']);
    expect(err(() => parseBlocks('x\n<!-- BLOCK:a -->\nA\n', 'courses/c/_work/01-a/blocks.md')).message).toContain(
      'courses/c/_work/01-a/blocks.md:2: block "a" không có <!-- /BLOCK -->',
    );
  });
  it('parseBlocks rejects unclosed / stray / nested markers naming the id', () => {
    expect(err(() => parseBlocks('<!-- BLOCK:a -->\nA\n')).message).toContain('"a"');
    expect(err(() => parseBlocks('<!-- BLOCK:a -->\nA\n<!-- BLOCK:b -->\nB\n<!-- /BLOCK -->')).message).toContain('"a"');
    expect(err(() => parseBlocks('A\n<!-- /BLOCK -->')).message).toContain('thừa');
  });
});

describe('sanitize (via mergeDraft)', () => {
  it('strips whole-answer markdown fence', () => {
    expect(mergeDraft('```markdown\n' + good + '```\n', blocks)).toContain('print(1)');
  });
  it('strips frontmatter, html comments and [F] markers', () => {
    const noisy = `---\ntitle: x\n---\n<!-- ghi chú -->\n## A\nCon số này [F1] [F2] đúng [F12].\n{{BLOCK:w-one}}\n{{BLOCK:code-two}}\n`;
    const out = mergeDraft(noisy, blocks);
    expect(out).not.toMatch(/\[F\d+\]|<!--|title: x/);
    expect(out).toContain('Con số này đúng.');
  });
  it('keeps code fences inside blocks intact', () => {
    expect(mergeDraft(good, blocks)).toContain('```py');
  });
});

describe('buildAgyPrompt', () => {
  const outline = '---\ntitle: T\nminutes: 1\n---\n## Mục\n- ý [F1]\n{{BLOCK:w-one}}\n';
  const p = buildAgyPrompt(outline, '[F1] dữ kiện', 'phong cách X');
  it('short rules, contains inputs, no frontmatter', () => {
    const rules = p.split('\n').filter((l) => /^\d+\. /.test(l));
    expect(rules.length).toBeLessThanOrEqual(8);
    expect(p.split('\n').length).toBeLessThanOrEqual(40);
    expect(p).toContain('phong cách X');
    expect(p).toContain('## Mục');
    expect(p).toContain('[F1] dữ kiện');
    expect(p).not.toContain('minutes: 1');
    expect(p).toContain('mình');
  });
});

describe('CLI logic', () => {
  const dirs: string[] = [];
  afterEach(() => { for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true }); });
  const mk = (lessons: string[]): string => {
    const site = mkdtempSync(join(tmpdir(), 'write-'));
    dirs.push(site);
    for (const l of lessons) {
      const w = join(site, 'courses', 'c', '_work', l);
      mkdirSync(w, { recursive: true });
      writeFileSync(join(w, 'outline.md'), `---\ntitle: "Bài ${l}"\nminutes: 5\nverified: 2026-12-13\n---\n## A\n{{BLOCK:w-one}}\n{{BLOCK:code-two}}\n`);
      writeFileSync(join(w, 'facts.md'), '[F1] x');
      writeFileSync(join(w, 'blocks.md'), BLOCKS_MD);
    }
    return site;
  };

  it('draft writes draft.md, refuses overwrite without force', async () => {
    const site = mk(['01-a']);
    let calls = 0;
    const run = async (): Promise<string> => { calls++; return good; };
    expect((await runWrite('draft', 'c', '01-a', { site, run }))[0]!.ok).toBe(true);
    const again = await runWrite('draft', 'c', '01-a', { site, run });
    expect(again[0]!.ok).toBe(false);
    expect(calls).toBe(1);
    expect((await runWrite('draft', 'c', '01-a', { site, run, force: true }))[0]!.ok).toBe(true);
    expect(calls).toBe(2);
  });

  it('draft fails loudly on runner error / empty output', async () => {
    const site = mk(['01-a', '02-b']);
    const run = async (): Promise<string> => { throw new Error('boom'); };
    const r = await runWrite('draft', 'c', '--all', { site, run });
    expect(r.every((x) => !x.ok && x.message === 'boom')).toBe(true);
    const r2 = await runWrite('draft', 'c', '01-a', { site, run: async () => '  ' });
    expect(r2[0]!.ok).toBe(false);
  });

  it('--all drafts with at most 3 concurrent calls', async () => {
    const site = mk(['01', '02', '03', '04', '05']);
    let cur = 0, max = 0;
    const run = async (): Promise<string> => {
      cur++; max = Math.max(max, cur);
      await new Promise((r) => setTimeout(r, 15));
      cur--; return good;
    };
    const r = await runWrite('draft', 'c', '--all', { site, run });
    expect(r).toHaveLength(5);
    expect(max).toBe(3);
  });

  it('merge writes frontmatter + body without extra H1; reports failures per lesson', async () => {
    const site = mk(['01-a', '02-b']);
    writeFileSync(join(site, 'courses/c/_work/01-a/draft.md'), good);
    writeFileSync(join(site, 'courses/c/_work/02-b/draft.md'), '## A\n{{BLOCK:w-one}}\n');
    const r = await runWrite('merge', 'c', '--all', { site });
    expect(r.map((x) => x.ok)).toEqual([true, false]);
    expect(r[1]!.message).toContain('code-two');
    const out = readFileSync(join(site, 'courses/c/lessons/01-a.md'), 'utf8');
    expect(out.startsWith('---\ntitle: "Bài 01-a"\nminutes: 5\nverified: 2026-12-13\n---\n')).toBe(true);
    expect(out).not.toMatch(/^# /m);
    expect(out).toContain('print(1)');
    expect(existsSync(join(site, 'courses/c/lessons/02-b.md'))).toBe(false);
    expect(r[1]!.message).toContain('courses/c/_work/02-b/draft.md: thiếu placeholder: code-two');
  });

  it('merge refuses to overwrite an existing (possibly hand-edited) lesson unless --force', async () => {
    const site = mk(['01-a']);
    writeFileSync(join(site, 'courses/c/_work/01-a/draft.md'), good);
    const lessonFile = join(site, 'courses/c/lessons/01-a.md');
    expect((await runWrite('merge', 'c', '01-a', { site }))[0]!.ok).toBe(true);
    writeFileSync(lessonFile, 'đã biên tập tay\n');
    const again = await runWrite('merge', 'c', '01-a', { site });
    expect(again[0]!.ok).toBe(false);
    expect(again[0]!.message).toContain('lessons/01-a.md đã tồn tại (dùng --force để ghi đè)');
    expect(readFileSync(lessonFile, 'utf8')).toBe('đã biên tập tay\n');
    expect((await runWrite('merge', 'c', '01-a', { site, force: true }))[0]!.ok).toBe(true);
    expect(readFileSync(lessonFile, 'utf8')).toContain('print(1)');
  });
});
