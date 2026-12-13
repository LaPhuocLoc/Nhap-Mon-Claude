import { existsSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { readSource } from '../../text.js';
import { hrefFrom, outputOf } from '../links.js';
import type { RenderContext } from '../markdown.js';
import type { ComponentHandler } from './registry.js';

function stripSvg(raw: string): string {
  let s = raw
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[^>[]*(\[[\s\S]*?\])?\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();
  s = s.replace(/<svg\b([^>]*)>/, (full, attrs: string) =>
    /\srole\s*=/.test(attrs) ? full : `<svg${attrs} role="img">`,
  );
  return s;
}

/** The SVG path is relative to the course folder (`diagrams/x.svg`), and must stay inside it. */
function figureSvgPath(params: string, ctx: RenderContext, where: string): { rel: string; abs: string } {
  const rel = params.trim();
  if (!rel) throw new Error(`${where}: figure thiếu đường dẫn SVG`);
  const base = ctx.course?.dir ?? dirname(ctx.sourceFile);
  const abs = resolve(base, rel);
  const inside = relative(resolve(base), abs);
  if (inside.startsWith('..') || inside.split(sep)[0] === '..') {
    throw new Error(`${where}: đường dẫn SVG "${rel}" nằm ngoài thư mục khóa`);
  }
  return { rel, abs };
}

/** `::: figure diagrams/x.svg` with the caption as content: the SVG is inlined, never an <img>. */
export const figure: ComponentHandler = {
  name: 'figure',
  render({ params, lines, md, env, inner, where }) {
    const { rel, abs } = figureSvgPath(params, env.ctx, where);
    if (!existsSync(abs)) throw new Error(`${where}: không tìm thấy SVG "${rel}" (${abs})`);
    const svg = stripSvg(readSource(abs));
    const caption = md.renderInline(lines.join('\n').trim(), inner);
    return `<figure class="figure">${svg}<figcaption>${caption}</figcaption></figure>\n`;
  },
  exportMd({ params, lines, ctx, where }) {
    const { rel, abs } = figureSvgPath(params, ctx, where);
    const out = outputOf(abs, ctx.siteDir);
    const src = out && ctx.mdFile ? hrefFrom(ctx.mdFile, ctx.outDir, out.md) : rel;
    const caption = lines.join(' ').replace(/\s+/g, ' ').trim().replace(/([[\]])/g, '\\$1');
    return [`![${caption}](${src})`];
  },
};

