import { getComponent } from './components.js';
import './quickcheck.js'; // registers ::: quickcheck
import type { RenderContext } from './markdown.js';

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const OPEN = /^( {0,3})(:{3,})\s*([a-z][a-z0-9-]*)(?:\s+(.*))?$/;
const CLOSE = /^ {0,3}(:{3,})\s*$/;

/**
 * Converts lesson SOURCE markdown (with `:::` containers) to plain GitHub-friendly
 * markdown. Line based; fenced code is copied untouched.
 */
export function exportMarkdown(src: string, ctx: RenderContext): string {
  return convert(src.split('\n'), ctx).join('\n');
}

function convert(lines: string[], ctx: RenderContext): string[] {
  const out: string[] = [];
  let fence: { ch: string; len: number } | undefined;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    const f = FENCE.exec(line);
    if (fence) {
      out.push(line);
      if (f && f[1]![0] === fence.ch && f[1]!.length >= fence.len && line.trim() === f[1]) fence = undefined;
      continue;
    }
    if (f) {
      fence = { ch: f[1]![0]!, len: f[1]!.length };
      out.push(line);
      continue;
    }
    const m = OPEN.exec(line);
    const handler = m ? getComponent(m[3]!) : undefined;
    if (!m || !handler) {
      out.push(line);
      continue;
    }
    const markerLen = m[2]!.length;
    const close = findClose(lines, i + 1, markerLen);
    const inner = lines.slice(i + 1, close);
    out.push(...handler.exportMd({ params: (m[4] ?? '').trim(), lines: convert(inner, ctx), ctx }));
    i = close; // skip the closing line (or end of input when unclosed)
  }
  return out;
}

/** Index of the closing `:::` line (>= marker length), skipping fenced code; lines.length when unclosed. */
function findClose(lines: string[], from: number, markerLen: number): number {
  let fence: { ch: string; len: number } | undefined;
  for (let i = from; i < lines.length; i++) {
    const line = lines[i]!;
    const f = FENCE.exec(line);
    if (fence) {
      if (f && f[1]![0] === fence.ch && f[1]!.length >= fence.len && line.trim() === f[1]) fence = undefined;
      continue;
    }
    if (f) {
      fence = { ch: f[1]![0]!, len: f[1]!.length };
      continue;
    }
    const c = CLOSE.exec(line);
    if (c && c[1]!.length >= markerLen) return i;
  }
  return lines.length;
}
