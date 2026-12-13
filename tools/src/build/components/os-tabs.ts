import { isIsoDate } from '../../capture/transcript.js';
import { escapeHtml } from '../layout.js';
import type { RenderEnv } from '../markdown.js';
import { type ComponentHandler, trimBlank } from './registry.js';

export type Os = 'macos' | 'windows';

/** How far a section was tested: on the author's Mac on a date, in CI, or not at all. */
export type OsStatus = { kind: 'date' | 'ci' | 'untested'; text: string; ok: boolean };
export type OsSection = {
  os: Os;
  status: OsStatus;
  /** Source lines of the section, as written (leading and trailing blank lines kept). */
  lines: string[];
  /** Index in the container's lines of `lines[0]`. */
  start: number;
};

export const OS_ORDER: readonly Os[] = ['macos', 'windows'];
const OS_NAME: Record<Os, string> = { macos: 'macOS', windows: 'Windows (PowerShell)' };
/** Short name used in the tab itself (the shell is named in the panel heading). */
const OS_TAB: Record<Os, string> = { macos: 'macOS', windows: 'Windows' };

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const MARKER = /^@([A-Za-z][\w-]*)[ \t]*(.*)$/;
/** Words that look like an attempt at a section marker (`@mac`, `@win`, `@MacOS` …); any other `@…` line is prose. */
const NEAR_MISS = /^(?:mac|macos|osx|darwin|apple|win|windows|win32|win10|win11|pwsh|powershell|ps|linux|ubuntu)$/i;
const OPENER = /^ {0,3}:{3,}\s*[a-z][a-z0-9-]*(?:\s|$)/;
const BARE_CLOSER = /^ {0,3}:{3,}\s*$/;
export const OS_NESTED_HELP = 'dùng `::::` cho os-tabs khi bên trong có khối `:::`';
export const OS_STATUS_HELP = '"✓ YYYY-MM-DD", "✓ CI" hoặc "chưa kiểm thử"';

function parseStatus(raw: string, os: string): OsStatus {
  const t = raw.trim().replace(/\s+/g, ' ');
  if (t === 'chưa kiểm thử') return { kind: 'untested', text: t, ok: false };
  if (t === '✓ CI') return { kind: 'ci', text: t, ok: true };
  const m = /^✓ (\d{4}-\d{2}-\d{2})$/.exec(t);
  if (m) {
    if (!isIsoDate(m[1])) throw new Error(`@${os}: "${m[1]}" không phải ngày hợp lệ (YYYY-MM-DD)`);
    return { kind: 'date', text: t, ok: true };
  }
  throw new Error(
    `@${os}: thiếu hoặc sai nhãn kiểm thử "${t}"; viết ngay sau @${os} một trong ${OS_STATUS_HELP}`,
  );
}

/**
 * Splits the lines of one `::: os-tabs` block into its macOS and Windows sections (always in that order).
 * Throws Error for author mistakes; the message has no file position (the caller adds it).
 */
export function parseOsTabs(lines: string[]): OsSection[] {
  const found: { os: string; rest: string; at: number }[] = [];
  let fence: { ch: string; len: number } | undefined;
  let depth = 0;
  lines.forEach((line, i) => {
    const f = FENCE.exec(line);
    if (fence) {
      if (f && f[1]![0] === fence.ch && f[1]!.length >= fence.len && line.trim() === f[1]) fence = undefined;
      return;
    }
    if (f) {
      fence = { ch: f[1]![0]!, len: f[1]!.length };
      return;
    }
    const m = MARKER.exec(line);
    if (m && (m[1] === 'macos' || m[1] === 'windows' || NEAR_MISS.test(m[1]!))) {
      found.push({ os: m[1]!, rest: m[2]!, at: i });
    }
    if (OPENER.test(line)) depth++;
    else if (BARE_CLOSER.test(line)) depth--;
  });
  // A block opened inside with the same marker length (`:::`) is closed by the first bare `:::`, which
  // ends os-tabs too: the body then holds an opener that never closes.
  if (depth > 0) throw new Error(`có khối \`:::\` lồng bên trong chưa đóng: ${OS_NESTED_HELP}`);

  const first = found[0]?.at ?? lines.length;
  if (lines.slice(0, first).some((l) => l.trim() !== '')) {
    throw new Error('có nội dung nằm trước @macos/@windows đầu tiên; mọi nội dung phải thuộc một trong hai phần');
  }
  for (const f of found) {
    if (f.os !== 'macos' && f.os !== 'windows') {
      throw new Error(`@${f.os} không hợp lệ: os-tabs chỉ có hai phần, đúng @macos và @windows (chữ thường)`);
    }
  }
  const sections = new Map<Os, OsSection>();
  found.forEach((f, k) => {
    const os = f.os as Os;
    if (sections.has(os)) throw new Error(`có nhiều hơn một phần @${os}`);
    const end = found[k + 1]?.at ?? lines.length;
    const body = lines.slice(f.at + 1, end);
    const status = parseStatus(f.rest, os);
    if (trimBlank(body).length === 0) throw new Error(`phần @${os} trống`);
    sections.set(os, { os, status, lines: body, start: f.at + 1 });
  });
  for (const os of OS_ORDER) if (!sections.has(os)) throw new Error(`thiếu phần @${os} (cần đúng một @macos và một @windows)`);
  return OS_ORDER.map((os) => sections.get(os)!);
}

function parse(lines: string[], where: string): OsSection[] {
  try {
    return parseOsTabs(lines);
  } catch (err) {
    throw new Error(`${where}: os-tabs: ${(err as Error).message}`);
  }
}

/**
 * `::: os-tabs` with `@macos <nhãn>` and `@windows <nhãn>` sections. Without JavaScript both panels
 * are shown, each under its heading; widgets/src/os-tabs.ts turns them into ARIA tabs.
 */
export const osTabs: ComponentHandler = {
  name: 'os-tabs',
  render({ lines, md, env, where }) {
    const sections = parse(lines, where);
    env.ctx.widgets.add('os-tabs');
    env.ctx.widgetUses.push({ name: 'os-tabs', config: {}, where });
    const panels = sections.map((s) => {
      const inner: RenderEnv = { toc: [], ctx: env.ctx, line: env.line + s.start + 1 };
      const body = md.render(s.lines.join('\n'), inner);
      const label = `${OS_TAB[s.os]} ${s.status.text}`;
      const cls = s.status.ok ? 'os-status-ok' : 'os-status-untested';
      return (
        `<section class="os-panel" data-os="${s.os}" data-label="${escapeHtml(label)}">\n` +
        `<p class="os-heading"><span class="os-name">${OS_NAME[s.os]}</span> <span class="os-status ${cls}">${escapeHtml(s.status.text)}</span></p>\n` +
        `${body}</section>\n`
      );
    });
    return `<div class="os-tabs" data-widget="os-tabs">\n${panels.join('')}</div>\n`;
  },
  exportMd({ lines, where }) {
    const out: string[] = [];
    for (const s of parse(lines, where)) {
      if (out.length > 0) out.push('');
      out.push(`**${OS_NAME[s.os]}** (${s.status.text})`, '', ...trimBlank(s.lines));
    }
    return out;
  },
};
