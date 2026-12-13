import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_DIR } from '../paths.js';
import { lintSite } from './rules.js';

/** Usage: pnpm lint [--site <dir>] */
export function main(argv: string[] = process.argv): number {
  const i = argv.indexOf('--site');
  const siteDir = i >= 0 && argv[i + 1] ? resolve(argv[i + 1]!) : SITE_DIR;
  const issues = lintSite(siteDir);
  const prefix = relative(process.cwd(), siteDir).split('\\').join('/');
  for (const it of issues) {
    console.log(`${prefix ? prefix + '/' : ''}${it.file}:${it.line} [${it.rule}] ${it.message}`);
  }
  if (issues.length > 0) {
    console.log(`\nLint: ${issues.length} lỗi`);
    return 1;
  }
  console.log('Lint: không có lỗi');
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
