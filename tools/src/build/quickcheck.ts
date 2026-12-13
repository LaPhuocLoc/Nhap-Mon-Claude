import { registerComponent, trimBlank } from './components.js';
import { parseYamlQuestions, renderQuizBlock } from './quiz.js';
import type { RenderContext } from './markdown.js';

/** Registers `::: quickcheck` (YAML list of questions). Imported for its side effect by markdown.ts and export-md.ts. */
const counters = new WeakMap<RenderContext, number>();

registerComponent({
  name: 'quickcheck',
  render({ lines, env, where }) {
    const questions = parseYamlQuestions(trimBlank(lines).join('\n'), where);
    const n = (counters.get(env.ctx) ?? 0) + 1;
    counters.set(env.ctx, n);
    env.ctx.widgets.add('quiz');
    return renderQuizBlock({ title: 'Kiểm tra nhanh', passPercent: 70, questions }, `qc${n}`, 'quickcheck');
  },
  exportMd({ lines, ctx }) {
    const questions = parseYamlQuestions(trimBlank(lines).join('\n'), ctx.pageFile);
    const out: string[] = [];
    questions.forEach((q, i) => {
      if (i > 0) out.push('');
      out.push(`${i + 1}. ${q.prompt}`);
      for (const o of q.options) out.push(`   - ${o.text}`);
      out.push('', '   <details><summary>Đáp án</summary>', '');
      out.push(`   Đáp án đúng: ${q.options.filter((o) => o.correct).map((o) => o.text).join('; ')}`, '');
      for (const o of q.options) out.push(`   - ${o.correct ? 'Đúng' : 'Chưa đúng'}: ${o.text}. ${o.explain}`);
      out.push('', '   </details>');
    });
    return out;
  },
});
