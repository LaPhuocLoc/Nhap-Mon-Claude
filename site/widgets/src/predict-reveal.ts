// predict-reveal: guess first, then see the answer and why.
// Config: {"question": str, "choices": [str], "answerIndex": int, "explain": str}
import { autoMount, button, eyebrow, fail, focus, h, isObj, isText, isTextList, readConfig, uid } from './lib/dom.js';

const NAME = 'predict-reveal';

type Config = { question: string; choices: string[]; answerIndex: number; explain: string };

function parse(raw: unknown): Config | string {
  if (!isObj(raw)) return 'cấu hình phải là một object JSON';
  if (!isText(raw.question)) return '"question" phải là chuỗi khác rỗng';
  if (!isTextList(raw.choices, 2)) return '"choices" phải có ít nhất 2 chuỗi khác rỗng';
  const i = raw.answerIndex;
  if (typeof i !== 'number' || !Number.isInteger(i) || i < 0 || i >= raw.choices.length) {
    return '"answerIndex" phải là số nguyên trỏ vào "choices"';
  }
  if (!isText(raw.explain)) return '"explain" phải là chuỗi khác rỗng';
  return { question: raw.question, choices: raw.choices, answerIndex: i, explain: raw.explain };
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

export function mount(root: HTMLElement): void {
  if (root.hasAttribute('data-mounted')) return;
  const parsed = parse(readConfig(root));
  if (typeof parsed === 'string') return fail(NAME, parsed);
  const cfg: Config = parsed; // a const binding keeps the narrowing inside the closures below

  const group = uid('predict');
  const inputs: HTMLInputElement[] = [];
  const labels: HTMLLabelElement[] = [];
  const list = h('ul', { class: 'predict-choices' });
  cfg.choices.forEach((text, i) => {
    const input = h('input', { type: 'radio', name: group, value: i });
    const label = h('label', { class: 'predict-choice' }, input, h('span', { class: 'predict-choice-text' }, text));
    inputs.push(input);
    labels.push(label);
    list.append(h('li', null, label));
  });

  const lock = button('Chốt dự đoán', 'btn btn-primary', { disabled: true });
  const retry = button('Thử lại', 'btn', { hidden: true });
  const reveal = h('div', { class: 'predict-reveal', 'aria-live': 'polite', tabindex: -1 });
  const fieldset = h(
    'fieldset',
    { class: 'predict-fieldset' },
    h('legend', { class: 'predict-question' }, cfg.question),
    list,
  );

  const picked = (): number => inputs.findIndex((x) => x.checked);
  const tag = (text: string, kind: string): HTMLSpanElement => h('span', { class: `wg-tag ${kind}` }, text);

  fieldset.addEventListener('change', () => {
    labels.forEach((l, i) => l.classList.toggle('is-selected', inputs[i]!.checked));
    lock.disabled = picked() < 0;
  });

  lock.addEventListener('click', () => {
    const p = picked();
    if (p < 0) return;
    const a = cfg.answerIndex;
    inputs.forEach((x) => (x.disabled = true));
    labels.forEach((l) => l.classList.remove('is-selected'));
    labels[a]!.classList.add('is-answer');
    labels[a]!.append(tag('Đáp án', 'is-answer'));
    labels[p]!.classList.add('is-picked');
    labels[p]!.append(tag('Bạn chọn', 'is-picked'));
    const same = p === a;
    reveal.replaceChildren(
      h(
        'p',
        { class: 'predict-verdict' },
        same ? 'Dự đoán của bạn trùng với đáp án: ' : 'Dự đoán của bạn khác với đáp án. Đáp án là: ',
        h('strong', null, `«${cfg.choices[a]}»`),
        '.',
      ),
      h('p', { class: 'predict-explain' }, cfg.explain),
    );
    lock.hidden = true;
    retry.hidden = false;
    root.querySelector('.wg')?.classList.add('is-revealed');
    focus(reveal);
  });

  retry.addEventListener('click', () => {
    reveal.replaceChildren();
    labels.forEach((l) => {
      l.classList.remove('is-answer', 'is-picked', 'is-selected');
      l.querySelectorAll('.wg-tag').forEach((t) => t.remove());
    });
    inputs.forEach((x) => {
      x.checked = false;
      x.disabled = false;
    });
    lock.disabled = true;
    lock.hidden = false;
    retry.hidden = true;
    root.querySelector('.wg')?.classList.remove('is-revealed');
    focus(inputs[0]);
  });

  const ui = h(
    'div',
    { class: 'wg wg-predict' },
    eyebrow('Đoán trước'),
    fieldset,
    h('div', { class: 'wg-actions' }, lock, retry),
    reveal,
  );
  root.append(ui);
  root.setAttribute('data-mounted', '');
}

autoMount(NAME, mount);
