import MarkdownIt, { type MarkdownIt as Md, type StateCore, type Token } from 'markdown-it';
import anchor from 'markdown-it-anchor';
import { createHighlighter, type Highlighter } from 'shiki';
import { installComponents } from './components.js';
import './quickcheck.js'; // registers ::: quickcheck before createMarkdown runs
import type { Course } from './course.js';

export type RenderContext = {
  course: Course;
  pageFile: string;
  outDir: string;
  widgets: Set<string>;
  mdExport: boolean;
};

export type TocEntry = { id: string; text: string };

/** Per-render scratch space handed to markdown-it as `env`. */
export type RenderEnv = { toc: TocEntry[]; ctx: RenderContext };

const THEME = 'github-light';
const LANGS = ['text', 'ts', 'js', 'json', 'bash', 'python', 'html', 'css', 'markdown', 'yaml', 'sql'];

let highlighterPromise: Promise<Highlighter> | undefined;

/** One highlighter per process (= per build); creating it is the slow part. */
export function getHighlighter(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({ themes: [THEME], langs: LANGS });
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

/**
 * Single factory for the markdown-it instance. Task 4 adds `:::` containers
 * here (md.use(...)) and Task 5 may add more; keep all plugins in this function.
 */
export type { Md };

export function createMarkdown(highlighter: Highlighter): Md {
  const md: Md = new MarkdownIt({
    html: false,
    linkify: false,
    typographer: false,
    highlight(code, lang) {
      const loaded = highlighter.getLoadedLanguages();
      const l = lang && loaded.includes(lang) ? lang : 'text';
      return highlighter.codeToHtml(code.replace(/\n$/, ''), {
        lang: l,
        theme: THEME,
        transformers: [
          {
            pre(node) {
              // Page background comes from the design tokens, not the theme.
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

  // `:::` containers (callout, figure, widget; Task 5 registers quickcheck).
  installComponents(md);

  // Tables scroll inside their own frame (see .table-wrap in base.css).
  md.renderer.rules.table_open = () =>
    '<div class="table-wrap" role="region" tabindex="0" aria-label="Bảng"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';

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
  const env: RenderEnv = { toc: [], ctx };
  const html = md.render(src, env);
  return { html, toc: env.toc };
}

export async function renderMarkdown(src: string, ctx: RenderContext): Promise<string> {
  return (await renderMarkdownWithToc(src, ctx)).html;
}
