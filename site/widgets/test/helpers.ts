// Shared test helpers for widget tests: real course-1 configs and the widget markup the build emits.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

/** Course 1 lessons as committed; their `::: widget` blocks are the real configs the site ships. */
export const LESSONS_DIR = join(here, '..', '..', 'courses', '01-ban-chat-va-gioi-han-cua-ai', 'lessons');

export type RealWidget = { fallback: string; config: unknown };

/**
 * Every `::: widget <name>` block in `<dir>/*.md`, keyed `<lesson-slug>/<name>`.
 * Body = fallback text, then JSON starting at the first line that begins with `{` or `[`.
 */
export function readWidgetBlocks(dir: string = LESSONS_DIR): Record<string, RealWidget> {
  const out: Record<string, RealWidget> = {};
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const lines = readFileSync(join(dir, file), 'utf8').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const m = /^:::\s*widget\s+(\S+)\s*$/.exec(lines[i]!);
      if (!m) continue;
      let j = i + 1;
      while (j < lines.length && lines[j]!.trim() !== ':::') j++;
      const body = lines.slice(i + 1, j);
      const start = body.findIndex((l) => /^\s*[{[]/.test(l));
      const fallback = body.slice(0, start).join('\n').trim();
      out[`${file.slice(0, -3)}/${m[1]}`] = { fallback, config: JSON.parse(body.slice(start).join('\n')) };
      i = j;
    }
  }
  return out;
}

let cache: Record<string, RealWidget> | undefined;
export function realWidgets(): Record<string, RealWidget> {
  return (cache ??= readWidgetBlocks());
}

export function realConfig(key: string): unknown {
  const w = realWidgets()[key];
  if (!w) throw new Error(`no real widget config "${key}" in ${LESSONS_DIR}`);
  return structuredClone(w.config);
}

/** Same markup the build emits for `::: widget` (tools/src/build/components.ts). */
export function widgetHtml(name: string, config: unknown, fallback = 'Phần thay thế khi tắt JS.'): string {
  const json = (typeof config === 'string' ? config : JSON.stringify(config)).replace(/</g, '\\u003c');
  return `<div class="widget" data-widget="${name}"><script type="application/json">${json}</script><div class="widget-fallback"><p>${fallback}</p></div></div>`;
}

/** Replace the document body with one widget and return its root. */
export function widgetRoot(name: string, config: unknown, fallback?: string): HTMLElement {
  document.body.innerHTML = widgetHtml(name, config, fallback);
  return document.querySelector<HTMLElement>('.widget')!;
}

export const byText = <T extends Element = HTMLElement>(root: ParentNode, selector: string, text: string): T => {
  const hit = [...root.querySelectorAll<T>(selector)].find((e) => e.textContent?.trim() === text);
  if (!hit) throw new Error(`no ${selector} with text "${text}"`);
  return hit;
};

export const key = (el: Element, k: string): void => {
  el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
};
