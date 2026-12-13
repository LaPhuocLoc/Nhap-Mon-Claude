import { type ComponentHandler, trimBlank } from './registry.js';

const WIDGET_NAME = /^[a-z][a-z0-9-]*$/;
const DEFAULT_FALLBACK = 'Phần tương tác này cần JavaScript. Bật JavaScript hoặc mở bài trên trình duyệt khác để dùng.';

/** One `::: widget` block of a page; the build checks its source module and config after rendering. */
export type WidgetUse = { name: string; config: unknown; where: string };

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

/** `::: widget <name>`: fallback paragraph, then JSON config. Mounted by assets/js/<name>.js. */
export const widget: ComponentHandler = {
  name: 'widget',
  render({ params, lines, md, env, inner, where }) {
    const name = widgetName(params, where);
    const { fallback, json } = splitWidget(lines);
    let config: unknown = {};
    if (json.trim() !== '') {
      try {
        config = JSON.parse(json);
      } catch (err) {
        throw new Error(`${where}: widget "${name}" có JSON cấu hình không hợp lệ: ${(err as Error).message}`);
      }
    }
    env.ctx.widgets.add(name);
    env.ctx.widgetUses.push({ name, config, where });
    // < is a valid JSON escape: covers `</script` and `<!--` and round-trips via JSON.parse.
    const script = JSON.stringify(config).replace(/</g, '\\u003c');
    const fb = md.render(fallback.trim() || DEFAULT_FALLBACK, inner);
    return `<div class="widget" data-widget="${name}"><script type="application/json">${script}</script><div class="widget-fallback">${fb}</div></div>\n`;
  },
  exportMd({ params, lines, where }) {
    widgetName(params, where);
    const { fallback } = splitWidget(lines);
    return ['> **Phần tương tác:** mở bản HTML của bài này để dùng.', '', fallback.trim() || DEFAULT_FALLBACK];
  },
};
