// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseQuiz, renderQuizBlock } from '../../../tools/src/build/quiz.js';
import { gradeQuestion, mountAll, mountQuiz, scoreQuiz } from '../src/quiz.js';

afterEach(() => vi.restoreAllMocks());

type Q = Parameters<typeof gradeQuestion>[0];
const single: Q = {
  id: 's',
  prompt: 'P?',
  options: [
    { text: 'a', correct: true, explain: 'ea' },
    { text: 'b', correct: false, explain: 'eb' },
    { text: 'c', correct: false, explain: 'ec' },
  ],
};
const multi: Q = {
  id: 'm',
  prompt: 'M?',
  multi: true,
  options: [
    { text: 'a', correct: true, explain: 'ea' },
    { text: 'b', correct: true, explain: 'eb' },
    { text: 'c', correct: false, explain: 'ec' },
  ],
};

describe('gradeQuestion', () => {
  it('grades single answers', () => {
    expect(gradeQuestion(single, [0]).correct).toBe(true);
    expect(gradeQuestion(single, [1]).correct).toBe(false);
    expect(gradeQuestion(single, []).correct).toBe(false);
    expect(gradeQuestion(single, [0]).explanations).toEqual(['ea', 'eb', 'ec']);
  });
  it('multi needs exactly the right set', () => {
    expect(gradeQuestion(multi, [1, 0]).correct).toBe(true);
    expect(gradeQuestion(multi, [0]).correct).toBe(false);
    expect(gradeQuestion(multi, [0, 1, 2]).correct).toBe(false);
  });
});

describe('scoreQuiz', () => {
  const mkQuiz = (n: number) => ({
    title: 'T',
    passPercent: 70,
    questions: Array.from({ length: n }, (_, i) => ({ ...single, id: `q${i}` })),
  });
  it('passes at the threshold', () => {
    const quiz = mkQuiz(10);
    const answers = (right: number) => quiz.questions.map((_, i) => (i < right ? [0] : [1]));
    expect(scoreQuiz(quiz, answers(7))).toEqual({ score: 7, total: 10, passed: true });
    expect(scoreQuiz(quiz, answers(6))).toEqual({ score: 6, total: 10, passed: false });
  });
});

function root(): HTMLElement {
  document.body.innerHTML = `<div class="quiz" data-quiz>
<script type="application/json">${JSON.stringify({ title: 'T', passPercent: 50, questions: [single, multi] })}</script>
<div class="quiz-question" data-question="s"><p class="quiz-prompt">P?</p><ul class="quiz-options">
<li><label class="quiz-option"><input type="radio" name="s" value="0"> <span>a</span></label></li>
<li><label class="quiz-option"><input type="radio" name="s" value="1"> <span>b</span></label></li>
<li><label class="quiz-option"><input type="radio" name="s" value="2"> <span>c</span></label></li></ul>
<details><summary>Đáp án</summary>x</details></div>
<div class="quiz-question" data-question="m"><p class="quiz-prompt">M?</p><ul class="quiz-options">
<li><label class="quiz-option"><input type="checkbox" name="m" value="0"> <span>a</span></label></li>
<li><label class="quiz-option"><input type="checkbox" name="m" value="1"> <span>b</span></label></li>
<li><label class="quiz-option"><input type="checkbox" name="m" value="2"> <span>c</span></label></li></ul>
<details><summary>Đáp án</summary>y</details></div></div>`;
  return document.querySelector<HTMLElement>('.quiz')!;
}
const click = (el: Element) => (el as HTMLElement).click();

describe('mountQuiz focus and live regions', () => {
  it('fills live regions and moves focus', () => {
    const r = root();
    document.body.append(r);
    mountQuiz(r);
    const qs = r.querySelectorAll('.quiz-question');
    const fb = qs[0]!.querySelector<HTMLElement>('.quiz-feedback')!;
    expect(fb.getAttribute('aria-live')).toBe('polite');
    expect(fb.textContent).toBe('');
    const result = r.querySelector<HTMLElement>('.quiz-result')!;
    expect(result.getAttribute('aria-live')).toBe('polite');
    expect(result.textContent).toBe('');
    click(qs[0]!.querySelectorAll('input')[0]!);
    click(qs[0]!.querySelector('.quiz-actions .btn')!);
    expect(fb.textContent).toContain('Đúng');
    // focus goes to the question, never into a live region (screen readers would read it twice)
    expect(document.activeElement).toBe(qs[0]);
    expect(document.activeElement!.closest('[aria-live]')).toBeNull();
    click(qs[1]!.querySelectorAll('input')[0]!);
    click(qs[1]!.querySelector('.quiz-actions .btn')!);
    const score = r.querySelector('.quiz-score')!;
    expect(result.contains(score)).toBe(true);
    expect(document.activeElement).toBe(qs[1]);
    expect(document.activeElement!.closest('[aria-live]')).toBeNull();
    click([...r.querySelectorAll('button')].find((b) => b.textContent === 'Làm lại')!);
    expect(document.activeElement).toBe(qs[0]!.querySelector('input'));
    expect(result.textContent).toBe('');
    expect(fb.textContent).toBe('');
  });
});

describe('mountQuiz with the build markup', () => {
  const yaml = [
    'questions:',
    '  - id: q1',
    '    prompt: "Lệnh nào?"',
    '    options:',
    '      - { text: "`pnpm check`", correct: true, explain: "Đúng. `pnpm check` chạy hết." }',
    '      - { text: "pnpm x?", explain: "Sai. Không có lệnh này." }',
    '      - { text: "pnpm y", explain: "Không có lệnh này." }',
  ].join('\n');

  it('shows each option\'s explanation once, with one verdict and the rendered Markdown', () => {
    document.body.innerHTML = renderQuizBlock(parseQuiz(yaml), 'b', 'quickcheck');
    const r = document.querySelector<HTMLElement>('.quiz')!;
    mountQuiz(r);
    click(r.querySelectorAll('input')[1]!);
    click(r.querySelector('.quiz-actions .btn')!);
    const boxes = [...r.querySelectorAll<HTMLElement>('.quiz-explain')];
    expect(boxes.map((b) => b.textContent)).toEqual([
      'Đúng. pnpm check chạy hết.',
      'Sai. Không có lệnh này.',
      'Sai. Không có lệnh này.',
    ]);
    expect(boxes[0]!.querySelector('code')!.textContent).toBe('pnpm check');
    expect(boxes[0]!.querySelector('.quiz-verdict.is-correct')).not.toBeNull();
    expect(boxes[1]!.querySelector('.quiz-verdict.is-incorrect')).not.toBeNull();
    for (const b of boxes) expect(b.textContent).not.toMatch(/Chưa đúng|Sai\.?\s*Sai|Đúng\.?\s*Đúng|\.\.|\?\./);
  });

  it('a quiz that throws while mounting keeps its no-JS view; the others still mount', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const good = renderQuizBlock(parseQuiz(yaml), 'g');
    const broken = good.replace(/<script type="application\/json">[\s\S]*?<\/script>/, '<script type="application/json">{"questions": null}</script>');
    document.body.innerHTML = broken + good.replace(/name="g-/g, 'name="h-');
    mountAll();
    const [a, b] = [...document.querySelectorAll<HTMLElement>('.quiz')];
    expect(a!.hasAttribute('data-mounted')).toBe(false);
    expect(a!.querySelector('details')!.hidden).toBe(false);
    expect(b!.hasAttribute('data-mounted')).toBe(true);
    expect(warn).toHaveBeenCalledTimes(1);
  });
});

describe('mountQuiz', () => {
  it('mounts, hides details, checks and shows explanations and score', () => {
    const r = root();
    mountQuiz(r);
    expect(r.hasAttribute('data-mounted')).toBe(true);
    expect(r.querySelector('details')!.hidden).toBe(true);
    const qs = r.querySelectorAll('.quiz-question');
    const check = qs[0]!.querySelector<HTMLButtonElement>('.quiz-actions .btn')!;
    expect(check.textContent).toBe('Kiểm tra');
    expect(check.disabled).toBe(true);
    click(qs[0]!.querySelectorAll('input')[1]!);
    expect(qs[0]!.querySelectorAll('.quiz-option')[1]!.classList.contains('is-selected')).toBe(true);
    expect(check.disabled).toBe(false);
    click(check);
    const opts = qs[0]!.querySelectorAll('.quiz-option');
    expect(opts[0]!.classList.contains('is-correct')).toBe(true);
    expect(opts[1]!.classList.contains('is-incorrect')).toBe(true);
    expect(qs[0]!.querySelectorAll('.quiz-explain').length).toBe(3);
    expect(opts[0]!.parentElement!.querySelector('.quiz-explain')!.textContent).toContain('ea');
    expect(r.querySelector('.quiz-score')).toBeNull();

    click(qs[1]!.querySelectorAll('input')[0]!);
    click(qs[1]!.querySelectorAll('input')[1]!);
    click(qs[1]!.querySelector('.quiz-actions .btn')!);
    const score = r.querySelector('.quiz-score')!;
    expect(score.classList.contains('is-passed')).toBe(true);
    expect(score.textContent).toContain('Điểm của bạn');
    expect(score.textContent).toContain('1/2');
    expect(score.textContent).toContain('Đạt');

    const retry = [...r.querySelectorAll('button')].find((b) => b.textContent === 'Làm lại')!;
    click(retry);
    expect(r.querySelector('.quiz-score')).toBeNull();
    expect(r.querySelectorAll('.quiz-explain').length).toBe(0);
    expect(r.querySelectorAll('input:checked').length).toBe(0);
    expect(r.querySelector('.is-correct')).toBeNull();
  });
  it('shows the failing message', () => {
    const r = root();
    mountQuiz(r);
    for (const qEl of r.querySelectorAll('.quiz-question')) {
      click(qEl.querySelectorAll('input')[2]!);
      click(qEl.querySelector('.quiz-actions .btn')!);
    }
    const score = r.querySelector('.quiz-score')!;
    expect(score.classList.contains('is-failed')).toBe(true);
    expect(score.textContent).toContain('Chưa đạt — xem lại các bài liên quan');
  });
});
