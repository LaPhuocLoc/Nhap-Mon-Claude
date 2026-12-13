import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { capture, cwdForMeta, main, parseArgs, redact } from '../src/capture/cli.js';
import { cleanOutput, formatTranscript, parseTranscript, stripAnsi } from '../src/capture/transcript.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-capture');
const NO_ENV = { hostname: null, usernames: [] };
const r = (s: string, o = NO_ENV): string => redact(s, o);

describe('redact: personal paths', () => {
  it('replaces /Users/<name> and /home/<name> with ~', () => {
    expect(r('cd /Users/minhtran/code/pocket-ledger && ls')).toBe('cd ~/code/pocket-ledger && ls');
    expect(r('/home/alice/.config/x')).toBe('~/.config/x');
    expect(r('đường dẫn /Users/Lộc Lạp/x')).not.toContain('Lộc');
  });

  it('replaces C:\\Users\\<name> in every spelling (backslash, forward slash, doubled, any case, spaces)', () => {
    expect(r('C:\\Users\\bob\\proj\\a.ts')).toBe('~\\proj\\a.ts');
    expect(r('C:/Users/bob/proj/a.ts')).toBe('~/proj/a.ts');
    expect(r('c:\\users\\Bob\\proj')).toBe('~\\proj');
    expect(r('{"p":"C:\\\\Users\\\\bob\\\\proj"}')).toBe('{"p":"~\\\\proj"}');
    const spaced = r('D:\\Users\\Nguyễn Văn A\\Desktop\\x');
    expect(spaced).toBe('~\\Desktop\\x');
    expect(r('/mnt/c/Users/bob/proj')).toBe('~/proj');
  });

  it('leaves unrelated paths and localhost URLs alone', () => {
    const s = 'http://localhost:3000/api và /usr/local/bin/node và C:\\Program Files\\nodejs';
    expect(r(s)).toBe(s);
  });
});

describe('redact: emails and secrets', () => {
  it('replaces email addresses', () => {
    expect(r('Author: Lộc <loc.lap+x@example.co.uk>')).toBe('Author: Lộc <<email>>');
    expect(r('gửi tới a_b@mail.vn nhé')).toBe('gửi tới <email> nhé');
  });

  it('keeps ssh git remotes and npm package versions', () => {
    expect(r('origin git@github.com:org/repo.git')).toBe('origin git@github.com:org/repo.git');
    expect(r('@anthropic-ai/claude-code@latest, zod@3.25.1')).toBe('@anthropic-ai/claude-code@latest, zod@3.25.1');
  });

  it('replaces sk-ant keys and other well-known key shapes', () => {
    const key = 'sk-ant-api03-AbCdEf_123456-7890xyz';
    expect(r(`ANTHROPIC key ${key} end`)).toBe('ANTHROPIC key <redacted> end');
    expect(r('sk-ant-oat01-aaaaaaaaaaaaaaaaaaaa')).toBe('<redacted>');
    expect(r('ghp_abcdefghijklmnopqrstuvwxyz0123456789')).toBe('<redacted>');
    expect(r('Authorization: Bearer abcdefghijklmnop12345678.xyz')).toBe('Authorization: Bearer <redacted>');
  });

  it('replaces api_key=... style assignments but keeps the name', () => {
    expect(r('api_key=abcd1234efgh5678')).toBe('api_key=<redacted>');
    expect(r('ANTHROPIC_API_KEY=abcdefgh12345678')).toBe('ANTHROPIC_API_KEY=<redacted>');
    expect(r('export SECRET_TOKEN="qwertyuiop12345"')).toBe('export SECRET_TOKEN="<redacted>"');
    expect(r('{"password": "hunter2hunter2"}')).toBe('{"password": "<redacted>"}');
    expect(r('apiKey: AKIAIOSFODNN7EXAMPLE')).toBe('apiKey: <redacted>');
  });

  it('does not eat ordinary talk about tokens', () => {
    const s = 'tokens: 1200\nMax token: 4096\ncontext window tokens=200000';
    expect(r(s)).toBe(s);
  });
});

describe('redact: machine and user names', () => {
  it('replaces the hostname, full and short, in any case', () => {
    const o = { hostname: 'Locs-MacBook-Pro.local', usernames: [] };
    expect(redact('on Locs-MacBook-Pro.local and locs-macbook-pro', o)).toBe('on <host> and <host>');
  });

  it('never replaces localhost or very short hostnames', () => {
    expect(redact('http://localhost:3000', { hostname: 'localhost', usernames: [] })).toBe('http://localhost:3000');
    expect(redact('a b ab', { hostname: 'ab', usernames: [] })).toBe('a b ab');
  });

  it('replaces the login name as a whole word, but not common words', () => {
    expect(redact('owner minhtran, minhtran2 stays', { hostname: null, usernames: ['minhtran'] })).toBe(
      'owner <user>, minhtran2 stays',
    );
    expect(redact('user node root admin', { hostname: null, usernames: ['user', 'node', 'root', 'admin'] })).toBe(
      'user node root admin',
    );
  });

  it('defaults to the real hostname and login of this machine', async () => {
    const os = await import('node:os');
    const host = os.hostname().split('.')[0]!;
    if (host.length >= 3 && host.toLowerCase() !== 'localhost') {
      expect(redact(`máy ${host} xin chào`)).not.toContain(host);
    }
  });

  it('is idempotent', () => {
    const s = 'x /Users/bob/y bob@example.com api_key=abcdefgh12345678';
    expect(r(r(s))).toBe(r(s));
  });
});

describe('transcript format', () => {
  it('stripAnsi removes colours, cursor moves and OSC titles', () => {
    expect(stripAnsi('\u001b[31mđỏ\u001b[0m \u001b[1;32mxanh\u001b[m \u001b[2K\u001b[1G\u001b]0;tiêu đề\u0007ok')).toBe('đỏ xanh ok');
  });

  it('cleanOutput keeps the last carriage-return frame of each line and normalises newlines', () => {
    expect(cleanOutput('tải 10%\rtải 50%\rtải 100%\r\nxong\r\n')).toBe('tải 100%\nxong\n');
  });

  it('round-trips meta and output', () => {
    const meta = { cmd: 'pnpm check --stage k4-b05', cwd: '~/pocket-ledger', date: '2026-12-14', tool: 'pnpm' };
    const text = formatTranscript(meta, 'dòng 1\ndòng 2\n');
    expect(text.split('\n')[0]).toMatch(/^<!-- \{.*\} -->$/);
    expect(parseTranscript(text, 'x.txt')).toEqual({ meta, output: 'dòng 1\ndòng 2' });
  });

  it('keeps "-->" and "--" in the command from ending the comment', () => {
    const meta = { cmd: 'echo a --> b -- c', cwd: '.', date: '2026-12-14', tool: 'echo' };
    const first = formatTranscript(meta, 'x').split('\n')[0]!;
    expect(first.slice(4, -4)).not.toContain('--');
    expect(parseTranscript(formatTranscript(meta, 'x'), 'x.txt').meta.cmd).toBe(meta.cmd);
  });

  it('reports a missing or broken meta line with the file name', () => {
    expect(() => parseTranscript('chỉ có output\n', 'a/b.txt')).toThrow(/a\/b\.txt: .*dòng đầu/);
    expect(() => parseTranscript('<!-- {oops} -->\nx', 'a/b.txt')).toThrow(/a\/b\.txt: .*JSON/);
    expect(() => parseTranscript('<!-- {"cmd":"x","cwd":".","date":"hôm nay","tool":"x"} -->\n', 'a/b.txt')).toThrow(/date/);
    expect(() => parseTranscript('<!-- {"cmd":"","cwd":".","date":"2026-12-14","tool":"x"} -->\n', 'a/b.txt')).toThrow(/cmd/);
    expect(() => parseTranscript('<!-- {"cmd":"x","cwd":".","date":"2026-02-31","tool":"x"} -->\n', 'a/b.txt')).toThrow(/date/);
  });

  it('an empty output is allowed', () => {
    const meta = { cmd: 'true', cwd: '.', date: '2026-12-14', tool: 'true' };
    expect(parseTranscript(formatTranscript(meta, ''), 'x').output).toBe('');
  });
});

describe('cwdForMeta', () => {
  it('is relative to the repo when inside it, ~ when inside home, else redacted', () => {
    const root = join('/', 'repo', 'khoa');
    expect(cwdForMeta(root, root, '/Users/bob')).toBe('.');
    expect(cwdForMeta(join(root, 'labs', 'pocket ledger'), root, '/Users/bob')).toBe('labs/pocket ledger');
    expect(cwdForMeta('/Users/bob/Desktop/app', root, '/Users/bob')).toBe('~/Desktop/app');
    expect(cwdForMeta('/Users/bob', root, '/Users/bob')).toBe('~');
    expect(cwdForMeta('/Users/other/app', root, '/Users/bob')).toBe('~/app');
    expect(cwdForMeta('/tmp/x', root, '/Users/bob')).toBe('/tmp/x');
  });
});

describe('parseArgs', () => {
  it('splits options from the command at the first --', () => {
    const a = parseArgs(['khoa', 'ten', '--cwd', 'labs/x', '--force', '--', 'pnpm', 'check', '--force']);
    expect(a).toMatchObject({ course: 'khoa', name: 'ten', cwd: 'labs/x', force: true, shell: false });
    expect(a.command).toEqual(['pnpm', 'check', '--force']);
  });

  it('accepts --shell, --tool, --timeout', () => {
    const a = parseArgs(['k', 'n', '--shell', '--tool', 'git', '--timeout', '5', '--', 'a | b']);
    expect(a).toMatchObject({ shell: true, tool: 'git', timeoutSec: 5, command: ['a | b'] });
    expect(parseArgs(['k', 'n', '--site', 'x/site', '--', 'a']).site).toBe('x/site');
  });

  it('refuses missing pieces with a Vietnamese message', () => {
    expect(() => parseArgs(['k', 'n'])).toThrow(/--/);
    expect(() => parseArgs(['k', '--', 'x'])).toThrow(/<khóa>.*<tên>|tên/);
    expect(() => parseArgs(['k', 'n', '--cwd', '--', 'x'])).toThrow(/--cwd/);
    expect(() => parseArgs(['k', 'n', '--lạ', '--', 'x'])).toThrow(/--lạ/);
    expect(() => parseArgs(['k', 'n', '--'])).toThrow(/lệnh/);
  });
});

describe('capture', () => {
  let site: string;
  let n = 0;
  const file = (course: string, name: string): string => join(site, 'courses', course, 'captures', `${name}.txt`);
  const node = (code: string): string[] => [process.execPath, '-e', code];
  const run = (over: Partial<Parameters<typeof capture>[0]>) =>
    capture({ siteDir: site, course: '01-demo', name: `t${++n}`, command: node('console.log(1)'), cwd: TMP_ROOT, ...over });

  beforeAll(() => {
    mkdirSync(TMP_ROOT, { recursive: true });
    site = mkdtempSync(join(TMP_ROOT, 'site '));
    mkdirSync(join(site, 'courses', '01-demo'), { recursive: true });
  });
  afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

  it('runs the command and writes meta + merged stdout/stderr', async () => {
    const res = await run({
      name: 'xin-chao',
      command: node("console.log('một'); console.error('hai'); setTimeout(()=>console.log('ba'),50)"),
    });
    expect(res.exitCode).toBe(0);
    const text = readFileSync(file('01-demo', 'xin-chao'), 'utf8');
    const { meta, output } = parseTranscript(text, 'xin-chao.txt');
    expect(meta.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(meta.tool).toMatch(/node/);
    expect(meta.cmd).toContain('console.log');
    expect(output.split('\n').sort()).toEqual(['ba', 'hai', 'một']);
    expect(output.indexOf('ba')).toBeGreaterThan(output.indexOf('một'));
  });

  it('records a relative cwd and never an absolute personal path', async () => {
    const res = await run({ name: 'cwd', cwd: TMP_ROOT });
    expect(res.meta.cwd).toBe('tools/test/.tmp-capture');
  });

  it('redacts what the command prints, and the command line itself', async () => {
    await run({
      name: 'bi-mat',
      command: node(
        "console.log('home /Users/minhtran/x'); console.log('mail a@b.vn'); console.log('key sk-ant-api03-ZZZZZZZZZZZZZZ'); console.log('ANTHROPIC_API_KEY=abcdefgh12345678')",
      ),
    });
    const text = readFileSync(file('01-demo', 'bi-mat'), 'utf8');
    expect(text).not.toMatch(/minhtran|a@b\.vn|sk-ant|abcdefgh12345678|ZZZZZZ/);
    expect(text).toContain('~/x');
    expect(text).toContain('<email>');
  });

  it('strips ANSI colour from the output', async () => {
    await run({ name: 'mau', command: node("console.log('\\x1b[31mđỏ\\x1b[0m')") });
    expect(parseTranscript(readFileSync(file('01-demo', 'mau'), 'utf8'), 'x').output).toBe('đỏ');
  });

  it('refuses to overwrite without --force', async () => {
    await run({ name: 'da-co' });
    const first = readFileSync(file('01-demo', 'da-co'), 'utf8');
    await expect(run({ name: 'da-co', command: node("console.log('khác')") })).rejects.toThrow(/đã có.*--force/);
    expect(readFileSync(file('01-demo', 'da-co'), 'utf8')).toBe(first);
    await run({ name: 'da-co', command: node("console.log('khác')"), force: true });
    expect(readFileSync(file('01-demo', 'da-co'), 'utf8')).toContain('khác');
  });

  it('still writes the transcript when the command fails, and reports the exit code', async () => {
    const res = await run({ name: 'loi', command: node("console.log('hỏng'); process.exit(3)") });
    expect(res.exitCode).toBe(3);
    expect(parseTranscript(readFileSync(file('01-demo', 'loi'), 'utf8'), 'x').output).toBe('hỏng');
  });

  it('writes nothing when the command cannot start', async () => {
    await expect(run({ name: 'khong-co', command: ['lenh-khong-ton-tai-xyz'] })).rejects.toThrow(/lenh-khong-ton-tai-xyz/);
    expect(existsSync(file('01-demo', 'khong-co'))).toBe(false);
  });

  it('kills a command that runs past --timeout and writes nothing', async () => {
    await expect(
      run({ name: 'treo', command: node('setInterval(()=>{},1000)'), timeoutMs: 300 }),
    ).rejects.toThrow(/quá/);
    expect(existsSync(file('01-demo', 'treo'))).toBe(false);
  });

  it.skipIf(process.platform === 'win32')('runs a pipeline with --shell', async () => {
    const res = await run({ name: 'ong', command: ['echo hi | tr a-z A-Z'], shell: true });
    expect(res.exitCode).toBe(0);
    expect(parseTranscript(readFileSync(file('01-demo', 'ong'), 'utf8'), 'x').output).toBe('HI');
  });

  it('checks the course and the capture name', async () => {
    await expect(run({ course: '99-khong-co' })).rejects.toThrow(/99-khong-co/);
    await expect(run({ course: '../x' })).rejects.toThrow(/khóa/);
    await expect(run({ name: 'Có Dấu' })).rejects.toThrow(/tên/);
    await expect(run({ name: '../thoat' })).rejects.toThrow(/tên/);
  });

  it('main returns 0 on success, 1 with a message on a usage error', async () => {
    const out = { log: [] as string[], err: [] as string[] };
    const io = { log: (s: string) => out.log.push(s), error: (s: string) => out.err.push(s) };
    expect(await main(['01-demo', 'qua-main', '--cwd', TMP_ROOT, '--', ...node("console.log('ok')")], { siteDir: site, io })).toBe(0);
    expect(existsSync(file('01-demo', 'qua-main'))).toBe(true);
    expect(await main(['01-demo'], { siteDir: site, io })).toBe(1);
    expect(out.err.join('\n')).toMatch(/--/);
  });
});

describe('capture of a real file in the repo', () => {
  it('a transcript file written by hand parses (guards the format other code relies on)', () => {
    const f = join(TMP_ROOT, 'tay.txt');
    mkdirSync(TMP_ROOT, { recursive: true });
    writeFileSync(f, '<!-- {"cmd":"pnpm test","cwd":".","date":"2026-12-14","tool":"pnpm"} -->\r\nPASS\r\n');
    const text = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
    expect(parseTranscript(text, f).output).toBe('PASS');
    rmSync(TMP_ROOT, { recursive: true, force: true });
  });
});
