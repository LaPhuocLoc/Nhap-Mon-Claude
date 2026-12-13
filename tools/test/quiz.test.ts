import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Course } from '../src/build/course.js';
import { exportMarkdown } from '../src/build/export-md.js';
import { createRenderContext, renderMarkdown, type RenderContext } from '../src/build/markdown.js';
import { bundleWidgets } from '../src/build/bundle.js';
import { QuizError, parseQuiz, renderQuizBlock } from '../src/build/quiz.js';
import { explainParts } from '../src/build/quiz-format.js';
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

const course = { slug: 'c', dir: here, lessons: [] } as unknown as Course;
const mk = (): RenderContext =>
  createRenderContext({
    course,
    sourceFile: join(here, 'lessons', 'l.md'),
    bodyLine: 6,
    siteDir: here,
    pageFile: join(TMP_ROOT, 'o', 'c', 'l.html'),
    outDir: join(TMP_ROOT, 'o'),
  });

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
  it('rejects an explanation whose own verdict contradicts the option', () => {
    const lying = opt('a', '        correct: true\n').replace('explain: Vì a.', 'explain: "Sai. Vì a."') + opt('b') + opt('c');
    expect(() => parseQuiz(quiz(q('q1', lying)))).toThrow(/lựa chọn #1 đúng nhưng giải thích lại mở đầu bằng "Sai"/);
  });
});

describe('answer formatting (no-JS HTML and Markdown share one formatter)', () => {
  const data = parseQuiz(
    [
      'questions:',
      '  - id: q1',
      '    prompt: "Đâu là câu hỏi?"',
      '    options:',
      '      - { text: "Chấm điểm rồi chọn.", correct: true, explain: "Đúng. Đây là cơ chế." }',
      '      - { text: "Có phải tra cứu?", explain: "Sai. Không tra cứu." }',
      '      - { text: "Chép câu có sẵn", explain: "Không có kho câu trả lời." }',
    ].join('\n'),
  );
  const html = renderQuizBlock(data, 't');

  it('keeps option text and explanation apart: no "..", "?." or doubled verdict', () => {
    const details = /<details>[\s\S]*<\/details>/.exec(html)![0];
    expect(details).not.toMatch(/\.\.|\?\./);
    expect(details).not.toMatch(/(Đúng|Sai)\.?<\/strong>:? ?(Đúng|Sai)\./);
    expect(details).toContain('<dt>Chấm điểm rồi chọn.</dt>');
    expect(details).toContain('<dd data-option="0"><strong class="quiz-verdict is-correct">Đúng.</strong> Đây là cơ chế.</dd>');
    expect(details).toContain('<dd data-option="1"><strong class="quiz-verdict is-incorrect">Sai.</strong> Không tra cứu.</dd>');
    // no verdict in the explanation: the label is added once
    expect(details).toContain('<dd data-option="2"><strong class="quiz-verdict is-incorrect">Sai.</strong> Không có kho câu trả lời.</dd>');
    expect(details).toContain('<p>Đáp án đúng: Chấm điểm rồi chọn.</p>');
  });

  it('exports the same answers to Markdown without gluing texts together', () => {
    const md = exportMarkdown(`::: quickcheck\n${[
      '- id: q1',
      '  prompt: "Đâu là câu hỏi?"',
      '  options:',
      '    - { text: "Chấm điểm rồi chọn.", correct: true, explain: "Đúng. Đây là cơ chế." }',
      '    - { text: "Có phải tra cứu?", explain: "Sai. Không tra cứu." }',
      '    - { text: "Chép câu có sẵn", explain: "Không có kho câu trả lời." }',
    ].join('\n')}\n:::`, mk());
    expect(md).not.toMatch(/\.\.|\?\./);
    expect(md).toContain('   - Chấm điểm rồi chọn.\n     - **Đúng.** Đây là cơ chế.');
    expect(md).toContain('   - Có phải tra cứu?\n     - **Sai.** Không tra cứu.');
    expect(md).toContain('   - Chép câu có sẵn\n     - **Sai.** Không có kho câu trả lời.');
    expect(md).not.toMatch(/Sai\.\*\* Sai\.|Đúng\.\*\* Đúng\./);
  });

  it('explainParts reuses the explanation\'s own verdict', () => {
    expect(explainParts({ correct: false, explain: 'Sai. Vì x.' })).toEqual({ verdict: 'Sai.', text: 'Vì x.' });
    expect(explainParts({ correct: true, explain: 'Vì x.' })).toEqual({ verdict: 'Đúng.', text: 'Vì x.' });
    expect(explainParts({ correct: false, explain: 'Sai lầm phổ biến.' })).toEqual({ verdict: 'Sai.', text: 'Sai lầm phổ biến.' });
  });

  it('lists several correct answers instead of joining them with "; "', () => {
    const multi = parseQuiz(quiz(q('m', opt('a.', '        correct: true\n') + opt('b.', '        correct: true\n') + opt('c'), '    multi: true\n')));
    const h = renderQuizBlock(multi, 'm');
    expect(h).toContain('<p>Các đáp án đúng:</p>\n<ul>\n<li>a.</li>\n<li>b.</li>\n</ul>');
    expect(h).not.toContain('.;');
  });
});

describe('inline Markdown in quiz texts', () => {
  const body = [
    '- id: a',
    '  prompt: "Chạy lệnh nào để *kiểm tra*?"',
    '  options:',
    '    - { text: "`pnpm check`", correct: true, explain: "Đúng. `pnpm check` chạy **toàn bộ** kiểm tra." }',
    '    - { text: "<b>pnpm x</b>", explain: "Sai. Không có lệnh này." }',
    '    - { text: "pnpm y", explain: "Sai. Xem [bài khác](https://example.com)." }',
  ].join('\n');
  it('renders code spans, emphasis and links in prompt, options and explanations; raw HTML stays text', async () => {
    const h = await renderMarkdown(`::: quickcheck\n${body}\n:::\n`, mk());
    expect(h).toContain('<legend class="quiz-prompt">Chạy lệnh nào để <em>kiểm tra</em>?</legend>');
    expect(h).toContain('<span><code>pnpm check</code></span>');
    expect(h).toContain('<code>pnpm check</code> chạy <strong>toàn bộ</strong> kiểm tra.');
    expect(h).toContain('<a href="https://example.com">bài khác</a>');
    expect(h).toContain('&lt;b&gt;pnpm x&lt;/b&gt;');
    expect(h).not.toContain('<b>');
  });
  it('keeps the Markdown in the Markdown export', () => {
    const md = exportMarkdown(`::: quickcheck\n${body}\n:::\n`, mk());
    expect(md).toContain('   - `pnpm check`');
    expect(md).toContain('**Đúng.** `pnpm check` chạy **toàn bộ** kiểm tra.');
  });
  it('renders inline Markdown on the quiz page too', () => {
    const page = renderQuizBlock(parseQuiz(`questions:\n${body.replace(/^/gm, '  ')}`), 'quiz');
    expect(page).toContain('<span><code>pnpm check</code></span>');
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
  const body = `- id: a\n  prompt: Hỏi?\n  options:\n    - {text: x, correct: true, explain: ex}\n    - {text: y, explain: ey}\n    - {text: z, explain: ez}\n`;

  it('renders the shared quiz markup and registers the widget', async () => {
    const ctx = mk();
    const h = await renderMarkdown(`::: quickcheck\n${body}:::\n`, ctx);
    expect(h).toContain('class="quiz"');
    expect(h).toContain('data-quiz');
    expect(h).toContain('<details><summary>Đáp án</summary>');
    expect(ctx.widgets.has('quiz')).toBe(true);
  });
  it('validates with the parseQuiz rules and names the source file and line', async () => {
    const bad = body.replace(', correct: true', '');
    await expect(renderMarkdown(`Mở đầu.\n\n::: quickcheck\n${bad}:::\n`, mk())).rejects.toThrow(/lessons\/l\.md:8: câu "a" không có đáp án đúng/);
  });
  it('exports numbered questions with details answers', () => {
    const md = exportMarkdown(`::: quickcheck\n${body}:::\n`, mk());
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
