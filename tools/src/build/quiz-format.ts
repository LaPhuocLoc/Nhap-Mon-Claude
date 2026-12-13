// Pure helpers shared by the quiz HTML (build), the Markdown export and quiz.js (browser).
// No imports: site/widgets/src/quiz.ts bundles this file.

/** A verdict word the explanation itself starts with: "Đúng." / "Sai:" / "Chưa đúng," … */
const LEAD = /^(Đúng|Sai|Chưa đúng)[.:!,]\s*/;

/** True when `explain` opens with "Đúng"/"Sai"/"Chưa đúng" followed by punctuation. */
export function leadVerdict(explain: string): 'correct' | 'incorrect' | undefined {
  const m = LEAD.exec(explain.trim());
  if (!m) return undefined;
  return m[1] === 'Đúng' ? 'correct' : 'incorrect';
}

/**
 * Verdict label and explanation of one option, kept apart from the option text so nothing is
 * glued together ("…lặp lại.. Đúng."). When the explanation already opens with a verdict, that
 * verdict is the label and is not repeated; otherwise the label is "Đúng." or "Sai.".
 */
export function explainParts(o: { correct: boolean; explain: string }): { verdict: string; text: string } {
  const e = o.explain.trim();
  const m = LEAD.exec(e);
  if (m) return { verdict: m[0].trim(), text: e.slice(m[0].length) };
  return { verdict: o.correct ? 'Đúng.' : 'Sai.', text: e };
}
