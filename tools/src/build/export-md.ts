import { at } from '../text.js';
import { getComponent } from './components/index.js';
import { LinkError, findLinks, hrefFrom, resolveLink } from './links.js';
import type { RenderContext } from './markdown.js';

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const OPEN = /^( {0,3})(:{3,})\s*([a-z][a-z0-9-]*)(?:\s+(.*))?$/;
const CLOSE = /^ {0,3}(:{3,})\s*$/;

/**
 * Converts lesson SOURCE markdown (with `:::` containers) to plain GitHub-friendly
 * markdown. Line based; fenced code is copied untouched. Relative links are rewritten
 * for the export's own location (`ctx.mdFile`, else `ctx.pageFile`).
 */
export function exportMarkdown(src: string, ctx: RenderContext): string {
  return convert(src.split('\n'), ctx, ctx.bodyLine).join('\n');
}

/** `base`: 1-based source line of lines[0]. */
function convert(lines: string[], ctx: RenderContext, base: number): string[] {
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
      out.push(rewriteLinks(line, ctx, base + i));
      continue;
    }
    const markerLen = m[2]!.length;
    const close = findClose(lines, i + 1, markerLen);
    const inner = convert(lines.slice(i + 1, close), ctx, base + i + 1);
    out.push(
      ...handler.exportMd({ params: (m[4] ?? '').trim(), lines: inner, ctx, where: at(ctx.sourceFile, base + i) }),
    );
    i = close; // skip the closing line (or end of input when unclosed)
  }
  return out;
}

function rewriteLinks(line: string, ctx: RenderContext, lineNo: number): string {
  const spans = findLinks(line);
  if (spans.length === 0) return line;
  const page = ctx.mdFile ?? ctx.pageFile;
  let out = '';
  let pos = 0;
  for (const s of spans.sort((a, b) => a.start - b.start)) {
    let href = s.href;
    try {
      const r = resolveLink(s.href, ctx.sourceFile, ctx.siteDir);
      if (!r.external) href = hrefFrom(page, ctx.outDir, r.target.md, r.hash);
    } catch (err) {
      if (err instanceof LinkError) throw new Error(`${at(ctx.sourceFile, lineNo)}: ${err.message}`);
      throw err;
    }
    out += line.slice(pos, s.start) + href;
    pos = s.end;
  }
  return out + line.slice(pos);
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
