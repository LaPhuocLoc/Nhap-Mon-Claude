// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../src/predict-reveal.js';
import { byText, realConfig, widgetRoot } from './helpers.js';

const token = realConfig('04-du-doan-token/predict-reveal') as { choices: string[]; explain: string };
const click = (el: Element): void => (el as HTMLElement).click();
const radios = (r: HTMLElement): HTMLInputElement[] => [...r.querySelectorAll<HTMLInputElement>('input[type="radio"]')];

afterEach(() => vi.restoreAllMocks());

describe('predict-reveal', () => {
  it('mounts the real lesson-04 config: question, four choices, "Chốt dự đoán" disabled until a pick', () => {
    const r = widgetRoot('predict-reveal', token);
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(true);
    expect(r.querySelector('legend')!.textContent).toBe('Trời mưa to quá, mình quên mang ___');
    expect(radios(r).map((i) => i.closest('label')!.textContent)).toEqual(token.choices);
    const lock = byText<HTMLButtonElement>(r, 'button', 'Chốt dự đoán');
    expect(lock.disabled).toBe(true);
    click(radios(r)[1]!);
    expect(lock.disabled).toBe(false);
  });

  it('reveals the most likely answer and the explanation, then "Thử lại" resets', () => {
    const r = widgetRoot('predict-reveal', token);
    mount(r);
    click(radios(r)[1]!); // "điện thoại"
    click(byText(r, 'button', 'Chốt dự đoán'));
    const reveal = r.querySelector<HTMLElement>('.predict-reveal')!;
    expect(reveal.getAttribute('aria-live')).toBe('polite');
    expect(reveal.textContent).toContain('khác');
    expect(reveal.textContent).toContain('ô (dù)');
    expect(reveal.textContent).toContain(token.explain);
    expect(document.activeElement).toBe(reveal);
    const labels = [...r.querySelectorAll('.predict-choice')];
    expect(labels[0]!.classList.contains('is-answer')).toBe(true);
    expect(labels[0]!.textContent).toContain('Đáp án');
    expect(labels[1]!.classList.contains('is-picked')).toBe(true);
    expect(labels[1]!.textContent).toContain('Bạn chọn');
    expect(radios(r).every((i) => i.disabled)).toBe(true);

    click(byText(r, 'button', 'Thử lại'));
    expect(reveal.textContent).toBe('');
    expect(r.querySelector('.is-answer, .is-picked')).toBeNull();
    expect(radios(r).some((i) => i.checked || i.disabled)).toBe(false);
    expect(byText<HTMLButtonElement>(r, 'button', 'Chốt dự đoán').disabled).toBe(true);
    expect(document.activeElement).toBe(radios(r)[0]);
  });

  it('says when the prediction matches (real lesson-03 config)', () => {
    const r = widgetRoot('predict-reveal', realConfig('03-tinh-cach-cua-ai/predict-reveal'));
    mount(r);
    expect(radios(r).length).toBe(3);
    click(radios(r)[1]!);
    click(byText(r, 'button', 'Chốt dự đoán'));
    expect(r.querySelector('.predict-reveal')!.textContent).toContain('trùng');
  });

  it('keeps the fallback and warns once on an invalid config', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const r = widgetRoot('predict-reveal', { question: 'Q?', choices: ['a'], answerIndex: 3, explain: '' });
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(false);
    expect(r.querySelector('.wg')).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    const bad = widgetRoot('predict-reveal', '{oops');
    mount(bad);
    expect(bad.hasAttribute('data-mounted')).toBe(false);
    expect(warn).toHaveBeenCalledTimes(2);
  });

  it('renders config text as text, never as HTML', () => {
    const r = widgetRoot('predict-reveal', {
      question: '<img src=x onerror=alert(1)>',
      choices: ['<b>a</b>', 'b'],
      answerIndex: 0,
      explain: '</script><i>x</i>',
    });
    mount(r);
    click(radios(r)[0]!);
    click(byText(r, 'button', 'Chốt dự đoán'));
    expect(r.querySelector('img, b, i')).toBeNull();
    expect(r.querySelector('legend')!.textContent).toBe('<img src=x onerror=alert(1)>');
    expect(r.querySelector('.predict-reveal')!.textContent).toContain('</script><i>x</i>');
  });

  it('mounts only once', () => {
    const r = widgetRoot('predict-reveal', token);
    mount(r);
    mount(r);
    expect(r.querySelectorAll('.wg').length).toBe(1);
  });
});
