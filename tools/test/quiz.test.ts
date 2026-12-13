import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Course } from '../src/build/course.js';
import { exportMarkdown } from '../src/build/export-md.js';
import { renderMarkdown, type RenderContext } from '../src/build/markdown.js';
import { bundleWidgets } from '../src/build/bundle.js';
import { QuizError, parseQuiz } from '../src/build/quiz.js';
import { buildSite } from '../src/build/site.js';

const here = dirname(fileURLToPath(import.meta.url));
const FIXTURE = join(here, 'fixtures', 'site-quiz');
const TMP_ROOT = join(here, '.tmp-quiz');
let outDir: string;
const read = (rel: string): string => readFileSync(join(outDir, rel), 'utf8');

const opt = (text: string, extra = ''): string => `      - text: ${text}\n        explain: Vì ${text}.\n${extra}`;
const q = (id: string, opts: string, extra = ''): string =>
  `  - id: ${id}\n    prompt: Câu ${id}?\n${extra}    options:\n${opts}`;
const quiz = (...qs: string[]): string => `title: T\npassPercent: 70\nquestions:\n${qs.join('')}`;
const good3 = opt('a', '        correct: true\n') + opt('b') + opt('c');

beforeAll(async () => {
  mkdirSync(TMP_ROOT, { recursive: true });
  outDir = join(mkdtempSync(join(TMP_ROOT, 'khóa quiz ')), 'đầu ra');
  await buildSite({ siteDir: FIXTURE, outDir });
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

describe('parseQuiz', () => {
  it('parses a valid quiz', () => {
    const r = parseQuiz(quiz(q('q1', good3)));
    expect(r.title).toBe('T');
    expect(r.passPercent).toBe(70);
    expect(r.questions[0]!.options.map((o) => o.correct)).toEqual([true, false, false]);
  });
  it('rejects fewer than 3 options', () => {
    expect(() => parseQuiz(quiz(q('q1', opt('a', '        correct: true\n') + opt('b'))))).toThrow(QuizError);
  });
  it('rejects an option without explain', () => {
    const bad = opt('a', '        correct: true\n') + opt('b') + '      - text: c\n';
    expect(() => parseQuiz(quiz(q('q1', bad)))).toThrow(/explain/);
  });
  it('rejects no correct answer', () => {
    expect(() => parseQuiz(quiz(q('q1', opt('a') + opt('b') + opt('c'))))).toThrow(/đáp án đúng/);
  });
  it('rejects several correct answers without multi', () => {
    const two = opt('a', '        correct: true\n') + opt('b', '        correct: true\n') + opt('c');
    expect(() => parseQuiz(quiz(q('q1', two)))).toThrow(/multi/);
    expect(() => parseQuiz(quiz(q('q1', two, '    multi: true\n')))).not.toThrow();
  });
  it('rejects duplicate ids and names the file', () => {
    expect(() => parseQuiz(quiz(q('q1', good3), q('q1', good3)), 'khoa/quiz.yaml')).toThrow(/khoa\/quiz\.yaml.*q1/);
  });
  it('rejects bad yaml with QuizError', () => {
    expect(() => parseQuiz('title: [oops')).toThrow(QuizError);
  });
});

describe('accessibility markup', () => {
  it('groups options with fieldset/legend, hints multi, pre-renders live regions', () => {
    const h = read('98-quiz/quiz.html');
    expect(h.match(/<fieldset class="quiz-question"/g)!.length).toBe(2);
    expect(h).toContain('<legend class="quiz-prompt">Một đáp án đúng?</legend>');
    expect(h).toContain('<legend class="quiz-prompt">Nhiều đáp án đúng? <span class="quiz-hint">(Chọn tất cả đáp án đúng)</span></legend>');
    expect(h.match(/\(Chọn tất cả đáp án đúng\)/g)!.length).toBe(1);
    expect(h.match(/<div class="quiz-feedback" aria-live="polite"><\/div>/g)!.length).toBe(2);
    expect(h).toContain('<div class="quiz-result" aria-live="polite"></div>');
  });
});

describe('quiz page', () => {
  it('is built with embedded JSON, no-JS details and quiz.js', () => {
    const h = read('98-quiz/quiz.html');
    expect(h).toContain('<div class="quiz" data-quiz');
    expect(h).toMatch(/<script type="application\/json">\{/);
    expect(h).toContain('<details><summary>Đáp án</summary>');
    expect(h).toContain('Giải thích A.');
    expect(h).toContain('Giải thích C.');
    expect(h).toContain('<script src="../assets/js/quiz.js" defer></script>');
    expect(h).toContain('type="radio"');
    expect(h).toContain('type="checkbox"');
    expect(h).not.toContain('href="/');
  });
  it('escapes < in JSON so </script cannot break out', () => {
    const h = read('98-quiz/quiz.html');
    const m = /<script type="application\/json">([\s\S]*?)<\/script>/.exec(h)!;
    const data = JSON.parse(m[1]!);
    expect(data.questions[0].options[2].text).toBe('C sai </script>');
    expect(m[1]).not.toContain('<');
  });
  it('links from course page, sidebar and the last lesson', () => {
    expect(read('98-quiz/index.html')).toContain('href="quiz.html"');
    expect(read('98-quiz/index.html')).toContain('Bài kiểm tra cuối khóa');
    const last = read('98-quiz/02-hai.html');
    expect(last).toMatch(/class="page-nav-next"[^>]*href="quiz\.html"/);
    expect(last).toContain('Bài kiểm tra cuối khóa');
    expect(read('98-quiz/quiz.html')).toContain('aria-current="page"');
    expect(read('98-quiz/quiz.html')).toMatch(/class="page-nav-prev"[^>]*href="02-hai\.html"/);
  });
});

describe('course page and escaping (Task 3 gaps)', () => {
  it('escapes ", < and & in titles and descriptions', () => {
    for (const p of ['index.html', '98-quiz/index.html', '98-quiz/01-mot.html']) {
      const h = read(p);
      expect(h).not.toContain('<quiz>');
      expect(h).not.toContain('<thẻ>');
    }
    const c = read('98-quiz/index.html');
    expect(c).toContain('Khóa &quot;có&quot; &lt;quiz&gt; &amp; kiểm tra');
    expect(c).toContain('Mô tả có &quot;ngoặc&quot; và &lt;thẻ&gt; &amp; ký hiệu.');
    expect(read('index.html')).toContain('Khóa &quot;có&quot; &lt;quiz&gt; &amp; kiểm tra');
  });
  it('renders prerequisites on the course page', () => {
    const c = read('98-quiz/index.html');
    expect(c).toContain('Điều kiện tiên quyết');
    expect(c).toContain('99-khong-co');
  });
});

describe('quickcheck', () => {
  const course = { slug: 'c', dir: here, lessons: [] } as unknown as Course;
  const mk = (): RenderContext => ({
    course, pageFile: join(TMP_ROOT, 'o', 'c', 'l.html'), outDir: join(TMP_ROOT, 'o'), widgets: new Set(), mdExport: false,
  });
  const body = `- id: a\n  prompt: Hỏi?\n  options:\n    - {text: x, correct: true, explain: ex}\n    - {text: y, explain: ey}\n    - {text: z, explain: ez}\n`;

  it('renders the shared quiz markup and registers the widget', async () => {
    const ctx = mk();
    const h = await renderMarkdown(`::: quickcheck\n${body}:::\n`, ctx);
    expect(h).toContain('class="quiz"');
    expect(h).toContain('data-quiz');
    expect(h).toContain('<details><summary>Đáp án</summary>');
    expect(ctx.widgets.has('quiz')).toBe(true);
  });
  it('validates with the parseQuiz rules and names the file', async () => {
    const bad = body.replace(', correct: true', '');
    await expect(renderMarkdown(`::: quickcheck\n${bad}:::\n`, mk())).rejects.toThrow(/l\.html.*đáp án đúng/);
  });
  it('exports numbered questions with details answers', () => {
    const md = exportMarkdown(`::: quickcheck\n${body}:::\n`, { ...mk(), mdExport: true });
    expect(md).toContain('1. Hỏi?');
    expect(md).toContain('   - x');
    expect(md).toContain('<details><summary>Đáp án</summary>');
    expect(md).toContain('ey');
    expect(md).toContain('</details>');
    expect(md).not.toContain(':::');
  });
});

describe('bundleWidgets', () => {
  it('bundles every top-level entry as a classic IIFE without modules', async () => {
    const out = join(dirname(outDir), 'bundle');
    const files = await bundleWidgets(out);
    expect(files).toContain('assets/js/quiz.js');
    const js = readFileSync(join(out, 'assets/js/quiz.js'), 'utf8');
    expect(existsSync(join(out, 'assets/js/quiz.js.map'))).toBe(false);
    expect(js).not.toMatch(/^\s*(import|export)\s/m);
    expect(js).toContain('data-mounted');
  });
});
