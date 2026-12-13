import { existsSync, readFileSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import container from 'markdown-it-container';
import type { MarkdownIt as Md, StateCore, Token } from 'markdown-it';
import type { RenderContext, RenderEnv } from './markdown.js';

/** Shape shared by the HTML renderer and the Markdown exporter for one `:::` container. */
export type ComponentArgs = {
  /** Text after the container name on the opening line, trimmed. */
  params: string;
  /** Raw source lines between the opening and closing `:::` lines. */
  lines: string[];
};

export type ComponentHandler = {
  name: string;
  /** HTML that replaces the whole container. Throw Error for author mistakes. */
  render(args: ComponentArgs & { md: Md; env: RenderEnv; where: string }): string;
  /** Markdown lines that replace the whole container (inner lines are already exported). */
  exportMd(args: ComponentArgs & { ctx: RenderContext }): string[];
};

/**
 * Extension point: Task 5 calls `registerComponent({ name: 'quickcheck', ... })`
 * once, which makes it available to both createMarkdown and exportMarkdown.
 */
const handlers = new Map<string, ComponentHandler>();
export function registerComponent(h: ComponentHandler): void {
  handlers.set(h.name, h);
}
export const getComponent = (name: string): ComponentHandler | undefined => handlers.get(name);
export const componentNames = (): string[] => [...handlers.keys()];

export const escapeAttr = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- callout ----------

export const CALLOUT_TITLES: Record<string, string> = {
  note: 'Ghi chú',
  tip: 'Mẹo',
  warning: 'Cảnh báo',
  security: 'Bảo mật',
  verify: 'Cần kiểm chứng',
};
export const CALLOUT_ALERTS: Record<string, string> = {
  note: 'NOTE',
  tip: 'TIP',
  warning: 'WARNING',
  security: 'CAUTION',
  verify: 'IMPORTANT',
};

function parseCallout(params: string, where: string): { type: string; title: string; custom: boolean } {
  const m = /^(\S+)\s*(.*)$/.exec(params);
  const type = m?.[1] ?? '';
  if (!Object.hasOwn(CALLOUT_TITLES, type)) {
    throw new Error(
      `${where}: callout có loại không hợp lệ "${type}" (chỉ nhận: ${Object.keys(CALLOUT_TITLES).join(', ')})`,
    );
  }
  const custom = (m?.[2] ?? '').trim();
  return { type, title: custom || CALLOUT_TITLES[type]!, custom: custom !== '' };
}

registerComponent({
  name: 'callout',
  render({ params, lines, md, env, where }) {
    const { type, title } = parseCallout(params, where);
    const inner = md.render(lines.join('\n'), { toc: [], ctx: env.ctx } satisfies RenderEnv);
    return `<aside class="callout callout-${type}" role="note"><span class="callout-title">${escapeAttr(title)}</span>${inner}</aside>\n`;
  },
  exportMd({ params, lines, ctx }) {
    const { type, title, custom } = parseCallout(params, ctx.pageFile);
    const out = [`> [!${CALLOUT_ALERTS[type]}]`];
    if (custom) out.push(`> **${title}**`, '>');
    for (const l of trimBlank(lines)) out.push(l === '' ? '>' : `> ${l}`);
    return out;
  },
});

// ---------- figure ----------

function stripSvg(raw: string): string {
  let s = raw
    .replace(/^﻿/, '')
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[^>[]*(\[[\s\S]*?\])?\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();
  s = s.replace(/<svg\b([^>]*)>/, (full, attrs: string) =>
    /\srole\s*=/.test(attrs) ? full : `<svg${attrs} role="img">`,
  );
  return s;
}

function figureSvgPath(params: string, ctx: { course: { dir: string } }, where: string): { rel: string; abs: string } {
  const rel = params.trim();
  if (!rel) throw new Error(`${where}: figure thiếu đường dẫn SVG`);
  const abs = resolve(ctx.course.dir, rel);
  const inside = relative(resolve(ctx.course.dir), abs);
  if (inside.startsWith('..') || inside.split(sep)[0] === '..') {
    throw new Error(`${where}: đường dẫn SVG "${rel}" nằm ngoài thư mục khóa`);
  }
  return { rel, abs };
}

registerComponent({
  name: 'figure',
  render({ params, lines, md, env, where }) {
    const { rel, abs } = figureSvgPath(params, env.ctx, where);
    if (!existsSync(abs)) throw new Error(`${where}: không tìm thấy SVG "${rel}" (${abs})`);
    const svg = stripSvg(readFileSync(abs, 'utf8'));
    const caption = md.renderInline(lines.join('\n').trim(), { toc: [], ctx: env.ctx } satisfies RenderEnv);
    return `<figure class="figure">${svg}<figcaption>${caption}</figcaption></figure>\n`;
  },
  exportMd({ params, lines, ctx }) {
    const { rel } = figureSvgPath(params, ctx, ctx.pageFile);
    const caption = lines.join(' ').replace(/\s+/g, ' ').trim().replace(/([[\]])/g, '\\$1');
    return [`![${caption}](${rel})`];
  },
});

// ---------- widget ----------

const WIDGET_NAME = /^[a-z][a-z0-9-]*$/;
const DEFAULT_FALLBACK = 'Phần tương tác này cần JavaScript. Bật JavaScript hoặc mở bài trên trình duyệt khác để dùng.';

/**
 * First paragraph = fallback text; the rest = JSON config. If the first block is itself JSON, there is no fallback.
 * The JSON may also follow the fallback without a blank line: the first paragraph is then split at the
 * first line starting with `{` or `[` from which the remaining lines parse as JSON.
 */
function splitWidget(lines: string[]): { fallback: string; json: string } {
  const body = trimBlank(lines);
  const blank = body.findIndex((l) => l.trim() === '');
  const end = blank === -1 ? body.length : blank;
  const first = body.slice(0, end).join('\n');
  const rest = body.slice(blank === -1 ? body.length : blank + 1).join('\n');
  if (/^\s*[{[]/.test(first)) return { fallback: '', json: body.join('\n') };
  for (let i = 1; i < end; i++) {
    if (!/^\s*[{[]/.test(body[i]!)) continue;
    const json = body.slice(i).join('\n');
    try {
      JSON.parse(json);
    } catch {
      continue;
    }
    return { fallback: body.slice(0, i).join('\n'), json };
  }
  return { fallback: first, json: rest };
}

function widgetName(params: string, where: string): string {
  const name = params.trim();
  if (!WIDGET_NAME.test(name)) {
    throw new Error(`${where}: tên widget "${name}" không hợp lệ (cần ^[a-z][a-z0-9-]*$)`);
  }
  return name;
}

registerComponent({
  name: 'widget',
  render({ params, lines, md, env, where }) {
    const name = widgetName(params, where);
    const { fallback, json } = splitWidget(lines);
    let config = '{}';
    if (json.trim() !== '') {
      try {
        config = JSON.stringify(JSON.parse(json));
      } catch (err) {
        throw new Error(`${where}: widget "${name}" có JSON cấu hình không hợp lệ: ${(err as Error).message}`);
      }
    }
    // \u003c is a valid JSON escape: covers `</script` and `<!--` and round-trips via JSON.parse.
    config = config.replace(/</g, '\\u003c');
    env.ctx.widgets.add(name);
    const fb = md.render(fallback.trim() || DEFAULT_FALLBACK, { toc: [], ctx: env.ctx } satisfies RenderEnv);
    return `<div class="widget" data-widget="${name}"><script type="application/json">${config}</script><div class="widget-fallback">${fb}</div></div>\n`;
  },
  exportMd({ params, lines, ctx }) {
    widgetName(params, ctx.pageFile);
    const { fallback } = splitWidget(lines);
    return ['> **Phần tương tác:** mở bản HTML của bài này để dùng.', '', fallback.trim() || DEFAULT_FALLBACK];
  },
});

export function trimBlank(lines: string[]): string[] {
  let a = 0;
  let b = lines.length;
  while (a < b && lines[a]!.trim() === '') a++;
  while (b > a && lines[b - 1]!.trim() === '') b--;
  return lines.slice(a, b);
}

// ---------- markdown-it wiring ----------

/**
 * Registers a block container per component, then a core rule that replaces each
 * container's whole token range with one html_block built by its handler.
 * (Called from createMarkdown, so components registered before that are included.)
 */
export function installComponents(md: Md): void {
  for (const name of componentNames()) {
    md.use(container, name, {
      validate: (params: string) => new RegExp(`^${name}(\\s|$)`).test(params.trim()),
      render: () => '',
    });
  }

  md.core.ruler.after('block', 'components', (state: StateCore) => {
    const env = state.env as RenderEnv;
    const srcLines = state.src.split('\n');
    const where = env.ctx.pageFile;
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]!;
      const m = /^container_(.+)_open$/.exec(t.type);
      const h = m ? handlers.get(m[1]!) : undefined;
      if (!m || !h) continue;
      let j = i + 1;
      while (j < tokens.length && !(tokens[j]!.type === `container_${m[1]}_close` && tokens[j]!.level === t.level)) j++;
      const [start, end] = t.map ?? [0, 0];
      const params = t.info.trim().slice(h.name.length).trim();
      const html = h.render({ params, lines: srcLines.slice(start + 1, end), md, env, where });
      const out = new state.Token('html_block', '', 0);
      out.content = html;
      out.block = true;
      out.level = t.level;
      out.map = t.map;
      tokens.splice(i, j - i + 1, out as Token);
    }
    return true;
  });
}
