// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../src/embedding-map.js';
import { key, realConfig, widgetRoot } from './helpers.js';

const real = realConfig('05-kien-thuc/embedding-map') as { words: Record<string, number[]>; k: number };
const point = (r: HTMLElement, w: string): SVGGElement =>
  [...r.querySelectorAll<SVGGElement>('.emap-point')].find((g) => g.getAttribute('aria-label') === w)!;
const listed = (r: HTMLElement): string[] =>
  [...r.querySelectorAll('.emap-result li .emap-result-word')].map((e) => e.textContent!);

afterEach(() => vi.restoreAllMocks());

describe('embedding-map', () => {
  it('draws all 30 words of the real lesson-05 config as focusable, labelled points', () => {
    const r = widgetRoot('embedding-map', real);
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(true);
    const svg = r.querySelector('svg')!;
    // Map space -1.1..1.1, drawn ×100 in SVG user units (whole-number font sizes render reliably).
    expect(svg.getAttribute('viewBox')).toBe('-110 -110 220 220');
    const pts = [...r.querySelectorAll('.emap-point')];
    expect(pts.length).toBe(30);
    for (const g of pts) {
      expect(g.getAttribute('tabindex')).toBe('0');
      expect(g.getAttribute('role')).toBe('button');
      expect(g.getAttribute('aria-pressed')).toBe('false');
      expect(g.querySelector('text')!.textContent).toBe(g.getAttribute('aria-label'));
    }
    // y grows upwards on the map: "phở" (y = 0.66) is drawn above "thuế" (y = -0.62).
    const cy = (w: string): number => Number(point(r, w).querySelector('circle')!.getAttribute('cy'));
    expect(cy('phở')).toBeLessThan(cy('thuế'));
  });

  it('Enter on a word highlights it and its 3 nearest words, with lines and a scored list', () => {
    const r = widgetRoot('embedding-map', real);
    mount(r);
    key(point(r, 'phở'), 'Enter');
    expect(point(r, 'phở').getAttribute('aria-pressed')).toBe('true');
    const food = ['bún chả', 'bánh mì', 'cơm tấm', 'cà phê', 'trà đá'];
    expect(listed(r).length).toBe(3);
    expect(listed(r).every((w) => food.includes(w))).toBe(true);
    expect(r.querySelectorAll('.emap-link').length).toBe(3);
    for (const w of listed(r)) expect(point(r, w).classList.contains('is-near')).toBe(true);
    const result = r.querySelector('.emap-result')!;
    expect(result.getAttribute('aria-live')).toBe('polite');
    expect(result.textContent).toContain('«phở»');
    expect(result.textContent).toContain('khoảng cách');
  });

  it('Space works too, and the centre cluster finds its own words', () => {
    const r = widgetRoot('embedding-map', real);
    mount(r);
    key(point(r, 'máy tính'), ' ');
    expect(listed(r)).toEqual(['file', 'mật khẩu', 'phần mềm']);
  });

  it('clicking an empty spot finds the words nearest to that spot (lesson exercise between clusters)', () => {
    const r = widgetRoot('embedding-map', real);
    mount(r);
    const svg = r.querySelector('svg')!;
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue({
      left: 0, top: 0, width: 220, height: 220, right: 220, bottom: 220, x: 0, y: 0, toJSON: () => ({}),
    } as DOMRect);
    // (140, 140) px -> map point (0.3, -0.3): between "tài chính" and "máy tính".
    svg.querySelector('.emap-bg')!.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 140, clientY: 140 }));
    expect(listed(r)).toEqual(['ngân hàng', 'email', 'tiết kiệm']);
    expect(r.querySelector('.emap-probe')).not.toBeNull();
    expect(r.querySelector('.emap-result')!.textContent).toContain('điểm bạn chọn');
    expect(r.querySelector('[aria-pressed="true"]')).toBeNull();
  });

  it('mouse click on a word selects it; Escape clears', () => {
    const r = widgetRoot('embedding-map', real);
    mount(r);
    point(r, 'thuế').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(point(r, 'thuế').getAttribute('aria-pressed')).toBe('true');
    expect(listed(r).length).toBe(3);
    key(r.querySelector('svg')!, 'Escape');
    expect(listed(r)).toEqual([]);
    expect(r.querySelectorAll('.emap-link').length).toBe(0);
    expect(r.querySelector('.is-selected, .is-near')).toBeNull();
  });

  it('honours k and an optional cosine metric', () => {
    const r = widgetRoot('embedding-map', { ...real, k: 2, metric: 'cosine' });
    mount(r);
    key(point(r, 'phở'), 'Enter');
    expect(listed(r).length).toBe(2);
    expect(r.querySelector('.emap-result')!.textContent).toContain('độ tương đồng');
  });

  it('keeps the fallback on an invalid config', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    for (const bad of [{ words: { a: [0, 0] } }, { words: { a: [0, 0], b: [1, 'x'] } }, { words: [], k: 3 }]) {
      const r = widgetRoot('embedding-map', bad);
      mount(r);
      expect(r.hasAttribute('data-mounted')).toBe(false);
    }
    expect(warn).toHaveBeenCalledTimes(3);
  });
});
