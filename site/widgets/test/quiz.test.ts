// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { gradeQuestion, mountQuiz, scoreQuiz } from '../src/quiz.js';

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
    expect(document.activeElement).toBe(fb);
    click(qs[1]!.querySelectorAll('input')[0]!);
    click(qs[1]!.querySelector('.quiz-actions .btn')!);
    const score = r.querySelector('.quiz-score')!;
    expect(result.contains(score)).toBe(true);
    expect(document.activeElement).toBe(score);
    click([...r.querySelectorAll('button')].find((b) => b.textContent === 'Làm lại')!);
    expect(document.activeElement).toBe(qs[0]!.querySelector('input'));
    expect(result.textContent).toBe('');
    expect(fb.textContent).toBe('');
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
