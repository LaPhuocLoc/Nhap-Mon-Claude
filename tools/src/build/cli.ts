import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUT_DIR, SITE_DIR } from '../paths.js';
import { buildSite } from './site.js';

/** Usage: pnpm build [--site <dir>] [--out <dir>] */
function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

export async function main(): Promise<void> {
  const siteDir = arg('--site') ? resolve(arg('--site')!) : SITE_DIR;
  const outDir = arg('--out') ? resolve(arg('--out')!) : OUT_DIR;
  const { pages, warnings } = await buildSite({ siteDir, outDir });
  for (const w of warnings) console.warn(`cảnh báo: ${w}`);
  console.log(`Đã build ${pages.length} trang vào ${outDir}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
