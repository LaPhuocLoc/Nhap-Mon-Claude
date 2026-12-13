import { escapeHtml } from '../layout.js';
import { type ComponentHandler, trimBlank } from './registry.js';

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

/** `::: callout <note|tip|warning|security|verify> [tiêu đề]` */
export const callout: ComponentHandler = {
  name: 'callout',
  render({ params, lines, md, inner, where }) {
    const { type, title } = parseCallout(params, where);
    const body = md.render(lines.join('\n'), inner);
    return `<aside class="callout callout-${type}" role="note"><span class="callout-title">${escapeHtml(title)}</span>${body}</aside>\n`;
  },
  exportMd({ params, lines, where }) {
    const { type, title, custom } = parseCallout(params, where);
    const out = [`> [!${CALLOUT_ALERTS[type]}]`];
    if (custom) out.push(`> **${title}**`, '>');
    for (const l of trimBlank(lines)) out.push(l === '' ? '>' : `> ${l}`);
    return out;
  },
};
