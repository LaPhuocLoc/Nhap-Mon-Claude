import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { LinkError, outputOf, resolveLink } from '../src/build/links.js';
import { buildSite } from '../src/build/site.js';
import { lintSite } from '../src/lint/rules.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-links');
let site: string;
let out: string;

const FM = (title: string): string => `---\ntitle: ${title}\nminutes: 3\nverified: 2026-12-13\n---\n`;
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><title>Sơ đồ</title><rect width="4" height="4"/></svg>';

function put(rel: string, text: string): void {
  const f = join(site, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, text);
}

/** Every file under `dir`, `/`-separated and relative to it. */
function walk(dir: string, base = dir): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p, base) : [posix.join(...p.slice(base.length + 1).split(/[\\/]/))];
  });
}

const isLocal = (u: string): boolean => !/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(u);

beforeAll(async () => {
  mkdirSync(TMP_ROOT, { recursive: true });
  site = mkdtempSync(join(TMP_ROOT, 'nguồn '));
  out = join(TMP_ROOT, 'đầu ra');
  put('courses/01-a/course.md', [
    '---', 'title: Khóa A', 'description: d', 'order: 1', '---',
    'Bắt đầu từ [bài x](lessons/01-x.md), cần thì xem [hướng dẫn](../../guides/cai-dat.md).',
  ].join('\n'));
  put('courses/01-a/lessons/01-x.md', FM('Bài x') + [
    '## Mục một',
    '',
    'Sang [bài y](02-y.md) hoặc [mục của bài y](02-y.md#muc-y), [mục ở đây](#muc-mot).',
    '',
    '![Sơ đồ](../diagrams/d.svg) và [mở sơ đồ](../diagrams/d.svg).',
    '',
    'Khóa khác: [bài z](../../02-b/lessons/01-z.md). Trang khóa: [khóa A](../course.md).',
    '',
    'Cài đặt: [hướng dẫn](../../../guides/cai-dat.md). Ngoài site: [web](https://example.com).',
    '',
    '::: callout note',
    'Trong callout: [bài y](02-y.md).',
    ':::',
    '',
    '::: figure diagrams/d.svg',
    'Chú thích có [bài y](02-y.md).',
    ':::',
    '',
    '[ref-z]: ../../02-b/lessons/01-z.md',
    '',
    'Theo tham chiếu: [bài z][ref-z]. Còn `[không phải link](khong-co.md)` là code.',
  ].join('\n'));
  put('courses/01-a/lessons/02-y.md', FM('Bài y') + '## Mục y\n\nQuay lại [bài x](01-x.md).\n');
  put('courses/01-a/diagrams/d.svg', SVG);
  put('courses/02-b/course.md', '---\ntitle: Khóa B\ndescription: d\norder: 2\n---\n');
  put('courses/02-b/lessons/01-z.md', FM('Bài z') + 'Về [bài x](../../01-a/lessons/01-x.md).\n');
  put('guides/cai-dat.md', '---\ntitle: Cài đặt\n---\nĐọc [bài x](../courses/01-a/lessons/01-x.md) trước.\n');
  await buildSite({ siteDir: site, outDir: out });
});

afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

describe('link resolver (one meaning for source, HTML and Markdown export)', () => {
  it('maps every published source file to its HTML and Markdown output', () => {
    const o = (rel: string) => outputOf(join(site, rel), site);
    expect(o('courses/01-a/lessons/01-x.md')).toEqual({ html: '01-a/01-x.html', md: '01-a/md/01-x.md' });
    expect(o('courses/01-a/course.md')).toEqual({ html: '01-a/index.html', md: '01-a/index.html' });
    expect(o('courses/01-a/diagrams/d.svg')).toEqual({ html: '01-a/md/diagrams/d.svg', md: '01-a/md/diagrams/d.svg' });
    expect(o('guides/cai-dat.md')).toEqual({ html: 'huong-dan/cai-dat.html', md: 'huong-dan/md/cai-dat.md' });
    expect(o('courses/01-a/_work/x.md')).toBeUndefined();
  });

  it('rejects missing targets, unpublished files and absolute paths', () => {
    const from = join(site, 'courses/01-a/lessons/01-x.md');
    expect(() => resolveLink('khong-co.md', from, site)).toThrow(LinkError);
    expect(() => resolveLink('/etc/hosts', from, site)).toThrow(/tuyệt đối/);
    put('courses/01-a/notes.txt', 'x');
    expect(() => resolveLink('../notes.txt', from, site)).toThrow(/không được xuất bản/);
    expect(resolveLink('https://example.com', from, site)).toEqual({ external: true });
  });

  it('writes each link kind for the HTML page', () => {
    const x = readFileSync(join(out, '01-a', '01-x.html'), 'utf8');
    expect(x).toContain('<a href="02-y.html">bài y</a>');
    expect(x).toContain('<a href="02-y.html#muc-y">mục của bài y</a>');
    expect(x).toContain('<a href="#muc-mot">mục ở đây</a>');
    expect(x).toContain('<img src="md/diagrams/d.svg" alt="Sơ đồ">');
    expect(x).toContain('<a href="md/diagrams/d.svg">mở sơ đồ</a>');
    expect(x).toContain('<a href="../02-b/01-z.html">bài z</a>');
    expect(x).toContain('<a href="index.html">khóa A</a>');
    expect(x).toContain('<a href="../huong-dan/cai-dat.html">hướng dẫn</a>');
    expect(x).toContain('<a href="https://example.com">web</a>');
    expect(x).toContain('Trong callout: <a href="02-y.html">bài y</a>');
    expect(x).toContain('Chú thích có <a href="02-y.html">bài y</a>');
    expect(x).toContain('Theo tham chiếu: <a href="../02-b/01-z.html">bài z</a>');
    expect(readFileSync(join(out, '01-a', 'index.html'), 'utf8')).toContain('<a href="../huong-dan/cai-dat.html">hướng dẫn</a>');
    expect(readFileSync(join(out, 'huong-dan', 'cai-dat.html'), 'utf8')).toContain('<a href="../01-a/01-x.html">bài x</a>');
  });

  it('writes each link kind for the Markdown export', () => {
    const x = readFileSync(join(out, '01-a', 'md', '01-x.md'), 'utf8');
    expect(x).toContain('[bài y](02-y.md)');
    expect(x).toContain('[mục của bài y](02-y.md#muc-y)');
    expect(x).toContain('![Sơ đồ](diagrams/d.svg)');
    expect(x).toContain('[bài z](../../02-b/md/01-z.md)');
    expect(x).toContain('[khóa A](../index.html)');
    expect(x).toContain('[hướng dẫn](../../huong-dan/md/cai-dat.md)');
    expect(x).toContain('> Trong callout: [bài y](02-y.md).');
    expect(x).toContain('[ref-z]: ../../02-b/md/01-z.md');
    expect(x).toContain('`[không phải link](khong-co.md)`');
    expect(readFileSync(join(out, 'huong-dan', 'md', 'cai-dat.md'), 'utf8')).toContain('[bài x](../../01-a/md/01-x.md)');
  });

  it('every href and src in the HTML, and every link in the Markdown, points to a file in the output', () => {
    const files = walk(out);
    let checked = 0;
    for (const f of files.filter((n) => n.endsWith('.html'))) {
      const html = readFileSync(join(out, f), 'utf8');
      for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
        const u = m[1]!.split('#')[0]!;
        if (!isLocal(m[1]!) || u === '') continue;
        checked++;
        expect(existsSync(join(out, posix.dirname(f), u)), `${f} → ${m[1]}`).toBe(true);
      }
    }
    for (const f of files.filter((n) => n.endsWith('.md'))) {
      const md = readFileSync(join(out, f), 'utf8').replace(/`[^`]*`/g, '');
      for (const m of md.matchAll(/\]\(([^)\s]+)\)|^\[[^\]]+\]:\s*(\S+)/gm)) {
        const raw = (m[1] ?? m[2])!;
        const u = raw.split('#')[0]!;
        if (!isLocal(raw) || u === '') continue;
        checked++;
        expect(existsSync(join(out, posix.dirname(f), u)), `${f} → ${raw}`).toBe(true);
      }
    }
    expect(checked).toBeGreaterThan(30);
  });

  const BROKEN = FM('Hỏng') + 'Link [hỏng](02-y.html) và [mất](../../02-b/lessons/09-khong.md).\n';

  it('a broken link fails the build with the source file and line', async () => {
    put('courses/01-a/lessons/03-hong.md', BROKEN);
    try {
      await expect(buildSite({ siteDir: site, outDir: out })).rejects.toThrow(
        /03-hong\.md:6: link trỏ tới file không tồn tại: 02-y\.html/,
      );
    } finally {
      rmSync(join(site, 'courses/01-a/lessons/03-hong.md'));
    }
  });

  it('lint resolves links the same way', () => {
    expect(lintSite(site).filter((i) => i.rule === 'links')).toEqual([]);
    put('courses/01-a/lessons/03-hong.md', BROKEN);
    try {
      const issues = lintSite(site).filter((i) => i.rule === 'links');
      expect(issues.map((i) => [i.file, i.line])).toEqual([
        ['courses/01-a/lessons/03-hong.md', 6],
        ['courses/01-a/lessons/03-hong.md', 6],
      ]);
    } finally {
      rmSync(join(site, 'courses/01-a/lessons/03-hong.md'));
    }
  });
});
