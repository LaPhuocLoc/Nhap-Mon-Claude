import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { git, listTags } from '../src/lab/git.js';
import { isExcluded, packLab } from '../src/lab/pack.js';
import { planStages } from '../src/lab/verify.js';
import { createZip, readZip } from '../src/lab/zip.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-lab');

describe('zip', () => {
  it('round-trips files and folders with UTF-8 names and modes', () => {
    const big = Buffer.from('Sổ chi tiêu '.repeat(500));
    const zip = createZip([
      { name: 'gốc/', mode: 0o755 },
      { name: 'gốc/tiền.txt', data: big },
      { name: 'gốc/rỗng.txt', data: Buffer.alloc(0) },
      { name: 'gốc/chạy.sh', data: Buffer.from('#!/bin/sh\n'), mode: 0o755 },
    ]);
    expect(zip.length).toBeLessThan(big.length); // deflated
    const files = readZip(zip);
    expect(files.map((f) => f.name)).toEqual(['gốc/', 'gốc/tiền.txt', 'gốc/rỗng.txt', 'gốc/chạy.sh']);
    expect(files[1]!.data.equals(big)).toBe(true);
    expect(files[2]!.data.length).toBe(0);
    expect(files[3]!.mode).toBe(0o755);
    expect(files[1]!.mode).toBe(0o644);
  });

  it('same input gives the same bytes', () => {
    const entries = [{ name: 'a.txt', data: Buffer.from('a') }];
    expect(createZip(entries).equals(createZip(entries))).toBe(true);
  });

  it('is a zip the system unzip accepts', () => {
    const probe = spawnSync('unzip', ['-v'], { encoding: 'utf8' });
    if (probe.error) return; // no unzip on this machine (e.g. plain Windows)
    mkdirSync(TMP_ROOT, { recursive: true });
    const dir = mkdtempSync(join(TMP_ROOT, 'unzip '));
    const file = join(dir, 'thử.zip');
    writeFileSync(file, createZip([{ name: 'x/', mode: 0o755 }, { name: 'x/y.txt', data: Buffer.from('xin chào\n'.repeat(50)) }]));
    const res = spawnSync('unzip', ['-t', file], { encoding: 'utf8' });
    expect(res.status, res.stdout + res.stderr).toBe(0);
  });
});

describe('planStages', () => {
  it('pairs start/solution tags, start first, stages in course order; only k4-b02 start passes', () => {
    const plans = planStages(['k4-b10-solution', 'k4-start', 'k4-b02-solution', 'k4-b10-start', 'k4-b02-start', 'k5-start', 'k4-b03-start', 'k4-b03-solution']);
    expect(plans.map((p) => `${p.tag}:${p.expect}`)).toEqual([
      'k4-b02-start:pass',
      'k4-b02-solution:pass',
      'k4-b03-start:fail',
      'k4-b03-solution:pass',
      'k4-b10-start:fail',
      'k4-b10-solution:pass',
    ]);
  });
});

describe('isExcluded', () => {
  it.each([
    ['node_modules/x/index.js', true],
    ['tests/_tooling/fixtures/demo/node_modules/.vite/a.json', true],
    ['.next/cache/x', true],
    ['data/pocket-ledger.db', true],
    ['data/pocket-ledger.db-wal', true],
    ['data/exports/khoan-chi-2026-11.csv', false],
    ['.git/hooks/pre-commit.sample', true],
    ['.git/HEAD', false],
    ['README.md', false],
  ])('%s → %s', (rel, excluded) => {
    expect(isExcluded(rel)).toBe(excluded);
  });
});

describe('packLab', () => {
  let base: string;
  let lab: string;
  const ident = { GIT_AUTHOR_NAME: 'Tác giả', GIT_AUTHOR_EMAIL: 'tac-gia@example.com', GIT_COMMITTER_NAME: 'Tác giả', GIT_COMMITTER_EMAIL: 'tac-gia@example.com' };
  const commit = (msg: string): void => {
    git(['add', '-A'], { cwd: lab });
    git(['-c', 'commit.gpgsign=false', 'commit', '-q', '-m', msg], { cwd: lab, env: ident });
  };

  beforeAll(() => {
    mkdirSync(TMP_ROOT, { recursive: true });
    base = mkdtempSync(join(TMP_ROOT, 'đóng gói '));
    lab = join(base, 'lab thử');
    mkdirSync(join(lab, 'data'), { recursive: true });
    git(['init', '-q', '-b', 'main', lab]);
    writeFileSync(join(lab, '.gitignore'), 'node_modules/\n/data/*.db\n/.next/\n');
    writeFileSync(join(lab, 'README.md'), '# Pocket Ledger\n');
    writeFileSync(join(lab, 'data', '.gitkeep'), '');
    commit('k4-start');
    git(['tag', 'k4-start'], { cwd: lab });
    git(['tag', 'k4-b02-start'], { cwd: lab });
    writeFileSync(join(lab, 'loi-giai.txt'), 'lời giải\n');
    commit('lời giải');
    git(['tag', 'k4-b02-solution'], { cwd: lab });
    git(['tag', 'k5-start'], { cwd: lab });
    // things that must never ship
    mkdirSync(join(lab, 'node_modules', 'goi'), { recursive: true });
    writeFileSync(join(lab, 'node_modules', 'goi', 'index.js'), '');
    writeFileSync(join(lab, 'data', 'pocket-ledger.db'), 'sqlite');
    mkdirSync(join(lab, '.next'), { recursive: true });
    writeFileSync(join(lab, '.next', 'build'), '');
  });

  afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

  it('writes a bundle with every tag and a zip of a clean clone at the chosen ref', () => {
    const bundleFile = join(base, 'ra', 'lab.bundle');
    const zipFile = join(base, 'ra', 'tải về', 'pocket-ledger.zip');
    const res = packLab({ labDir: lab, bundleFile, zipFile, ref: 'k4-b02-start' });
    expect(res.tags).toEqual(['k4-b02-solution', 'k4-b02-start', 'k4-start', 'k5-start']);

    const heads = git(['bundle', 'list-heads', bundleFile]);
    for (const tag of res.tags) expect(heads).toContain(`refs/tags/${tag}`);
    expect(heads).toContain('refs/heads/main');

    const files = readZip(readFileSync(zipFile));
    const names = files.map((f) => f.name);
    expect(names.every((n) => n.startsWith('pocket-ledger/'))).toBe(true);
    expect(names).toContain('pocket-ledger/README.md');
    expect(names).toContain('pocket-ledger/.git/HEAD');
    expect(names).not.toContain('pocket-ledger/loi-giai.txt'); // checked out at the start tag
    expect(names.some((n) => n.includes('node_modules'))).toBe(false);
    expect(names.some((n) => n.includes('.next'))).toBe(false);
    expect(names.some((n) => n.endsWith('.db'))).toBe(false);
    expect(res.files).toBe(names.filter((n) => !n.endsWith('/')).length);

    // nothing in .git points back at this machine (no remote, no reflog with the temp path)
    const text = files.map((f) => f.data.toString('latin1')).join('\n');
    expect(text).not.toContain(base);
    expect(text).not.toContain(Buffer.from(base, 'utf8').toString('latin1'));
    const config = files.find((f) => f.name === 'pocket-ledger/.git/config')!.data.toString('utf8');
    expect(config).not.toContain('[remote');
  });

  it('the zip is a working repo: main at the start tag, every tag present', () => {
    const zipFile = join(base, 'ra2', 'pocket-ledger.zip');
    packLab({ labDir: lab, bundleFile: join(base, 'ra2', 'lab.bundle'), zipFile, ref: 'k4-b02-start' });
    const out = join(base, 'giải nén');
    for (const f of readZip(readFileSync(zipFile))) {
      const target = join(out, f.name);
      if (f.name.endsWith('/')) mkdirSync(target, { recursive: true });
      else {
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, f.data);
      }
    }
    const repo = join(out, 'pocket-ledger');
    expect(git(['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: repo }).trim()).toBe('main');
    expect(git(['rev-parse', 'HEAD'], { cwd: repo })).toBe(git(['rev-parse', 'k4-b02-start^{commit}'], { cwd: repo }));
    expect(git(['status', '--porcelain'], { cwd: repo }).trim()).toBe('');
    expect(listTags(repo)).toEqual(['k4-b02-solution', 'k4-b02-start', 'k4-start', 'k5-start']);
  });

  it('refuses a lab with uncommitted changes', () => {
    writeFileSync(join(lab, 'chua-commit.txt'), 'x');
    expect(() =>
      packLab({ labDir: lab, bundleFile: join(base, 'x.bundle'), zipFile: join(base, 'x.zip'), ref: 'k4-start' }),
    ).toThrow(/chưa commit/);
    rmSync(join(lab, 'chua-commit.txt'));
  });
});
