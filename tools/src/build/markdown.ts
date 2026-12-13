import MarkdownIt, { type MarkdownIt as Md, type StateCore, type Token } from 'markdown-it';
import anchor from 'markdown-it-anchor';
import { createCssVariablesTheme, createHighlighter, type Highlighter } from 'shiki';
import { COMPONENTS, installComponents, type WidgetUse } from './components/index.js';
import { whereOf } from './components/registry.js';
import type { Course } from './course.js';
import { LinkError, hrefFrom, resolveLink } from './links.js';

export type RenderContext = {
  /** Source file being rendered: author errors and warnings point here. */
  sourceFile: string;
  /** 1-based line of `sourceFile` where the rendered text starts (after the frontmatter). */
  bodyLine: number;
  /** Root of the sources (`site/`): relative links resolve against it. */
  siteDir: string;
  /** Course of the page; `::: figure` paths are relative to its folder. */
  course?: Course;
  /** HTML output file of the page (absolute). */
  pageFile: string;
  /** Markdown export of the page (absolute), when it has one. */
  mdFile?: string;
  outDir: string;
  /** Widget bundles the page needs (`assets/js/<name>.js`). */
  widgets: Set<string>;
  /** Every `::: widget` block, checked against its module after rendering. */
  widgetUses: WidgetUse[];
  /** Non-fatal problems (`file:line: …`), printed by the build. */
  warnings: string[];
};

export type ContextOptions = Pick<RenderContext, 'sourceFile' | 'siteDir' | 'pageFile' | 'outDir'> &
  Partial<Pick<RenderContext, 'bodyLine' | 'course' | 'mdFile'>>;

export function createRenderContext(o: ContextOptions): RenderContext {
  return { bodyLine: 1, ...o, widgets: new Set(), widgetUses: [], warnings: [] };
}

export type TocEntry = { id: string; text: string };

/** Per-render scratch space handed to markdown-it as `env`. `line`: source line of the text's first line. */
export type RenderEnv = { toc: TocEntry[]; ctx: RenderContext; line: number };

/**
 * Code colours come from the design tokens: shiki writes `color: var(--code-token-…)` and
 * tokens.css defines each variable (contrast checked in tools/test/design.test.ts).
 */
export const CODE_THEME = 'khoa-hoc';
const theme = createCssVariablesTheme({
  name: CODE_THEME,
  variablePrefix: '--code-',
  variableDefaults: {},
  fontStyle: false, // no faux italics: the mono font ships upright faces only
});

export const CODE_LANGS = [
  'text', 'ts', 'tsx', 'js', 'jsx', 'json', 'bash', 'console', 'powershell', 'diff',
  'python', 'html', 'css', 'markdown', 'yaml', 'sql',
];
/** Fence languages shown as plain text without a warning. */
const PLAIN = new Set(['', 'text', 'txt', 'plain', 'plaintext']);

let highlighterPromise: Promise<Highlighter> | undefined;

/** One highlighter per process (= per build); creating it is the slow part. */
export function getHighlighter(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({ themes: [theme], langs: CODE_LANGS });
  return highlighterPromise;
}

/** ASCII slug: strips Vietnamese diacritics (đ -> d). */
export function slugify(s: string): string {
  const out = s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return out || 'muc';
}

export type { Md };

const fenceLang = (info: string): string => info.trim().split(/\s+/)[0]!.toLowerCase();

/** Single factory for the markdown-it instance: keep every plugin and rule in this function. */
export function createMarkdown(highlighter: Highlighter): Md {
  const known = new Set(highlighter.getLoadedLanguages().map((l) => l.toLowerCase()));
  const md: Md = new MarkdownIt({
    html: false,
    linkify: false,
    typographer: false,
    highlight(code, lang) {
      const l = known.has(lang.toLowerCase()) ? lang.toLowerCase() : 'text';
      return highlighter.codeToHtml(code.replace(/\n$/, ''), {
        lang: l,
        theme: CODE_THEME,
        transformers: [
          {
            pre(node) {
              // Page background and text colour come from the design tokens, not the theme.
              delete node.properties.style;
            },
          },
        ],
      });
    },
  });

  md.use(anchor, {
    slugify,
    callback(token: Token, info: { title: string }) {
      // Collected through env in renderMarkdownWithToc.
      (token.meta ??= {}).title = info.title;
    },
  });

  // `:::` containers (callout, figure, widget, quickcheck): see components/index.ts.
  installComponents(md, COMPONENTS);

  // Tables scroll inside their own frame (see .table-wrap in base.css).
  md.renderer.rules.table_open = () =>
    '<div class="table-wrap" role="region" tabindex="0" aria-label="Bảng"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';

  // An unknown fence language is shown as plain text, with a warning naming file and language.
  md.core.ruler.push('fence_langs', (state: StateCore) => {
    const env = state.env as RenderEnv;
    for (const t of state.tokens) {
      if (t.type !== 'fence') continue;
      const lang = fenceLang(t.info);
      if (!PLAIN.has(lang) && !known.has(lang)) {
        env.ctx.warnings.push(`${whereOf(env, t)}: ngôn ngữ code "${lang}" chưa được hỗ trợ, hiển thị dạng chữ thường`);
      }
    }
    return true;
  });

  // Relative links are written against the source file; point them at the built page instead.
  md.core.ruler.push('resolve_links', (state: StateCore) => {
    const env = state.env as RenderEnv;
    const { ctx } = env;
    for (const block of state.tokens) {
      if (block.type !== 'inline' || !block.children) continue;
      for (const t of block.children) {
        const attr = t.type === 'link_open' ? 'href' : t.type === 'image' ? 'src' : undefined;
        if (!attr) continue;
        const href = String(t.attrGet(attr) ?? '');
        try {
          const r = resolveLink(href, ctx.sourceFile, ctx.siteDir);
          if (!r.external) t.attrSet(attr, hrefFrom(ctx.pageFile, ctx.outDir, r.target.html, r.hash));
        } catch (err) {
          if (err instanceof LinkError) throw new Error(`${whereOf(env, block)}: ${err.message}`);
          throw err;
        }
      }
    }
    return true;
  });

  // Collect h2 entries for the page table of contents.
  md.core.ruler.push('collect_toc', (state: StateCore) => {
    const env = state.env as RenderEnv;
    env.toc = [];
    for (const t of state.tokens) {
      if (t.type === 'heading_open' && t.tag === 'h2') {
        const id = String(t.attrGet('id') ?? '');
        const text = (t.meta?.title as string | undefined) ?? '';
        if (id) env.toc.push({ id, text });
      }
    }
    return true;
  });

  return md;
}

export async function renderMarkdownWithToc(
  src: string,
  ctx: RenderContext,
): Promise<{ html: string; toc: TocEntry[] }> {
  const md = createMarkdown(await getHighlighter());
  const env: RenderEnv = { toc: [], ctx, line: ctx.bodyLine };
  const html = md.render(src, env);
  return { html, toc: env.toc };
}

/**
 * Inline renderer for text that is not a Markdown page (quiz.yaml): code spans, emphasis and links,
 * with relative links resolved from `ctx.sourceFile` exactly as in lessons.
 */
export async function createInlineRenderer(ctx: RenderContext): Promise<(markdown: string) => string> {
  const md = createMarkdown(await getHighlighter());
  return (src) => md.renderInline(src, { toc: [], ctx, line: ctx.bodyLine } satisfies RenderEnv);
}

export async function renderMarkdown(src: string, ctx: RenderContext): Promise<string> {
  return (await renderMarkdownWithToc(src, ctx)).html;
}
