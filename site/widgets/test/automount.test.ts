// @vitest-environment jsdom
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { realWidgets, widgetHtml } from './helpers.js';

const SRC = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const WIDGETS = ['predict-reveal', 'markov', 'embedding-map', 'memory-span', 'steer-scenarios'];

afterEach(() => vi.restoreAllMocks());

describe('self-mount', () => {
  it('each bundle entry mounts every matching widget on load, with the real course-1 configs', async () => {
    const all = Object.entries(realWidgets());
    expect(all.length).toBe(7);
    document.body.innerHTML = all.map(([k, w]) => widgetHtml(k.split('/')[1]!, w.config, w.fallback)).join('\n');
    for (const name of WIDGETS) await import(`../src/${name}.ts`);
    const roots = [...document.querySelectorAll<HTMLElement>('.widget')];
    expect(roots.length).toBe(7);
    for (const r of roots) expect(r.hasAttribute('data-mounted'), r.dataset.widget).toBe(true);
  });
});

describe('widget sources', () => {
  it('exist for all five course-1 widgets and export mount() and parseConfig()', () => {
    for (const name of WIDGETS) {
      const src = readFileSync(join(SRC, `${name}.ts`), 'utf8');
      expect(src, name).toMatch(/export function mount\(\s*root: HTMLElement/);
      expect(src, name).toMatch(/export function parseConfig\(json: unknown\)/);
      expect(src, name).toContain(`const NAME = '${name}';`);
      expect(src, name).toMatch(/^autoMount\(NAME, /m);
    }
  });

  it('never build HTML from strings (no innerHTML / outerHTML / insertAdjacentHTML / document.write)', () => {
    const files = [
      ...readdirSync(SRC).filter((f) => f.endsWith('.ts')).map((f) => join(SRC, f)),
      ...readdirSync(join(SRC, 'lib')).map((f) => join(SRC, 'lib', f)),
    ];
    for (const f of files) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
    }
    expect(existsSync(join(SRC, 'lib', 'markov-core.ts'))).toBe(true);
  });
});
