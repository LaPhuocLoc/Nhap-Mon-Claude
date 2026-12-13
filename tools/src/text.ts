import { readFileSync } from 'node:fs';
import { relative, sep } from 'node:path';

/** LF line endings (CRLF and lone CR become LF) and no leading BOM. */
export function normalizeText(s: string): string {
  return s.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
}

/** Reads a UTF-8 source file (md, yaml, svg) with LF line endings, whatever the author's editor saved. */
export function readSource(file: string): string {
  return normalizeText(readFileSync(file, 'utf8'));
}

/** Path for messages: relative to the working directory when inside it, `/`-separated. */
export function displayPath(file: string): string {
  const rel = relative(process.cwd(), file);
  const shown = rel === '' || rel.startsWith('..') ? file : rel;
  return shown.split(sep).join('/');
}

/** `file:line` for author-facing errors and warnings. */
export const at = (file: string, line: number): string => `${displayPath(file)}:${line}`;
