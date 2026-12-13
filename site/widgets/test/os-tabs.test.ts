// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { osTabs } from '../../../tools/src/build/components/os-tabs.js';
import { createRenderContext, type RenderEnv } from '../../../tools/src/build/markdown.js';
import { OS_KEY, mount, parseConfig } from '../src/os-tabs.js';
import { key } from './helpers.js';

// The markup is what the build really emits for `::: os-tabs` (code blocks are stubbed: shiki does not run under jsdom).
const LINES = [
  '@macos ✓ 2026-12-14',
  '```bash',
  'echo mac',
  '```',
  '@windows chưa kiểm thử',
  '```powershell',
  'echo win',
  '```',
];

let html: string;
beforeAll(() => {
  const ctx = createRenderContext({ sourceFile: '/s/a.md', siteDir: '/s', pageFile: '/o/a.html', outDir: '/o' });
  const env: RenderEnv = { toc: [], ctx, line: 1 };
  const md = { render: (src: string) => `<pre><code>${src}</code></pre>\n` } as never;
  html = osTabs.render({ params: '', lines: LINES, md, env, inner: env, where: 'a.md:1' });
});

const roots = (): HTMLElement[] => [...document.querySelectorAll<HTMLElement>('.os-tabs')];
const tabs = (r: HTMLElement): HTMLButtonElement[] => [...r.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
const panels = (r: HTMLElement): HTMLElement[] => [...r.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
const selected = (r: HTMLElement): string =>
  tabs(r).find((t) => t.getAttribute('aria-selected') === 'true')!.textContent!;
const visible = (r: HTMLElement): string[] =>
  panels(r).filter((p) => !p.hidden).map((p) => p.dataset.os!);

function setUserAgent(ua: string): void {
  Object.defineProperty(window.navigator, 'userAgent', { value: ua, configurable: true });
}

beforeEach(() => {
  document.body.innerHTML = html;
  localStorage.clear();
  setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15');
});
afterEach(() => vi.restoreAllMocks());

describe('os-tabs: without JavaScript', () => {
  it('the server markup shows both panels, each with its heading', () => {
    const r = roots()[0]!;
    expect(r.querySelectorAll('.os-heading')).toHaveLength(2);
    expect([...r.querySelectorAll('.os-panel')].some((p) => (p as HTMLElement).hidden)).toBe(false);
    expect(r.querySelector('[role="tablist"]')).toBeNull();
  });
});

describe('os-tabs: ARIA tabs', () => {
  it('mounts a tablist with one tab per OS, labelled with the status', () => {
    const r = roots()[0]!;
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(true);
    const list = r.querySelector('[role="tablist"]')!;
    expect(list.getAttribute('aria-label')).toBeTruthy();
    expect(r.firstElementChild).toBe(list);
    expect(tabs(r).map((t) => t.textContent)).toEqual(['macOS ✓ 2026-12-14', 'Windows chưa kiểm thử']);
    expect(tabs(r).every((t) => t.type === 'button')).toBe(true);
  });

  it('wires tab ↔ panel with aria-controls / aria-labelledby and roving tabindex', () => {
    const r = roots()[0]!;
    mount(r);
    tabs(r).forEach((t, i) => {
      const p = panels(r)[i]!;
      expect(t.getAttribute('aria-controls')).toBe(p.id);
      expect(p.getAttribute('aria-labelledby')).toBe(t.id);
      expect(t.id).toBeTruthy();
    });
    expect(tabs(r).map((t) => t.tabIndex)).toEqual([0, -1]);
    expect(tabs(r).map((t) => t.getAttribute('aria-selected'))).toEqual(['true', 'false']);
    expect(visible(r)).toEqual(['macos']);
  });

  it('click switches the panel and remembers the choice', () => {
    const r = roots()[0]!;
    mount(r);
    tabs(r)[1]!.click();
    expect(selected(r)).toBe('Windows chưa kiểm thử');
    expect(visible(r)).toEqual(['windows']);
    expect(tabs(r).map((t) => t.tabIndex)).toEqual([-1, 0]);
    expect(localStorage.getItem(OS_KEY)).toBe('windows');
  });

  it('arrow keys, Home and End move between tabs and focus them', () => {
    const r = roots()[0]!;
    mount(r);
    document.body.append(r);
    tabs(r)[0]!.focus();
    key(tabs(r)[0]!, 'ArrowRight');
    expect(selected(r)).toMatch(/^Windows/);
    expect(document.activeElement).toBe(tabs(r)[1]);
    key(tabs(r)[1]!, 'ArrowRight');
    expect(selected(r)).toMatch(/^macOS/);
    key(tabs(r)[0]!, 'ArrowLeft');
    expect(selected(r)).toMatch(/^Windows/);
    key(tabs(r)[1]!, 'Home');
    expect(selected(r)).toMatch(/^macOS/);
    key(tabs(r)[0]!, 'End');
    expect(selected(r)).toMatch(/^Windows/);
  });

  it('leaves browser shortcuts alone', () => {
    const r = roots()[0]!;
    mount(r);
    const ev = new KeyboardEvent('keydown', { key: 'ArrowRight', altKey: true, bubbles: true, cancelable: true });
    tabs(r)[0]!.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(false);
    expect(selected(r)).toMatch(/^macOS/);
  });
});

describe('os-tabs: remembering the OS', () => {
  it('starts on the stored OS', () => {
    localStorage.setItem(OS_KEY, 'windows');
    const r = roots()[0]!;
    mount(r);
    expect(visible(r)).toEqual(['windows']);
  });

  it('without a stored choice, starts on Windows for a Windows browser, else on macOS', () => {
    setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    mount(roots()[0]!);
    expect(visible(roots()[0]!)).toEqual(['windows']);
    document.body.innerHTML = html;
    setUserAgent('Mozilla/5.0 (X11; Linux x86_64)');
    mount(roots()[0]!);
    expect(visible(roots()[0]!)).toEqual(['macos']);
  });

  it('ignores a stored value it does not know', () => {
    localStorage.setItem(OS_KEY, 'beos');
    mount(roots()[0]!);
    expect(visible(roots()[0]!)).toEqual(['macos']);
  });

  it('works when localStorage throws (file:// in some browsers)', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('denied');
    });
    const r = roots()[0]!;
    expect(() => mount(r)).not.toThrow();
    expect(() => tabs(r)[1]!.click()).not.toThrow();
    expect(visible(r)).toEqual(['windows']);
  });

  it('all os-tabs on a page follow one choice', () => {
    document.body.innerHTML = html + html;
    const [a, b] = roots() as [HTMLElement, HTMLElement];
    mount(a);
    mount(b);
    tabs(a)[1]!.click();
    expect(visible(a)).toEqual(['windows']);
    expect(visible(b)).toEqual(['windows']);
    expect(tabs(b).map((t) => t.getAttribute('aria-selected'))).toEqual(['false', 'true']);
    // ids stay unique across blocks
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('os-tabs: bad markup', () => {
  it('leaves the page readable (both panels) when a panel is missing', () => {
    const r = roots()[0]!;
    r.querySelector('[data-os="windows"]')!.remove();
    expect(() => mount(r)).toThrow(/macos.*windows|hai phần/);
    expect(r.hasAttribute('data-mounted')).toBe(false);
    expect(r.querySelector('[role="tablist"]')).toBeNull();
  });
});

describe('parseConfig', () => {
  it('takes the empty config the build passes', () => {
    expect(parseConfig({})).toEqual({});
    expect(parseConfig(undefined)).toEqual({});
  });
  it('rejects a config that is not an object', () => {
    expect(() => parseConfig([1])).toThrow(/object/);
    expect(() => parseConfig('x')).toThrow(/object/);
  });
});
