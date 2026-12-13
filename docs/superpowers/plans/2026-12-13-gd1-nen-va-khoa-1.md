# GĐ1: Nền chung + Khóa 1 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dựng hạ tầng site khóa học (design tokens, build md→html, component, quiz, lint, công cụ viết bài với agy, widget) và hoàn thiện khóa 1 "Bản chất và giới hạn của AI" ở mức phát hành.

**Architecture:**
- Nguồn Markdown nằm trong `site/`, có frontmatter và các khối `:::`.
- Package `tools/` (TypeScript, chạy bằng tsx) build ra `khoa-hoc/`. Đây là HTML tĩnh, mở được qua `file://`, mọi đường dẫn đều tương đối. Build xuất kèm bản Markdown "sạch" để đọc trên GitHub.
- Widget và quiz viết bằng TypeScript, đóng gói bằng esbuild thành script IIFE (không dùng ES module, vì `file://` chặn module).
- Bài học viết theo quy trình: outline + facts + blocks (Claude) → văn xuôi (agy) → merge có kiểm placeholder.

**Tech Stack:** Node 22, pnpm 12, TypeScript, tsx, Vitest, markdown-it (+ markdown-it-container, markdown-it-anchor), shiki, gray-matter, yaml, esbuild, @fontsource (Be Vietnam Pro, Source Serif 4, JetBrains Mono).

**Spec:** `docs/2026-12-13-lam-lai-khoa-hoc-design.md`

## Global Constraints

- Output chạy qua `file://`: không CDN, không `fetch`, không `type="module"`. Mọi `href`/`src` là đường dẫn tương đối.
- Tên file và slug chỉ dùng ASCII `[a-z0-9-]`.
- Markdown là nguồn duy nhất. Không sửa tay `khoa-hoc/`.
- ID model chỉ lấy từ `site/shared/models.md`: `claude-fable-5-2`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`.
- Cấm xuất hiện trong nguồn: `CONFIDENTIAL`, `sjwc`, `csrfmiddlewaretoken`, `lewis`, `Meridian`, `Minh Việt`, `An Phát`.
- Màu nhấn không được là `#d97757` hay `#c6613f` (màu clay của Anthropic). Không dùng font "Anthropic Serif/Sans".
- Mọi trang có footer ghi: "Nội dung tham khảo từ Anthropic Academy, viết lại bằng tiếng Việt. Không phải tài liệu chính thức của Anthropic."
- Văn xuôi do `agy -p` viết. Claude viết outline, facts, code, widget, quiz và merge. Prompt cho agy nhẹ: chỉ gồm luật cứng (giữ placeholder, không thêm dữ kiện, không bịa công ty, xưng "mình – bạn").
- Ví dụ trong bài chỉ dùng: (a) thứ có thật và có nguồn, (b) thứ người học tự dựng, (c) nhãn tiếng Anh tối thiểu.
- Mỗi bài có frontmatter `title`, `minutes`, `verified: YYYY-MM-DD`, và có 1–3 câu kiểm tra nhanh.

## Review Focus

1. Thư mục chứa khóa có dấu cách hoặc chữ tiếng Việt, mở qua `file://` trên Windows: mọi link vẫn chạy. (Task 3: test không có `href="/"`, không có đường dẫn tuyệt đối.)
2. Tắt JS hoặc widget lỗi: nội dung bài vẫn đọc được, quiz vẫn xem được đáp án. (Task 4, Task 5: test widget có fallback, quiz có `<noscript>` hoặc `<details>`.)
3. Dấu tiếng Việt hiển thị đúng font: subset `vietnamese` của cả 3 font được copy vào output. (Task 2: test.)
4. Màn hình hẹp 375px: không cuộn ngang, bảng và code tự cuộn trong khung của nó. (Task 10: kiểm bằng trình duyệt ở 375px.)
5. agy làm mất, sửa hoặc nhân đôi placeholder: merge phải dừng và báo rõ. (Task 7: test.)

---

### Task 1: Workspace và khung tools

**Files:**
- Create: `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `.gitignore`, `.nvmrc` (`22`)
- Create: `tools/package.json` (name `@course/tools`), `tools/tsconfig.json`, `tools/vitest.config.ts`, `tools/src/paths.ts`
- Test: `tools/test/paths.test.ts`

**Interfaces:**
- Produces:
  - `export const ROOT: string`, `SITE_DIR = join(ROOT,'site')`, `OUT_DIR = join(ROOT,'khoa-hoc')`;
  - `export function relPath(fromFile: string, toFile: string): string`: trả đường dẫn tương đối, luôn dùng `/`.
  - Script ở root: `pnpm build` → `tsx tools/src/build/cli.ts`, `pnpm lint` → `tsx tools/src/lint/cli.ts`, `pnpm test` → `vitest run` (trong tools).

- [ ] **Step 1: Viết test** `relPath('khoa-hoc/01-x/a.html','khoa-hoc/assets/site.css') === '../assets/site.css'`, và `relPath` không bao giờ chứa `\`.
- [ ] **Step 2:** `pnpm -C tools test`. Expected: FAIL.
- [ ] **Step 3:** Cài deps, implement `paths.ts` bằng `path.posix.relative` trên đường dẫn đã chuẩn hóa `/`.
- [ ] **Step 4:** `pnpm -C tools test`. Expected: PASS.
- [ ] **Step 5:** Commit `chore: workspace và khung tools`.

### Task 2: Design tokens, font, CSS nền

Dùng skill **ui-ux-pro-max** để chọn bảng màu và kiểm tương phản. Tinh thần "editorial ấm" (nền giấy ngà, viền mảnh, không đổ bóng), màu nhấn riêng.

**Files:**
- Create: `site/design/tokens.css`, `site/design/base.css`, `site/design/components.css`
- Create: `tools/src/build/assets.ts`
- Test: `tools/test/design.test.ts`

**Interfaces:**
- Produces:
  - Biến CSS: `--bg --surface --surface-2 --text --muted --border --accent --accent-strong --accent-contrast --code-bg --font-serif --font-sans --font-mono --radius --radius-lg --space-1..--space-8 --measure`.
  - `copyAssets(outDir: string): Promise<string[]>`: copy CSS và các file font woff2 (subset `latin`, `latin-ext`, `vietnamese`) vào `khoa-hoc/assets/`, sinh `assets/fonts.css`, trả về danh sách file đã copy.

- [ ] **Step 1: Viết test:**
  - `tokens.css` có đủ các biến trên;
  - `--accent` khác `#d97757`/`#c6613f`;
  - tương phản `--text` trên `--bg` ≥ 7:1, `--muted` trên `--bg` ≥ 4.5:1, `--accent-contrast` trên `--accent` ≥ 4.5:1 (tự tính theo công thức WCAG);
  - `copyAssets` trả về ít nhất một file chứa `vietnamese` cho mỗi font.
- [ ] **Step 2:** Chạy test. Expected: FAIL.
- [ ] **Step 3:** Chạy ui-ux-pro-max (search palette/typography). Viết tokens. Thân bài dùng serif khoảng 19px, `--measure: 68ch`. Implement `copyAssets` từ `node_modules/@fontsource/*/files/*-{latin,latin-ext,vietnamese}-{400,600,700}-normal.woff2`.
- [ ] **Step 4:** Chạy test. Expected: PASS.
- [ ] **Step 5:** Commit `feat: design tokens và font tiếng Việt`.

### Task 3: Build lõi: course, lesson, layout

**Files:**
- Create: `tools/src/build/course.ts`, `tools/src/build/markdown.ts`, `tools/src/build/layout.ts`, `tools/src/build/site.ts`, `tools/src/build/cli.ts`
- Test: `tools/test/build.test.ts`, fixture `tools/test/fixtures/site/courses/99-demo/{course.md,lessons/01-a.md,lessons/02-b.md}`

**Interfaces:**
- Produces:
  - `type Lesson = { slug: string; file: string; title: string; minutes: number; verified: string; body: string }`;
  - `type Course = { slug: string; order: number; title: string; description: string; prerequisites: string[]; lessons: Lesson[]; dir: string }`;
  - `loadCourse(dir: string): Course`: đọc `course.md`; bài lấy từ `lessons/NN-*.md`, sắp theo số;
  - `renderMarkdown(src: string, ctx: RenderContext): Promise<string>` với `RenderContext = { course: Course; pageFile: string; outDir: string; widgets: Set<string>; mdExport: boolean }`;
  - `renderPage(opts: { title: string; course?: Course; lesson?: Lesson; bodyHtml: string; pageFile: string; outDir: string; prev?: {href:string;title:string}; next?: {href:string;title:string}; toc: {id:string;text:string}[]; widgets: string[] }): string`;
  - `buildSite(opts: { siteDir: string; outDir: string }): Promise<{ pages: string[]; warnings: string[] }>`: xuất `khoa-hoc/index.html`, `khoa-hoc/<course>/index.html`, `khoa-hoc/<course>/<lesson>.html`.

- [ ] **Step 1: Viết test:**
  - build fixture ra thư mục tạm, kiểm tra có đủ 4 trang;
  - trang bài có `<title>`, tiêu đề, nút trước/sau đúng thứ tự, mục lục từ h2;
  - footer có đúng câu ghi nguồn;
  - không trang nào chứa `href="/`, `src="/`, `file:///`, `\\`;
  - code block được highlight (có class `shiki`);
  - `loadCourse` ném lỗi nếu bài thiếu `verified` hoặc `minutes`.
- [ ] **Step 2:** Chạy test. Expected: FAIL.
- [ ] **Step 3:** Implement. Layout gồm header (tên bộ khóa → link tới `index.html`), breadcrumb, sidebar danh sách bài, nội dung bài, prev/next, footer. Trang khóa liệt kê bài cùng thời lượng (cộng từ `minutes`), điều kiện tiên quyết và link quiz.
- [ ] **Step 4:** Chạy test. Expected: PASS.
- [ ] **Step 5:** Commit `feat: build md→html`.

### Task 4: Component `:::` và bản Markdown xuất

**Files:**
- Create: `tools/src/build/components.ts`, `tools/src/build/export-md.ts`
- Test: `tools/test/components.test.ts`

**Interfaces:**
- Consumes: `RenderContext` (Task 3).
- Produces:
  - `::: callout <note|tip|warning|security|verify> [tiêu đề]` → `<aside class="callout callout-<type>">`;
  - `::: figure <đường dẫn svg>` (nội dung bên trong là chú thích) → `<figure>` nhúng SVG inline + `<figcaption>`;
  - `::: widget <name>` (bên trong là JSON cấu hình, tùy chọn) → `<div class="widget" data-widget="<name>"><script type="application/json">…</script><div class="widget-fallback">…</div></div>`, và thêm `<name>` vào `ctx.widgets`. Dòng đầu tiên không phải JSON của khối được dùng làm fallback;
  - `::: quickcheck` (bên trong là YAML các câu hỏi, dùng schema của Task 5) → component quiz inline;
  - `exportMarkdown(src: string, ctx: RenderContext): string`: chuyển
    - callout → `> [!NOTE]`/`> [!TIP]`/`> [!WARNING]`/`> [!CAUTION]`;
    - figure → `![chú thích](diagrams/x.svg)`;
    - widget → câu dẫn "Bài này có phần tương tác, mở bản HTML…" kèm fallback;
    - quickcheck → danh sách câu hỏi, đáp án và giải thích để trong `<details>`.

  File xuất ra `khoa-hoc/<course>/md/<lesson>.md`, copy kèm `diagrams/`.

- [ ] **Step 1: Viết test** cho từng khối, cả bản HTML lẫn bản md:
  - widget không có JS vẫn có `.widget-fallback` không rỗng;
  - SVG được inline, không nằm trong thẻ `<img>`;
  - md xuất ra không còn dòng nào bắt đầu bằng `:::`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement bằng `markdown-it-container`. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: component callout/figure/widget/quickcheck và xuất md`.

### Task 5: Quiz (schema, trang quiz, engine)

**Files:**
- Create: `tools/src/build/quiz.ts`, `site/widgets/src/quiz.ts`
- Create: `tools/src/build/bundle.ts` (esbuild `site/widgets/src/*.ts` → `khoa-hoc/assets/js/<name>.js`, format `iife`)
- Test: `tools/test/quiz.test.ts`, `site/widgets/test/quiz.test.ts`

**Interfaces:**
- Produces:
  - `type QuizOption = { text: string; correct: boolean; explain: string }`;
  - `type QuizQuestion = { id: string; prompt: string; options: QuizOption[]; multi?: boolean }`;
  - `type Quiz = { title: string; passPercent: number; questions: QuizQuestion[] }`;
  - `parseQuiz(yamlText: string): Quiz`: ném `QuizError` khi có ít hơn 3 lựa chọn, có lựa chọn thiếu `explain`, không có đáp án đúng, có nhiều đáp án đúng mà không đặt `multi: true`, hoặc trùng `id`;
  - `renderQuizPage(course, quiz, …)`: tạo `quiz.html`;
  - Engine (`site/widgets/src/quiz.ts`): `gradeQuestion(q: QuizQuestion, picked: number[]): { correct: boolean; explanations: string[] }`, `scoreQuiz(quiz, answers: number[][]): { score: number; total: number; passed: boolean }`. UI: chọn đáp án → bấm "Kiểm tra" → hiện giải thích của từng lựa chọn; cuối trang có tổng điểm và nút làm lại. Không lưu tiến độ.
  - `bundleWidgets(outDir): Promise<string[]>`.

- [ ] **Step 1: Viết test:**
  - đủ các trường hợp lỗi của `parseQuiz`;
  - `gradeQuestion` đúng với cả `multi` lẫn câu một đáp án;
  - `scoreQuiz` với `passPercent: 70`;
  - trang quiz có `<noscript>` hoặc `<details>` chứa đáp án và giải thích khi tắt JS;
  - dữ liệu quiz được nhúng dạng `<script type="application/json">`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: quiz có giải thích, chạy offline`.

### Task 6: Lint

**Files:**
- Create: `tools/src/lint/rules.ts`, `tools/src/lint/cli.ts`, `site/shared/models.md`, `site/shared/glossary.md`, `site/shared/style.md`
- Test: `tools/test/lint.test.ts`

**Interfaces:**
- Produces:
  - `type LintIssue = { file: string; line: number; rule: string; message: string }`;
  - `lintSite(siteDir: string): LintIssue[]`. Các rule:
    - `banned` (danh sách trong Global Constraints);
    - `model-id` (mọi chuỗi khớp `claude-[a-z]+-[\w.-]+` đều phải có trong `models.md`);
    - `glossary` (các cặp "không dùng → dùng" khai báo trong `glossary.md`, dạng bảng `| sai | đúng |`);
    - `frontmatter`;
    - `placeholder` (còn sót `{{BLOCK:`);
    - `links` (link hoặc ảnh tương đối trỏ tới file không tồn tại);
    - `ascii-slug`.
  - CLI in danh sách lỗi và thoát với mã 1 nếu có lỗi.
- `glossary.md` khởi tạo với các mục: context window, token, prompt, hallucination ("ảo giác (hallucination)" ở lần đầu xuất hiện), model, agent, tool, subagent, skill, hook, file (dùng "file", không dùng "tệp").
- `style.md` ≤ 15 dòng: đối tượng người học, giọng "anh/chị trong nghề", xưng "mình – bạn", câu ngắn, giữ thuật ngữ tiếng Anh dân trong nghề dùng, mỗi mục có một ý chính.

- [ ] **Step 1: Viết test** cho từng rule, dùng fixture chứa lỗi. **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: lint nội dung`.

### Task 7: Công cụ viết bài với agy

**Files:**
- Create: `tools/src/write/blocks.ts`, `tools/src/write/agy.ts`, `tools/src/write/cli.ts`
- Test: `tools/test/write.test.ts`

**Interfaces:**
- Thư mục làm việc của bài: `site/courses/<course>/_work/<lesson>/` (bị loại khỏi build và lint), gồm:
  - `outline.md`: frontmatter của bài + khung mục, mỗi mục ghi vai trò (giải thích / ví dụ / lời khuyên…) + các placeholder `{{BLOCK:<id>}}`;
  - `facts.md`: các dữ kiện được phép dùng, mỗi dòng kèm nguồn và ngày tra;
  - `blocks.md`: các đoạn `<!-- BLOCK:<id> -->` … `<!-- /BLOCK -->` (code, widget, figure, quickcheck, bảng số liệu);
  - `draft.md`: output của agy.
- Produces:
  - `parseBlocks(text: string): Map<string,string>`;
  - `findPlaceholders(text: string): string[]`;
  - `mergeDraft(draft: string, blocks: Map<string,string>): string`: ném `MergeError` liệt kê từng id bị thiếu, bị lặp, hoặc lạ;
  - `buildAgyPrompt(outline: string, facts: string, style: string): string`: prompt ngắn, chỉ chứa luật cứng và đối tượng người học, rồi đến outline và facts;
  - CLI:
    - `pnpm write draft <course> <lesson>` chạy `agy -p <prompt> --print-timeout 300s` và lưu `draft.md`;
    - `pnpm write merge <course> <lesson>` gộp frontmatter của outline với draft đã merge, ghi ra `lessons/<lesson>.md`.

- [ ] **Step 1: Viết test:**
  - merge thành công;
  - thiếu một id → lỗi nêu đúng id đó;
  - id bị lặp → lỗi;
  - placeholder lạ → lỗi;
  - agy sửa nội dung bên trong block không có tác dụng, vì block luôn được lấy từ `blocks.md`;
  - prompt không vượt quá 25 dòng luật.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: quy trình viết bài với agy`.

### Task 8: Widget khóa 1

Mỗi widget có phần lõi logic thuần (có test) và phần UI DOM, tự gắn vào `.widget[data-widget=…]` và đọc cấu hình JSON. Chữ trên UI viết bằng tiếng Việt.

**Files:** `site/widgets/src/{markov,embedding-map,memory-span,steer-scenarios,predict-reveal}.ts`, kèm `site/widgets/src/lib/{markov-core,vector-core,memory-core}.ts`. Test: `site/widgets/test/*.test.ts`.

**Interfaces:**
- `markov-core`:
  - `train(messages: string[]): Counts`;
  - `distribution(counts: Counts, word: string, temperature: number): {word:string;p:number}[]` (p cộng lại bằng 1, temperature → 0 tiến tới argmax, temperature = 1 là tần suất gốc);
  - `sample(dist, rnd: () => number): string`.
- `vector-core`:
  - `cosine(a: number[], b: number[]): number`;
  - `nearest(words: Record<string,number[]>, word: string, k: number): {word:string;score:number}[]`.
- `memory-core`:
  - `scoreRecall(shown: string[], typed: string): { hits: string[]; byPosition: boolean[] }` (không phân biệt hoa thường và dấu cách thừa; có cả trường hợp so khớp tiếng Việt có dấu).
- UI cho từng widget:
  - `markov`: thêm từng tin nhắn mẫu → bảng tần suất cập nhật → chọn từ tiếp theo, thanh trượt temperature 0–2 hiển thị xác suất → nút "Để máy chọn".
  - `embedding-map`: SVG scatter khoảng 30 từ tiếng Việt với vector 2D cho sẵn trong JSON → bấm một từ để thấy k từ gần nhất.
  - `memory-span`: hiện 15 từ, mỗi từ 1,5 giây → ô nhập lại → kết quả theo vị trí, minh họa hiệu ứng đầu-cuối.
  - `steer-scenarios`: danh sách tình huống, mỗi tình huống gồm prompt, phản hồi và bình luận, bấm qua từng bước.
  - `predict-reveal`: câu hỏi dự đoán → chọn → "Chốt" → hiện giải thích.

- [ ] **Step 1: Viết test lõi**, ví dụ:
  - `train(['i think we should','i think that']).i.think === 2`;
  - temperature 0.01 cho p(top) > 0.99;
  - `cosine([1,0],[1,0]) === 1`;
  - `scoreRecall` nhận "Phở" khi người học gõ "phở ";
  - mỗi file UI export `mount(el: HTMLElement): void` và chạy được trên jsdom với cấu hình mẫu.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: widget khóa 1`.

### Task 9: Nội dung khóa 1

Nguồn tham khảo mục tiêu kiến thức: `01_Ban_chat_va_gioi_han_cua_AI/lessons/*.md` và `docs/review/review_chi_tiet/review_01.md`. Bản cũ không được chép lại câu chữ.

Khóa mới: `site/courses/01-ban-chat-va-gioi-han-cua-ai/`, `course.md` (order 1, không có tiên quyết). Các bài:

| Bài | Slug | Gộp từ bài cũ | Widget / hình |
|---|---|---|---|
| 01 | `01-gioi-thieu` | 01 (rút gọn mạnh) | sơ đồ 4 đặc tính |
| 02 | `02-ai-la-gi` | 02 | sơ đồ "mô hình ↔ sản phẩm" |
| 03 | `03-tinh-cach-cua-ai` | 03 | sơ đồ pretrain → fine-tune |
| 04 | `04-du-doan-token` | 04 + 05 | `predict-reveal`, `markov` (có temperature) |
| 05 | `05-kien-thuc` | 06 + 07 | `embedding-map`, sơ đồ knowledge cutoff |
| 06 | `06-bo-nho-lam-viec` | 08 + 09 | `memory-span`, sơ đồ context window |
| 07 | `07-dieu-huong` | 10 + 11 | `steer-scenarios` (3 kịch bản "đúng chữ, sai tinh thần") |
| 08 | `08-khi-dac-tinh-va-cham` | 12 | `steer-scenarios` (đủ 4 tình huống lỗi, gồm "tính sai mà chắc nịch" và "hùa theo tiền đề sai") |
| 09 | `09-tong-ket` | 13 | sơ đồ tổng kết, link sang khóa 2 |

`quiz.yaml`: 15 câu tình huống, `passPercent: 70`.

Mỗi bài đi qua 4 bước:
1. Claude viết `_work/<bài>/outline.md`, `facts.md`, `blocks.md`, và vẽ SVG vào `diagrams/`. Sơ đồ dùng token màu qua `currentColor`/biến CSS, chữ tiếng Việt.
2. Chạy `pnpm write draft`.
3. Claude đọc draft, chạy `pnpm write merge`, đối chiếu với `facts.md`, sửa sai kỹ thuật bằng chỉnh tối thiểu.
4. `pnpm lint` sạch cho bài đó.

Các bài làm song song được.

- [ ] **Step 1:** `course.md` cùng outline, facts, blocks và SVG của 9 bài. Mỗi bài có 1–3 câu quickcheck trong blocks.
- [ ] **Step 2:** Chạy `pnpm write draft` cho 9 bài.
- [ ] **Step 3:** Merge và kiểm chứng 9 bài. Ghi vào `docs/pilot-retro.md` những chỗ agy làm sai hoặc làm tốt.
- [ ] **Step 4:** Viết `quiz.yaml` 15 câu. Chạy `pnpm test` (gồm `parseQuiz` trên file thật) và `pnpm lint`. Expected: sạch.
- [ ] **Step 5:** Commit `content: khóa 1 viết lại`.

### Task 10: Build toàn site, kiểm bằng trình duyệt, retro

- [ ] **Step 1:** `pnpm build && pnpm lint && pnpm test`. Expected: 0 lỗi, 0 cảnh báo.
- [ ] **Step 2:** Mở `khoa-hoc/index.html` qua `file://` trong trình duyệt built-in, chụp ở 1280px và 375px:
  - trang chủ, trang khóa, bài 04 (markov), bài 06 (memory-span), quiz;
  - kiểm từng widget chạy được, quiz chấm đúng, không có cuộn ngang, dấu tiếng Việt hiển thị đúng;
  - console không có lỗi.
- [ ] **Step 3:** Tắt JS, kiểm lại bài 04 và quiz: vẫn đọc được fallback và đáp án.
- [ ] **Step 4:** Viết `docs/pilot-retro.md`: thời gian, số lượt gọi agy, lỗi agy hay mắc, việc cần chỉnh cho GĐ2.
- [ ] **Step 5:** Commit `build: khóa 1 hoàn chỉnh` (có kèm `khoa-hoc/`).
