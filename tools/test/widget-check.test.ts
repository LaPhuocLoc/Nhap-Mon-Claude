import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildSite } from '../src/build/site.js';

const here = dirname(fileURLToPath(import.meta.url));
const TMP_ROOT = join(here, '.tmp-widget-check');
let site: string;
let n = 0;

const lesson = (block: string): string =>
  `---\ntitle: Bài\nminutes: 3\nverified: 2026-12-13\n---\n\nMở đầu.\n\n${block}\n`;

beforeAll(() => {
  mkdirSync(TMP_ROOT, { recursive: true });
  site = mkdtempSync(join(TMP_ROOT, 'site-'));
  mkdirSync(join(site, 'courses', '01-w', 'lessons'), { recursive: true });
  mkdirSync(join(site, 'widgets', 'src'), { recursive: true });
  writeFileSync(join(site, 'courses', '01-w', 'course.md'), '---\ntitle: W\ndescription: d\norder: 1\n---\n');
  // A widget module like the real ones: a pure parseConfig that throws, and a DOM-only mount.
  writeFileSync(
    join(site, 'widgets', 'src', 'dem.ts'),
    [
      'export function parseConfig(json: unknown): { n: number } {',
      "  const n = (json as { n?: unknown })?.n;",
      "  if (typeof n !== 'number') throw new Error('\"n\" phải là số');",
      '  return { n };',
      '}',
      "if (typeof document !== 'undefined') document.body.dataset.dem = '1';",
    ].join('\n'),
  );
  writeFileSync(join(site, 'widgets', 'src', 'khong-parse.ts'), 'export const x = 1;\n');
});
afterAll(() => rmSync(TMP_ROOT, { recursive: true, force: true }));

async function build(block: string): Promise<string> {
  writeFileSync(join(site, 'courses', '01-w', 'lessons', '01-a.md'), lesson(block));
  const out = join(TMP_ROOT, `out-${++n}`);
  await buildSite({ siteDir: site, outDir: out });
  return out;
}

describe('widgets are checked at build time', () => {
  it('builds a widget whose module accepts the config', async () => {
    const out = await build('::: widget dem\nPhần thay thế.\n\n{"n": 3}\n:::');
    expect(existsSync(join(out, '01-w', '01-a.html'))).toBe(true);
    expect(existsSync(join(out, 'assets', 'js', 'dem.js'))).toBe(true);
  });

  it('fails when site/widgets/src/<name>.ts does not exist, naming the lesson line', async () => {
    await expect(build('::: widget khong-co\nPhần thay thế.\n\n{}\n:::')).rejects.toThrow(
      /01-a\.md:9: widget "khong-co" không có mã nguồn .*widgets\/src\/khong-co\.ts/,
    );
  });

  it('fails when parseConfig rejects the config, with its message', async () => {
    await expect(build('::: widget dem\nPhần thay thế.\n\n{"n": "ba"}\n:::')).rejects.toThrow(
      /01-a\.md:9: widget "dem" có cấu hình sai: "n" phải là số/,
    );
  });

  it('fails when the module does not export parseConfig', async () => {
    await expect(build('::: widget khong-parse\nPhần thay thế.\n\n{}\n:::')).rejects.toThrow(/không export hàm parseConfig/);
  });
});
