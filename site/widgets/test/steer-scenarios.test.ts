// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '../src/steer-scenarios.js';
import { byText, key, realConfig, widgetRoot } from './helpers.js';

type Step = { label: string; prompt?: string; response?: string; note?: string };
type Cfg = { scenarios: { title: string; steps: Step[] }[] };
const s07 = realConfig('07-dieu-huong/steer-scenarios') as Cfg;
const s08 = realConfig('08-khi-dac-tinh-va-cham/steer-scenarios') as Cfg;
const click = (el: Element): void => (el as HTMLElement).click();
const btn = (r: HTMLElement, label: string): HTMLButtonElement => byText<HTMLButtonElement>(r, 'button', label);
const tabs = (r: HTMLElement): HTMLButtonElement[] => [...r.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
const selected = (r: HTMLElement): number => tabs(r).findIndex((t) => t.getAttribute('aria-selected') === 'true');
const counter = (r: HTMLElement): string => r.querySelector('.steer-counter')!.textContent!;

afterEach(() => vi.restoreAllMocks());

describe('steer-scenarios', () => {
  it('mounts the real lesson-07 config as ARIA tabs plus a select for narrow screens', () => {
    const r = widgetRoot('steer-scenarios', s07);
    mount(r);
    expect(r.hasAttribute('data-mounted')).toBe(true);
    const list = r.querySelector('[role="tablist"]')!;
    expect(list.getAttribute('aria-label')).toBeTruthy();
    expect(tabs(r).map((t) => t.textContent)).toEqual(['Tình huống 1', 'Tình huống 2', 'Tình huống 3']);
    expect(tabs(r).map((t) => t.tabIndex)).toEqual([0, -1, -1]);
    const panel = r.querySelector('[role="tabpanel"]')!;
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs(r)[0]!.id);
    expect(tabs(r)[0]!.getAttribute('aria-controls')).toBe(panel.id);
    const sel = r.querySelector<HTMLSelectElement>('select')!;
    expect([...sel.options].map((o) => o.textContent)).toEqual(s07.scenarios.map((s) => s.title));
    expect(r.querySelector('.steer-title')!.textContent).toBe(s07.scenarios[0]!.title);
  });

  it('shows prompt as "Bạn gửi" and response as "Claude trả lời", verbatim with line breaks', () => {
    const r = widgetRoot('steer-scenarios', s07);
    mount(r);
    const step = s07.scenarios[0]!.steps[0]!;
    expect(r.querySelector('.steer-label')!.textContent).toBe(step.label);
    const user = r.querySelector('.steer-msg-user')!;
    expect(user.querySelector('.steer-msg-who')!.textContent).toBe('Bạn gửi');
    expect(user.querySelector('.steer-text')!.textContent).toBe(step.prompt);
    const claude = r.querySelector('.steer-msg-claude')!;
    expect(claude.querySelector('.steer-msg-who')!.textContent).toBe('Claude trả lời');
    expect(claude.querySelector('.steer-text')!.textContent).toBe(step.response);
    expect(r.querySelector('.steer-note')).toBeNull();
    expect(r.querySelector('.steer-step')!.textContent).not.toContain('null');
    expect(counter(r)).toBe('Bước 1/4');
    expect(btn(r, 'Bước trước').disabled).toBe(true);
  });

  it('steps forward and back; notes render as a callout', () => {
    const r = widgetRoot('steer-scenarios', s07);
    mount(r);
    click(btn(r, 'Bước tiếp'));
    expect(counter(r)).toBe('Bước 2/4');
    expect(r.querySelector('.steer-counter')!.getAttribute('aria-live')).toBe('polite');
    expect(r.querySelector('.steer-msg-user')).toBeNull();
    expect(r.querySelector('.steer-step')!.textContent).not.toMatch(/null|undefined/);
    expect(r.querySelector('.steer-note')!.textContent).toContain(s07.scenarios[0]!.steps[1]!.note!);
    expect(r.querySelector('.steer-note-title')!.textContent).toBe('Nhận xét');
    click(btn(r, 'Bước trước'));
    expect(counter(r)).toBe('Bước 1/4');
    const dots = [...r.querySelectorAll<HTMLButtonElement>('.steer-dots button')];
    expect(dots.length).toBe(4);
    click(dots[3]!);
    expect(counter(r)).toBe('Bước 4/4');
    expect(dots[3]!.getAttribute('aria-current')).toBe('step');
  });

  it('at the last step "Bước tiếp" becomes "Sang tình huống tiếp"; each scenario remembers its step', () => {
    const r = widgetRoot('steer-scenarios', s07);
    mount(r);
    click([...r.querySelectorAll('.steer-dots button')][3]!);
    click(btn(r, 'Sang tình huống tiếp'));
    expect(selected(r)).toBe(1);
    expect(counter(r)).toBe('Bước 1/4');
    click(btn(r, 'Bước tiếp'));
    click(tabs(r)[0]!);
    expect(counter(r)).toBe('Bước 4/4');
    click(tabs(r)[1]!);
    expect(counter(r)).toBe('Bước 2/4');
    click(tabs(r)[2]!);
    click([...r.querySelectorAll('.steer-dots button')][3]!);
    expect(btn(r, 'Bước tiếp').disabled).toBe(true);
  });

  it('tabs follow the ARIA keyboard pattern and stay in sync with the select', () => {
    const r = widgetRoot('steer-scenarios', s07);
    mount(r);
    tabs(r)[0]!.focus();
    key(tabs(r)[0]!, 'ArrowRight');
    expect(selected(r)).toBe(1);
    expect(document.activeElement).toBe(tabs(r)[1]);
    expect(tabs(r).map((t) => t.tabIndex)).toEqual([-1, 0, -1]);
    key(tabs(r)[1]!, 'End');
    expect(selected(r)).toBe(2);
    key(tabs(r)[2]!, 'ArrowRight');
    expect(selected(r)).toBe(0);
    key(tabs(r)[0]!, 'ArrowLeft');
    expect(selected(r)).toBe(2);
    key(tabs(r)[2]!, 'Home');
    expect(selected(r)).toBe(0);
    const sel = r.querySelector<HTMLSelectElement>('select')!;
    expect(sel.value).toBe('0');
    sel.value = '2';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    expect(selected(r)).toBe(2);
    expect(r.querySelector('.steer-title')!.textContent).toBe(s07.scenarios[2]!.title);
  });

  it('ignores arrow keys pressed with Alt, Ctrl or Meta (browser and screen-reader shortcuts)', () => {
    const r = widgetRoot('steer-scenarios', s07);
    mount(r);
    tabs(r)[0]!.focus();
    for (const mod of ['altKey', 'ctrlKey', 'metaKey'] as const) {
      for (const k of ['ArrowRight', 'ArrowLeft', 'Home', 'End']) {
        const ev = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, [mod]: true });
        tabs(r)[0]!.dispatchEvent(ev);
        expect(selected(r), `${mod}+${k}`).toBe(0);
        expect(ev.defaultPrevented, `${mod}+${k}`).toBe(false);
      }
    }
    key(tabs(r)[0]!, 'ArrowRight');
    expect(selected(r)).toBe(1);
  });

  it('tab names carry the scenario title and start with the visible label', () => {
    for (const cfg of [s07, s08]) {
      const r = widgetRoot('steer-scenarios', cfg);
      mount(r);
      tabs(r).forEach((t, i) => {
        const name = t.getAttribute('aria-label')!;
        expect(name.startsWith(`${t.textContent}: `), name).toBe(true);
        // the title without its own numbering ("Tình huống 1:" / "1.") follows the visible label
        const bare = cfg.scenarios[i]!.title.replace(/^\s*(?:tình huống\s*\d+\s*[:.]|\d+\s*[.:)])\s*/i, '');
        expect(name).toBe(`Tình huống ${i + 1}: ${bare}`);
        expect(name).not.toMatch(/Tình huống \d+: Tình huống/);
      });
    }
  });

  it('mounts the real lesson-08 config; long answers scroll in a box that can be expanded', () => {
    const r = widgetRoot('steer-scenarios', s08);
    mount(r);
    expect(tabs(r).length).toBe(4);
    const box = r.querySelector<HTMLElement>('.steer-msg-claude .steer-text')!;
    expect(box.classList.contains('is-clamped')).toBe(true);
    expect(box.getAttribute('tabindex')).toBe('0');
    const toggle = btn(r, 'Xem toàn bộ câu trả lời');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    click(toggle);
    expect(box.classList.contains('is-clamped')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.textContent).toBe('Thu gọn');
    // A step with prompt, response and note shows all three.
    click(btn(r, 'Bước tiếp'));
    click(btn(r, 'Bước tiếp'));
    expect(r.querySelector('.steer-msg-user')).not.toBeNull();
    expect(r.querySelector('.steer-msg-claude')).not.toBeNull();
    expect(r.querySelector('.steer-note')).not.toBeNull();
  });

  it('short answers are not clamped', () => {
    const r = widgetRoot('steer-scenarios', s08);
    mount(r);
    click(tabs(r)[2]!); // "Phép tính…, chỉ trả lời con số": a 16-character answer
    expect(r.querySelector('.steer-msg-claude .steer-text')!.classList.contains('is-clamped')).toBe(false);
    expect(r.querySelector('.steer-msg-claude button')).toBeNull();
  });

  it('shows markup in prompts and answers as plain text', () => {
    const r = widgetRoot('steer-scenarios', {
      scenarios: [{ title: '<b>T</b>', steps: [{ label: 'x', prompt: '<img src=x>', response: '**đậm**\n<i>y</i>' }] }],
    });
    mount(r);
    expect(r.querySelector('.steer-panel img, .steer-panel i, .steer-panel b')).toBeNull();
    expect(r.querySelector('.steer-msg-claude .steer-text')!.textContent).toBe('**đậm**\n<i>y</i>');
    expect(r.querySelector('.steer-title')!.textContent).toBe('<b>T</b>');
  });

  it('keeps the fallback on an invalid config', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    for (const bad of [{ scenarios: [] }, { scenarios: [{ title: 'a', steps: [{ label: 'x' }] }] }]) {
      const r = widgetRoot('steer-scenarios', bad);
      mount(r);
      expect(r.hasAttribute('data-mounted')).toBe(false);
    }
    expect(warn).toHaveBeenCalledTimes(2);
  });
});
