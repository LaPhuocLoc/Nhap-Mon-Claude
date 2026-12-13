import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from '../paths.js';
import { git, listTags } from './git.js';
import { BUNDLE_FILE } from './pack.js';

/**
 * `pnpm lab:verify [bundle] [--day-du]`: rebuilds the lab from its bundle, the way a learner gets it,
 * in a folder whose path has spaces and Vietnamese letters, then for every stage tag:
 *   - `<stage>-solution`: `pnpm check <stage>` must pass (exit 0);
 *   - `<stage>-start`: `pnpm check <stage>` must fail (exit 1): the tests are the exercise.
 *     Stages in START_PASSES have nothing to do (their start and solution are the same).
 * With `--day-du` it also runs `pnpm lint`, `pnpm typecheck` and `pnpm test` at every solution tag.
 * Slow (a few minutes) and needs pnpm's store to already hold the lab's packages; not part of `pnpm test`.
 */

/** Stages whose `-start` already passes: the lesson changes no code. */
export const START_PASSES = new Set(['k4-b02']);

export type StagePlan = { tag: string; stage: string; kind: 'start' | 'solution'; expect: 'pass' | 'fail' };

const STAGE_TAG = /^(k\d+-b\d+)-(start|solution)$/;

/** Which tags to check and what each must give; start before solution, stages in course order. */
export function planStages(tags: string[]): StagePlan[] {
  const plans: StagePlan[] = [];
  for (const tag of tags) {
    const m = STAGE_TAG.exec(tag);
    if (!m) continue;
    const stage = m[1]!;
    const kind = m[2] as 'start' | 'solution';
    plans.push({ tag, stage, kind, expect: kind === 'solution' || START_PASSES.has(stage) ? 'pass' : 'fail' });
  }
  return plans.sort(
    (a, b) => a.stage.localeCompare(b.stage, 'en', { numeric: true }) || (a.kind === 'start' ? -1 : 1) - (b.kind === 'start' ? -1 : 1),
  );
}

export type StageOutcome = StagePlan & { exitCode: number | null; ok: boolean; seconds: number; extra: string[]; output: string };

function pnpm(args: string[], cwd: string): { code: number | null; output: string } {
  const res = spawnSync('pnpm', args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0', CI: '1' },
    shell: process.platform === 'win32', // pnpm is pnpm.cmd on Windows
    maxBuffer: 64 * 1024 * 1024,
    timeout: 15 * 60 * 1000,
  });
  return { code: res.status, output: `${res.stdout ?? ''}${res.stderr ?? ''}${res.error ? res.error.message : ''}` };
}

const fileHash = (files: string[]): string => {
  const h = createHash('sha256');
  for (const f of files) h.update(existsSync(f) ? readFileSync(f) : '');
  return h.digest('hex');
};

export type VerifyOptions = { full?: boolean; log?: (line: string) => void };

export function verifyStages(bundlePath: string, opts: VerifyOptions = {}): StageOutcome[] {
  const log = opts.log ?? ((line: string) => console.log(line));
  const work = mkdtempSync(join(tmpdir(), 'kiểm tra lab '));
  const repo = join(work, 'pocket ledger của tôi');
  try {
    git(['clone', '--quiet', resolve(bundlePath), repo]);
    const plans = planStages(listTags(repo));
    if (plans.length === 0) throw new Error('bundle không có tag stage nào (kN-bM-start / kN-bM-solution)');
    log(`Clone vào: ${repo}`);
    let installed = '';
    const outcomes: StageOutcome[] = [];
    for (const plan of plans) {
      const started = Date.now();
      git(['checkout', '--quiet', '--force', plan.tag], { cwd: repo });
      git(['clean', '-fdq', '-e', 'node_modules'], { cwd: repo });
      const lock = fileHash([join(repo, 'package.json'), join(repo, 'pnpm-lock.yaml')]);
      if (lock !== installed) {
        let inst = pnpm(['install', '--frozen-lockfile', '--offline'], repo);
        if (inst.code !== 0) inst = pnpm(['install', '--frozen-lockfile', '--prefer-offline'], repo);
        if (inst.code !== 0) throw new Error(`pnpm install lỗi ở ${plan.tag}:\n${inst.output.slice(-2000)}`);
        installed = lock;
        log(`  (pnpm install ở ${plan.tag})`);
      }
      const check = pnpm(['check', plan.stage], repo);
      const extra: string[] = [];
      let ok = plan.expect === 'pass' ? check.code === 0 : check.code === 1;
      if (opts.full && plan.kind === 'solution') {
        for (const script of ['lint', 'typecheck', 'test']) {
          const r = pnpm([script], repo);
          extra.push(`${script} ${r.code === 0 ? '✓' : '✗'}`);
          if (r.code !== 0) {
            ok = false;
            log(r.output.slice(-1500));
          }
        }
      }
      const seconds = (Date.now() - started) / 1000;
      outcomes.push({ ...plan, exitCode: check.code, ok, seconds, extra, output: check.output });
      const want = plan.expect === 'pass' ? 'đạt' : 'chưa đạt';
      log(
        `${ok ? '✓' : '✗'} ${plan.tag.padEnd(18)} pnpm check ${plan.stage} → mã ${check.code} (cần ${want})` +
          `${extra.length ? `; ${extra.join(', ')}` : ''} [${seconds.toFixed(1)} giây]`,
      );
      if (!ok) log(check.output.slice(-3000));
    }
    return outcomes;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

export function main(argv: string[] = process.argv.slice(2)): number {
  const full = argv.includes('--day-du');
  const bundle = resolve(argv.find((a) => !a.startsWith('--')) ?? BUNDLE_FILE);
  if (!existsSync(bundle)) {
    console.error(`không thấy ${relative(ROOT, bundle)}; chạy pnpm lab:pack trước`);
    return 1;
  }
  const outcomes = verifyStages(bundle, { full });
  const bad = outcomes.filter((o) => !o.ok);
  console.log(`\n${outcomes.length - bad.length}/${outcomes.length} tag đúng như mong đợi${bad.length ? `; sai: ${bad.map((o) => o.tag).join(', ')}` : ''}`);
  return bad.length === 0 ? 0 : 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exit(main());
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}
