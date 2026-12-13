import { spawnSync, type SpawnSyncOptions } from 'node:child_process';

/** Runs git without a shell (paths with spaces and Vietnamese letters are safe). Throws on failure. */
export function git(args: string[], opts: { cwd?: string; env?: NodeJS.ProcessEnv } = {}): string {
  const res = spawnSync('git', args, {
    cwd: opts.cwd,
    env: { ...process.env, LC_ALL: 'C', GIT_TERMINAL_PROMPT: '0', ...opts.env },
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  } satisfies SpawnSyncOptions);
  if (res.error) throw new Error(`không chạy được git: ${res.error.message}`);
  if (res.status !== 0) {
    throw new Error(`git ${args.join(' ')} lỗi (mã ${res.status}): ${(res.stderr || res.stdout).trim()}`);
  }
  return res.stdout;
}

/** Tag names, sorted the way the course reads them (k4-b02 before k4-b10). */
export function listTags(cwd: string): string[] {
  return git(['tag', '--list'], { cwd })
    .split('\n')
    .map((t) => t.trim())
    .filter((t) => t !== '')
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}
