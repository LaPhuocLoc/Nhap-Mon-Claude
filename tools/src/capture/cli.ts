import { type ChildProcess, type SpawnOptions, spawn } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, SITE_DIR } from '../paths.js';
import { redact } from './redact.js';
import { cleanOutput, formatTranscript, type TranscriptMeta } from './transcript.js';

export { redact, type RedactOptions } from './redact.js';

const USAGE = `Cách dùng: pnpm capture <khóa> <tên> [--cwd <thư mục>] [--shell] [--force] [--tool <tên>] [--timeout <giây>] [--site <thư mục>] -- <lệnh…>
  Chạy lệnh, ghi stdout + stderr (đã che thông tin cá nhân) vào site/courses/<khóa>/captures/<tên>.txt.
  Với trang hướng dẫn dùng chung, đặt <khóa> là "guides": ghi vào site/guides/captures/<tên>.txt.
  --shell    chạy qua shell (cần cho pipeline: pnpm capture k t --shell -- "ls | wc -l")
  --force    ghi đè transcript đã có
  --cwd      thư mục chạy lệnh (mặc định: thư mục hiện tại)`;

const DEFAULT_TIMEOUT_SEC = 300;
const COURSE_RE = /^[a-z0-9][a-z0-9-]*$/;
const NAME_RE = /^[a-z0-9][a-z0-9-]*$/;
/** `<khóa>` value that targets the shared guides instead of a course. */
export const GUIDES_COURSE = 'guides';

export type CaptureArgs = {
  course: string;
  name: string;
  command: string[];
  cwd?: string;
  shell: boolean;
  force: boolean;
  tool?: string;
  timeoutSec?: number;
  /** Source folder holding courses/ (default: site/). */
  site?: string;
};

/** Everything before the first `--` is ours; everything after is the command, untouched. */
export function parseArgs(argv: string[]): CaptureArgs {
  const dd = argv.indexOf('--');
  if (dd === -1) throw new Error(`thiếu "--" trước lệnh cần chạy.\n${USAGE}`);
  const head = argv.slice(0, dd);
  const command = argv.slice(dd + 1);
  const out: CaptureArgs = { course: '', name: '', command, shell: false, force: false };
  const positional: string[] = [];
  for (let i = 0; i < head.length; i++) {
    const a = head[i]!;
    const value = (): string => {
      const v = head[++i];
      if (v === undefined || v.startsWith('--')) throw new Error(`${a} cần một giá trị`);
      return v;
    };
    if (a === '--cwd') out.cwd = value();
    else if (a === '--site') out.site = value();
    else if (a === '--tool') out.tool = value();
    else if (a === '--timeout') {
      const n = Number(value());
      if (!Number.isFinite(n) || n <= 0) throw new Error('--timeout cần số giây > 0');
      out.timeoutSec = n;
    } else if (a === '--shell') out.shell = true;
    else if (a === '--force') out.force = true;
    else if (a.startsWith('--')) throw new Error(`không biết tùy chọn ${a}.\n${USAGE}`);
    else positional.push(a);
  }
  if (positional.length !== 2) throw new Error(`cần đúng hai tham số <khóa> và <tên> trước "--".\n${USAGE}`);
  [out.course, out.name] = positional as [string, string];
  if (command.length === 0 || command[0]!.trim() === '') throw new Error(`thiếu lệnh sau "--".\n${USAGE}`);
  return out;
}

const posix = (p: string): string => p.split(sep).join('/');

/**
 * `cwd` as written into the transcript: relative to the repo when inside it, `~/…` when inside the
 * home folder, otherwise the absolute path with any personal part redacted.
 */
export function cwdForMeta(cwd: string, root: string = ROOT, home: string = homedir()): string {
  const inside = (base: string): string | undefined => {
    const rel = relative(base, cwd);
    return rel === '' ? '' : rel.startsWith('..') || isAbsolute(rel) ? undefined : posix(rel);
  };
  const r = inside(root);
  if (r !== undefined) return r === '' ? '.' : r;
  const h = inside(home);
  if (h !== undefined) return h === '' ? '~' : `~/${h}`;
  return redact(posix(cwd), { hostname: null, usernames: [] });
}

/** Display form of a command line: words with spaces or quotes are quoted. */
const quoteWord = (w: string): string => (/^[\w@%+=:,./~-]+$/.test(w) ? w : `"${w.replace(/(["\\$`])/g, '\\$1')}"`);
const commandLine = (command: string[], shell: boolean): string =>
  shell ? command.join(' ') : command.map(quoteWord).join(' ');

export type CaptureOptions = Omit<CaptureArgs, 'shell' | 'force' | 'timeoutSec'> &
  Partial<Pick<CaptureArgs, 'shell' | 'force'>> & { siteDir?: string; timeoutMs?: number };

export type CaptureResult = { file: string; exitCode: number | null; meta: TranscriptMeta };

const today = (): string => {
  const d = new Date();
  const p = (n: number): string => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

/** Runs the command, collects stdout and stderr in arrival order, then redacts and writes the transcript. */
export async function capture(o: CaptureOptions): Promise<CaptureResult> {
  const siteDir = resolve(o.siteDir ?? SITE_DIR);
  if (!COURSE_RE.test(o.course)) throw new Error(`tên khóa "${o.course}" không hợp lệ (chỉ a-z, 0-9, dấu gạch ngang)`);
  if (!NAME_RE.test(o.name)) {
    throw new Error(`tên transcript "${o.name}" không hợp lệ (chỉ a-z, 0-9, dấu gạch ngang; không dấu, không dấu cách)`);
  }
  // `guides` is not a course: it stands for site/guides/, whose pages keep their captures beside them.
  const courseDir = o.course === GUIDES_COURSE ? join(siteDir, 'guides') : join(siteDir, 'courses', o.course);
  if (!existsSync(courseDir) || !statSync(courseDir).isDirectory()) {
    throw new Error(
      o.course === GUIDES_COURSE ? `không có thư mục hướng dẫn (${courseDir})` : `không có khóa "${o.course}" (${courseDir})`,
    );
  }
  const file = join(courseDir, 'captures', `${o.name}.txt`);
  if (existsSync(file) && !o.force) {
    throw new Error(`${file} đã có. Thêm --force để ghi đè.`);
  }
  const cwd = resolve(o.cwd ?? process.cwd());
  if (!existsSync(cwd) || !statSync(cwd).isDirectory()) throw new Error(`thư mục chạy lệnh không tồn tại: ${cwd}`);

  const shell = o.shell === true;
  const { output, exitCode } = await run(o.command, { cwd, shell, timeoutMs: o.timeoutMs ?? DEFAULT_TIMEOUT_SEC * 1000 });

  const meta: TranscriptMeta = {
    cmd: redact(commandLine(o.command, shell)),
    cwd: cwdForMeta(cwd),
    date: today(),
    tool: redact(o.tool ?? basename(o.command[0]!.split(/\s+/)[0]!)),
  };
  await mkdir(join(courseDir, 'captures'), { recursive: true });
  await writeFile(file, formatTranscript(meta, redact(cleanOutput(output))), 'utf8');
  return { file, exitCode, meta };
}

/** Stops the child and everything it started: its process group on POSIX, `taskkill /T` on Windows. */
function killTree(child: ChildProcess): void {
  const pid = child.pid;
  if (pid === undefined) return;
  try {
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore' }).on('error', () => child.kill());
    } else {
      process.kill(-pid, 'SIGKILL'); // the child leads its own group (detached: true)
    }
  } catch {
    child.kill('SIGKILL');
  }
}

function run(
  command: string[],
  o: { cwd: string; shell: boolean; timeoutMs: number },
): Promise<{ output: string; exitCode: number | null }> {
  return new Promise((resolvePromise, reject) => {
    // Without --shell the command is exec'd as is. Windows cannot exec .cmd shims (pnpm, npm) that way.
    const needsShell = o.shell || (process.platform === 'win32' && !/\.exe$/i.test(command[0]!));
    const base: SpawnOptions = {
      cwd: o.cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: colourless(),
      detached: process.platform !== 'win32',
    };
    const child = needsShell
      ? spawn(o.shell ? command.join(' ') : command.map(quoteWord).join(' '), { ...base, shell: true })
      : spawn(command[0]!, command.slice(1), base);
    const chunks: Buffer[] = [];
    child.stdout?.on('data', (b: Buffer) => chunks.push(b));
    child.stderr?.on('data', (b: Buffer) => chunks.push(b));
    let settled = false;
    const settle = (f: () => void): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      f();
    };
    // Reject from the timer itself: a grandchild that keeps the pipes open would delay 'close' for ever.
    const timer = setTimeout(() => {
      killTree(child);
      child.stdout?.destroy();
      child.stderr?.destroy();
      settle(() =>
        reject(new Error(`lệnh chạy quá ${Math.round(o.timeoutMs / 1000)} giây nên bị dừng; không ghi transcript (dùng --timeout để tăng)`)),
      );
    }, o.timeoutMs);
    child.on('error', (err) => settle(() => reject(new Error(`không chạy được lệnh "${command[0]}": ${err.message}`))));
    child.on('close', (code) =>
      settle(() => resolvePromise({ output: Buffer.concat(chunks).toString('utf8'), exitCode: code })),
    );
  });
}

/** Ask tools not to colour their output; leftovers are stripped later anyway. */
const colourless = (): NodeJS.ProcessEnv => ({ ...process.env, NO_COLOR: '1', FORCE_COLOR: '0' });

export type MainOptions = {
  siteDir?: string;
  io?: { log: (s: string) => void; error: (s: string) => void };
};

/** Usage: pnpm capture <khóa> <tên> [--cwd <dir>] [--shell] [--force] -- <lệnh…> */
export async function main(argv: string[] = process.argv.slice(2), opts: MainOptions = {}): Promise<number> {
  const io = opts.io ?? { log: console.log, error: console.error };
  try {
    const a = parseArgs(argv);
    const res = await capture({ ...a, siteDir: opts.siteDir ?? a.site, timeoutMs: a.timeoutSec ? a.timeoutSec * 1000 : undefined });
    io.log(`Đã ghi ${res.file}`);
    if (res.exitCode !== 0) {
      io.error(`Chú ý: lệnh thoát với mã ${res.exitCode}; transcript vẫn được ghi (để bài dạy cách đọc lỗi).`);
    }
    io.log('Đọc lại file trước khi commit: lệnh che thông tin cá nhân theo mẫu, không thể bắt hết mọi trường hợp.');
    return 0;
  } catch (err) {
    io.error(`pnpm capture: ${(err as Error).message}`);
    return 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then((code) => process.exit(code));
}
