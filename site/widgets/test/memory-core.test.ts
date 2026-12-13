import { describe, expect, it } from 'vitest';
import { normalizeWord, pattern, scoreRecall, segments } from '../src/lib/memory-core.js';
import { realConfig } from './helpers.js';

const shown = (realConfig('06-bo-nho-lam-viec/memory-span') as { words: string[] }).words;
const positions = (b: boolean[]): number[] => b.flatMap((v, i) => (v ? [i + 1] : []));

describe('normalizeWord', () => {
  it('ignores case, outer and repeated inner spaces, and Unicode composition', () => {
    expect(normalizeWord('  ĐỒNG   Hồ ')).toBe('đồng hồ');
    expect(normalizeWord('phở'.normalize('NFD'))).toBe('phở');
  });
});

describe('scoreRecall', () => {
  it('accepts "phở " for "Phở" (case and extra spaces)', () => {
    expect(scoreRecall(['Phở', 'cá'], 'phở ')).toMatchObject({ hits: ['Phở'], byPosition: [true, false] });
  });

  it('matches Vietnamese with diacritics typed in decomposed form (NFD)', () => {
    const r = scoreRecall(shown, 'đồng hồ, ngôi sao'.normalize('NFD'));
    expect(r.hits).toEqual(['đồng hồ', 'ngôi sao']);
  });

  it('falls back to matching without diacritics when the keyboard has no Vietnamese input', () => {
    const r = scoreRecall(shown, 'dong ho\nxe dap\nghe\nmeo');
    expect(r.hits).toEqual(['ghế', 'đồng hồ', 'xe đạp', 'mèo']);
  });

  it('prefers the exact word when two shown words differ only by diacritics', () => {
    expect(scoreRecall(['ca', 'cá'], 'cá').hits).toEqual(['cá']);
    expect(scoreRecall(['ca', 'cá'], 'ca').hits).toEqual(['ca']);
    expect(scoreRecall(['ca', 'cá'], 'ca, cà').hits).toEqual(['ca', 'cá']);
  });

  it('splits on commas, semicolons and new lines; also understands words separated only by spaces', () => {
    expect(positions(scoreRecall(shown, 'ghế, cá; cam\r\ngiày').byPosition)).toEqual([1, 2, 3, 14]);
    expect(positions(scoreRecall(shown, 'ghế cá xe đạp ly nước báo').byPosition)).toEqual([1, 2, 7, 8, 15]);
  });

  it('counts a word once and reports typed words that were not in the list', () => {
    const r = scoreRecall(shown, 'mèo, Mèo, con chó, bàn, sách');
    expect(r.hits).toEqual(['sách', 'mèo']);
    expect(r.extras).toEqual(['con chó', 'bàn']);
  });

  it('returns hits in the order they were shown and one flag per position', () => {
    const r = scoreRecall(shown, 'báo, ghế');
    expect(r.hits).toEqual(['ghế', 'báo']);
    expect(r.byPosition.length).toBe(15);
    expect(scoreRecall(shown, '').byPosition.every((v) => !v)).toBe(true);
  });
});

describe('segments and pattern', () => {
  const flags = (on: number[]): boolean[] => Array.from({ length: 15 }, (_, i) => on.includes(i + 1));

  it('splits 15 positions into first 5, middle 5, last 5', () => {
    expect(segments(flags([1, 2, 3, 8, 13, 14, 15]))).toEqual({
      first: { hit: 3, size: 5 },
      middle: { hit: 1, size: 5 },
      last: { hit: 3, size: 5 },
    });
  });

  it('names the shape only when the data shows it', () => {
    expect(pattern(segments(flags([1, 2, 3, 8, 13, 14, 15])))).toBe('both');
    expect(pattern(segments(flags([1, 2, 3, 8])))).toBe('first');
    expect(pattern(segments(flags([8, 13, 14])))).toBe('last');
    expect(pattern(segments(flags([1, 6, 7, 11])))).toBe('none');
    expect(pattern(segments(flags([])))).toBe('none');
  });

  it('handles lists that do not divide by three', () => {
    const s = segments([true, false, false, false, true, true, false]);
    expect(s.first.size + s.middle.size + s.last.size).toBe(7);
    expect(s.first.size).toBe(s.last.size);
  });
});
