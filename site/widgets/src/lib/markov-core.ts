// First-order Markov chain over words: "count which word follows which", then sample.
// Pure logic, no DOM. Used by markov.ts; tested in site/widgets/test/markov-core.test.ts.

/** counts[word][next] = how many times `next` came right after `word`. */
export type Counts = Record<string, Record<string, number>>;
export type Choice = { word: string; p: number };

const dict = <T>(): Record<string, T> => Object.create(null) as Record<string, T>;

/** Lowercase NFC words split on whitespace; punctuation at either edge of a word is dropped. */
export function tokenize(message: string): string[] {
  return message
    .normalize('NFC')
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/^\p{P}+|\p{P}+$/gu, ''))
    .filter((w) => w !== '');
}

const key = (word: string): string => tokenize(word).join(' ');

export function train(messages: string[]): Counts {
  const counts = dict<Record<string, number>>();
  for (const m of messages) {
    const w = tokenize(m);
    for (let i = 0; i + 1 < w.length; i++) {
      const row = (counts[w[i]!] ??= dict<number>());
      row[w[i + 1]!] = (row[w[i + 1]!] ?? 0) + 1;
    }
  }
  return counts;
}

/** Number of messages, distinct words and word-to-word transitions seen. */
export function stats(messages: string[]): { messages: number; words: number; transitions: number } {
  const vocab = new Set<string>();
  let transitions = 0;
  for (const m of messages) {
    const w = tokenize(m);
    w.forEach((x) => vocab.add(x));
    transitions += Math.max(0, w.length - 1);
  }
  return { messages: messages.length, words: vocab.size, transitions };
}

/**
 * Probability of each word that has followed `word`, highest first (ties keep first-seen order).
 * p ∝ count^(1/temperature): temperature 1 = raw frequencies, → 0 = argmax (ties share it), > 1 = flatter.
 */
export function distribution(counts: Counts, word: string, temperature: number): Choice[] {
  const row = counts[key(word)];
  if (!row) return [];
  const entries = Object.entries(row);
  if (entries.length === 0) return [];
  const max = Math.max(...entries.map(([, c]) => c));
  const t = Number.isFinite(temperature) ? Math.max(0, temperature) : 1;
  const weights = entries.map(([, c]) =>
    t < 1e-6 ? (c === max ? 1 : 0) : t === 1 ? c : (c / max) ** (1 / t), // scaled by max: no overflow
  );
  const total = weights.reduce((a, b) => a + b, 0);
  return entries.map(([w], i) => ({ word: w, p: weights[i]! / total })).sort((a, b) => b.p - a.p);
}

/** Draw one word: walk the cumulative probabilities with `rnd()` in [0, 1). Never returns a p = 0 word. */
export function sample(dist: Choice[], rnd: () => number): string {
  const live = dist.filter((c) => c.p > 0);
  if (live.length === 0) throw new Error('sample: phân phối rỗng');
  const r = rnd();
  let acc = 0;
  for (const c of live) {
    acc += c.p;
    if (r < acc) return c.word;
  }
  return live[live.length - 1]!.word; // r ≥ the float sum of p
}
