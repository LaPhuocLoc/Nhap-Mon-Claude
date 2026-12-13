import { join } from 'node:path';
import MarkdownIt from 'markdown-it';
import YAML from 'yaml';
import { relPath } from '../paths.js';
import type { Course } from './course.js';
import { escapeHtml, renderPage } from './layout.js';
import { explainParts, leadVerdict } from './quiz-format.js';

export type QuizOption = { text: string; correct: boolean; explain: string };
export type QuizQuestion = { id: string; prompt: string; options: QuizOption[]; multi?: boolean };
export type Quiz = { title: string; passPercent: number; questions: QuizQuestion[] };

export class QuizError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'QuizError';
  }
}

export const QUIZ_LINK_TEXT = 'Bài kiểm tra cuối khóa';
const DEFAULT_PASS_PERCENT = 70;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** Validates a list of questions (shared by quiz.yaml and `::: quickcheck`). `where` names the file. */
export function parseQuestions(raw: unknown, where: string): QuizQuestion[] {
  if (!Array.isArray(raw) || raw.length === 0) throw new QuizError(`${where}: cần một danh sách câu hỏi không rỗng`);
  const seen = new Set<string>();
  return raw.map((rq, qi) => {
    const at = `${where}: câu #${qi + 1}`;
    if (!isObj(rq)) throw new QuizError(`${at} không phải một mục có id, prompt, options`);
    if (!str(rq.id)) throw new QuizError(`${at} thiếu "id"`);
    const id = rq.id.trim();
    const label = `${where}: câu "${id}"`;
    if (seen.has(id)) throw new QuizError(`${label} bị trùng id`);
    seen.add(id);
    if (!str(rq.prompt)) throw new QuizError(`${label} thiếu "prompt"`);
    if (!Array.isArray(rq.options) || rq.options.length < 3) {
      throw new QuizError(`${label} cần ít nhất 3 lựa chọn (hiện có ${Array.isArray(rq.options) ? rq.options.length : 0})`);
    }
    const options = rq.options.map((ro, oi): QuizOption => {
      if (!isObj(ro) || !str(ro.text)) throw new QuizError(`${label}: lựa chọn #${oi + 1} thiếu "text"`);
      if (!str(ro.explain)) throw new QuizError(`${label}: lựa chọn #${oi + 1} thiếu "explain"`);
      if (ro.correct !== undefined && typeof ro.correct !== 'boolean') {
        throw new QuizError(`${label}: lựa chọn #${oi + 1} có "correct" không phải true/false`);
      }
      const correct = ro.correct === true;
      const lead = leadVerdict(ro.explain);
      if (lead && (lead === 'correct') !== correct) {
        throw new QuizError(
          `${label}: lựa chọn #${oi + 1} ${correct ? 'đúng' : 'sai'} nhưng giải thích lại mở đầu bằng "${ro.explain.trim().split(/[.:!,]/)[0]}"`,
        );
      }
      return { text: ro.text.trim(), correct, explain: ro.explain.trim() };
    });
    const nCorrect = options.filter((o) => o.correct).length;
    if (nCorrect === 0) throw new QuizError(`${label} không có đáp án đúng`);
    if (rq.multi !== undefined && typeof rq.multi !== 'boolean') throw new QuizError(`${label}: "multi" phải là true/false`);
    if (nCorrect > 1 && rq.multi !== true) {
      throw new QuizError(`${label} có ${nCorrect} đáp án đúng nhưng chưa đặt multi: true`);
    }
    const q: QuizQuestion = { id, prompt: rq.prompt.trim(), options };
    if (rq.multi === true) q.multi = true;
    return q;
  });
}

export function parseYamlQuestions(yamlText: string, where: string): QuizQuestion[] {
  let raw: unknown;
  try {
    raw = YAML.parse(yamlText, { schema: 'core' });
  } catch (err) {
    throw new QuizError(`${where}: YAML không đọc được: ${(err as Error).message}`);
  }
  return parseQuestions(raw, where);
}

/** `file` is only used in error messages. */
export function parseQuiz(yamlText: string, file = 'quiz.yaml'): Quiz {
  let raw: unknown;
  try {
    raw = YAML.parse(yamlText, { schema: 'core' });
  } catch (err) {
    throw new QuizError(`${file}: YAML không đọc được: ${(err as Error).message}`);
  }
  if (!isObj(raw)) throw new QuizError(`${file}: cần một mapping có title, passPercent, questions`);
  const title = raw.title === undefined ? QUIZ_LINK_TEXT : raw.title;
  if (!str(title)) throw new QuizError(`${file}: "title" phải là chuỗi không rỗng`);
  const pass = raw.passPercent === undefined ? DEFAULT_PASS_PERCENT : raw.passPercent;
  if (typeof pass !== 'number' || !(pass > 0 && pass <= 100)) {
    throw new QuizError(`${file}: "passPercent" phải là số trong (0, 100]`);
  }
  return { title: title.trim(), passPercent: pass, questions: parseQuestions(raw.questions, file) };
}

// ---------- rendering (shared by quiz page and ::: quickcheck) ----------

const jsonForScript = (v: unknown): string => JSON.stringify(v).replace(/</g, '\\u003c');

/** Markdown → inline HTML for prompts, option texts and explanations (code spans, emphasis, links). */
export type InlineRenderer = (markdown: string) => string;

const plainMd = new MarkdownIt({ html: false, linkify: false, typographer: false });
/** Inline renderer for quiz.yaml (no page context): raw HTML stays escaped. */
export const plainInline: InlineRenderer = (s) => plainMd.renderInline(s);

/** "Đáp án đúng" line(s): one answer inline, several as a list. Option texts are never joined by punctuation. */
function correctSummary(q: QuizQuestion, inline: InlineRenderer): string {
  const correct = q.options.filter((o) => o.correct);
  if (correct.length === 1) return `<p>Đáp án đúng: ${inline(correct[0]!.text)}</p>`;
  return `<p>Các đáp án đúng:</p>\n<ul>\n${correct.map((o) => `<li>${inline(o.text)}</li>`).join('\n')}\n</ul>`;
}

/**
 * Quiz markup. Without JS it is a readable form: every question, its options
 * and a <details> with the correct answer and each option's explanation
 * (`dl.quiz-answers`: option text in <dt>, verdict + explanation in <dd data-option>).
 * quiz.js hides the details and shows the same <dd> content under each option.
 * `uid` keeps radio-group names unique when a page holds several quizzes.
 */
export function renderQuizBlock(
  data: Quiz,
  uid: string,
  variant: 'page' | 'quickcheck' = 'page',
  inline: InlineRenderer = plainInline,
): string {
  const questions = data.questions
    .map((q) => {
      const type = q.multi ? 'checkbox' : 'radio';
      const name = `${uid}-${q.id}`;
      const options = q.options
        .map(
          (o, i) =>
            `<li><label class="quiz-option"><input type="${type}" name="${escapeHtml(name)}" value="${i}"> <span>${inline(o.text)}</span></label></li>`,
        )
        .join('\n');
      const answers = q.options
        .map((o, i) => {
          const { verdict, text } = explainParts(o);
          const cls = o.correct ? 'is-correct' : 'is-incorrect';
          return `<dt>${inline(o.text)}</dt>\n<dd data-option="${i}"><strong class="quiz-verdict ${cls}">${escapeHtml(verdict)}</strong>${text ? ` ${inline(text)}` : ''}</dd>`;
        })
        .join('\n');
      const hint = q.multi ? ' <span class="quiz-hint">(Chọn tất cả đáp án đúng)</span>' : '';
      return `<fieldset class="quiz-question" data-question="${escapeHtml(q.id)}">
<legend class="quiz-prompt">${inline(q.prompt)}${hint}</legend>
<ul class="quiz-options">
${options}
</ul>
<details><summary>Đáp án</summary>
${correctSummary(q, inline)}
<dl class="quiz-answers">
${answers}
</dl>
</details>
<div class="quiz-feedback" aria-live="polite"></div>
</fieldset>`;
    })
    .join('\n');
  const payload = { ...data, variant };
  return `<div class="quiz" data-quiz data-variant="${variant}">
<script type="application/json">${jsonForScript(payload)}</script>
${questions}
<div class="quiz-result" aria-live="polite"></div>
</div>
`;
}

/**
 * The same questions as GitHub-friendly Markdown: options, then a <details> with the correct
 * answer and, under each option, its verdict and explanation. Markdown in the texts is kept.
 */
export function quizToMarkdown(questions: QuizQuestion[]): string[] {
  const out: string[] = [];
  questions.forEach((q, i) => {
    if (i > 0) out.push('');
    out.push(`${i + 1}. ${q.prompt}`);
    for (const o of q.options) out.push(`   - ${o.text}`);
    out.push('', '   <details><summary>Đáp án</summary>', '');
    const correct = q.options.filter((o) => o.correct);
    if (correct.length === 1) out.push(`   Đáp án đúng: ${correct[0]!.text}`, '');
    else out.push('   Các đáp án đúng:', '', ...correct.map((o) => `   - ${o.text}`), '');
    for (const o of q.options) {
      const { verdict, text } = explainParts(o);
      out.push(`   - ${o.text}`, `     - **${verdict}**${text ? ` ${text}` : ''}`);
    }
    out.push('', '   </details>');
  });
  return out;
}

/** Builds `<course>/quiz.html`. The last lesson (if any) is the "Bài trước" link. */
export function renderQuizPage(
  course: Course,
  quiz: Quiz,
  pageFile: string,
  outDir: string,
  inline: InlineRenderer = plainInline,
  hasSetupGuide = false,
): string {
  const last = course.lessons[course.lessons.length - 1];
  return renderPage({
    title: quiz.title,
    course,
    isQuiz: true,
    bodyHtml: renderQuizBlock(quiz, 'quiz', 'page', inline),
    pageFile,
    outDir,
    prev: last
      ? { href: relPath(pageFile, join(outDir, course.slug, `${last.slug}.html`)), title: last.title }
      : undefined,
    toc: [],
    widgets: ['quiz'],
    hasSetupGuide,
  });
}
