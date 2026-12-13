// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../src/markov.js';
import { byText, realConfig, widgetRoot } from './helpers.js';

const real = realConfig('04-du-doan-token/markov');
const click = (el: Element): void => (el as HTMLElement).click();
const btn = (r: HTMLElement, label: string): HTMLButtonElement => byText<HTMLButtonElement>(r, 'button', label);
const sentence = (r: HTMLElement): string =>
  [...r.querySelectorAll('.markov-sentence .markov-token')].map((e) => e.textContent).join(' ');
/** Rows of a bar list as "word|count|percent" for easy comparison. */
const rows = (list: Element): string[] =>
  [...list.querySelectorAll('.wg-bar-row')].map(
    (row) =>
      `${row.querySelector('.wg-bar-word')!.textContent}|${row.querySelector('.wg-bar-num')!.textContent}`,
  );
const setTemp = (r: HTMLElement, v: string): void => {
  const range = r.querySelector<HTMLInputElement>('input[type="range"]')!;
  range.value = v;
  range.dispatchEvent(new Event('input', { bubbles: true }));
};

afterEach(() => vi.restoreAllMocks());

describe('markov: bước 1, huấn luyện', () => {
  it('starts untrained, then learns one message at a time', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    expect(r.hasAttribute('data-mounted')).toBe(true);
    const stats = r.querySelector('.markov-stats')!;
    expect(stats.textContent).toContain('0/13');
    expect(r.querySelectorAll('.markov-messages li').length).toBe(13);
    expect(r.querySelectorAll('.markov-messages li.is-trained').length).toBe(0);
    expect(btn(r, 'Chọn từ kế tiếp').disabled).toBe(true);

    click(btn(r, 'Thêm tin nhắn tiếp theo'));
    expect(stats.textContent).toContain('1/13');
    const first = r.querySelector('.markov-messages li')!;
    expect(first.classList.contains('is-trained')).toBe(true);
    expect(first.classList.contains('is-new')).toBe(true);
    expect(rows(r.querySelector('.markov-table')!)).toEqual(['nghĩ|1 lần · 100%']);
    expect(btn(r, 'Chọn từ kế tiếp').disabled).toBe(false);
  });

  it('"Thêm tất cả" reproduces the lesson numbers: 25 words, 64 transitions, mình -> nghĩ 4, sẽ 4, đến 2', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    click(btn(r, 'Thêm tất cả'));
    const stats = r.querySelector('.markov-stats')!.textContent!;
    expect(stats).toContain('13/13');
    expect(stats).toContain('25 từ');
    expect(stats).toContain('64 lượt');
    expect(rows(r.querySelector('.markov-table')!)).toEqual(['nghĩ|4 lần · 40%', 'sẽ|4 lần · 40%', 'đến|2 lần · 20%']);
    expect(btn(r, 'Thêm tin nhắn tiếp theo').disabled).toBe(true);
    expect(btn(r, 'Thêm tất cả').disabled).toBe(true);

    const pick = r.querySelector<HTMLSelectElement>('select.markov-word')!;
    pick.value = 'chắc';
    pick.dispatchEvent(new Event('change', { bubbles: true }));
    expect(rows(r.querySelector('.markov-table')!)).toEqual(['là|5 lần · 100%']);

    click(btn(r, 'Học lại từ đầu'));
    expect(r.querySelector('.markov-stats')!.textContent).toContain('0/13');
    expect(r.querySelectorAll('.markov-messages li.is-trained').length).toBe(0);
  });
});

describe('markov: bước 2, sinh câu', () => {
  it('picks the next word with the injected random number and announces it', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    click(btn(r, 'Thêm tất cả'));
    expect(sentence(r)).toBe('mình');
    expect(rows(r.querySelector('.markov-next')!)).toEqual(['nghĩ|40%', 'sẽ|40%', 'đến|20%']);
    click(btn(r, 'Chọn từ kế tiếp'));
    expect(sentence(r)).toBe('mình nghĩ');
    const status = r.querySelector('.markov-status')!;
    expect(status.getAttribute('aria-live')).toBe('polite');
    expect(status.textContent).toContain('«nghĩ»');
    expect(status.textContent).toContain('40%');
  });

  it('"Viết tiếp đến hết" stops at maxWords', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    click(btn(r, 'Thêm tất cả'));
    click(btn(r, 'Viết tiếp đến hết'));
    expect(sentence(r)).toBe('mình nghĩ mai họp lúc chín giờ họp');
    expect(r.querySelector('.markov-status')!.textContent).toContain('8 từ');
    expect(btn(r, 'Chọn từ kế tiếp').disabled).toBe(true);
    expect(btn(r, 'Viết tiếp đến hết').disabled).toBe(true);
    click(btn(r, 'Làm lại'));
    expect(sentence(r)).toBe('mình');
    expect(btn(r, 'Chọn từ kế tiếp').disabled).toBe(false);
  });

  it('"Viết tiếp đến hết" stops when the last word never had a successor', () => {
    const r = widgetRoot('markov', { messages: ['trời mưa to', 'trời nắng'], start: 'trời', maxWords: 8 });
    mount(r, { rnd: () => 0 });
    click(btn(r, 'Thêm tất cả'));
    click(btn(r, 'Viết tiếp đến hết'));
    expect(sentence(r)).toBe('trời mưa to');
    expect(r.querySelector('.markov-status')!.textContent).toContain('«to»');
    expect(r.querySelector('.markov-next')!.textContent).toContain('chưa');
  });

  it('the temperature slider reshapes the probabilities shown (0 = argmax, ties shared)', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    click(btn(r, 'Thêm tất cả'));
    setTemp(r, '0');
    expect(r.querySelector('output')!.textContent).toBe('0,0');
    expect(rows(r.querySelector('.markov-next')!)).toEqual(['nghĩ|50%', 'sẽ|50%', 'đến|0%']);
    setTemp(r, '2');
    expect(r.querySelector('output')!.textContent).toBe('2,0');
    const p = rows(r.querySelector('.markov-next')!).map((x) => x.split('|')[1]);
    expect(p).toEqual(['37%', '37%', '26%']); // p ∝ √count
    expect(r.querySelector('.markov-temp-hint')!.textContent).toMatch(/đa dạng/);
    setTemp(r, '0.2');
    expect(r.querySelector('.markov-temp-hint')!.textContent).toMatch(/lặp/);
  });

  it('lets the learner choose a candidate word directly', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    click(btn(r, 'Thêm tất cả'));
    const cand = [...r.querySelectorAll<HTMLButtonElement>('.markov-next button')].find(
      (b) => b.querySelector('.wg-bar-word')!.textContent === 'đến',
    )!;
    click(cand);
    expect(sentence(r)).toBe('mình đến');
  });

  it('never drops keyboard focus to <body> when the focused control is replaced, disabled or hidden', () => {
    const r = widgetRoot('markov', real);
    mount(r, { rnd: () => 0 });
    const press = (b: HTMLElement): void => {
      b.focus();
      expect(document.activeElement).toBe(b);
      b.click();
      expect(document.activeElement).not.toBe(document.body);
      expect(r.contains(document.activeElement)).toBe(true);
    };
    // "Thêm tất cả" disables itself: focus moves on to the count table's word picker.
    press(btn(r, 'Thêm tất cả'));
    expect(document.activeElement).toBe(r.querySelector('select.markov-word'));
    // A candidate bar is replaced by the next word's candidates: focus lands on the new first candidate.
    press(r.querySelector<HTMLButtonElement>('.markov-next button')!);
    expect(document.activeElement).toBe(r.querySelector('.markov-next button'));
    expect(sentence(r)).toBe('mình nghĩ');
    // "Viết tiếp đến hết" ends disabled: focus goes to the sentence it wrote.
    press(btn(r, 'Viết tiếp đến hết'));
    expect(document.activeElement).toBe(r.querySelector('.markov-sentence-box'));
    // "Chọn từ kế tiếp" on the last allowed word, then disabled: same.
    click(btn(r, 'Làm lại'));
    for (let i = 0; i < 6; i++) click(btn(r, 'Chọn từ kế tiếp'));
    press(btn(r, 'Chọn từ kế tiếp'));
    expect(btn(r, 'Chọn từ kế tiếp').disabled).toBe(true);
    expect(document.activeElement).toBe(r.querySelector('.markov-sentence-box'));
    // The last candidate pick that ends the sentence also lands on the sentence.
    click(btn(r, 'Làm lại'));
    for (let i = 0; i < 6; i++) click(btn(r, 'Chọn từ kế tiếp'));
    press(r.querySelector<HTMLButtonElement>('.markov-next button')!);
    expect(document.activeElement).toBe(r.querySelector('.markov-sentence-box'));
    // "Học lại từ đầu" hides itself: focus returns to "Thêm tin nhắn tiếp theo".
    press(btn(r, 'Học lại từ đầu'));
    expect(document.activeElement).toBe(btn(r, 'Thêm tin nhắn tiếp theo'));
  });

  it('keeps the fallback on an invalid config', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const r = widgetRoot('markov', { messages: [], start: 'mình' });
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(false);
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
