import { existsSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import matter from 'gray-matter';
import YAML from 'yaml';
import { readSource } from '../text.js';

export type Lesson = {
  slug: string;
  file: string;
  title: string;
  minutes: number;
  verified: string;
  body: string;
  /** 1-based line of `file` where `body` starts (after the frontmatter). */
  bodyLine: number;
};

export type Course = {
  slug: string;
  order: number;
  title: string;
  description: string;
  prerequisites: string[];
  lessons: Lesson[];
  dir: string;
  /** course.md and its Markdown body (shown on the course page under the description). */
  file: string;
  body: string;
  bodyLine: number;
};

// YAML 1.2 core schema keeps `2026-12-13` as a string (no implicit Date).
const matterOptions = {
  engines: { yaml: (s: string) => YAML.parse(s, { schema: 'core' }) ?? {} },
};

/** Frontmatter, body, and the 1-based line where the body starts. Line endings are normalized to LF. */
export function parseFile(file: string): { data: Record<string, unknown>; content: string; bodyLine: number } {
  try {
    const text = readSource(file);
    // gray-matter's content is a suffix of the text it was given.
    const parsed = matter(text, matterOptions);
    const head = text.slice(0, text.length - parsed.content.length);
    const bodyLine = (head.match(/\n/g)?.length ?? 0) + 1;
    return { data: parsed.data as Record<string, unknown>, content: parsed.content, bodyLine };
  } catch (err) {
    throw new Error(`${file}: frontmatter không đọc được: ${(err as Error).message}`);
  }
}

function requireString(data: Record<string, unknown>, key: string, file: string): string {
  const v = data[key];
  if (typeof v !== 'string' || v.trim() === '') {
    throw new Error(`${file}: thiếu hoặc sai frontmatter "${key}" (cần chuỗi không rỗng)`);
  }
  return v.trim();
}

/** Lesson file names look like `NN-slug.md`; `_*` files are drafts and are skipped. */
const LESSON_FILE = /^(\d+)-[a-z0-9-]+\.md$/;

export function loadLesson(file: string): Lesson {
  const { data, content, bodyLine } = parseFile(file);
  const title = requireString(data, 'title', file);
  const minutes = data.minutes;
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0) {
    throw new Error(`${file}: thiếu hoặc sai frontmatter "minutes" (cần số > 0)`);
  }
  const verified = data.verified;
  if (typeof verified !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(verified)) {
    throw new Error(`${file}: thiếu hoặc sai frontmatter "verified" (cần YYYY-MM-DD)`);
  }
  return { slug: basename(file, '.md'), file, title, minutes, verified, body: content, bodyLine };
}

export function loadCourse(dir: string): Course {
  const courseFile = join(dir, 'course.md');
  if (!existsSync(courseFile)) throw new Error(`${dir}: không có course.md`);
  const { data, content, bodyLine } = parseFile(courseFile);
  const title = requireString(data, 'title', courseFile);
  const description = requireString(data, 'description', courseFile);
  const order = data.order;
  if (typeof order !== 'number' || !Number.isFinite(order)) {
    throw new Error(`${courseFile}: thiếu hoặc sai frontmatter "order" (cần số)`);
  }
  const rawPre = data.prerequisites ?? [];
  if (!Array.isArray(rawPre) || rawPre.some((p) => typeof p !== 'string')) {
    throw new Error(`${courseFile}: "prerequisites" phải là danh sách slug khóa`);
  }

  const lessonsDir = join(dir, 'lessons');
  const names = existsSync(lessonsDir)
    ? readdirSync(lessonsDir).filter((n) => !n.startsWith('_') && LESSON_FILE.test(n))
    : [];
  names.sort((a, b) => {
    const na = Number(LESSON_FILE.exec(a)![1]);
    const nb = Number(LESSON_FILE.exec(b)![1]);
    return na - nb || a.localeCompare(b);
  });

  return {
    slug: basename(dir),
    order,
    title,
    description,
    prerequisites: rawPre as string[],
    lessons: names.map((n) => loadLesson(join(lessonsDir, n))),
    dir,
    file: courseFile,
    body: content,
    bodyLine,
  };
}
