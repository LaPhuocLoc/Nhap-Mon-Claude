// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../src/memory-span.js';
import { byText, realConfig, widgetRoot } from './helpers.js';

const real = realConfig('06-bo-nho-lam-viec/memory-span') as { words: string[]; msPerWord: number };
const click = (el: Element): void => (el as HTMLElement).click();
const btn = (r: HTMLElement, label: string): HTMLButtonElement => byText<HTMLButtonElement>(r, 'button', label);
const shownWord = (r: HTMLElement): string => r.querySelector('.mspan-word')!.textContent!;

function recall(r: HTMLElement, text: string): void {
  click(btn(r, 'Bắt đầu'));
  vi.advanceTimersByTime(real.words.length * real.msPerWord);
  const ta = r.querySelector('textarea')!;
  ta.value = text;
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  click(btn(r, 'Xem kết quả'));
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('memory-span', () => {
  it('mounts the real lesson-06 config and explains the game before starting', () => {
    const r = widgetRoot('memory-span', real);
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(true);
    expect(r.textContent).toContain('15 từ');
    expect(r.textContent).toContain('1,5 giây');
    expect(btn(r, 'Bắt đầu')).toBeTruthy();
  });

  it('shows the words one at a time with progress, then asks for recall', () => {
    const r = widgetRoot('memory-span', real);
    mount(r);
    click(btn(r, 'Bắt đầu'));
    expect(shownWord(r)).toBe('ghế');
    expect(r.querySelector('.mspan-count')!.textContent).toBe('Từ 1/15');
    expect(r.querySelectorAll('.mspan-progress li').length).toBe(15);
    vi.advanceTimersByTime(1499);
    expect(shownWord(r)).toBe('ghế');
    vi.advanceTimersByTime(1);
    expect(shownWord(r)).toBe('cá');
    expect(r.querySelector('.mspan-count')!.textContent).toBe('Từ 2/15');
    expect(r.querySelectorAll('.mspan-progress li.is-done').length).toBe(1);
    vi.advanceTimersByTime(13 * 1500);
    expect(shownWord(r)).toBe('báo');
    expect(r.querySelector('textarea')).toBeNull();
    vi.advanceTimersByTime(1500);
    const ta = r.querySelector('textarea')!;
    expect(ta).not.toBeNull();
    expect(document.activeElement).toBe(ta);
    expect(r.querySelector(`label[for="${ta.id}"]`)!.textContent).toBe(
      'Gõ lại những từ bạn nhớ (cách nhau bằng dấu phẩy hoặc xuống dòng)',
    );
    expect(r.querySelector('.mspan-word')).toBeNull();
  });

  it('scores by position and points out "đầu và cuối dễ nhớ hơn giữa" when it happens', () => {
    const r = widgetRoot('memory-span', real);
    mount(r);
    recall(r, 'Ghế, cá\ncam, giày, báo, MÈO, con chó');
    const cells = [...r.querySelectorAll('.mspan-cell')];
    expect(cells.length).toBe(15);
    const hit = cells.flatMap((c, i) => (c.classList.contains('is-hit') ? [i + 1] : []));
    expect(hit).toEqual([1, 2, 3, 12, 14, 15]);
    expect(cells[0]!.textContent).toContain('ghế');
    expect(cells[0]!.textContent).toContain('nhớ');
    expect(cells[5]!.textContent).toContain('quên');
    const summary = r.querySelector('.mspan-summary')!;
    expect(summary.textContent).toContain('6/15');
    expect(document.activeElement).toBe(summary);
    const groups = [...r.querySelectorAll('.mspan-group-count')].map((e) => e.textContent);
    expect(groups).toEqual(['3/5', '0/5', '3/5']);
    expect(r.querySelector('.mspan-note')!.textContent).toContain('Kết quả của bạn đúng kiểu "đầu và cuối dễ nhớ hơn giữa"');
    expect(r.querySelector('.mspan-extras')!.textContent).toContain('con chó');
  });

  it('does not claim the pattern when the result does not show it', () => {
    const r = widgetRoot('memory-span', real);
    mount(r);
    recall(r, 'sách, xe đạp');
    const note = r.querySelector('.mspan-note')!.textContent!;
    expect(note).toContain('0/5 từ ở đầu, 2/5 ở giữa và 0/5 ở cuối');
    expect(note).not.toContain('Kết quả của bạn đúng kiểu');
    expect(note).toContain('không theo kiểu');
    expect(r.querySelector('.mspan-extras')).toBeNull();
    expect(r.querySelector('.mspan-stage')!.textContent).not.toMatch(/null|undefined/);
  });

  it('"Làm lại" goes back to the start; "Dừng" stops the timer', () => {
    const r = widgetRoot('memory-span', real);
    mount(r);
    recall(r, 'ghế');
    click(btn(r, 'Làm lại'));
    expect(document.activeElement).toBe(btn(r, 'Bắt đầu'));
    click(btn(r, 'Bắt đầu'));
    click(btn(r, 'Dừng'));
    expect(r.querySelector('.mspan-word')).toBeNull();
    vi.advanceTimersByTime(60_000);
    expect(r.querySelector('textarea')).toBeNull();
    expect(btn(r, 'Bắt đầu')).toBeTruthy();
  });

  it('keeps the timing with reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (q: string) => ({ matches: q.includes('reduce'), media: q }) as unknown as MediaQueryList,
    );
    const r = widgetRoot('memory-span', { words: ['một', 'hai', 'ba'], msPerWord: 1000 });
    mount(r);
    click(btn(r, 'Bắt đầu'));
    expect(r.querySelector('.wg')!.classList.contains('is-reduced-motion')).toBe(true);
    vi.advanceTimersByTime(1000);
    expect(shownWord(r)).toBe('hai');
  });

  it('keeps the fallback on an invalid config', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const r = widgetRoot('memory-span', { words: ['a', ''], msPerWord: 1500 });
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(false);
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
