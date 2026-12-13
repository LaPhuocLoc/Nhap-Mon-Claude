import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUT_DIR, SITE_DIR } from '../paths.js';
import { buildSite } from './site.js';

/** Usage: pnpm build [--site <dir>] [--out <dir>] */
export async function main(argv: string[] = process.argv): Promise<void> {
  const arg = (name: string): string | undefined => {
    const i = argv.indexOf(name);
    return i >= 0 ? argv[i + 1] : undefined;
  };
  const siteDir = arg('--site') ? resolve(arg('--site')!) : SITE_DIR;
  const outDir = arg('--out') ? resolve(arg('--out')!) : OUT_DIR;
  const { pages, warnings } = await buildSite({ siteDir, outDir });
  for (const w of warnings) console.warn(`cảnh báo: ${w}`);
  console.log(`Đã build ${pages.length} trang vào ${outDir}${warnings.length ? ` (${warnings.length} cảnh báo)` : ''}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
