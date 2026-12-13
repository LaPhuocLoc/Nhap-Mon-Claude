import { describe, expect, it } from 'vitest';
import { distribution, sample, stats, tokenize, train } from '../src/lib/markov-core.js';
import { realConfig } from './helpers.js';

const real = realConfig('04-du-doan-token/markov') as { messages: string[]; start: string };
const sum = (d: { p: number }[]): number => d.reduce((a, c) => a + c.p, 0);
const pOf = (d: { word: string; p: number }[], w: string): number => d.find((c) => c.word === w)?.p ?? 0;

describe('tokenize', () => {
  it('lowercases, collapses spaces and strips edge punctuation, keeps inner hyphens', () => {
    expect(tokenize('  Mình   NGHĨ, mai họp!  ')).toEqual(['mình', 'nghĩ', 'mai', 'họp']);
    expect(tokenize('tiêm vắc-xin.')).toEqual(['tiêm', 'vắc-xin']);
    expect(tokenize('')).toEqual([]);
  });
  it('normalizes decomposed Vietnamese (NFD) to NFC', () => {
    expect(tokenize('nghĩ'.normalize('NFD'))).toEqual(['nghĩ']);
  });
});

describe('train', () => {
  it('counts which word follows which', () => {
    const c = train(['i think we should', 'i think that']);
    expect(c.i!.think).toBe(2);
    expect(c.think!.we).toBe(1);
    expect(c.think!.that).toBe(1);
    expect(c.should).toBeUndefined();
  });
  it('is safe for words that are Object.prototype keys', () => {
    const c = train(['constructor tostring hasownproperty']);
    expect(c.constructor).toEqual({ tostring: 1 });
    expect(c.tostring).toEqual({ hasownproperty: 1 });
    expect(train(['a b']).constructor).toBeUndefined();
    expect(distribution(train(['a b']), 'constructor', 1)).toEqual([]);
  });
  it('reproduces the lesson numbers for the real 13 messages (facts F13)', () => {
    expect(stats(real.messages)).toEqual({ messages: 13, words: 25, transitions: 64 });
    const c = train(real.messages);
    expect(c['mình']).toEqual({ 'nghĩ': 4, 'sẽ': 4, 'đến': 2 });
    expect(c['chắc']).toEqual({ 'là': 5 });
    expect(c['là']).toEqual({ 'mình': 2, mai: 1, 'ổn': 1, 'họp': 1 });
  });
});

describe('distribution', () => {
  const counts = train(['a x', 'a x', 'a x', 'a y']); // a -> x:3, y:1

  it('temperature 1 gives the raw frequencies, sorted high to low', () => {
    expect(distribution(counts, 'a', 1)).toEqual([
      { word: 'x', p: 0.75 },
      { word: 'y', p: 0.25 },
    ]);
    const d = distribution(train(real.messages), real.start, 1);
    expect(d.map((c) => c.word)).toEqual(['nghĩ', 'sẽ', 'đến']);
    expect(d.map((c) => c.p)).toEqual([0.4, 0.4, 0.2]);
  });

  it('probabilities sum to 1 at every temperature', () => {
    const c = train(real.messages);
    for (const t of [0, 0.01, 0.1, 0.5, 1, 1.3, 2]) {
      for (const w of ['mình', 'là', 'mai', 'họp']) {
        expect(sum(distribution(c, w, t))).toBeCloseTo(1, 10);
      }
    }
  });

  it('temperature near 0 approaches argmax', () => {
    expect(pOf(distribution(counts, 'a', 0.01), 'x')).toBeGreaterThan(0.99);
    expect(distribution(counts, 'a', 0)).toEqual([
      { word: 'x', p: 1 },
      { word: 'y', p: 0 },
    ]);
  });

  it('temperature 0 splits evenly between tied top words', () => {
    const d = distribution(train(real.messages), 'mình', 0);
    expect(d).toEqual([
      { word: 'nghĩ', p: 0.5 },
      { word: 'sẽ', p: 0.5 },
      { word: 'đến', p: 0 },
    ]);
  });

  it('higher temperature flattens the distribution', () => {
    const p1 = pOf(distribution(counts, 'a', 1), 'x');
    const p2 = pOf(distribution(counts, 'a', 2), 'x');
    expect(p2).toBeLessThan(p1);
    expect(p2).toBeCloseTo(Math.sqrt(3) / (Math.sqrt(3) + 1), 10); // p ∝ count^(1/T)
    expect(pOf(distribution(counts, 'a', 0.5), 'x')).toBeCloseTo(0.9, 10);
  });

  it('is empty for a word with no successors or an unknown word, and looks up case-insensitively', () => {
    expect(distribution(counts, 'x', 1)).toEqual([]);
    expect(distribution(counts, 'nope', 1)).toEqual([]);
    expect(distribution(counts, ' A ', 1).length).toBe(2);
  });
});

describe('sample', () => {
  const d = [
    { word: 'nghĩ', p: 0.4 },
    { word: 'sẽ', p: 0.4 },
    { word: 'đến', p: 0.2 },
  ];
  it('walks the cumulative distribution with the injected random number', () => {
    expect(sample(d, () => 0)).toBe('nghĩ');
    expect(sample(d, () => 0.39)).toBe('nghĩ');
    expect(sample(d, () => 0.4)).toBe('sẽ');
    expect(sample(d, () => 0.79)).toBe('sẽ');
    expect(sample(d, () => 0.8)).toBe('đến');
    expect(sample(d, () => 0.999999)).toBe('đến');
  });
  it('never returns a word with probability 0', () => {
    const z = [
      { word: 'x', p: 1 },
      { word: 'y', p: 0 },
    ];
    expect(sample(z, () => 0.9999999)).toBe('x');
    expect(sample(z, () => 1)).toBe('x');
  });
  it('matches the distribution over many draws', () => {
    let seed = 7;
    const rnd = (): number => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const n = 20000;
    let hits = 0;
    for (let i = 0; i < n; i++) if (sample(d, rnd) === 'đến') hits++;
    expect(hits / n).toBeGreaterThan(0.18);
    expect(hits / n).toBeLessThan(0.22);
  });
  it('throws on an empty distribution', () => {
    expect(() => sample([], () => 0)).toThrow();
  });
});
