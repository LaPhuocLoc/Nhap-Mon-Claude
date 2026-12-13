// memory-span: see a list of words one at a time, type back what you remember, see which
// positions stuck. Illustrates the serial-position effect of human memory.
// Config: {"words": [str], "msPerWord": int}
import { type Segment, pattern, scoreRecall, segments } from './lib/memory-core.js';
import { autoMount, button, eyebrow, fail, focus, h, isObj, isTextList, present, readConfig, reducedMotion, uid } from './lib/dom.js';

const NAME = 'memory-span';

type Config = { words: string[]; msPerWord: number };

function parse(raw: unknown): Config | string {
  if (!isObj(raw)) return 'cấu hình phải là một object JSON';
  if (!isTextList(raw.words, 3)) return '"words" phải có ít nhất 3 chuỗi khác rỗng';
  if (raw.words.length > 40) return '"words" tối đa 40 từ';
  const ms = raw.msPerWord ?? 1500;
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 300 || ms > 10000) {
    return '"msPerWord" phải là số mili giây từ 300 đến 10000';
  }
  return { words: raw.words.map((w) => w.trim()), msPerWord: ms };
}

/**
 * Pure config check. The build runs it on every `::: widget` block, so a bad config fails
 * before it reaches a browser. Throws an Error that names the problem.
 */
export function parseConfig(json: unknown): Config {
  const parsed = parse(json);
  if (typeof parsed === 'string') throw new Error(parsed);
  return parsed;
}

const seconds = (ms: number): string => `${(ms / 1000).toFixed(1).replace(/\.0$/, '').replace('.', ',')} giây`;

export function mount(root: HTMLElement): void {
  if (root.hasAttribute('data-mounted')) return;
  const parsed = parse(readConfig(root));
  if (typeof parsed === 'string') return fail(NAME, parsed);
  const cfg: Config = parsed; // a const binding keeps the narrowing inside the closures below
  const n = cfg.words.length;
  const id = uid('mspan');
  let timer: ReturnType<typeof setTimeout> | undefined;

  const stage = h('div', { class: 'mspan-stage' });
  const ui = h('div', { class: 'wg wg-mspan' }, eyebrow(`Trò nhớ ${n} từ`), stage);

  const stopTimer = (): void => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  };

  function showIdle(focusStart = false): void {
    stopTimer();
    const start = button('Bắt đầu', 'btn btn-primary');
    start.addEventListener('click', play);
    stage.replaceChildren(
      h(
        'p',
        { class: 'mspan-intro' },
        `Bạn sẽ thấy ${n} từ, lần lượt từng từ, mỗi từ ${seconds(cfg.msPerWord)}. Cố nhớ càng nhiều càng tốt, đừng ghi ra giấy. Hết dãy, bạn gõ lại những từ còn nhớ, theo thứ tự nào cũng được.`,
      ),
      h('div', { class: 'wg-actions' }, start),
    );
    if (focusStart) focus(start);
  }

  function play(): void {
    ui.classList.toggle('is-reduced-motion', reducedMotion());
    const word = h('p', { class: 'mspan-word', 'aria-live': 'polite', 'aria-atomic': 'true' });
    const count = h('p', { class: 'mspan-count' });
    const ticks = cfg.words.map(() => h('li'));
    const stop = button('Dừng', 'btn');
    stop.addEventListener('click', () => showIdle(true));
    stage.replaceChildren(
      h('div', { class: 'mspan-card' }, word),
      h('div', { class: 'mspan-meter' }, count, h('ol', { class: 'mspan-progress', 'aria-hidden': 'true' }, ...ticks)),
      h('div', { class: 'wg-actions' }, stop),
    );
    focus(stop);

    const show = (i: number): void => {
      if (i >= n) return askRecall();
      word.textContent = cfg.words[i]!;
      // Restart the entrance animation for every word (CSS skips it under reduced motion).
      word.classList.remove('is-in');
      void word.offsetWidth;
      word.classList.add('is-in');
      count.textContent = `Từ ${i + 1}/${n}`;
      ticks.forEach((t, k) => {
        t.classList.toggle('is-done', k < i);
        t.classList.toggle('is-current', k === i);
      });
      timer = setTimeout(() => show(i + 1), cfg.msPerWord);
    };
    show(0);
  }

  function askRecall(): void {
    stopTimer();
    const ta = h('textarea', { id: `${id}-recall`, rows: 5, autocomplete: 'off', spellcheck: 'false', autocapitalize: 'none' });
    const check = button('Xem kết quả', 'btn btn-primary');
    check.addEventListener('click', () => showResult(ta.value));
    stage.replaceChildren(
      h('label', { class: 'mspan-label', for: ta.id }, 'Gõ lại những từ bạn nhớ (cách nhau bằng dấu phẩy hoặc xuống dòng)'),
      ta,
      h('div', { class: 'wg-actions' }, check),
    );
    focus(ta);
  }

  function showResult(typed: string): void {
    const r = scoreRecall(cfg.words, typed);
    const seg = segments(r.byPosition);
    const total = r.hits.length;
    const summary = h(
      'p',
      { class: 'mspan-summary', tabindex: -1 },
      'Bạn nhớ được ',
      h('strong', null, `${total}/${n}`),
      ' từ.',
    );

    const group = (title: string, from: number, s: Segment): HTMLElement => {
      const fill = h('span', { class: 'wg-bar-fill' });
      fill.style.width = `${s.size ? (s.hit / s.size) * 100 : 0}%`;
      const cells = cfg.words.slice(from, from + s.size).map((w, k) => {
        const hit = r.byPosition[from + k]!;
        return h(
          'li',
          { class: `mspan-cell ${hit ? 'is-hit' : 'is-miss'}` },
          h('span', { class: 'mspan-pos' }, String(from + k + 1)),
          h('span', { class: 'mspan-cell-word' }, w),
          h('span', { class: 'mspan-state' }, hit ? 'nhớ' : 'quên'),
        );
      });
      return h(
        'section',
        { class: 'mspan-group' },
        h(
          'p',
          { class: 'mspan-group-head' },
          h('span', { class: 'mspan-group-name' }, `${title} · từ ${from + 1}–${from + s.size}`),
          h('span', { class: 'mspan-group-count' }, `${s.hit}/${s.size}`),
        ),
        h('span', { class: 'wg-bar-track', 'aria-hidden': 'true' }, fill),
        h('ol', { class: 'mspan-cells', start: from + 1 }, ...cells),
      );
    };

    const f = seg.first;
    const m = seg.middle;
    const l = seg.last;
    const counts = `Bạn nhớ ${f.hit}/${f.size} từ ở đầu, ${m.hit}/${m.size} ở giữa và ${l.hit}/${l.size} ở cuối.`;
    const shape = pattern(seg);
    let note: string;
    if (total === n) note = `Bạn nhớ hết cả ${n} từ, nên lần này không thấy chênh lệch giữa các vị trí.`;
    else if (total === 0) note = 'Lần này bạn chưa gõ lại được từ nào trong danh sách. Thử lại xem, và đừng lo: trò này khó hơn bạn nghĩ.';
    else if (shape === 'both') note = `${counts} Kết quả của bạn đúng kiểu "đầu và cuối dễ nhớ hơn giữa": trí nhớ con người thường giữ tốt các mục đầu và cuối danh sách hơn các mục ở giữa.`;
    else if (shape === 'first') note = `${counts} Lần này phần đầu dễ nhớ hơn phần giữa, còn phần cuối thì không.`;
    else if (shape === 'last') note = `${counts} Lần này phần cuối dễ nhớ hơn phần giữa, còn phần đầu thì không.`;
    else note = `${counts} Lần này kết quả của bạn không theo kiểu "đầu và cuối dễ nhớ hơn giữa". Kiểu đó là xu hướng thấy rõ khi gộp nhiều người, nhiều lần thử; không phải lần nào cũng xuất hiện.`;

    const again = button('Làm lại', 'btn');
    again.addEventListener('click', () => showIdle(true));
    const extras = r.extras.length
      ? h('p', { class: 'mspan-extras wg-hint' }, `Không có trong danh sách: ${r.extras.join(', ')}.`)
      : null;
    stage.replaceChildren(
      ...present(
        summary,
        h(
          'div',
          { class: 'mspan-groups' },
          group('Đầu', 0, f),
          group('Giữa', f.size, m),
          group('Cuối', f.size + m.size, l),
        ),
        h('p', { class: 'mspan-note' }, note),
        extras,
        h('div', { class: 'wg-actions' }, again),
      ),
    );
    focus(summary);
  }

  showIdle();
  root.append(ui);
  root.setAttribute('data-mounted', '');
}

autoMount(NAME, mount);
