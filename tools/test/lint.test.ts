import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { lintSite, type LintIssue } from '../src/lint/rules.js';

const here = dirname(fileURLToPath(import.meta.url));
const fx = (n: string): string => join(here, 'fixtures', 'lint', n);
const BAD = 'courses/01-bad/';
const has = (issues: LintIssue[], file: string, rule: string, line?: number): boolean =>
  issues.some((i) => i.file === BAD + file && i.rule === rule && (line === undefined || i.line === line));

describe('lintSite', () => {
  it('clean site has no issues (ignores _ files and _work)', () => {
    expect(lintSite(fx('ok'))).toEqual([]);
  });

  it('site without courses has no issues', () => {
    expect(lintSite(fx('empty'))).toEqual([]);
  });

  const bad = lintSite(fx('bad'));

  it('banned: lessons, svg, quiz; reports line numbers', () => {
    expect(has(bad, 'lessons/01-banned.md', 'banned', 7)).toBe(true);
    expect(bad.filter((i) => i.file === BAD + 'lessons/01-banned.md' && i.rule === 'banned')).toHaveLength(2);
    expect(has(bad, 'diagrams/a.svg', 'banned')).toBe(true);
  });

  it('model-id flags unknown ids only', () => {
    const m = bad.filter((i) => i.rule === 'model-id');
    expect(m.map((i) => i.file).sort()).toEqual([
      BAD + 'lessons/02-model.md',
      BAD + 'lessons/10-oldmodels.md',
      BAD + 'lessons/10-oldmodels.md',
      BAD + 'quiz.yaml',
    ]);
    expect(m.every((i) => !i.message.includes('sonnet-5-5'))).toBe(true);
  });

  it('model-id: only model-shaped ids; old-style and unknown versions are flagged', () => {
    const old = bad.filter((i) => i.file === BAD + 'lessons/10-oldmodels.md' && i.rule === 'model-id');
    expect(old.map((i) => i.message).join('|')).toMatch(/claude-sonnet-4-6/);
    expect(old.map((i) => i.message).join('|')).toMatch(/claude-3-5-sonnet-20241022/);
    // claude-code-action, claude-agent-sdk, @anthropic-ai/claude-code, claude-opus-5-5 pass
    expect(bad.filter((i) => i.file === BAD + 'lessons/09-notmodel.md')).toEqual([]);
  });

  it('quiz: parseQuiz errors are reported (option without explain)', () => {
    const q = bad.filter((i) => i.file === 'courses/02-quiz/quiz.yaml' && i.rule === 'quiz');
    expect(q).toHaveLength(1);
    expect(q[0]!.message).toMatch(/explain/);
  });

  it('glossary: whole word, case-insensitive, skips code', () => {
    const g = bad.filter((i) => i.file === BAD + 'lessons/03-glossary.md' && i.rule === 'glossary');
    expect(g.map((i) => i.line).sort()).toEqual([6, 6]);
    expect(g.some((i) => i.message.includes('file'))).toBe(true);
    expect(g.some((i) => i.message.includes('agent'))).toBe(true);
  });

  it('placeholder', () => expect(has(bad, 'lessons/04-placeholder.md', 'placeholder', 6)).toBe(true));

  it('links: broken link and image, not valid ones', () => {
    const l = bad.filter((i) => i.rule === 'links');
    expect(l).toHaveLength(2);
    expect(l.every((i) => i.file === BAD + 'lessons/05-links.md')).toBe(true);
  });

  it('widget-fallback', () => expect(has(bad, 'lessons/06-widget.md', 'widget-fallback', 6)).toBe(true));

  it('svg-ids: duplicate id across figures in one lesson', () => {
    expect(has(bad, 'lessons/07-svgids.md', 'svg-ids', 10)).toBe(true);
  });

  it('ascii-slug: bad lesson and svg file names', () => {
    expect(has(bad, 'lessons/Bad_Name.md', 'ascii-slug')).toBe(true);
    expect(has(bad, 'diagrams/Bad_Name.svg', 'ascii-slug')).toBe(true);
  });

  it('frontmatter', () => expect(has(bad, 'lessons/08-fm.md', 'frontmatter')).toBe(true));

  it('quickcheck: exactly one block per lesson, with 1–6 questions', () => {
    const q = (file: string) => bad.filter((i) => i.file === BAD + file && i.rule === 'quickcheck');
    expect(q('lessons/02-model.md').map((i) => i.message).join()).toMatch(/chưa có khối ::: quickcheck/);
    expect(q('lessons/11-qc-two.md')).toHaveLength(1);
    expect(q('lessons/11-qc-two.md')[0]!.message).toMatch(/2 khối/);
    expect(q('lessons/12-qc-many.md')).toHaveLength(1);
    expect(q('lessons/12-qc-many.md')[0]!).toMatchObject({ line: 8 });
    expect(q('lessons/12-qc-many.md')[0]!.message).toMatch(/7 câu; tối đa 6/);
    expect(q('lessons/09-notmodel.md')).toEqual([]);
  });

  it('quickcheck: every committed course lesson passes (R18: 1–6 questions)', () => {
    const real = lintSite(join(here, '..', '..', 'site')).filter((i) => i.rule === 'quickcheck');
    expect(real).toEqual([]);
  });

  it('svg: script, on* handlers, javascript:, foreignObject and a missing <title>', () => {
    const svg = bad.filter((i) => i.file === BAD + 'diagrams/c.svg' && i.rule === 'svg').map((i) => i.message);
    expect(svg.some((m) => m.includes('<script>'))).toBe(true);
    expect(svg.some((m) => m.includes('on…='))).toBe(true);
    expect(svg.some((m) => m.includes('javascript:'))).toBe(true);
    expect(svg.some((m) => m.includes('<foreignObject>'))).toBe(true);
    expect(svg.some((m) => m.includes('<title>'))).toBe(true);
    expect(has(bad, 'diagrams/c.svg', 'svg', 2)).toBe(true); // <script> line
  });

  it('glossary also covers the course.md body (it is shown on the course page)', () => {
    expect(has(bad, 'course.md', 'glossary', 6)).toBe(true);
  });

  it('every issue has the LintIssue shape', () => {
    for (const i of bad) {
      expect(typeof i.file).toBe('string');
      expect(i.line).toBeGreaterThan(0);
      expect(i.message).not.toBe('');
    }
  });
});
