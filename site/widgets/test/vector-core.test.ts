import { describe, expect, it } from 'vitest';
import { cosine, euclidean, nearest, nearestToPoint } from '../src/lib/vector-core.js';
import { realConfig } from './helpers.js';

const words = (realConfig('05-kien-thuc/embedding-map') as { words: Record<string, number[]> }).words;
const names = (r: { word: string }[]): string[] => r.map((x) => x.word);

const CLUSTERS: Record<string, string[]> = {
  'giao thông': ['xe máy', 'ô tô', 'xe buýt', 'tàu hỏa', 'máy bay', 'xe đạp'],
  'ăn uống': ['phở', 'bún chả', 'bánh mì', 'cơm tấm', 'cà phê', 'trà đá'],
  'tài chính': ['ngân hàng', 'lãi suất', 'tiết kiệm', 'cổ phiếu', 'hóa đơn', 'thuế'],
  'sức khỏe': ['bác sĩ', 'bệnh viện', 'thuốc', 'cảm cúm', 'vắc-xin', 'khám bệnh'],
  'máy tính': ['máy tính', 'phần mềm', 'email', 'mật khẩu', 'mạng', 'file'],
};
const clusterOf = (w: string): string => Object.keys(CLUSTERS).find((c) => CLUSTERS[c]!.includes(w))!;

describe('cosine', () => {
  it('is 1 for the same direction, 0 orthogonal, -1 opposite', () => {
    expect(cosine([1, 0], [1, 0])).toBe(1);
    expect(cosine([1, 0], [0, 1])).toBe(0);
    expect(cosine([1, 0], [-2, 0])).toBe(-1);
    expect(cosine([3, 4], [6, 8])).toBeCloseTo(1, 12);
  });
  it('is 0 for a zero vector instead of NaN', () => {
    expect(cosine([0, 0], [1, 1])).toBe(0);
  });
  it('rejects vectors of different length', () => {
    expect(() => cosine([1, 0], [1, 0, 0])).toThrow();
  });
});

describe('euclidean', () => {
  it('measures straight-line distance', () => {
    expect(euclidean([0, 0], [3, 4])).toBe(5);
    expect(euclidean([1, 1], [1, 1])).toBe(0);
  });
});

describe('nearest', () => {
  const toy = { a: [1, 0], b: [0.9, 0.1], c: [0, 1], d: [-1, 0] };

  it('ranks by cosine by default, excludes the word itself and returns k items', () => {
    const r = nearest(toy, 'a', 2);
    expect(names(r)).toEqual(['b', 'c']);
    expect(r[0]!.score).toBeCloseTo(cosine([1, 0], [0.9, 0.1]), 12);
  });

  it('can rank by euclidean distance (score = distance, ascending)', () => {
    const r = nearest({ a: [0, 0], far: [0.9, 0], near: [0.1, 0], mid: [0, 0.5] }, 'a', 3, 'euclidean');
    expect(names(r)).toEqual(['near', 'mid', 'far']);
    expect(r[0]!.score).toBeCloseTo(0.1, 12);
  });

  it('clamps k and handles unknown words', () => {
    expect(nearest(toy, 'a', 10).length).toBe(3);
    expect(nearest(toy, 'a', 0)).toEqual([]);
    expect(nearest(toy, 'zzz', 3)).toEqual([]);
  });

  it('on the real 30-word map, euclidean neighbours stay inside the word’s own cluster', () => {
    for (const w of Object.keys(words)) {
      const r = nearest(words, w, 3, 'euclidean');
      expect(r.length).toBe(3);
      for (const n of r) expect(clusterOf(n.word), `${w} -> ${n.word}`).toBe(clusterOf(w));
    }
  });

  it('documents why the widget defaults to euclidean: cosine mixes clusters on this map', () => {
    // The "máy tính" cluster sits around the origin, so its direction says nothing about meaning.
    expect(names(nearest(words, 'ô tô', 3))).toContain('máy tính');
    expect(nearest(words, 'máy tính', 3).every((n) => clusterOf(n.word) !== 'máy tính')).toBe(true);
  });
});

describe('nearestToPoint', () => {
  it('finds the closest words to an arbitrary point on the map', () => {
    expect(names(nearestToPoint(words, [0.7, 0.6], 3, 'euclidean')).every((w) => clusterOf(w) === 'ăn uống')).toBe(
      true,
    );
  });
  it('between two clusters the three nearest words no longer share one cluster (lesson exercise)', () => {
    const r = nearestToPoint(words, [0.3, -0.3], 3, 'euclidean');
    expect(names(r)).toEqual(['ngân hàng', 'email', 'tiết kiệm']);
    expect(new Set(names(r).map(clusterOf)).size).toBe(2);
  });
  it('can exclude a word', () => {
    expect(names(nearestToPoint({ a: [0, 0], b: [1, 0] }, [0, 0], 1, 'euclidean', 'a'))).toEqual(['b']);
  });
});
