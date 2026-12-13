import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { readWidgetBlocks } from './helpers.js';

// Every `::: widget` block in every course (site/courses/*/lessons/*.md) must have a widget
// module that accepts its config, and a real fallback paragraph. Nothing here is pinned to one course.
const here = dirname(fileURLToPath(import.meta.url));
const COURSES = join(here, '..', '..', 'courses');
const SRC = join(here, '..', 'src');

const all = readdirSync(COURSES)
  .filter((c) => !c.startsWith('_') && existsSync(join(COURSES, c, 'lessons')))
  .flatMap((c) =>
    Object.entries(readWidgetBlocks(join(COURSES, c, 'lessons'))).map(([key, w]) => ({ key: `${c}/${key}`, ...w })),
  );

describe('real widget configs, all courses', () => {
  it('finds the widget blocks', () => {
    expect(all.length).toBeGreaterThan(0);
  });

  it.each(all.map((w) => [w.key, w] as const))('%s: module exists and parseConfig accepts the config', async (key, w) => {
    const name = key.split('/').pop()!;
    expect(existsSync(join(SRC, `${name}.ts`)), `${name}.ts`).toBe(true);
    const mod = (await import(`../src/${name}.ts`)) as { parseConfig: (json: unknown) => unknown };
    expect(() => mod.parseConfig(w.config)).not.toThrow();
    expect(w.fallback.length, 'fallback').toBeGreaterThan(20);
  });
});
