import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// tools/src/paths.ts -> repo root is two levels up.
const here = dirname(fileURLToPath(import.meta.url));
export const ROOT: string = resolve(here, '..', '..');
export const SITE_DIR: string = join(ROOT, 'site');
export const OUT_DIR: string = join(ROOT, 'khoa-hoc');

/**
 * Relative URL path from one file to another, always with `/` separators.
 * Output must run via file://, so links are relative and never contain `\`.
 */
export function relPath(fromFile: string, toFile: string): string {
  const from = posix.dirname(fromFile.replace(/\\/g, '/'));
  const to = toFile.replace(/\\/g, '/');
  return posix.relative(from, to);
}
