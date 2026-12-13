import { existsSync, statSync } from 'node:fs';
import { readSource } from '../text.js';

/**
 * A terminal transcript is a text file: line 1 is an HTML comment holding JSON meta,
 * everything after it is the raw output of the command.
 *
 *   <!-- {"cmd":"pnpm check","cwd":"labs/pocket-ledger","date":"2026-12-14","tool":"pnpm"} -->
 *   ✓ 12 tests passed
 *
 * `pnpm capture` writes it, `::: terminal` and lint read it.
 */
export type TranscriptMeta = { cmd: string; cwd: string; date: string; tool: string };

const META_LINE = /^<!--\s*(\{.*\})\s*-->$/;
const FIELDS = ['cmd', 'cwd', 'date', 'tool'] as const;

/** CSI sequences (colours, cursor moves, erase), OSC (window titles, hyperlinks) and lone ESC pairs. */
// eslint-disable-next-line no-control-regex
const ANSI = /\u001b\[[0-?]*[ -/]*[@-~]|\u001b\][^\u0007\u001b]*(?:\u0007|\u001b\\)|\u001b[@-Z\\-_]/g;

export const stripAnsi = (s: string): string => s.replace(ANSI, '');

/**
 * Output as a reader would have seen it: no ANSI codes, LF line endings, and for a line redrawn with
 * carriage returns (progress bars) only its last frame.
 */
export function cleanOutput(raw: string): string {
  return stripAnsi(raw)
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => (line.includes('\r') ? (line.split('\r').filter((p) => p !== '').pop() ?? '') : line))
    .join('\n');
}

export const isIsoDate = (s: unknown): s is string => {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};

/** `--` would end the HTML comment early; `-` is the same string for JSON.parse. */
const safeJson = (meta: TranscriptMeta): string => JSON.stringify(meta).replace(/--/g, '\\u002d\\u002d');

export function formatTranscript(meta: TranscriptMeta, output: string): string {
  const body = output === '' || output.endsWith('\n') ? output : `${output}\n`;
  return `<!-- ${safeJson(meta)} -->\n${body}`;
}

/** Throws `Error("<where>: …")` in Vietnamese when the meta line is missing or wrong. */
export function parseTranscript(text: string, where: string): { meta: TranscriptMeta; output: string } {
  const nl = text.indexOf('\n');
  const first = (nl === -1 ? text : text.slice(0, nl)).trim();
  const m = META_LINE.exec(first);
  if (!m) {
    throw new Error(`${where}: dòng đầu của transcript phải là <!-- {"cmd":…,"cwd":…,"date":…,"tool":…} --> (do pnpm capture ghi)`);
  }
  let raw: unknown;
  try {
    raw = JSON.parse(m[1]!);
  } catch (err) {
    throw new Error(`${where}: JSON ở dòng đầu không đọc được: ${(err as Error).message}`);
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    throw new Error(`${where}: JSON ở dòng đầu phải là một object có cmd, cwd, date, tool`);
  }
  const o = raw as Record<string, unknown>;
  for (const f of FIELDS) {
    if (typeof o[f] !== 'string') throw new Error(`${where}: meta thiếu hoặc sai "${f}" (cần chuỗi)`);
  }
  if ((o.cmd as string).trim() === '') throw new Error(`${where}: meta "cmd" không được rỗng`);
  if (!isIsoDate(o.date)) throw new Error(`${where}: meta "date" phải là ngày YYYY-MM-DD hợp lệ (đang là "${String(o.date)}")`);
  const rest = nl === -1 ? '' : text.slice(nl + 1);
  return {
    meta: { cmd: o.cmd as string, cwd: o.cwd as string, date: o.date, tool: o.tool as string },
    output: rest.replace(/\n+$/, ''),
  };
}

/** Reads and parses a transcript file; `where` names it in errors. */
export function readTranscript(file: string, where: string): { meta: TranscriptMeta; output: string } {
  if (!existsSync(file) || statSync(file).isDirectory()) {
    throw new Error(`${where}: không tìm thấy file transcript ${file}. Tạo bằng: pnpm capture <khóa> <tên> -- <lệnh>`);
  }
  return parseTranscript(readSource(file), where);
}
