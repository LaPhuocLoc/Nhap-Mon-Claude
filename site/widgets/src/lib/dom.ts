// Small DOM helpers shared by the widgets (each widget bundle gets its own copy).
// Text always goes in through text nodes / textContent, never through HTML strings.

type Child = Node | string | number | null | undefined | false;
type Attrs = Record<string, string | number | boolean | null | undefined>;

function setAttrs(e: Element, attrs: Attrs | null | undefined): void {
  if (!attrs) return;
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') e.setAttribute('class', String(v));
    else e.setAttribute(k, v === true ? '' : String(v));
  }
}

function addChildren(e: Element, children: Child[]): void {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    e.append(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
}

/** Drop null / undefined / false, for `el.replaceChildren(...present(a, cond ? b : null))`. */
export function present(...children: Child[]): (Node | string)[] {
  return children.flatMap((c) =>
    c === null || c === undefined || c === false ? [] : [typeof c === 'number' ? String(c) : c],
  );
}

/** `h('button', { class: 'btn', type: 'button' }, 'Bấm')` */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs?: Attrs | null,
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  setAttrs(e, attrs);
  addChildren(e, children);
  return e;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

export function s<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Attrs | null,
  ...children: Child[]
): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVG_NS, tag) as SVGElementTagNameMap[K];
  setAttrs(e, attrs);
  addChildren(e, children);
  return e;
}

export function button(label: string, cls = 'btn', attrs?: Attrs): HTMLButtonElement {
  return h('button', { type: 'button', class: cls, ...attrs }, label);
}

/** Small uppercase label at the top of a widget. */
export const eyebrow = (text: string): HTMLParagraphElement => h('p', { class: 'wg-eyebrow' }, text);

/** Parsed child `<script type="application/json">`, or undefined when missing or not JSON. */
export function readConfig(root: HTMLElement): unknown {
  const script = root.querySelector(':scope > script[type="application/json"]');
  if (!script) return undefined;
  try {
    return JSON.parse(script.textContent ?? '') as unknown;
  } catch {
    return undefined;
  }
}

/** One console warning; the server-rendered fallback stays visible. */
export function fail(widget: string, reason: string): void {
  console.warn(`[${widget}] Không gắn được widget: ${reason}. Giữ nguyên phần thay thế.`);
}

/** Validation helpers: return the problem as a Vietnamese sentence, or '' when fine. */
export const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
export const isText = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
export const isTextList = (x: unknown, min = 1): x is string[] =>
  Array.isArray(x) && x.length >= min && x.every(isText);

/**
 * Mount `mount` on every `.widget[data-widget="<name>"]` once the DOM is ready
 * (or on every element matching `selector`, for widgets that are not a framed `.widget`).
 * A throwing mount leaves that widget's fallback in place and is reported once.
 */
export function autoMount(
  name: string,
  mount: (el: HTMLElement) => void,
  selector: string = `.widget[data-widget="${name}"]`,
): void {
  if (typeof document === 'undefined') return;
  const run = (): void => {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      try {
        mount(el);
      } catch (err) {
        fail(name, (err as Error).message);
      }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
}

let counter = 0;
/** Unique id for aria wiring; pass a widget-specific prefix (each bundle has its own counter). */
export const uid = (prefix: string): string => `${prefix}-${++counter}`;

export function reducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

/** Vietnamese number: decimal comma. */
export function num(x: number, digits = 2): string {
  const f = x.toFixed(digits);
  return f.replace('.', ',');
}

/** Percentage for probabilities: 40%, 3,5%, <0,1%, >99% (never rounds a non-zero p to 0% or a p < 1 to 100%). */
export function pct(p: number): string {
  if (p <= 0) return '0%';
  if (p >= 1) return '100%';
  const x = p * 100;
  if (x < 0.1) return '<0,1%';
  if (x >= 99.5) return '>99%';
  if (x < 10) return `${num(x, 1).replace(/,0$/, '')}%`;
  return `${Math.round(x)}%`;
}

/** Move focus without scrolling the page (falls back for old browsers). */
export function focus(el: HTMLElement | SVGElement | null | undefined): void {
  if (!el) return;
  try {
    el.focus({ preventScroll: true });
  } catch {
    el.focus();
  }
}
