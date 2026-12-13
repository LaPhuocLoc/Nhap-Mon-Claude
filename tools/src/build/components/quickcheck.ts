import type { RenderContext } from '../markdown.js';
import { parseYamlQuestions, quizToMarkdown, renderQuizBlock } from '../quiz.js';
import { type ComponentHandler, trimBlank } from './registry.js';

const counters = new WeakMap<RenderContext, number>();

/** `::: quickcheck` with a YAML list of questions (quiz.yaml schema), rendered as an inline quiz. */
export const quickcheck: ComponentHandler = {
  name: 'quickcheck',
  render({ lines, md, env, inner, where }) {
    const questions = parseYamlQuestions(trimBlank(lines).join('\n'), where);
    const n = (counters.get(env.ctx) ?? 0) + 1;
    counters.set(env.ctx, n);
    env.ctx.widgets.add('quiz');
    return renderQuizBlock({ title: 'Kiểm tra nhanh', passPercent: 70, questions }, `qc${n}`, 'quickcheck', (s) =>
      md.renderInline(s, inner),
    );
  },
  exportMd({ lines, where }) {
    return quizToMarkdown(parseYamlQuestions(trimBlank(lines).join('\n'), where));
  },
};
