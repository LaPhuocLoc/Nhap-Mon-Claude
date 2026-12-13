// markov: a tiny next-word machine. Step 1 trains on sample messages (count which word follows
// which); step 2 writes from `start`, one sampled word at a time, with a temperature slider.
// Config: {"messages": [str], "start": str, "maxWords": int}
import { type Choice, type Counts, distribution, sample, stats, tokenize, train } from './lib/markov-core.js';
import { autoMount, button, eyebrow, fail, focus, h, isObj, isText, isTextList, num, pct, readConfig, uid } from './lib/dom.js';

const NAME = 'markov';

type Config = { messages: string[]; start: string; maxWords: number };
type Options = { rnd?: () => number };

function parse(raw: unknown): Config | string {
  if (!isObj(raw)) return 'cấu hình phải là một object JSON';
  if (!isTextList(raw.messages, 1)) return '"messages" phải có ít nhất 1 chuỗi khác rỗng';
  if (!isText(raw.start) || tokenize(raw.start).length !== 1) return '"start" phải là đúng một từ';
  const max = raw.maxWords ?? 8;
  if (typeof max !== 'number' || !Number.isInteger(max) || max < 2 || max > 50) {
    return '"maxWords" phải là số nguyên từ 2 đến 50';
  }
  return { messages: raw.messages, start: tokenize(raw.start)[0]!, maxWords: max };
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

function tempHint(t: number): string {
  if (t === 0) return 'Bằng 0: luôn lấy từ đứng đầu bảng (nếu nhiều từ ngang điểm thì chia đều cho chúng). Viết lại nhiều lần, câu gần như lặp lại.';
  if (t < 0.95) return 'Thấp: xác suất dồn về những từ hay gặp nhất. Câu chắc chắn hơn, dễ lặp lại.';
  if (t <= 1.05) return 'Bằng 1: xác suất đúng bằng tần suất máy đã đếm được.';
  return 'Cao: xác suất được san đều hơn, từ ít gặp có thêm cơ hội. Câu đa dạng hơn nhưng dễ lộn xộn.';
}

/** Horizontal probability bars. `onPick` turns each row into a button. */
function bars(
  choices: Choice[],
  counts: Record<string, number> | undefined,
  onPick?: (word: string) => void,
): HTMLUListElement {
  const list = h('ul', { class: onPick ? 'wg-bars is-interactive' : 'wg-bars' });
  for (const c of choices) {
    const label = counts ? `${counts[c.word]} lần · ${pct(c.p)}` : pct(c.p);
    const fill = h('span', { class: 'wg-bar-fill' });
    fill.style.width = `${(c.p * 100).toFixed(2)}%`;
    const parts = [
      h('span', { class: 'wg-bar-word' }, c.word),
      h('span', { class: 'wg-bar-track', 'aria-hidden': 'true' }, fill),
      h('span', { class: 'wg-bar-num' }, label),
    ];
    if (onPick) {
      const b = h('button', { type: 'button', class: 'wg-bar-row', 'aria-label': `${c.word}, ${pct(c.p)}` }, ...parts);
      b.addEventListener('click', () => onPick(c.word));
      list.append(h('li', null, b));
    } else {
      list.append(h('li', { class: 'wg-bar-row' }, ...parts));
    }
  }
  return list;
}

export function mount(root: HTMLElement, opts: Options = {}): void {
  if (root.hasAttribute('data-mounted')) return;
  const parsed = parse(readConfig(root));
  if (typeof parsed === 'string') return fail(NAME, parsed);
  const cfg: Config = parsed; // a const binding keeps the narrowing inside the closures below
  const rnd = opts.rnd ?? Math.random;
  const id = uid('markov');
  const total = cfg.messages.length;

  let trained = 0;
  let counts: Counts = train([]);
  let words: string[] = [cfg.start];
  let fresh = 0; // how many words at the end of `words` were just added (highlighted)
  let temperature = 1;
  let shownWord = cfg.start;

  // ---------- Bước 1: huấn luyện ----------
  const msgItems = cfg.messages.map((m) => h('li', null, m));
  const msgList = h('ol', { class: 'markov-messages' }, ...msgItems);
  const statsLine = h('p', { class: 'markov-stats', 'aria-live': 'polite', tabindex: -1 });
  const addOne = button('Thêm tin nhắn tiếp theo', 'btn btn-primary');
  const addAll = button('Thêm tất cả');
  const reTrain = button('Học lại từ đầu', 'btn', { hidden: true });
  const wordSelect = h('select', { class: 'markov-word', id: `${id}-word` });
  const table = h('div', { class: 'markov-table' });

  // ---------- Bước 2: sinh câu ----------
  const sentence = h('p', { class: 'markov-sentence' });
  // Focus target when the control a keyboard user pressed disappears: the sentence the machine wrote.
  const sentenceBox = h('div', { class: 'markov-sentence-box', tabindex: -1 }, sentence);
  const nextIntro = h('p', { class: 'markov-next-intro' });
  const nextList = h('div', { class: 'markov-next' });
  const range = h('input', { type: 'range', id: `${id}-t`, min: 0, max: 2, step: 0.1, value: 1 });
  const out = h('output', { for: `${id}-t`, class: 'markov-temp-value' }, '1,0');
  const hint = h('p', { class: 'markov-temp-hint wg-hint' }, tempHint(1));
  const pickBtn = button('Chọn từ kế tiếp', 'btn btn-primary');
  const runBtn = button('Viết tiếp đến hết');
  const resetBtn = button('Làm lại');
  const status = h('p', { class: 'markov-status', 'aria-live': 'polite' });

  const last = (): string => words[words.length - 1]!;
  const dist = (): Choice[] => distribution(counts, last(), temperature);
  const full = (): boolean => words.length >= cfg.maxWords;

  function renderTraining(): void {
    const s = stats(cfg.messages.slice(0, trained));
    statsLine.textContent = `Đã học ${trained}/${total} tin nhắn · ${s.words} từ riêng biệt · ${s.transitions} lượt chuyển tiếp`;
    msgItems.forEach((li, i) => {
      li.classList.toggle('is-trained', i < trained);
      li.classList.toggle('is-new', i === trained - 1);
    });
    addOne.disabled = addAll.disabled = trained >= total;
    reTrain.hidden = trained === 0;

    // Words that have at least one successor, most transitions first; keep the current pick.
    const known = Object.keys(counts).sort((a, b) => {
      const n = (w: string): number => Object.values(counts[w]!).reduce((x, y) => x + y, 0);
      return n(b) - n(a) || a.localeCompare(b, 'vi');
    });
    if (!known.includes(shownWord)) shownWord = known.includes(cfg.start) ? cfg.start : (known[0] ?? cfg.start);
    wordSelect.replaceChildren(...known.map((w) => h('option', { value: w }, w)));
    wordSelect.disabled = known.length === 0;
    if (known.length) wordSelect.value = shownWord;
    const d = distribution(counts, shownWord, 1);
    table.replaceChildren(
      d.length
        ? bars(d, counts[shownWord])
        : h('p', { class: 'wg-empty' }, 'Máy chưa học gì. Bấm «Thêm tin nhắn tiếp theo» để bắt đầu.'),
    );
  }

  function renderWriting(): void {
    sentence.replaceChildren(
      ...words.map((w, i) =>
        h('span', { class: `markov-token${i >= words.length - fresh && i > 0 ? ' is-new' : ''}` }, w),
      ),
    );
    const d = dist();
    if (full()) {
      nextIntro.textContent = `Câu đã đủ ${cfg.maxWords} từ, mức tối đa của bài thử này.`;
      nextList.replaceChildren();
    } else if (d.length === 0) {
      nextIntro.textContent = '';
      nextList.replaceChildren(
        h(
          'p',
          { class: 'wg-empty' },
          trained === 0
            ? `Máy chưa biết từ nào đứng sau «${last()}». Hãy cho máy học ít nhất một tin nhắn ở Bước 1.`
            : `Trong các tin nhắn đã học, chưa có từ nào đứng sau «${last()}», nên máy không viết tiếp được.`,
        ),
      );
    } else {
      nextIntro.textContent = `Sau «${last()}», ở temperature ${num(temperature, 1)}, máy chấm điểm các từ như sau. Bấm một từ để tự chọn, hoặc để máy bốc thăm:`;
      nextList.replaceChildren(
        bars(d, undefined, (w) =>
          rescue(() => append([w], `Bạn chọn «${w}».`), () => nextList.querySelector('button') ?? sentenceBox),
        ),
      );
    }
    const stuck = full() || d.length === 0;
    pickBtn.disabled = runBtn.disabled = stuck;
  }

  function append(added: string[], message: string): void {
    words = [...words, ...added];
    fresh = added.length;
    status.textContent = message;
    renderWriting();
  }

  function stopReason(): string {
    if (full()) return `Dừng: câu đã đủ ${cfg.maxWords} từ.`;
    return `Dừng: chưa có từ nào từng đứng sau «${last()}» trong dữ liệu đã học.`;
  }

  function pickOne(): void {
    const d = dist();
    if (d.length === 0 || full()) return;
    const w = sample(d, rnd);
    const p = d.find((c) => c.word === w)!.p;
    words = [...words, w];
    fresh = 1;
    const tail = full() || dist().length === 0 ? ` ${stopReason()}` : '';
    status.textContent = `Máy bốc được «${w}» (xác suất ${pct(p)}).${tail}`;
    renderWriting();
  }

  function runToEnd(): void {
    const added: string[] = [];
    while (!full() && dist().length > 0) {
      const w = sample(dist(), rnd);
      words.push(w);
      added.push(w);
    }
    fresh = added.length;
    status.textContent = `Máy viết thêm ${added.length} từ. ${stopReason()}`;
    renderWriting();
  }

  /**
   * Run `action`; if it removed, disabled or hid the control that had focus inside the widget,
   * move focus to `to()` so keyboard users are not dropped to <body>.
   */
  function rescue(action: () => void, to: () => HTMLElement): void {
    const had = document.activeElement;
    const inside = had instanceof HTMLElement && ui.contains(had);
    action();
    if (!inside) return;
    const gone = !had.isConnected || (had as HTMLButtonElement).disabled === true || had.closest('[hidden]') !== null;
    if (gone) focus(to());
  }
  const toTable = (): HTMLElement => (wordSelect.disabled ? statsLine : wordSelect);

  function setTrained(n: number): void {
    trained = Math.max(0, Math.min(total, n));
    counts = train(cfg.messages.slice(0, trained));
    renderTraining();
    renderWriting();
  }

  addOne.addEventListener('click', () => rescue(() => setTrained(trained + 1), toTable));
  addAll.addEventListener('click', () => rescue(() => setTrained(total), toTable));
  reTrain.addEventListener('click', () =>
    rescue(
      () => {
        words = [cfg.start];
        fresh = 0;
        status.textContent = '';
        setTrained(0);
      },
      () => addOne,
    ),
  );
  wordSelect.addEventListener('change', () => {
    shownWord = wordSelect.value;
    renderTraining();
  });
  range.addEventListener('input', () => {
    temperature = Math.round(Number(range.value) * 10) / 10;
    out.textContent = num(temperature, 1);
    hint.textContent = tempHint(temperature);
    renderWriting();
  });
  pickBtn.addEventListener('click', () => rescue(pickOne, () => sentenceBox));
  runBtn.addEventListener('click', () => rescue(runToEnd, () => sentenceBox));
  resetBtn.addEventListener('click', () => {
    words = [cfg.start];
    fresh = 0;
    status.textContent = '';
    renderWriting();
  });

  const step1 = h(
    'section',
    { class: 'wg-section markov-train', 'aria-labelledby': `${id}-s1` },
    h('p', { class: 'wg-step-title', id: `${id}-s1` }, h('span', { class: 'wg-step-num' }, 'Bước 1'), 'Huấn luyện'),
    h('p', { class: 'wg-hint' }, 'Mỗi tin nhắn đưa vào, máy chỉ làm một việc: đếm xem từ nào đứng ngay sau từ nào.'),
    msgList,
    statsLine,
    h('div', { class: 'wg-actions' }, addOne, addAll, reTrain),
    h(
      'div',
      { class: 'markov-table-head' },
      h('label', { for: `${id}-word` }, 'Bảng đếm: những từ đã đứng ngay sau'),
      wordSelect,
    ),
    table,
  );

  const step2 = h(
    'section',
    { class: 'wg-section markov-write', 'aria-labelledby': `${id}-s2` },
    h('p', { class: 'wg-step-title', id: `${id}-s2` }, h('span', { class: 'wg-step-num' }, 'Bước 2'), 'Sinh câu'),
    sentenceBox,
    nextIntro,
    nextList,
    h(
      'div',
      { class: 'markov-temp' },
      h('label', { for: `${id}-t` }, 'Temperature'),
      h(
        'div',
        { class: 'markov-temp-control' },
        range,
        h(
          'div',
          { class: 'markov-temp-scale', 'aria-hidden': 'true' },
          h('span', null, '0 · chắc chắn'),
          h('span', null, '1 · gốc'),
          h('span', null, '2 · đa dạng'),
        ),
      ),
      out,
    ),
    hint,
    h(
      'p',
      { class: 'wg-hint' },
      'Ở cỗ máy nhỏ này, temperature chỉ chia lại xác suất giữa những từ máy đã từng thấy; nó không tạo ra từ mới.',
    ),
    h('div', { class: 'wg-actions' }, pickBtn, runBtn, resetBtn),
    status,
  );

  const ui = h('div', { class: 'wg wg-markov' }, eyebrow('Cỗ máy đoán chữ mini'), step1, step2);
  renderTraining();
  renderWriting();
  root.append(ui);
  root.setAttribute('data-mounted', '');
}

autoMount(NAME, (el) => mount(el));
