import container from 'markdown-it-container';
import type { MarkdownIt as Md, StateCore, Token } from 'markdown-it';
import { at } from '../../text.js';
import type { RenderContext, RenderEnv } from '../markdown.js';

/** Shape shared by the HTML renderer and the Markdown exporter for one `:::` container. */
export type ComponentArgs = {
  /** Text after the container name on the opening line, trimmed. */
  params: string;
  /** Raw source lines between the opening and closing `:::` lines. */
  lines: string[];
  /** `source.md:line` of the opening `:::` line. Prefix every author error with it. */
  where: string;
};

export type ComponentHandler = {
  name: string;
  /**
   * HTML that replaces the whole container. Throw Error for author mistakes.
   * `inner` is the env for rendering `lines` (its line numbers continue from the source file).
   */
  render(args: ComponentArgs & { md: Md; env: RenderEnv; inner: RenderEnv }): string;
  /** Markdown lines that replace the whole container (inner lines are already exported). */
  exportMd(args: ComponentArgs & { ctx: RenderContext }): string[];
};

export function trimBlank(lines: string[]): string[] {
  let a = 0;
  let b = lines.length;
  while (a < b && lines[a]!.trim() === '') a++;
  while (b > a && lines[b - 1]!.trim() === '') b--;
  return lines.slice(a, b);
}

/** `file:line` for the token, from its map and the env's starting line. */
export const whereOf = (env: RenderEnv, t: Token | undefined): string =>
  at(env.ctx.sourceFile, env.line + (t?.map?.[0] ?? 0));

/**
 * Registers a block container per component, then a core rule that replaces each
 * container's whole token range with one html_block built by its handler.
 */
export function installComponents(md: Md, components: readonly ComponentHandler[]): void {
  const byName = new Map(components.map((c) => [c.name, c]));
  for (const { name } of components) {
    md.use(container, name, {
      validate: (params: string) => new RegExp(`^${name}(\\s|$)`).test(params.trim()),
      render: () => '',
    });
  }

  md.core.ruler.after('block', 'components', (state: StateCore) => {
    const env = state.env as RenderEnv;
    const srcLines = state.src.split('\n');
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i]!;
      const m = /^container_(.+)_open$/.exec(t.type);
      const h = m ? byName.get(m[1]!) : undefined;
      if (!m || !h) continue;
      let j = i + 1;
      while (j < tokens.length && !(tokens[j]!.type === `container_${m[1]}_close` && tokens[j]!.level === t.level)) j++;
      const [start, end] = t.map ?? [0, 0];
      const params = t.info.trim().slice(h.name.length).trim();
      const inner: RenderEnv = { toc: [], ctx: env.ctx, line: env.line + start + 1 };
      const html = h.render({
        params,
        lines: srcLines.slice(start + 1, end),
        where: whereOf(env, t),
        md,
        env,
        inner,
      });
      const out = new state.Token('html_block', '', 0);
      out.content = html;
      out.block = true;
      out.level = t.level;
      out.map = t.map;
      tokens.splice(i, j - i + 1, out as Token);
    }
    return true;
  });
}
