/** Block parsing and safe merging of agy drafts. */

export class MergeError extends Error {
  readonly problems: string[];
  constructor(problems: string[]) {
    super(`Merge thất bại:\n- ${problems.join('\n- ')}`);
    this.name = 'MergeError';
    this.problems = problems;
  }
}

const BLOCK_RE = /<!--\s*BLOCK:([a-z0-9-]+)\s*-->\r?\n?([\s\S]*?)\r?\n?<!--\s*\/BLOCK\s*-->/g;
const PLACEHOLDER_RE = /\{\{BLOCK:([^}\s]*)\}\}/g;

export function parseBlocks(text: string): Map<string, string> {
  // Marker balance check first, so unclosed/stray markers name the id.
  const markers = [...text.matchAll(/<!--\s*(\/BLOCK|BLOCK:([a-z0-9-]+))\s*-->/g)];
  let open: string | null = null;
  for (const m of markers) {
    if (m[2]) {
      if (open) throw new MergeError([`blocks.md: block "${open}" chưa đóng trước khi mở "${m[2]}"`]);
      open = m[2];
    } else {
      if (!open) throw new MergeError(['blocks.md: có <!-- /BLOCK --> thừa, không có block đang mở']);
      open = null;
    }
  }
  if (open) throw new MergeError([`blocks.md: block "${open}" không có <!-- /BLOCK -->`]);

  const map = new Map<string, string>();
  for (const m of text.matchAll(BLOCK_RE)) {
    const id = m[1]!;
    if (map.has(id)) throw new MergeError([`blocks.md: id bị lặp: ${id}`]);
    map.set(id, m[2]!.replace(/\s+$/, ''));
  }
  return map;
}

/** All placeholder ids in order of appearance (duplicates preserved). */
export function findPlaceholders(text: string): string[] {
  return [...text.matchAll(PLACEHOLDER_RE)].map((m) => m[1]!);
}

/** Split leading YAML frontmatter (raw text, no re-serialization). */
export function splitFrontmatter(text: string): { front: string | null; body: string } {
  const m = /^\uFEFF?---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
  if (!m) return { front: null, body: text };
  return { front: m[0].replace(/^\uFEFF/, '').replace(/\r?\n?$/, '\n'), body: text.slice(m[0].length) };
}

/** Clean typical agy noise before placeholder checking. */
export function sanitizeDraft(raw: string): string {
  let t = raw.replace(/\r\n/g, '\n').trim();
  const fence = /^```[a-zA-Z]*[ \t]*\n([\s\S]*?)\n```$/.exec(t);
  if (fence) t = fence[1]!.trim();
  t = splitFrontmatter(t).body;
  t = t.replace(/<!--[\s\S]*?-->/g, '');
  // [F1] [F2] runs or single markers, with stray space before them.
  t = t.replace(/[ \t]*\[F\d+\](?:[ \t]*\[F\d+\])*/g, '');
  t = t.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
  return t.trim() + '\n';
}

export function mergeDraft(draft: string, blocks: Map<string, string>): string {
  const body = sanitizeDraft(draft);
  const found = findPlaceholders(body);
  const counts = new Map<string, number>();
  for (const id of found) counts.set(id, (counts.get(id) ?? 0) + 1);

  const problems: string[] = [];
  for (const id of blocks.keys()) {
    const n = counts.get(id) ?? 0;
    if (n === 0) problems.push(`thiếu placeholder: ${id}`);
    else if (n > 1) problems.push(`placeholder bị lặp ${n} lần: ${id}`);
  }
  for (const id of counts.keys()) {
    if (!blocks.has(id)) problems.push(`placeholder lạ (không có trong blocks.md): ${id}`);
  }
  for (const m of body.matchAll(/\{\{\s*block\s*:[^}\n]*\}\}/gi)) {
    if (!/^\{\{BLOCK:[a-z0-9-]+\}\}$/.test(m[0])) problems.push(`placeholder bị sửa dạng: ${m[0]}`);
  }
  if (problems.length) throw new MergeError(problems);

  const lines = body.split('\n');
  const out: string[] = [];
  for (const line of lines) {
    const m = /^\s*\{\{BLOCK:([a-z0-9-]+)\}\}\s*$/.exec(line);
    if (m) out.push(blocks.get(m[1]!)!);
    else out.push(line);
  }
  const merged = out.join('\n');
  const left = findPlaceholders(merged).filter((id) => blocks.has(id) && !blocks.get(id)!.includes(`{{BLOCK:${id}}}`));
  if (left.length) {
    throw new MergeError(left.map((id) => `placeholder không nằm riêng một dòng: ${id}`));
  }
  return merged;
}
