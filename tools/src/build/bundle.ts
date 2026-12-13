import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { SITE_DIR } from '../paths.js';

export const WIDGET_SRC_DIR: string = join(SITE_DIR, 'widgets', 'src');

/**
 * Bundles every top-level `src/*.ts` (shared code lives in `src/lib/`) into
 * `<outDir>/assets/js/<name>.js` as a classic IIFE: no ES modules, so it runs from file://.
 * Returns the written files relative to outDir.
 */
export async function bundleWidgets(outDir: string, srcDir: string = WIDGET_SRC_DIR): Promise<string[]> {
  if (!existsSync(srcDir)) return [];
  const names = readdirSync(srcDir)
    .filter((n) => n.endsWith('.ts') && !n.endsWith('.d.ts'))
    .map((n) => n.slice(0, -3))
    .sort();
  if (names.length === 0) return [];
  await build({
    entryPoints: Object.fromEntries(names.map((n) => [n, join(srcDir, `${n}.ts`)])),
    outdir: join(outDir, 'assets', 'js'),
    bundle: true,
    format: 'iife',
    target: 'es2019',
    minify: true,
    sourcemap: false,
    logLevel: 'silent',
  });
  return names.map((n) => `assets/js/${n}.js`);
}
