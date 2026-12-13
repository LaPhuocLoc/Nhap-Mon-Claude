import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildSite } from '../src/build/site.js';
import { SITE_DIR } from '../src/paths.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-os-terminal-build');
let site: string;
let out: string;
const read = (rel: string): string => readFileSync(join(out, rel), 'utf8');

const TRANSCRIPT = '<!-- {"cmd":"pnpm check","cwd":"labs/x","date":"2026-12-14","tool":"pnpm"} -->\n✓ ok\n';

const LESSON = `---
title: Bài thử
minutes: 3
verified: 2026-12-14
---

(Một terminal nằm trong os-tabs thì os-tabs dùng bốn dấu hai chấm.)

:::: os-tabs
@macos ✓ 2026-12-14
\`\`\`bash
pnpm check
\`\`\`

::: terminal captures/chay.txt
Kết quả trên macOS.
:::

@windows chưa kiểm thử
Mở PowerShell rồi chạy lệnh tương tự.
::::
`;

beforeAll(async () => {
  mkdirSync(TMP_ROOT, { recursive: true });
  site = mkdtempSync(join(TMP_ROOT, 'site '));
  const c = join(site, 'courses', '01-t');
  mkdirSync(join(c, 'lessons'), { recursive: true });
  mkdirSync(join(c, 'captures'));
  mkdirSync(join(site, 'guides', 'captures'), { recursive: true });
  // The real widget and the helper it imports (other widgets reach into tools/, so they are not copied).
  mkdirSync(join(site, 'widgets', 'src', 'lib'), { recursive: true });
  cpSync(join(SITE_DIR, 'widgets', 'src', 'os-tabs.ts'), join(site, 'widgets', 'src', 'os-tabs.ts'));
  cpSync(join(SITE_DIR, 'widgets', 'src', 'lib', 'dom.ts'), join(site, 'widgets', 'src', 'lib', 'dom.ts'));
  writeFileSync(join(c, 'course.md'), '---\ntitle: T\ndescription: d\norder: 1\n---\n');
  writeFileSync(join(c, 'lessons', '01-a.md'), LESSON);
  writeFileSync(join(c, 'captures', 'chay.txt'), TRANSCRIPT);
  writeFileSync(join(site, 'guides', 'captures', 'g.txt'), TRANSCRIPT);
  writeFileSync(join(site, 'guides', 'cai-dat.md'), '---\ntitle: Cài đặt\n---\n\n::: terminal captures/g.txt\n:::\n');
  out = join(TMP_ROOT, 'đầu ra');
  await buildSite({ siteDir: site, outDir: out });
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

describe('os-tabs and terminal in a built site', () => {
  it('renders both inside a lesson, with the os-tabs script loaded', () => {
    const html = read('01-t/01-a.html');
    expect(html).toContain('data-widget="os-tabs"');
    expect(html).toContain('<script src="../assets/js/os-tabs.js" defer></script>');
    expect(html).toContain('<span class="terminal-title">pnpm check</span>');
    expect(html).toContain('Kết quả trên macOS.');
    expect(existsSync(join(out, 'assets', 'js', 'os-tabs.js'))).toBe(true);
  });

  it('exports the lesson as plain Markdown: bold OS headings and a console block', () => {
    const md = read('01-t/md/01-a.md');
    expect(md).toContain('**macOS** (✓ 2026-12-14)');
    expect(md).toContain('**Windows (PowerShell)** (chưa kiểm thử)');
    expect(md).toContain('```console\n$ pnpm check\n✓ ok\n```');
    expect(md).not.toMatch(/:::|@macos|@windows/);
  });

  it('a guide can show a terminal; its captures/ lives beside the guide', () => {
    expect(read('huong-dan/cai-dat.html')).toContain('class="terminal"');
    expect(read('huong-dan/md/cai-dat.md')).toContain('```console\n$ pnpm check');
  });

  it('does not publish the raw transcript files', () => {
    expect(existsSync(join(out, '01-t', 'captures'))).toBe(false);
  });
});
