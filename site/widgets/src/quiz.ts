// Quiz engine + mount. Bundled by tools/src/build/bundle.ts into assets/js/quiz.js (IIFE).
// Mount pattern (reuse for other widgets): on DOMContentLoaded, or immediately if the DOM is
// ready, find every root by selector, read config from its child <script type="application/json">,
// then set `data-mounted` on the root. Without JS the server-rendered markup stays readable.
import type { Quiz, QuizQuestion } from '../../../tools/src/build/quiz.js';
import { explainParts } from '../../../tools/src/build/quiz-format.js';
import { fail } from './lib/dom.js';

export type Graded = { correct: boolean; explanations: string[] };

/** Correct iff the picked set equals the set of correct options. `explanations` is index-aligned with options. */
export function gradeQuestion(q: QuizQuestion, picked: number[]): Graded {
  const want = q.options.flatMap((o, i) => (o.correct ? [i] : []));
  const got = [...new Set(picked)].sort((a, b) => a - b);
  const correct = want.length === got.length && want.every((v, i) => v === got[i]);
  return { correct, explanations: q.options.map((o) => o.explain) };
}

export function scoreQuiz(
  quiz: Pick<Quiz, 'questions' | 'passPercent'>,
  answers: number[][],
): { score: number; total: number; passed: boolean } {
  const total = quiz.questions.length;
  const score = quiz.questions.filter((q, i) => gradeQuestion(q, answers[i] ?? []).correct).length;
  return { score, total, passed: total > 0 && (score / total) * 100 >= quiz.passPercent };
}

type Data = Quiz & { variant?: 'page' | 'quickcheck' };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/**
 * Explanation under option `k`: a copy of the build's own `<dd data-option="k">` (verdict label
 * and explanation, inline Markdown already rendered), so the JS view says exactly what the no-JS
 * view says. Falls back to plain text when that markup is missing.
 */
function explainBox(block: HTMLElement, k: number, correct: boolean, explain: string): HTMLElement {
  const box = el('div', 'quiz-explain');
  const dd = block.querySelector(`.quiz-answers dd[data-option="${k}"]`);
  if (dd) {
    box.append(...[...dd.childNodes].map((n) => n.cloneNode(true)));
    return box;
  }
  const { verdict, text } = explainParts({ correct, explain });
  box.append(el('span', `quiz-verdict ${correct ? 'is-correct' : 'is-incorrect'}`, verdict), text ? ` ${text}` : '');
  return box;
}

export function mountQuiz(root: HTMLElement): void {
  if (root.hasAttribute('data-mounted')) return;
  const script = root.querySelector('script[type="application/json"]');
  if (!script) return;
  let data: Data;
  try {
    data = JSON.parse(script.textContent ?? '') as Data;
  } catch {
    return; // leave the no-JS view in place
  }
  const showScore = data.variant !== 'quickcheck';
  const blocks = [...root.querySelectorAll<HTMLElement>('.quiz-question')];
  const checked: boolean[] = blocks.map(() => false);
  let result = root.querySelector<HTMLElement>('.quiz-result');
  if (!result) {
    result = el('div', 'quiz-result');
    result.setAttribute('aria-live', 'polite');
    root.append(result);
  }
  let score: HTMLElement | undefined;
  let retry: HTMLButtonElement | undefined;

  const picked = (i: number): number[] =>
    [...blocks[i]!.querySelectorAll<HTMLInputElement>('input')].flatMap((inp, k) => (inp.checked ? [k] : []));

  const finish = (): void => {
    if (checked.some((c) => !c)) return;
    if (showScore) {
      const r = scoreQuiz(data, blocks.map((_, i) => picked(i)));
      score = el('div', `quiz-score ${r.passed ? 'is-passed' : 'is-failed'}`);
      const pct = Math.round((r.score / Math.max(r.total, 1)) * 100);
      score.textContent = `Điểm của bạn: ${r.score}/${r.total} (${pct}%). ${
        r.passed ? 'Đạt' : 'Chưa đạt — xem lại các bài liên quan'
      }`;
      result!.append(score); // announced by the live region; focus stays on the question
    }
    retry = el('button', 'btn', 'Làm lại');
    retry.type = 'button';
    retry.addEventListener('click', reset);
    const bar = el('div', 'quiz-actions');
    bar.append(retry);
    root.append(bar);
    root.dataset.done = '';
  };

  function reset(): void {
    score?.remove();
    result!.textContent = '';
    retry?.parentElement?.remove();
    score = undefined;
    retry = undefined;
    delete root.dataset.done;
    blocks.forEach((b, i) => {
      checked[i] = false;
      b.querySelectorAll('.quiz-explain').forEach((n) => n.remove());
      const fb = b.querySelector('.quiz-feedback');
      if (fb) fb.textContent = '';
      b.querySelectorAll<HTMLElement>('.quiz-option').forEach((o) => o.classList.remove('is-selected', 'is-correct', 'is-incorrect'));
      b.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
        inp.checked = false;
        inp.disabled = false;
      });
      const btn = b.querySelector<HTMLButtonElement>('.quiz-actions .btn');
      if (btn) {
        btn.disabled = true;
        btn.hidden = false;
      }
    });
    blocks[0]?.querySelector<HTMLInputElement>('input')?.focus();
  }

  blocks.forEach((block, qi) => {
    const q = data.questions[qi];
    if (!q) return;
    const inputs = [...block.querySelectorAll<HTMLInputElement>('input')];
    const labels = [...block.querySelectorAll<HTMLElement>('.quiz-option')];
    block.querySelectorAll('details').forEach((d) => (d.hidden = true));
    let feedback = block.querySelector<HTMLElement>('.quiz-feedback');
    if (!feedback) {
      feedback = el('div', 'quiz-feedback');
      feedback.setAttribute('aria-live', 'polite');
      block.append(feedback);
    }
    // Focus target once the inputs are disabled: the question itself, not its live region
    // (focusing a live region makes screen readers read the feedback twice).
    block.tabIndex = -1;

    const btn = el('button', 'btn btn-primary', 'Kiểm tra');
    btn.type = 'button';
    btn.disabled = true;
    const bar = el('div', 'quiz-actions');
    bar.append(btn);
    block.append(bar);

    inputs.forEach((inp) =>
      inp.addEventListener('change', () => {
        labels.forEach((l, k) => l.classList.toggle('is-selected', inputs[k]!.checked));
        btn.disabled = picked(qi).length === 0;
      }),
    );

    btn.addEventListener('click', () => {
      const sel = picked(qi);
      if (sel.length === 0 || checked[qi]) return;
      const g = gradeQuestion(q, sel);
      checked[qi] = true;
      btn.disabled = true;
      inputs.forEach((inp) => (inp.disabled = true));
      labels.forEach((label, k) => {
        const opt = q.options[k]!;
        label.classList.remove('is-selected');
        if (opt.correct) label.classList.add('is-correct');
        else if (sel.includes(k)) label.classList.add('is-incorrect');
        label.parentElement?.append(explainBox(block, k, opt.correct, g.explanations[k] ?? ''));
      });
      feedback!.textContent = g.correct
        ? 'Đúng. Giải thích nằm dưới từng lựa chọn.'
        : 'Chưa đúng. Giải thích nằm dưới từng lựa chọn.';
      block.focus(); // the button and inputs just became disabled; keep focus inside the question
      finish();
    });
  });

  root.setAttribute('data-mounted', '');
}

/** Each quiz mounts on its own: one that throws keeps its no-JS view and the others still mount. */
export function mountAll(): void {
  document.querySelectorAll<HTMLElement>('.quiz[data-quiz]').forEach((root) => {
    try {
      mountQuiz(root);
    } catch (err) {
      fail('quiz', (err as Error).message);
    }
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll);
  else mountAll();
}
