// os-tabs: macOS / Windows panels as ARIA tabs. Built by `::: os-tabs` (tools/src/build/components/os-tabs.ts).
// Without this script both panels are shown, each under its own heading; mounting hides the headings
// and all panels but one. The chosen OS is remembered (localStorage when allowed) and shared by every
// os-tabs on the page. No config: the block is the content.
import { autoMount, focus, h, isObj, uid } from './lib/dom.js';

const NAME = 'os-tabs';
export const OS_KEY = 'khoa-hoc:os';
type Os = 'macos' | 'windows';
const OSES: readonly Os[] = ['macos', 'windows'];
const isOs = (x: unknown): x is Os => x === 'macos' || x === 'windows';

/** The build passes `{}`; nothing to configure. */
export function parseConfig(json: unknown): Record<string, never> {
  if (json !== undefined && !isObj(json)) throw new Error('cấu hình phải là một object (hoặc để trống)');
  return {};
}

function stored(): Os | null {
  try {
    const v = window.localStorage.getItem(OS_KEY);
    return isOs(v) ? v : null;
  } catch {
    return null; // file:// may block storage
  }
}

function remember(os: Os): void {
  try {
    window.localStorage.setItem(OS_KEY, os);
  } catch {
    /* the choice only lasts for this page */
  }
}

/** The learner's likely OS: a remembered choice first, then the browser, then macOS (the course default). */
function initial(): Os {
  const s = stored();
  if (s) return s;
  return /Windows|Win32|Win64/i.test(typeof navigator === 'undefined' ? '' : navigator.userAgent) ? 'windows' : 'macos';
}

/** Every mounted block, so one choice moves them all. */
const mounted = new Set<(os: Os) => void>();

export function mount(root: HTMLElement): void {
  const panels = new Map<Os, HTMLElement>();
  for (const p of root.querySelectorAll<HTMLElement>(':scope > .os-panel[data-os]')) {
    const os = p.dataset.os;
    if (isOs(os)) panels.set(os, p);
  }
  if (!OSES.every((os) => panels.has(os))) {
    throw new Error('thiếu một trong hai phần macOS / Windows');
  }

  const id = uid('ostabs');
  const tabs = OSES.map((os) => {
    const panel = panels.get(os)!;
    panel.id = `${id}-panel-${os}`;
    const tab = h(
      'button',
      {
        type: 'button',
        role: 'tab',
        id: `${id}-tab-${os}`,
        class: 'os-tab',
        'aria-controls': panel.id,
        'aria-selected': 'false',
        tabindex: -1,
      },
      panel.dataset.label ?? os,
    );
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => choose(os, true));
    return tab;
  });
  const list = h('div', { role: 'tablist', class: 'os-tablist', 'aria-label': 'Hệ điều hành' }, ...tabs);
  let current: Os = initial();

  list.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; // leave browser and screen-reader shortcuts alone
    const i = OSES.indexOf(current);
    const last = OSES.length - 1;
    const to =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(OSES[to]!, true);
    focus(tabs[to]);
  });

  function show(os: Os): void {
    current = os;
    OSES.forEach((o, i) => {
      const on = o === os;
      tabs[i]!.setAttribute('aria-selected', String(on));
      tabs[i]!.tabIndex = on ? 0 : -1;
      panels.get(o)!.hidden = !on;
    });
  }

  /** `user`: the learner picked it (remember and tell the other blocks). */
  function choose(os: Os, user: boolean): void {
    show(os);
    if (user) {
      remember(os);
      mounted.forEach((f) => f(os));
    }
  }

  show(current);
  root.prepend(list);
  mounted.add(show);
  root.setAttribute('data-mounted', '');
}

autoMount(NAME, mount, `.os-tabs[data-widget="${NAME}"]`);
