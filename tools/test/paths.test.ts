import { describe, expect, it } from 'vitest';
import { join } from 'node:path';
import { relPath, ROOT, SITE_DIR, OUT_DIR } from '../src/paths.js';

describe('relPath', () => {
  it('returns a relative path from a nested output file to an asset', () => {
    expect(relPath('khoa-hoc/01-x/a.html', 'khoa-hoc/assets/site.css')).toBe('../assets/site.css');
  });

  it('returns a path to a sibling file without a leading ./ prefix issue', () => {
    expect(relPath('khoa-hoc/index.html', 'khoa-hoc/01-x/index.html')).toBe('01-x/index.html');
  });

  it('never contains a backslash, even for Windows-style inputs', () => {
    const out = relPath('khoa-hoc\\01-x\\a.html', 'khoa-hoc\\assets\\site.css');
    expect(out).not.toContain('\\');
    expect(out).toBe('../assets/site.css');
  });
});

describe('path constants', () => {
  it('derives SITE_DIR and OUT_DIR from ROOT', () => {
    expect(SITE_DIR).toBe(join(ROOT, 'site'));
    expect(OUT_DIR).toBe(join(ROOT, 'khoa-hoc'));
  });
});
