import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildSite } from '../src/build/site.js';
import { lintSite } from '../src/lint/rules.js';

/**
 * `site/courses/<c>/downloads/*` is copied as is to `khoa-hoc/<c>/downloads/`, and lessons, course pages
 * and guides may link to it. A course folder that only holds downloads/ (no course.md yet) is skipped
 * with a warning by the build and accepted by lint.
 */
const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-downloads');

const QUICKCHECK = `::: quickcheck
- id: q1
  prompt: "Câu hỏi?"
  options:
    - { text: "A", correct: true, explain: "Đúng. Vì A." }
    - { text: "B", explain: "Sai. Vì B." }
    - { text: "C", explain: "Sai. Vì C." }
:::
`;

let site: string;
let out: string;
const zipBytes = Buffer.from([0x50, 0x4b, 0x05, 0x06, ...new Array(18).fill(0)]);

function write(rel: string, text: string | Buffer): void {
  const file = join(site, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

beforeAll(() => {
  mkdirSync(TMP_ROOT, { recursive: true });
  const base = mkdtempSync(join(TMP_ROOT, 'tải về '));
  site = join(base, 'site');
  out = join(base, 'đầu ra');
  write('courses/01-co-bai/course.md', '---\ntitle: Có bài\ndescription: Khóa có bài.\norder: 1\n---\nTải [mã nguồn](downloads/ma-nguon.zip).\n');
  write('courses/01-co-bai/downloads/ma-nguon.zip', zipBytes);
  write(
    'courses/01-co-bai/lessons/01-mot.md',
    `---\ntitle: Bài một\nminutes: 5\nverified: 2026-12-13\n---\nTải [app thực hành](../../04-chi-tai-ve/downloads/pocket-ledger.zip) và [mã nguồn](../downloads/ma-nguon.zip).\n\n${QUICKCHECK}`,
  );
  // course 4 before Task 6: only the zip, no course.md
  write('courses/04-chi-tai-ve/downloads/pocket-ledger.zip', zipBytes);
  write('guides/cai-dat.md', '---\ntitle: Cài đặt\n---\nTải [Pocket Ledger](../courses/04-chi-tai-ve/downloads/pocket-ledger.zip).\n');
});

afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

describe('downloads/', () => {
  it('build copies every course downloads/ byte for byte, also for a folder without course.md', async () => {
    const res = await buildSite({ siteDir: site, outDir: out });
    expect(readFileSync(join(out, '04-chi-tai-ve/downloads/pocket-ledger.zip')).equals(zipBytes)).toBe(true);
    expect(readFileSync(join(out, '01-co-bai/downloads/ma-nguon.zip')).equals(zipBytes)).toBe(true);
    expect(res.warnings.some((w) => w.includes('04-chi-tai-ve') && w.includes('course.md'))).toBe(true);
    // the folder without course.md gets no course page and no home card
    expect(existsSync(join(out, '04-chi-tai-ve/index.html'))).toBe(false);
    expect(res.pages).not.toContain('04-chi-tai-ve/index.html');
  });

  it('links to downloads resolve from lessons, course pages, guides and the Markdown export', () => {
    const lesson = readFileSync(join(out, '01-co-bai/01-mot.html'), 'utf8');
    expect(lesson).toContain('href="../04-chi-tai-ve/downloads/pocket-ledger.zip"');
    expect(lesson).toContain('href="downloads/ma-nguon.zip"');
    expect(readFileSync(join(out, '01-co-bai/index.html'), 'utf8')).toContain('href="downloads/ma-nguon.zip"');
    expect(readFileSync(join(out, 'huong-dan/cai-dat.html'), 'utf8')).toContain('href="../04-chi-tai-ve/downloads/pocket-ledger.zip"');
    expect(readFileSync(join(out, '01-co-bai/md/01-mot.md'), 'utf8')).toContain('](../downloads/ma-nguon.zip)');
  });

  it('lint accepts the links and the downloads-only course folder', () => {
    expect(lintSite(site)).toEqual([]);
  });

  it('lint still reports a broken download link and a non-ASCII download name', () => {
    write('courses/01-co-bai/lessons/02-hai.md', `---\ntitle: Bài hai\nminutes: 5\nverified: 2026-12-13\n---\nTải [cái này](../downloads/khong-co.zip).\n\n${QUICKCHECK}`);
    write('courses/04-chi-tai-ve/downloads/Bản Cũ.zip', zipBytes);
    const issues = lintSite(site);
    expect(issues.some((i) => i.rule === 'links' && i.file.endsWith('02-hai.md'))).toBe(true);
    expect(issues.some((i) => i.rule === 'ascii-slug' && i.file.includes('Bản Cũ.zip'))).toBe(true);
    rmSync(join(site, 'courses/01-co-bai/lessons/02-hai.md'));
    rmSync(join(site, 'courses/04-chi-tai-ve/downloads/Bản Cũ.zip'));
  });

  it('a course folder with lessons but no course.md is still a lint error', () => {
    write('courses/05-thieu/lessons/01-a.md', `---\ntitle: A\nminutes: 5\nverified: 2026-12-13\n---\nA.\n\n${QUICKCHECK}`);
    expect(lintSite(site).some((i) => i.file.startsWith('courses/05-thieu') && i.message.includes('course.md'))).toBe(true);
    rmSync(join(site, 'courses/05-thieu'), { recursive: true });
  });
});
