import { dirname, relative, resolve, sep } from 'node:path';
import { readTranscript, stripAnsi, type TranscriptMeta } from '../../capture/transcript.js';
import { escapeHtml, formatDate } from '../layout.js';
import type { RenderContext } from '../markdown.js';
import { type ComponentHandler, trimBlank } from './registry.js';

const CAPTURE_PATH = /^captures\/[^/\\]+\.txt$/;

/** Capture paths are relative to the course folder (or to the guide's folder when the page has no course). */
export const captureBase = (ctx: Pick<RenderContext, 'course' | 'sourceFile'>): string =>
  ctx.course?.dir ?? dirname(ctx.sourceFile);

/** `captures/<tên>.txt` under `base`; throws Error("<where>: …") for a missing, outside or oddly named path. */
export function capturePath(params: string, base: string, where: string): { rel: string; abs: string } {
  const rel = params.trim();
  if (!rel) throw new Error(`${where}: terminal thiếu đường dẫn transcript (::: terminal captures/<tên>.txt)`);
  const abs = resolve(base, rel);
  const inside = relative(resolve(base), abs);
  if (inside.startsWith('..') || inside.split(sep)[0] === '..') {
    throw new Error(`${where}: đường dẫn transcript "${rel}" nằm ngoài thư mục khóa`);
  }
  if (!CAPTURE_PATH.test(rel)) {
    throw new Error(`${where}: transcript phải nằm ở captures/<tên>.txt (đang là "${rel}")`);
  }
  return { rel, abs };
}

function load(params: string, ctx: RenderContext, where: string): { meta: TranscriptMeta; output: string } {
  const { abs } = capturePath(params, captureBase(ctx), where);
  const t = readTranscript(abs, where);
  return { meta: t.meta, output: stripAnsi(t.output) };
}

/**
 * `::: terminal captures/<tên>.txt`: a real transcript written by `pnpm capture`. The block's
 * own text (optional) is a note shown under the terminal.
 */
export const terminal: ComponentHandler = {
  name: 'terminal',
  render({ params, lines, md, env, inner, where }) {
    const { meta, output } = load(params, env.ctx, where);
    const cmd = escapeHtml(meta.cmd);
    const text = `<span class="prompt">$ </span>${cmd}${output === '' ? '' : `\n${escapeHtml(output)}`}`;
    const note = trimBlank(lines);
    const noteHtml = note.length > 0 ? `<div class="terminal-note">\n${md.render(note.join('\n'), inner)}</div>\n` : '';
    return (
      `<div class="terminal" role="group" aria-label="Terminal: ${cmd}" data-cwd="${escapeHtml(meta.cwd)}" data-tool="${escapeHtml(meta.tool)}">\n` +
      `<div class="terminal-bar"><span class="terminal-title">${cmd}</span><time class="terminal-date" datetime="${escapeHtml(meta.date)}">${escapeHtml(formatDate(meta.date))}</time></div>\n` +
      `<pre class="terminal-body" tabindex="0"><code>${text}</code></pre>\n</div>\n${noteHtml}`
    );
  },
  exportMd({ params, lines, ctx, where }) {
    const { meta, output } = load(params, ctx, where);
    const longest = Math.max(0, ...[...(meta.cmd + output).matchAll(/`+/g)].map((m) => m[0].length));
    const fence = '`'.repeat(Math.max(3, longest + 1));
    const out = [`${fence}console`, `$ ${meta.cmd}`];
    if (output !== '') out.push(...output.split('\n'));
    out.push(fence);
    const note = trimBlank(lines);
    if (note.length > 0) out.push('', ...note);
    return out;
  },
};
