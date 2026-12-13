import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, SITE_DIR } from '../paths.js';
import { git, listTags } from './git.js';
import { createZip, type ZipEntry } from './zip.js';

/**
 * `pnpm lab:pack`: the lab app `labs/pocket-ledger/` is its own git repo (ignored by the course repo).
 *   1. `labs/pocket-ledger.bundle`: every branch and tag (`kN-bM-start` / `kN-bM-solution`), committed in the course repo.
 *   2. `site/courses/04-claude-code-nhap-mon/downloads/pocket-ledger.zip`: a fresh clone of the bundle with its `.git`
 *      (all tags, no remote, no reflog), branch `main` at `ref`, without node_modules, .next or database files.
 */

export const LAB_DIR = join(ROOT, 'labs', 'pocket-ledger');
export const BUNDLE_FILE = join(ROOT, 'labs', 'pocket-ledger.bundle');
export const ZIP_FILE = join(SITE_DIR, 'courses', '04-claude-code-nhap-mon', 'downloads', 'pocket-ledger.zip');
/**
 * What the learner unzips: the k4-start app plus the course-4 stage table and `pnpm check k4-b02`
 * (k4-b02-start = k4-start + checks/k4-b02.ts + README section + the `yaml` dev dependency the later checks use).
 */
export const ZIP_REF = 'k4-b02-start';

export type PackOptions = {
  labDir: string;
  bundleFile: string;
  zipFile: string;
  /** Tag or commit the zip's `main` branch points at. */
  ref: string;
  /** Top folder inside the zip. */
  folder?: string;
};

export type PackResult = { tags: string[]; bundleBytes: number; zipBytes: number; files: number };

/** Folders and files never shipped in the zip (relative to the repo root, `/`-separated). */
export function isExcluded(rel: string): boolean {
  const parts = rel.split('/');
  if (parts.includes('node_modules') || parts[0] === '.next') return true;
  if (parts[0] === 'data' && parts.length === 2 && /\.db($|-)/.test(parts[1]!)) return true;
  if (parts[0] === '.git' && parts[1] === 'hooks' && rel.endsWith('.sample')) return true;
  return parts.includes('.DS_Store');
}

function walk(dir: string, root: string, out: ZipEntry[], folder: string): void {
  for (const name of readdirSync(dir).sort()) {
    const abs = join(dir, name);
    const rel = relative(root, abs).split(sep).join('/');
    if (isExcluded(rel)) continue;
    const st = statSync(abs);
    if (st.isDirectory()) {
      out.push({ name: `${folder}/${rel}/`, mode: 0o755 });
      walk(abs, root, out, folder);
    } else if (st.isFile()) {
      out.push({ name: `${folder}/${rel}`, data: readFileSync(abs), mode: st.mode & 0o111 ? 0o755 : 0o644 });
    }
  }
}

/** A clone a learner can use offline: all tags, `main` at `ref`, nothing that points back at this machine. */
function prepareClone(bundleFile: string, cloneDir: string, ref: string): void {
  git(['clone', '--quiet', '--no-checkout', bundleFile, cloneDir]);
  git(['checkout', '--quiet', '--force', '-B', 'main', ref], { cwd: cloneDir });
  git(['remote', 'remove', 'origin'], { cwd: cloneDir });
  git(['reflog', 'expire', '--expire=now', '--all'], { cwd: cloneDir });
  for (const f of ['FETCH_HEAD', 'ORIG_HEAD', 'logs']) rmSync(join(cloneDir, '.git', f), { recursive: true, force: true });
}

export function packLab(opts: PackOptions): PackResult {
  const folder = opts.folder ?? 'pocket-ledger';
  const dirty = git(['status', '--porcelain'], { cwd: opts.labDir }).trim();
  if (dirty !== '') {
    throw new Error(`${opts.labDir} còn thay đổi chưa commit (bundle chỉ chứa commit):\n${dirty}`);
  }
  const tags = listTags(opts.labDir);
  if (!tags.includes(opts.ref)) throw new Error(`repo lab không có tag "${opts.ref}"`);

  mkdirSync(dirname(opts.bundleFile), { recursive: true });
  rmSync(opts.bundleFile, { force: true });
  git(['bundle', 'create', resolve(opts.bundleFile), '--all'], { cwd: opts.labDir });
  git(['bundle', 'verify', '--quiet', resolve(opts.bundleFile)], { cwd: opts.labDir });

  const work = mkdtempSync(join(tmpdir(), 'lab-pack-'));
  try {
    const clone = join(work, folder);
    prepareClone(resolve(opts.bundleFile), clone, opts.ref);
    const entries: ZipEntry[] = [{ name: `${folder}/`, mode: 0o755 }];
    walk(clone, clone, entries, folder);
    const when = new Date(git(['log', '-1', '--format=%cI', opts.ref], { cwd: clone }).trim());
    const zip = createZip(entries, when);
    mkdirSync(dirname(opts.zipFile), { recursive: true });
    writeFileSync(opts.zipFile, zip);
    return {
      tags,
      bundleBytes: statSync(opts.bundleFile).size,
      zipBytes: zip.length,
      files: entries.filter((e) => !e.name.endsWith('/')).length,
    };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

const kb = (n: number): string => `${(n / 1024).toFixed(0)} KB`;

export function main(): void {
  if (!existsSync(join(LAB_DIR, '.git'))) {
    throw new Error(`không thấy repo lab ở ${relative(ROOT, LAB_DIR)} (repo git lồng, không nằm trong repo khóa học)`);
  }
  const res = packLab({ labDir: LAB_DIR, bundleFile: BUNDLE_FILE, zipFile: ZIP_FILE, ref: ZIP_REF });
  console.log(`Tag (${res.tags.length}): ${res.tags.join(' ')}`);
  console.log(`${relative(ROOT, BUNDLE_FILE)}: ${kb(res.bundleBytes)}`);
  console.log(`${relative(ROOT, ZIP_FILE)}: ${kb(res.zipBytes)} (${res.files} file, nhánh main ở ${ZIP_REF})`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}
