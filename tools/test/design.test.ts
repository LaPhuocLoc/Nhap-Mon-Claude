import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, posix } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { STYLESHEETS, copyAssets } from '../src/build/assets.js';
import { CODE_THEME, getHighlighter } from '../src/build/markdown.js';
import { SITE_DIR } from '../src/paths.js';

const DESIGN_DIR = join(SITE_DIR, 'design');
const DESIGN_FILES = ['tokens.css', 'base.css', 'components.css', 'widgets.css'];
const CLAY = ['#d97757', '#c6613f'];

function readDesign(name: string): string {
  return readFileSync(join(DESIGN_DIR, name), 'utf8');
}

/** Custom properties declared in the first `:root { … }` block of tokens.css. */
function parseTokens(css: string): Map<string, string> {
  const root = /:root\s*\{([\s\S]*?)\n\}/.exec(css);
  if (!root) throw new Error('tokens.css has no :root block');
  const tokens = new Map<string, string>();
  for (const m of root[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    tokens.set(m[1], m[2].trim());
  }
  return tokens;
}

// WCAG 2.x relative luminance and contrast ratio.
function luminance(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`expected #rrggbb, got "${hex}"`);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const REQUIRED = [
  '--bg', '--surface', '--surface-2', '--text', '--muted', '--border',
  '--accent', '--accent-strong', '--accent-contrast', '--code-bg',
  '--font-serif', '--font-sans', '--font-mono', '--radius', '--radius-lg',
  '--space-1', '--space-2', '--space-3', '--space-4',
  '--space-5', '--space-6', '--space-7', '--space-8', '--measure',
];

// Status colours used by callouts and quiz feedback: ink on its tinted background.
const STATUS = ['info', 'success', 'warning', 'danger', 'verify'];

describe('helpers', () => {
  it('computes WCAG contrast the standard way', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
    expect(contrast('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });
});

describe('tokens.css', () => {
  const tokens = parseTokens(readDesign('tokens.css'));
  const t = (name: string): string => {
    const v = tokens.get(name);
    if (v === undefined) throw new Error(`missing token ${name}`);
    return v;
  };

  it('defines every required token', () => {
    const missing = REQUIRED.filter((name) => !tokens.has(name));
    expect(missing).toEqual([]);
  });

  it('uses an accent of its own, not Anthropic clay', () => {
    for (const name of ['--accent', '--accent-strong']) {
      expect(CLAY).not.toContain(t(name).toLowerCase());
    }
    for (const file of DESIGN_FILES) {
      const css = readDesign(file).toLowerCase();
      for (const clay of CLAY) expect(css, `${file} contains ${clay}`).not.toContain(clay);
    }
  });

  it('has body text at AAA contrast (>= 7:1) on the page and on surfaces', () => {
    expect(contrast(t('--text'), t('--bg'))).toBeGreaterThanOrEqual(7);
    expect(contrast(t('--text'), t('--surface'))).toBeGreaterThanOrEqual(7);
    expect(contrast(t('--text'), t('--surface-2'))).toBeGreaterThanOrEqual(7);
    expect(contrast(t('--text'), t('--code-bg'))).toBeGreaterThanOrEqual(7);
  });

  it('has muted text >= 4.5:1 on the page and on surfaces', () => {
    expect(contrast(t('--muted'), t('--bg'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t('--muted'), t('--surface'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t('--muted'), t('--surface-2'))).toBeGreaterThanOrEqual(4.5);
  });

  it('has readable text on the accent (>= 4.5:1), in rest and strong states', () => {
    expect(contrast(t('--accent-contrast'), t('--accent'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t('--accent-contrast'), t('--accent-strong'))).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps accent links readable on the page (>= 4.5:1)', () => {
    expect(contrast(t('--accent'), t('--bg'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t('--accent-strong'), t('--bg'))).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps every status ink readable on its own tint (>= 4.5:1)', () => {
    for (const s of STATUS) {
      const ratio = contrast(t(`--${s}`), t(`--${s}-bg`));
      expect(ratio, `--${s} on --${s}-bg`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('sets the reading measure to 68ch', () => {
    expect(t('--measure')).toBe('68ch');
  });

  it('names the self-hosted families first in each font stack', () => {
    expect(t('--font-serif')).toMatch(/^"Source Serif 4"/);
    expect(t('--font-sans')).toMatch(/^"Be Vietnam Pro"/);
    expect(t('--font-mono')).toMatch(/^"JetBrains Mono"/);
  });
});

describe('code highlighting contrast (WCAG AA on --code-bg)', () => {
  const tokens = parseTokens(readDesign('tokens.css'));
  /** A token's colour, following `var(--other)` aliases to a #rrggbb value. */
  const colour = (value: string, seen: string[] = []): string => {
    const v = /^var\((--[a-z0-9-]+)\)$/.exec(value.trim());
    if (!v) return value.trim();
    const next = tokens.get(v[1]!);
    if (next === undefined) throw new Error(`${seen.concat(v[1]!).join(' → ')}: not defined in tokens.css`);
    return colour(next, seen.concat(v[1]!));
  };
  const codeBg = colour('var(--code-bg)');

  const SAMPLES: Record<string, string> = {
    ts: [
      '// Đọc cấu hình rồi in ra',
      "import { readFileSync } from 'node:fs';",
      'export async function load(path: string, retries = 3): Promise<Config> {',
      "  const raw = readFileSync(path, 'utf8');",
      '  return { ...JSON.parse(raw), retries, ok: true, at: new Date(), re: /x+/g } as Config;',
      '}',
      'type Config = { ok: boolean; retries: number };',
      'class A extends B { #x = null; get y() { return this.#x ?? `v${1}`; } }',
    ].join('\n'),
    bash: [
      '#!/usr/bin/env bash',
      '# cài và chạy',
      'set -euo pipefail',
      'export NAME="khoa hoc"',
      'for f in *.md; do echo "$f" | wc -l; done',
      'if [ -d out ]; then rm -rf out && pnpm build --out "${OUT:-khoa-hoc}"; fi',
    ].join('\n'),
    powershell: [
      '# cài đặt trên Windows',
      '$env:NAME = "khoa hoc"',
      'Get-ChildItem -Path . -Filter *.md | ForEach-Object { Write-Host $_.Name }',
      'if (Test-Path out) { Remove-Item -Recurse -Force out }',
      'function Get-X([int]$n = 3) { return $n * 2 }',
    ].join('\n'),
    json: '{\n  "name": "khoa-hoc",\n  "version": 1,\n  "ok": true,\n  "list": [null, 2.5, "x"]\n}',
    console: '$ pnpm build\nĐã build 12 trang',
    diff: '--- a.txt\n+++ b.txt\n@@ -1 +1 @@\n- cũ\n+ mới',
  };

  it('every colour shiki emits for TS, bash, PowerShell, JSON, console and diff is >= 4.5:1', async () => {
    const hl = await getHighlighter();
    const seen = new Set<string>();
    for (const [lang, code] of Object.entries(SAMPLES)) {
      const html = hl.codeToHtml(code, { lang, theme: CODE_THEME });
      const spans = html.replace(/^<pre[^>]*>/, ''); // the <pre> style is dropped by the build
      for (const m of spans.matchAll(/(?<![-\w])color:\s*([^;"]+)/g)) seen.add(`${lang}|${m[1]!.trim()}`);
    }
    expect(seen.size).toBeGreaterThan(10);
    for (const entry of seen) {
      const [lang, value] = entry.split('|') as [string, string];
      const hex = colour(value);
      expect(hex, `${lang}: ${value}`).toMatch(/^#[0-9a-f]{6}$/i);
      expect(contrast(hex, codeBg), `${lang}: ${value} = ${hex} on --code-bg`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps interactive borders >= 3:1 on the page and muted text >= 4.5:1 on code', () => {
    expect(contrast(colour('var(--border-strong)'), colour('var(--bg)'))).toBeGreaterThanOrEqual(3);
    expect(contrast(colour('var(--muted)'), codeBg)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('terminal block (components.css)', () => {
  const tokens = parseTokens(readDesign('tokens.css'));
  const t = (name: string): string => {
    const v = tokens.get(name);
    if (v === undefined) throw new Error(`missing token ${name}`);
    return v;
  };
  const css = readDesign('components.css');
  /** Declarations of the rule whose selector list is exactly `selector` (top level, column 0). */
  const rule = (selector: string): Record<string, string> => {
    const out: Record<string, string> = {};
    const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const m of css.matchAll(new RegExp(`(?:^|\\n)${esc}\\s*\\{([^}]*)\\}`, 'g'))) {
      for (const d of m[1]!.matchAll(/([a-z-]+)\s*:\s*([^;]+);/g)) out[d[1]!] = d[2]!.trim();
    }
    return out;
  };

  it('has text >= 4.5:1 and the muted label >= 4.5:1 on the terminal background', () => {
    expect(contrast(t('--terminal-text'), t('--terminal-bg'))).toBeGreaterThanOrEqual(7);
    expect(contrast(t('--terminal-muted'), t('--terminal-bg'))).toBeGreaterThanOrEqual(4.5);
  });

  it('has a focus colour >= 3:1 on the terminal background (the page accent is only ~2:1 there)', () => {
    expect(contrast(t('--accent'), t('--terminal-bg'))).toBeLessThan(3);
    expect(contrast(t('--terminal-focus'), t('--terminal-bg'))).toBeGreaterThanOrEqual(3);
  });

  it('draws the focus ring of the scrollable output in that colour, inside the block', () => {
    const f = rule('.terminal-body:focus-visible');
    expect(f.outline).toMatch(/var\(--terminal-focus\)/);
    expect(f.outline).toMatch(/^[2-9]px solid/);
    // inset, so it is drawn on the terminal background and nothing can clip it
    expect(f['outline-offset']).toMatch(/^-\d+px$/);
  });

  it('does not clip focus outlines: .terminal sets no overflow', () => {
    const box = rule('.terminal');
    expect(Object.keys(box).filter((k) => k.startsWith('overflow'))).toEqual([]);
    expect(box['background']).toBe('var(--terminal-bg)');
  });
});

describe('design css', () => {
  it('uses no Anthropic fonts, shadows, gradients, CDNs or absolute urls', () => {
    for (const file of DESIGN_FILES) {
      const css = readDesign(file);
      expect(css, file).not.toMatch(/anthropic/i);
      expect(css, file).not.toMatch(/box-shadow\s*:\s*(?!none)/);
      expect(css, file).not.toMatch(/gradient\(/);
      expect(css, file).not.toMatch(/@import|https?:/);
      expect(css, file).not.toMatch(/url\(\s*['"]?\//);
    }
  });

  it('keeps borders hairline: no thick one-side accent borders', () => {
    for (const file of DESIGN_FILES) {
      const css = readDesign(file);
      // e.g. `border-left: 3px solid …` or `border-left-width: 2px`
      expect(css, file).not.toMatch(/border-(left|right)(-width)?\s*:\s*(?:[2-9]|\d{2,})(?:\.\d+)?px/);
    }
  });
});

describe('page layout (components.css)', () => {
  const css = readDesign('components.css');
  /** Declarations of `selector { … }` inside `@media (<media>)`, or at top level when media is null. */
  const decls = (selector: string, media: string | null): Record<string, string> => {
    let scope = css;
    if (media) {
      const at = css.indexOf(`@media (${media})`);
      expect(at, media).toBeGreaterThanOrEqual(0);
      let depth = 0;
      let end = css.indexOf('{', at);
      for (let i = end; i < css.length; i++) {
        if (css[i] === '{') depth++;
        else if (css[i] === '}' && --depth === 0) {
          end = i;
          break;
        }
      }
      scope = css.slice(css.indexOf('{', at) + 1, end);
    }
    const out: Record<string, string> = {};
    const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Top-level rules start at column 0; rules inside the media block are indented.
    const indent = media ? '[ \\t]+' : '';
    for (const m of scope.matchAll(new RegExp(`(?:^|\\n)${indent}${esc}\\s*\\{([^}]*)\\}`, 'g'))) {
      for (const d of m[1]!.matchAll(/([a-z-]+)\s*:\s*([^;]+);/g)) out[d[1]!] = d[2]!.trim();
    }
    return out;
  };
  const order = (d: Record<string, string>): number => Number(d.order ?? 0);

  it('desktop: the lesson list takes the narrow first column, the lesson the wide second one', () => {
    const page = decls('.page-with-sidebar', 'min-width: 60rem');
    expect(page['grid-template-columns']).toMatch(/^var\(--sidebar-w\)\s+minmax\(0,\s*1fr\)$/);
    // Pages without a lesson list (home) keep one full-width column.
    expect(decls('.page', 'min-width: 60rem')['grid-template-columns']).toBeUndefined();
    expect(decls('.page', null)['grid-template-columns']).toBe('minmax(0, 1fr)');
    const side = order({ ...decls('.sidebar', null), ...decls('.sidebar', 'min-width: 60rem') });
    const main = order({ ...decls('.main', null), ...decls('.main', 'min-width: 60rem') });
    expect(side).toBeLessThan(main);
  });

  it('narrow screens: the lesson comes first, the lesson list after it', () => {
    expect(order(decls('.sidebar', null))).toBeGreaterThan(order(decls('.main', null)));
  });
});

describe('STYLESHEETS', () => {
  it('links every design stylesheet in cascade order, widgets last', () => {
    expect([...STYLESHEETS]).toEqual([
      'assets/css/fonts.css',
      'assets/css/tokens.css',
      'assets/css/base.css',
      'assets/css/components.css',
      'assets/css/widgets.css',
    ]);
  });

  it('widgets.css only uses colours through tokens (no raw hex)', () => {
    expect(readDesign('widgets.css')).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });
});

describe('copyAssets', () => {
  let out: string;
  let files: string[];

  beforeAll(async () => {
    // A folder name with a space and Vietnamese letters, like a learner's own folder.
    out = mkdtempSync(join(tmpdir(), 'khóa học '));
    files = await copyAssets(out);
  });

  afterAll(() => {
    rmSync(out, { recursive: true, force: true });
  });

  it('returns posix paths relative to outDir that all exist', () => {
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) {
      expect(f).not.toContain('\\');
      expect(posix.isAbsolute(f)).toBe(false);
      expect(existsSync(join(out, f)), f).toBe(true);
    }
  });

  it('copies the design stylesheets into assets/css', () => {
    for (const name of DESIGN_FILES) {
      expect(files).toContain(`assets/css/${name}`);
      expect(readFileSync(join(out, 'assets/css', name), 'utf8')).toBe(readDesign(name));
    }
    expect(files).toContain('assets/css/fonts.css');
  });

  it('copies latin, latin-ext and vietnamese woff2 for every font', () => {
    for (const font of ['be-vietnam-pro', 'source-serif-4', 'jetbrains-mono']) {
      for (const subset of ['latin', 'latin-ext', 'vietnamese']) {
        const hit = files.some(
          (f) => f.startsWith(`assets/fonts/${font}-${subset}-`) && f.endsWith('.woff2'),
        );
        expect(hit, `${font} ${subset}`).toBe(true);
      }
    }
  });

  it('writes fonts.css with relative urls that resolve to copied files', () => {
    const cssFile = join(out, 'assets/css/fonts.css');
    const css = readFileSync(cssFile, 'utf8');
    const urls = [...css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(0);
    for (const u of urls) {
      expect(u).toMatch(/^\.\.\/fonts\/[a-z0-9-]+\.woff2$/);
      expect(existsSync(join(dirname(cssFile), u)), u).toBe(true);
    }
    expect(css).not.toMatch(/https?:|file:/);
  });

  it('gives every @font-face a unicode-range and font-display: swap', () => {
    const css = readFileSync(join(out, 'assets/css/fonts.css'), 'utf8');
    const blocks = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
    expect(blocks.length).toBe(files.filter((f) => f.endsWith('.woff2')).length);
    for (const b of blocks) {
      expect(b).toMatch(/unicode-range:\s*U\+/);
      expect(b).toMatch(/font-display:\s*swap/);
    }
    // The vietnamese subset must carry the Latin Extended Additional block (ạ, ế, ữ …).
    const vi = blocks.filter((b) => b.includes('-vietnamese-'));
    expect(vi.length).toBeGreaterThanOrEqual(3);
    for (const b of vi) expect(b).toContain('U+1EA0-1EF9');
  });

  it('declares exactly the families the tokens ask for', () => {
    const css = readFileSync(join(out, 'assets/css/fonts.css'), 'utf8');
    const families = new Set([...css.matchAll(/font-family:\s*"([^"]+)"/g)].map((m) => m[1]));
    expect([...families].sort()).toEqual(['Be Vietnam Pro', 'JetBrains Mono', 'Source Serif 4']);
  });
});
