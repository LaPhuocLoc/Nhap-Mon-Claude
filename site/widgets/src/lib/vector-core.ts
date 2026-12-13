// Vector similarity for the embedding-map widget. Pure logic, no DOM.

export type Vec = number[];
/** cosine: score = cosine similarity, higher is closer. euclidean: score = distance, lower is closer. */
export type Metric = 'cosine' | 'euclidean';
export type Neighbour = { word: string; score: number };

function sameLength(a: Vec, b: Vec): void {
  if (a.length !== b.length) throw new Error(`vector-core: độ dài khác nhau (${a.length} và ${b.length})`);
}

/** Cosine of the angle between a and b, in [-1, 1]. 0 when either vector is zero. */
export function cosine(a: Vec, b: Vec): number {
  sameLength(a, b);
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i]! * b[i]!;
    na += a[i]! * a[i]!;
    nb += b[i]! * b[i]!;
  }
  if (na === 0 || nb === 0) return 0;
  return Math.max(-1, Math.min(1, dot / Math.sqrt(na * nb)));
}

export function euclidean(a: Vec, b: Vec): number {
  sameLength(a, b);
  let s = 0;
  for (let i = 0; i < a.length; i++) s += (a[i]! - b[i]!) ** 2;
  return Math.sqrt(s);
}

/** The k words closest to `point`, closest first; `exclude` skips one word (e.g. the query itself). */
export function nearestToPoint(
  words: Record<string, Vec>,
  point: Vec,
  k: number,
  metric: Metric = 'cosine',
  exclude?: string,
): Neighbour[] {
  const n = Math.max(0, Math.floor(k));
  const scored = Object.entries(words)
    .filter(([w]) => w !== exclude)
    .map(([word, v]) => ({ word, score: metric === 'cosine' ? cosine(point, v) : euclidean(point, v) }));
  scored.sort((a, b) => (metric === 'cosine' ? b.score - a.score : a.score - b.score));
  return scored.slice(0, n);
}

/** The k words closest to `word` (itself excluded), closest first. Unknown word: []. */
export function nearest(
  words: Record<string, Vec>,
  word: string,
  k: number,
  metric: Metric = 'cosine',
): Neighbour[] {
  const v = Object.prototype.hasOwnProperty.call(words, word) ? words[word] : undefined;
  return v ? nearestToPoint(words, v, k, metric, word) : [];
}
