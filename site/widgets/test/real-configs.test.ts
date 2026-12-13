import { describe, expect, it } from 'vitest';
import { realWidgets } from './helpers.js';

// The widget tests mount the real configs from the committed course-1 lessons
// (site/courses/01-ban-chat-va-gioi-han-cua-ai/lessons/*.md). This pins down which ones exist.
describe('real course-1 widget configs', () => {
  const all = realWidgets();

  it('has the seven widget blocks of course 1', () => {
    expect(Object.keys(all).sort()).toEqual([
      '03-tinh-cach-cua-ai/predict-reveal',
      '04-du-doan-token/markov',
      '04-du-doan-token/predict-reveal',
      '05-kien-thuc/embedding-map',
      '06-bo-nho-lam-viec/memory-span',
      '07-dieu-huong/steer-scenarios',
      '08-khi-dac-tinh-va-cham/steer-scenarios',
    ]);
  });

  it('each block has a fallback paragraph and a config object with the agreed keys', () => {
    const keys: Record<string, string[]> = {
      'predict-reveal': ['answerIndex', 'choices', 'explain', 'question'],
      markov: ['maxWords', 'messages', 'start'],
      'embedding-map': ['k', 'words'],
      'memory-span': ['msPerWord', 'words'],
      'steer-scenarios': ['scenarios'],
    };
    for (const [k, w] of Object.entries(all)) {
      expect(w.fallback.length, k).toBeGreaterThan(20);
      expect(Object.keys(w.config as object).sort(), k).toEqual(keys[k.split('/')[1]!]);
    }
  });
});
