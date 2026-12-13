import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_DIR } from '../paths.js';
import { readSource } from '../text.js';
import { type AgyRunner, buildAgyPrompt, spawnAgy } from './agy.js';
import { MergeError, mergeDraft, parseBlocks, splitFrontmatter } from './blocks.js';

export type Result = { lesson: string; ok: boolean; message: string };

const workDir = (site: string, course: string, lesson: string): string =>
  join(site, 'courses', course, '_work', lesson);

export function listLessons(site: string, course: string): string[] {
  const dir = join(site, 'courses', course, '_work');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((n) => statSync(join(dir, n)).isDirectory())
    .sort();
}

export async function draftLesson(
  site: string, course: string, lesson: string, run: AgyRunner, force = false,
): Promise<Result> {
  try {
    const dir = workDir(site, course, lesson);
    const target = join(dir, 'draft.md');
    if (existsSync(target) && !force) {
      return { lesson, ok: false, message: 'draft.md đã tồn tại (dùng --force để ghi đè)' };
    }
    const outline = readSource(join(dir, 'outline.md'));
    const facts = readSource(join(dir, 'facts.md'));
    const out = await run(buildAgyPrompt(outline, facts));
    if (!out.trim()) throw new Error('agy trả về rỗng');
    writeFileSync(target, out.trim() + '\n');
    return { lesson, ok: true, message: 'đã ghi draft.md' };
  } catch (e) {
    return { lesson, ok: false, message: (e as Error).message };
  }
}

/**
 * Writes lessons/<lesson>.md from outline frontmatter + draft + blocks. A lesson that already
 * exists has usually been edited by hand since the last merge, so it is kept unless `force`.
 */
export function mergeLesson(site: string, course: string, lesson: string, force = false): Result {
  try {
    const dir = workDir(site, course, lesson);
    const name = (f: string): string => relative(site, join(dir, f)).split(sep).join('/');
    const outFile = join(site, 'courses', course, 'lessons', `${lesson}.md`);
    if (existsSync(outFile) && !force) {
      return { lesson, ok: false, message: `lessons/${lesson}.md đã tồn tại (dùng --force để ghi đè)` };
    }
    const outline = readSource(join(dir, 'outline.md'));
    const blocks = parseBlocks(readSource(join(dir, 'blocks.md')), name('blocks.md'));
    const draft = readSource(join(dir, 'draft.md'));
    const { front } = splitFrontmatter(outline);
    if (!front) throw new Error(`${name('outline.md')}: thiếu frontmatter`);
    const body = mergeDraft(draft, blocks, name('draft.md'));
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, `${front}\n${body}`);
    return { lesson, ok: true, message: `đã ghi lessons/${lesson}.md` };
  } catch (e) {
    const msg = e instanceof MergeError ? e.message : (e as Error).message;
    return { lesson, ok: false, message: msg };
  }
}

async function pool<T, R>(items: T[], limit: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const res: R[] = new Array(items.length);
  let next = 0;
  const worker = async (): Promise<void> => {
    while (next < items.length) {
      const i = next++;
      res[i] = await fn(items[i]!);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return res;
}

export async function runWrite(
  mode: string, course: string, target: string, opts: { site?: string; run?: AgyRunner; force?: boolean } = {},
): Promise<Result[]> {
  const site = opts.site ?? SITE_DIR;
  const lessons = target === '--all' ? listLessons(site, course) : [target];
  if (mode === 'draft') {
    return pool(lessons, 3, (l) => draftLesson(site, course, l, opts.run ?? spawnAgy, opts.force));
  }
  if (mode === 'merge') return lessons.map((l) => mergeLesson(site, course, l, opts.force));
  throw new Error(`Chế độ không hợp lệ: ${mode} (draft|merge)`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const [mode, course, target] = args.filter((a) => a !== '--force');
  if (!mode || !course || !target) {
    console.error('Cách dùng: pnpm write <draft|merge> <course> <lesson|--all> [--force]');
    process.exit(2);
  }
  const results = await runWrite(mode, course, target, { force });
  if (results.length === 0) console.error(`Không có bài nào trong _work/ của ${course}`);
  for (const r of results) console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.lesson}: ${r.message}`);
  if (results.length === 0 || results.some((r) => !r.ok)) process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => {
    console.error((e as Error).message);
    process.exit(1);
  });
}
