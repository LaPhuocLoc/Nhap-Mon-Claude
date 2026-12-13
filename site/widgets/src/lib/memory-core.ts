// Scoring for the memory-span widget (free recall of a word list). Pure logic, no DOM.

/** Case-, spacing- and composition-insensitive form of a word. */
export function normalizeWord(s: string): string {
  return s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
}

/** Same as normalizeWord, then without tone marks or other diacritics ("đồng hồ" -> "dong ho"). */
export function foldDiacritics(s: string): string {
  return normalizeWord(s)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .normalize('NFC');
}

export type Recall = {
  /** Shown words the learner recalled, in the order they were shown. */
  hits: string[];
  /** One flag per shown position: true = recalled. */
  byPosition: boolean[];
  /** Typed words or phrases that match nothing in the list. */
  extras: string[];
};

/**
 * Compare typed text with the shown list. Items are separated by commas, semicolons or new lines;
 * if an item matches nothing, its words are matched greedily (longest shown phrase first), so
 * "ghế cá xe đạp" still counts as three words. Exact (normalized) matches win; otherwise a match
 * without diacritics is accepted ("dong ho" for "đồng hồ"), preferring a word not yet recalled.
 */
export function scoreRecall(shown: string[], typed: string): Recall {
  const exact = shown.map(normalizeWord);
  const folded = shown.map(foldDiacritics);
  const byPosition = shown.map(() => false);
  const extras: string[] = [];
  const longest = Math.max(1, ...exact.map((w) => w.split(' ').length));

  const find = (piece: string): number => {
    const i = exact.indexOf(normalizeWord(piece));
    if (i >= 0) return i;
    const f = foldDiacritics(piece);
    const cands = folded.flatMap((w, j) => (w === f ? [j] : []));
    return cands.find((j) => !byPosition[j]) ?? cands[0] ?? -1;
  };
  const addExtra = (s: string): void => {
    if (s && !extras.includes(s)) extras.push(s);
  };

  for (const raw of typed.split(/[,;\n\r]+/)) {
    const item = normalizeWord(raw);
    if (!item) continue;
    const whole = find(item);
    if (whole >= 0) {
      byPosition[whole] = true;
      continue;
    }
    const w = item.split(' ');
    let miss: string[] = [];
    for (let pos = 0; pos < w.length; ) {
      let hit = -1;
      let len = Math.min(longest, w.length - pos);
      for (; len > 0; len--) {
        hit = find(w.slice(pos, pos + len).join(' '));
        if (hit >= 0) break;
      }
      if (hit >= 0) {
        addExtra(miss.join(' '));
        miss = [];
        byPosition[hit] = true;
        pos += len;
      } else {
        miss.push(w[pos]!);
        pos += 1;
      }
    }
    addExtra(miss.join(' '));
  }

  return { hits: shown.filter((_, i) => byPosition[i]), byPosition, extras };
}

export type Segment = { hit: number; size: number };
export type Segments = { first: Segment; middle: Segment; last: Segment };

/** Recalled count in the first, middle and last third (first and last get the same size). */
export function segments(byPosition: boolean[]): Segments {
  const n = byPosition.length;
  const edge = Math.round(n / 3);
  const count = (from: number, to: number): Segment => ({
    hit: byPosition.slice(from, to).filter(Boolean).length,
    size: Math.max(0, to - from),
  });
  return { first: count(0, edge), middle: count(edge, n - edge), last: count(n - edge, n) };
}

/** 'both': start and end beat the middle; 'first' / 'last': only one of them; 'none': neither. */
export function pattern(s: Segments): 'both' | 'first' | 'last' | 'none' {
  const rate = (x: Segment): number => (x.size === 0 ? 0 : x.hit / x.size);
  const m = rate(s.middle);
  const f = rate(s.first) > m;
  const l = rate(s.last) > m;
  return f && l ? 'both' : f ? 'first' : l ? 'last' : 'none';
}
