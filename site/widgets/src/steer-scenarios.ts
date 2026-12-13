// steer-scenarios: real prompts and real model answers, walked through step by step.
// Config: {"scenarios": [{"title": str, "steps": [{"label": str, "prompt"?: str, "response"?: str, "note"?: str}]}]}
// Prompts and responses are shown verbatim as quoted text (line breaks kept, markup not rendered).
import { autoMount, button, eyebrow, fail, h, isObj, isText, present, readConfig, reducedMotion, uid } from './lib/dom.js';

const NAME = 'steer-scenarios';
/** Answers longer than this scroll inside a box that the learner can expand. */
const CLAMP_CHARS = 700;
const CLAMP_LINES = 14;

type Step = { label: string; prompt?: string; response?: string; note?: string };
type Scenario = { title: string; steps: Step[] };

/** "Tình huống 1: …" / "1. …" -> "…": the tab already shows "Tình huống N". */
const bareTitle = (title: string): string =>
  title.replace(/^\s*(?:tình huống\s*\d+\s*[:.]|\d+\s*[.:)])\s*/i, '');

function parse(raw: unknown): Scenario[] | string {
  if (!isObj(raw) || !Array.isArray(raw.scenarios) || raw.scenarios.length === 0) {
    return '"scenarios" phải là mảng có ít nhất 1 tình huống';
  }
  const out: Scenario[] = [];
  for (const [i, sc] of raw.scenarios.entries()) {
    const where = `tình huống ${i + 1}`;
    if (!isObj(sc) || !isText(sc.title)) return `${where}: thiếu "title"`;
    if (!Array.isArray(sc.steps) || sc.steps.length === 0) return `${where}: "steps" phải có ít nhất 1 bước`;
    const steps: Step[] = [];
    for (const [k, st] of sc.steps.entries()) {
      if (!isObj(st) || !isText(st.label)) return `${where}, bước ${k + 1}: thiếu "label"`;
      for (const f of ['prompt', 'response', 'note'] as const) {
        if (st[f] !== undefined && typeof st[f] !== 'string') return `${where}, bước ${k + 1}: "${f}" phải là chuỗi`;
      }
      if (!isText(st.prompt) && !isText(st.response) && !isText(st.note)) {
        return `${where}, bước ${k + 1}: cần ít nhất một trong "prompt", "response", "note"`;
      }
      steps.push({
        label: st.label,
        prompt: isText(st.prompt) ? st.prompt : undefined,
        response: isText(st.response) ? st.response : undefined,
        note: isText(st.note) ? st.note : undefined,
      });
    }
    out.push({ title: sc.title, steps });
  }
  return out;
}

/**
 * Pure config check. The build runs it on every `::: widget` block, so a bad config fails
 * before it reaches a browser. Throws an Error that names the problem.
 */
export function parseConfig(json: unknown): Scenario[] {
  const parsed = parse(json);
  if (typeof parsed === 'string') throw new Error(parsed);
  return parsed;
}

export function mount(root: HTMLElement): void {
  if (root.hasAttribute('data-mounted')) return;
  const parsed = parse(readConfig(root));
  if (typeof parsed === 'string') return fail(NAME, parsed);
  const scenarios: Scenario[] = parsed;
  const id = uid('steer');
  const panelId = `${id}-panel`;
  const stepOf = scenarios.map(() => 0); // each scenario remembers where the learner was
  let current = 0;

  // ---------- scenario picker: ARIA tabs (wide) + select (narrow) ----------
  const tabs = scenarios.map((sc, i) => {
    const t = h(
      'button',
      {
        type: 'button',
        role: 'tab',
        id: `${id}-tab-${i}`,
        class: 'steer-tab',
        'aria-controls': panelId,
        'aria-selected': 'false',
        tabindex: -1,
        // Accessible name starts with the visible label (WCAG 2.5.3), then the scenario title.
        'aria-label': `Tình huống ${i + 1}: ${bareTitle(sc.title)}`,
        title: sc.title,
      },
      `Tình huống ${i + 1}`,
    );
    t.addEventListener('click', () => choose(i));
    return t;
  });
  const tablist = h('div', { role: 'tablist', class: 'steer-tabs', 'aria-label': 'Chọn tình huống' }, ...tabs);
  tablist.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; // leave browser and screen-reader shortcuts alone
    const last = tabs.length - 1;
    const to =
      e.key === 'ArrowRight' ? (current === last ? 0 : current + 1)
      : e.key === 'ArrowLeft' ? (current === 0 ? last : current - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(to);
    tabs[to]!.focus();
  });

  const select = h(
    'select',
    { id: `${id}-select`, class: 'steer-select' },
    ...scenarios.map((sc, i) => h('option', { value: i }, sc.title)),
  );
  select.addEventListener('change', () => choose(Number(select.value)));
  const selectWrap = h('div', { class: 'steer-select-wrap' }, h('label', { for: select.id }, 'Tình huống'), select);

  // ---------- panel ----------
  const title = h('p', { class: 'steer-title' });
  const dots = h('ol', { class: 'steer-dots' });
  const body = h('div', { class: 'steer-step' });
  const prev = button('Bước trước');
  const next = button('Bước tiếp', 'btn btn-primary');
  const counter = h('p', { class: 'steer-counter', 'aria-live': 'polite' });
  const panel = h(
    'div',
    { role: 'tabpanel', id: panelId, class: 'steer-panel' },
    title,
    dots,
    body,
    h('div', { class: 'steer-nav' }, prev, counter, next),
  );

  prev.addEventListener('click', () => go(stepOf[current]! - 1));
  next.addEventListener('click', () => {
    const steps = scenarios[current]!.steps;
    if (stepOf[current]! < steps.length - 1) go(stepOf[current]! + 1);
    else if (current < scenarios.length - 1) {
      choose(current + 1);
      bringIntoView();
    }
  });

  function bringIntoView(): void {
    if (panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView?.({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  }

  function message(kind: 'user' | 'claude', text: string): HTMLElement {
    const who = kind === 'user' ? 'Bạn gửi' : 'Claude trả lời';
    const fig = h('figure', { class: `steer-msg steer-msg-${kind}` }, h('figcaption', { class: 'steer-msg-who' }, who));
    if (kind === 'user') {
      fig.append(h('blockquote', { class: 'steer-text' }, text));
      return fig;
    }
    const long = text.length > CLAMP_CHARS || text.split('\n').length > CLAMP_LINES;
    const box = h(
      'div',
      long
        ? { class: 'steer-text is-clamped', tabindex: 0, role: 'region', 'aria-label': 'Câu trả lời của Claude, cuộn để đọc tiếp' }
        : { class: 'steer-text' },
      text,
    );
    fig.append(box);
    if (long) {
      const toggle = button('Xem toàn bộ câu trả lời', 'btn steer-expand', { 'aria-expanded': 'false' });
      toggle.addEventListener('click', () => {
        const open = box.classList.toggle('is-clamped') === false;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Thu gọn' : 'Xem toàn bộ câu trả lời';
        if (open) {
          box.removeAttribute('tabindex');
          box.removeAttribute('role');
          box.removeAttribute('aria-label');
        } else {
          box.setAttribute('tabindex', '0');
          box.setAttribute('role', 'region');
          box.setAttribute('aria-label', 'Câu trả lời của Claude, cuộn để đọc tiếp');
          box.scrollTop = 0;
        }
      });
      fig.append(toggle);
    }
    return fig;
  }

  function render(): void {
    const sc = scenarios[current]!;
    const k = stepOf[current]!;
    const st = sc.steps[k]!;
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === current));
      t.tabIndex = i === current ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[current]!.id);
    select.value = String(current);
    title.textContent = sc.title;

    // Rebuild the step buttons only when the scenario changes, so a focused one survives a step change.
    if (dots.dataset.scenario !== String(current)) {
      dots.dataset.scenario = String(current);
      dots.replaceChildren(
        ...sc.steps.map((s, i) => {
          const b = h(
            'button',
            { type: 'button', class: 'steer-dot', 'aria-label': `Bước ${i + 1}: ${s.label}`, title: s.label },
            h('span', { class: 'steer-dot-bar' }),
          );
          b.addEventListener('click', () => go(i));
          return h('li', null, b);
        }),
      );
    }
    dots.querySelectorAll('button').forEach((b, i) => {
      b.classList.toggle('is-done', i < k);
      if (i === k) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });

    const note = st.note
      ? h(
          'aside',
          { class: 'callout callout-note steer-note', role: 'note' },
          h('span', { class: 'callout-title steer-note-title' }, 'Nhận xét'),
          h('p', { class: 'steer-note-text' }, st.note),
        )
      : null;
    body.replaceChildren(
      ...present(
        h('p', { class: 'steer-label' }, st.label),
        st.prompt ? message('user', st.prompt) : null,
        st.response ? message('claude', st.response) : null,
        note,
      ),
    );

    counter.textContent = `Bước ${k + 1}/${sc.steps.length}`;
    prev.disabled = k === 0;
    const atEnd = k === sc.steps.length - 1;
    const more = current < scenarios.length - 1;
    next.textContent = atEnd && more ? 'Sang tình huống tiếp' : 'Bước tiếp';
    next.disabled = atEnd && !more;
    // A button that just became disabled drops focus to <body>; hand it to the other one.
    if (prev.disabled && document.activeElement === prev) next.focus();
    if (next.disabled && document.activeElement === next) prev.focus();
  }

  function go(k: number): void {
    const n = scenarios[current]!.steps.length;
    stepOf[current] = Math.max(0, Math.min(n - 1, k));
    render();
    bringIntoView();
  }

  function choose(i: number): void {
    current = i;
    render();
  }

  render();
  const ui = h(
    'div',
    { class: 'wg wg-steer' },
    eyebrow('Xem từng bước'),
    h('div', { class: 'steer-picker' }, tablist, selectWrap),
    panel,
  );
  root.append(ui);
  root.setAttribute('data-mounted', '');
}

autoMount(NAME, mount);
