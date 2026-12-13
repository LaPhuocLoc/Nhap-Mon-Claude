import { spawn } from 'node:child_process';
import { splitFrontmatter } from './blocks.js';

/** Runs agy with a prompt and resolves to its stdout. Injectable for tests. */
export type AgyRunner = (prompt: string) => Promise<string>;

export const STYLE_SUMMARY =
  'Giọng thân thiện, rõ ràng, như một người bạn đi trước giải thích cho người mới. Câu ngắn vừa phải, ví dụ cụ thể, không sáo rỗng.';

export function buildAgyPrompt(outline: string, facts: string, style: string = STYLE_SUMMARY): string {
  const outlineBody = splitFrontmatter(outline).body.trim();
  return [
    'Bạn đang viết cho một khóa học tiếng Việt về Claude, dành cho người mới, không cần biết lập trình.',
    'Hãy viết thành bài học hoàn chỉnh từ khung dưới đây.',
    '',
    'Luật cứng:',
    '1. Giữ nguyên mọi dòng {{BLOCK:...}} đúng vị trí, mỗi dòng đứng riêng.',
    '2. Giữ các tiêu đề `##` của khung (có thể chỉnh câu chữ, nhưng cùng thứ tự và số lượng).',
    '3. Chỉ dùng dữ kiện trong danh sách facts; không thêm dữ kiện, con số, tên riêng mới.',
    '4. Không bịa công ty hay nhân vật.',
    '5. Xưng "mình" và gọi người đọc là "bạn".',
    '6. Chỉ xuất phần thân bài bằng Markdown: không frontmatter, không bọc cả bài trong code fence.',
    '7. Không để lại dấu [F…] và không viết chú thích HTML.',
    '',
    '## Phong cách',
    style.trim(),
    '',
    '## Khung bài',
    outlineBody,
    '',
    '## Facts được phép dùng',
    facts.trim(),
    '',
  ].join('\n');
}

export const spawnAgy: AgyRunner = (prompt) =>
  new Promise((resolve, reject) => {
    const child = spawn('agy', ['-p', prompt, '--print-timeout', '300s'], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    child.stdout.on('data', (d: Buffer) => (out += d.toString('utf8')));
    child.stderr.on('data', (d: Buffer) => (err += d.toString('utf8')));
    child.on('error', (e) => reject(new Error(`Không chạy được agy: ${e.message}`)));
    child.on('close', (code) => {
      if (code !== 0) return reject(new Error(`agy thoát với mã ${code}: ${err.trim().slice(0, 500)}`));
      if (!out.trim()) return reject(new Error('agy trả về rỗng'));
      resolve(out);
    });
  });
