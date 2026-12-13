// embedding-map: a hand-made 2D "meaning map". Pick a word (or any spot) to see its k nearest words.
// Config: {"words": {"<từ>": [x, y], …}, "k": 3, "metric"?: "euclidean" | "cosine"}
// Coordinates are in -1..1, y pointing up. Nearness defaults to straight-line distance, because
// on a hand-placed map "close on the map" is what the learner sees (and a cluster sitting at
// the origin has no meaningful direction for cosine); "metric": "cosine" switches to cosine.
import { type Metric, type Neighbour, type Vec, nearest, nearestToPoint } from './lib/vector-core.js';
import { autoMount, button, eyebrow, fail, focus, h, isObj, num, readConfig, s } from './lib/dom.js';

const NAME = 'embedding-map';
const SCALE = 100; // map unit -> SVG user unit (avoids sub-1 font sizes, which some browsers clamp)
const HALF = 110; // 1.1 map units
const R = 2.2; // point radius
const FONT = 5.2; // label font size
const CHAR_W = 0.58; // average glyph width / font size, for label boxes

type Config = { words: Record<string, Vec>; k: number; metric: Metric };

function parse(raw: unknown): Config | string {
  if (!isObj(raw) || !isObj(raw.words)) return '"words" phải là object {"từ": [x, y]}';
  const entries = Object.entries(raw.words);
  if (entries.length < 2) return '"words" cần ít nhất 2 từ';
  for (const [w, v] of entries) {
    if (w.trim() === '') return 'có từ rỗng trong "words"';
    if (!Array.isArray(v) || v.length !== 2 || !v.every((x) => typeof x === 'number' && Number.isFinite(x) && Math.abs(x) <= 1.1)) {
      return `tọa độ của "${w}" phải là [x, y] với x, y trong khoảng -1..1`;
    }
  }
  const k = raw.k ?? 3;
  if (typeof k !== 'number' || !Number.isInteger(k) || k < 1) return '"k" phải là số nguyên dương';
  const metric = raw.metric ?? 'euclidean';
  if (metric !== 'euclidean' && metric !== 'cosine') return '"metric" chỉ nhận "euclidean" hoặc "cosine"';
  return { words: raw.words as Record<string, Vec>, k: Math.min(k, entries.length - 1), metric };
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

// ---------- label placement ----------

type Box = [number, number, number, number];
type Placed = { x: number; y: number; anchor: 'start' | 'middle' | 'end'; box: Box };

const area = (a: Box, b: Box): number =>
  Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));

/** Candidate label positions around a point at (x, y), preferred first. */
function candidates(x: number, y: number, w: number): Placed[] {
  const g = R + 1.4;
  const d = g * 0.75;
  const up = FONT * 0.92; // stacked Vietnamese diacritics reach high
  const down = FONT * 0.26;
  const make = (bx: number, base: number, anchor: Placed['anchor']): Placed => {
    const x0 = anchor === 'start' ? bx : anchor === 'end' ? bx - w : bx - w / 2;
    return { x: bx, y: base, anchor, box: [x0, base - up, x0 + w, base + down] };
  };
  const mid = y + (up - down) / 2;
  return [
    make(x + g, mid, 'start'),
    make(x - g, mid, 'end'),
    make(x, y - g - down, 'middle'),
    make(x, y + g + up, 'middle'),
    make(x + d, y - d - down, 'start'),
    make(x - d, y - d - down, 'end'),
    make(x + d, y + d + up, 'start'),
    make(x - d, y + d + up, 'end'),
  ];
}

/** Greedy placement that avoids other labels, other points and the map edge; refined in 3 passes. */
function placeLabels(pts: { x: number; y: number; text: string }[]): Placed[] {
  const dots: Box[] = pts.map((p) => [p.x - R - 0.6, p.y - R - 0.6, p.x + R + 0.6, p.y + R + 0.6]);
  const opts = pts.map((p) => candidates(p.x, p.y, [...p.text].length * FONT * CHAR_W));
  const chosen: (Placed | undefined)[] = pts.map(() => undefined);
  const cost = (i: number, c: Placed, rank: number): number => {
    let v = rank * 0.05;
    chosen.forEach((o, j) => {
      if (o && j !== i) v += area(c.box, o.box) * 10;
    });
    dots.forEach((b, j) => {
      if (j !== i) v += area(c.box, b) * 10;
    });
    const out = Math.max(0, -HALF - c.box[0]) + Math.max(0, c.box[2] - HALF) + Math.max(0, -HALF - c.box[1]) + Math.max(0, c.box[3] - HALF);
    return v + out * 50;
  };
  for (let pass = 0; pass < 3; pass++) {
    pts.forEach((_, i) => {
      let best = opts[i]![0]!;
      let bestCost = Infinity;
      opts[i]!.forEach((c, rank) => {
        const v = cost(i, c, rank);
        if (v < bestCost) {
          bestCost = v;
          best = c;
        }
      });
      chosen[i] = best;
    });
  }
  return chosen as Placed[];
}

// ---------- widget ----------

export function mount(root: HTMLElement): void {
  if (root.hasAttribute('data-mounted')) return;
  const parsed = parse(readConfig(root));
  if (typeof parsed === 'string') return fail(NAME, parsed);
  const cfg: Config = parsed; // a const binding keeps the narrowing inside the closures below
  const names = Object.keys(cfg.words);
  const pos = (w: string): { x: number; y: number } => ({ x: cfg.words[w]![0]! * SCALE, y: -cfg.words[w]![1]! * SCALE });
  const metricName = cfg.metric === 'cosine' ? 'độ tương đồng' : 'khoảng cách';

  const labels = placeLabels(names.map((w) => ({ ...pos(w), text: w })));
  const links = s('g', { class: 'emap-links' });
  const probe = s('g', { class: 'emap-probe-layer' });
  const points = new Map<string, SVGGElement>();
  const layer = s('g', { class: 'emap-points' });
  names.forEach((w, i) => {
    const { x, y } = pos(w);
    const l = labels[i]!;
    const g = s(
      'g',
      { class: 'emap-point', tabindex: 0, role: 'button', 'aria-label': w, 'aria-pressed': 'false', 'data-word': w },
      s('circle', { class: 'emap-hit', cx: x, cy: y, r: R * 2.6 }),
      s('circle', { class: 'emap-ring', cx: x, cy: y, r: R * 2 }),
      s('circle', { class: 'emap-dot', cx: x, cy: y, r: R }),
      s('text', { class: 'emap-label', x: l.x, y: l.y, 'text-anchor': l.anchor, 'font-size': FONT }, w),
    );
    points.set(w, g);
    layer.append(g);
  });

  const svg = s(
    'svg',
    {
      class: 'emap-svg',
      viewBox: `${-HALF} ${-HALF} ${2 * HALF} ${2 * HALF}`,
      role: 'group',
      'aria-label': `Bản đồ ${names.length} từ. Chọn một từ để xem ${cfg.k} từ gần nhất.`,
    },
    s('rect', { class: 'emap-bg', x: -HALF, y: -HALF, width: 2 * HALF, height: 2 * HALF, rx: 2 }),
    links,
    probe,
    layer,
  );

  const result = h('div', { class: 'emap-result', 'aria-live': 'polite' });
  const clearBtn = button('Bỏ chọn', 'btn emap-clear', { hidden: true });

  function draw(from: { x: number; y: number }, near: Neighbour[], heading: (Node | string)[]): void {
    links.replaceChildren(
      ...near.map((n) => {
        const to = pos(n.word);
        return s('line', { class: 'emap-link', x1: from.x, y1: from.y, x2: to.x, y2: to.y });
      }),
    );
    for (const n of near) points.get(n.word)!.classList.add('is-near');
    svg.classList.add('has-selection');
    result.replaceChildren(
      h('p', { class: 'emap-result-head' }, ...heading),
      h(
        'ol',
        { class: 'emap-result-list' },
        ...near.map((n) =>
          h(
            'li',
            null,
            h('span', { class: 'emap-result-word' }, n.word),
            ' ',
            h('span', { class: 'emap-result-score', title: metricName }, num(n.score)),
          ),
        ),
      ),
    );
    clearBtn.hidden = false;
  }

  function clear(announce = true): void {
    links.replaceChildren();
    probe.replaceChildren();
    svg.classList.remove('has-selection');
    points.forEach((g) => {
      g.classList.remove('is-selected', 'is-near');
      g.setAttribute('aria-pressed', 'false');
    });
    result.replaceChildren(
      h('p', { class: 'wg-hint' }, announce ? 'Đã bỏ chọn. ' : '', `Bấm vào một từ, hoặc một chỗ trống bất kỳ trên bản đồ, để xem ${cfg.k} từ gần nhất.`),
    );
    clearBtn.hidden = true;
  }

  function selectWord(w: string): void {
    clear(false);
    const g = points.get(w)!;
    g.classList.add('is-selected');
    g.setAttribute('aria-pressed', 'true');
    draw(pos(w), nearest(cfg.words, w, cfg.k, cfg.metric), ['Gần ', h('strong', null, `«${w}»`), ` nhất (${metricName}):`]);
  }

  function selectPoint(x: number, y: number): void {
    clear(false);
    const at = { x: x * SCALE, y: -y * SCALE };
    probe.append(
      s('circle', { class: 'emap-probe', cx: at.x, cy: at.y, r: R * 2.2 }),
      s('circle', { class: 'emap-probe-dot', cx: at.x, cy: at.y, r: R * 0.6 }),
    );
    draw(at, nearestToPoint(cfg.words, [x, y], cfg.k, cfg.metric), [`Gần điểm bạn chọn nhất (${metricName}):`]);
  }

  svg.addEventListener('click', (e) => {
    const g = (e.target as Element).closest?.('.emap-point');
    if (g) return selectWord(g.getAttribute('data-word')!);
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 2.2 - 1.1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2.2 - 1.1);
    selectPoint(x, y);
  });
  svg.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      clear();
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const g = (e.target as Element).closest?.('.emap-point');
    if (!g) return;
    e.preventDefault();
    selectWord(g.getAttribute('data-word')!);
  });
  clearBtn.addEventListener('click', () => {
    const was = svg.querySelector<SVGGElement>('.emap-point.is-selected');
    clear();
    focus(was ?? undefined);
  });

  clear(false);
  const ui = h(
    'div',
    { class: 'wg wg-emap' },
    eyebrow('Bản đồ nghĩa (đơn giản hóa)'),
    h('div', { class: 'emap-panel' }, result, clearBtn),
    h('p', { class: 'wg-hint emap-scroll-hint' }, 'Màn hình hẹp: vuốt ngang trong khung để xem hết bản đồ.'),
    h('div', { class: 'emap-frame' }, svg),
    h(
      'p',
      { class: 'wg-hint emap-note' },
      cfg.metric === 'cosine'
        ? 'Độ tương đồng (cosine) càng gần 1, hai từ càng cùng hướng trên bản đồ. '
        : 'Khoảng cách càng nhỏ, hai từ càng gần nhau trên bản đồ. ',
      'Tọa độ được đặt tay để minh họa, không phải embedding thật của một model.',
    ),
  );
  root.append(ui);
  root.setAttribute('data-mounted', '');
}

autoMount(NAME, mount);
