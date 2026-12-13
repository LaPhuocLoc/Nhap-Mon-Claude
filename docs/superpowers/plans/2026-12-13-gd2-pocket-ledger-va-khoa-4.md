# GĐ2: Web app pocket-ledger + Khóa 4 (Claude Code nhập môn) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dựng xong 3 phần, mỗi phần chạy được trên macOS và Windows:
- web app thật `pocket-ledger` (quản lý chi tiêu cá nhân bằng VND), dùng làm nền thực hành cho khóa 4–8;
- các component còn thiếu của site: tab hệ điều hành, khối terminal, trang hướng dẫn dùng chung;
- toàn bộ khóa 4 "Claude Code nhập môn".

**Architecture:**
- `labs/pocket-ledger/` là một repo git lồng bên trong. Repo khóa học bỏ qua thư mục này và chỉ commit file `labs/pocket-ledger.bundle`, chứa toàn bộ lịch sử kèm các tag `kN-bM-start` / `kN-bM-solution`.
- `pnpm lab:pack` dựng file bundle cùng file zip tải về.
- Mỗi bài tập lấy test làm đề bài. Lệnh `pnpm check <stage>` chạy test của stage đó và các kiểm tra tĩnh.
- Site có thêm 3 thứ:
  - khối `::: os-tabs`;
  - khối `::: terminal`, đọc transcript thật do `pnpm capture` ghi;
  - trang hướng dẫn dùng chung (`site/guides/*.md` → `khoa-hoc/huong-dan/*.html`).

**Tech Stack:**
- Next.js 16 (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, lucide-react, Recharts (qua shadcn chart).
- SQLite qua Drizzle ORM. Driver được chọn ở Task 3 theo tiêu chí cài được trên Windows mà không cần build tools.
- Vitest, một bài smoke Playwright (tùy chọn), pnpm.

**Spec:** `docs/2026-12-13-lam-lai-khoa-hoc-design.md` (mục 5A, 6.5). Bài học từ GĐ1: `docs/pilot-retro.md`.

**Hiện trạng sau đợt sửa review cuối GĐ1 (commit 666585b):**
- Đã có: registry component tập trung `tools/src/build/components/index.ts`, link resolver dùng chung cho build/md/lint, build `site/guides/*.md` thành `khoa-hoc/huong-dan/*.html`, theme highlight đạt AA, đủ ngôn ngữ powershell/console/tsx/jsx/diff, widget có `parseConfig` được kiểm lúc build, `pnpm typecheck`, lint quickcheck (1–6 câu).
- Các task bên dưới tận dụng những thứ này, không làm lại.

## Global Constraints

- Mọi Global Constraints của GĐ1 vẫn áp dụng (file://, đường dẫn tương đối, slug ASCII, model ID chỉ lấy từ `models.md`, danh sách chuỗi cấm, footer ghi nguồn, agy viết văn với prompt nhẹ, quy tắc dùng ví dụ, frontmatter `title/minutes/verified`).
- Từ khóa 4, người học phải có gói Claude **Pro trở lên**. Khóa 4–7 **không được đòi API key** ở bất kỳ bước nào.
- Lệnh trong bài viết cho macOS. Phần Windows dùng PowerShell, đặt trong `::: os-tabs`. Mỗi tab ghi rõ đã kiểm thử ở đâu: `macOS ✓ <ngày>`, `Windows ✓ CI`, hoặc `chưa kiểm thử`.
- Node LTS ≥ 22, pnpm. Không đòi Python, không đòi build tools C/C++.
- Output terminal trong bài phải là transcript chạy thật, đã che username, đường dẫn home, email và key.
- App: tên `pocket-ledger`, tiêu đề giao diện "Pocket Ledger", toàn bộ chữ trên giao diện bằng tiếng Việt, tiền VND định dạng `1.250.000 ₫`, dữ liệu mẫu do script sinh ra. Không có đăng nhập, không có thanh toán, không có deploy bắt buộc.
- Giao diện app thiết kế bằng skill ui-ux-pro-max, theo hướng một dashboard tài chính sạch, sáng. Không đổ bóng nặng, không gradient lòe loẹt, không viền dày một bên.

## Review Focus

1. Người học mới, máy Windows, thư mục có dấu cách hoặc chữ tiếng Việt: chạy `pnpm install && pnpm dev` và `pnpm check` phải qua. (Task 3: CI matrix gồm path có dấu cách.)
2. Người học vào thẳng khóa 4 bài 05 mà không làm bài 03: `git checkout k4-b05-start` cho ra một app chạy được. (Task 4: test dựng lại từ bundle.)
3. Code do Claude Code sinh mỗi lần mỗi khác: `pnpm check` chỉ chấm hành vi qua test và API, không so code. (Task 3.)
4. Số tiền VND lớn hoặc âm, chuỗi nhập kiểu "35k", "1tr2", "1.250.000": hàm parse/format phải đúng hoặc báo lỗi rõ. (Task 3: test.)
5. Transcript terminal không được lộ thông tin cá nhân. (Task 1: test cho capture.)

---

### Task 1: Component `::: os-tabs`, `::: terminal` và `pnpm capture`

**Files:**
- Create: `tools/src/build/components/os-tabs.ts`, `tools/src/build/components/terminal.ts` (đăng ký trong `components/index.ts`), `tools/src/capture/cli.ts`, `site/widgets/src/os-tabs.ts`
- Must-fix kèm theo (từ review GĐ1): viền focus trong `.terminal` phải đạt ≥ 3:1 trên nền tối, và `.terminal` không được cắt mất viền focus (`overflow`).
- Modify: `site/design/components.css` (hoặc `widgets.css`), `tools/src/build/export-md.ts`
- Test: `tools/test/os-tabs.test.ts`, `tools/test/terminal.test.ts`, `tools/test/capture.test.ts`

**Interfaces:**
- Cú pháp `os-tabs`:
  ```
  ::: os-tabs
  @macos ✓ 2026-12-14
  ```bash
  …
  ```
  @windows chưa kiểm thử
  ```powershell
  …
  ```
  :::
  ```
  HTML: các tab theo chuẩn ARIA tabs. Không có JS thì hiện cả hai phần kèm tiêu đề. Bản md: hai tiêu đề `**macOS**` / `**Windows (PowerShell)**`.
- Cú pháp `terminal`: `::: terminal captures/<file>.txt` (bên trong là chú thích). Transcript gồm dòng đầu là một comment JSON `{"cmd","cwd","date","tool"}`, các dòng sau là output. HTML là khối `.terminal` có thanh tiêu đề và prompt `$`. Bản md là khối ```` ```console ````.
- `pnpm capture <course> <name> -- <command…>`: chạy lệnh, ghi lại cả stdout lẫn stderr, che thông tin cá nhân, rồi lưu vào `site/courses/<course>/captures/<name>.txt`. Có `redact(text): string` export riêng để test.

- [ ] Viết test:
  - os-tabs render đúng ARIA, có nhãn kiểm thử, bản md hợp lệ;
  - terminal escape HTML, hỗ trợ ANSI màu cơ bản (hoặc bỏ mã ANSI);
  - `redact` che `/Users/<x>`, `C:\Users\<x>`, email, `sk-ant-…`, tên host.
- [ ] FAIL → implement → PASS → commit.

### Task 2: Trang hướng dẫn dùng chung + trang cài đặt

**Files:** `tools/src/build/layout.ts` (thêm link "Hướng dẫn cài đặt" trên header) và trang chủ (khối "Bắt đầu"), `site/guides/cai-dat.md`. Phần build guides đã có sẵn.
- Nội dung `cai-dat.md`: cài Claude Code, git, Node LTS, pnpm, VS Code (tùy chọn) cho macOS và Windows; đăng nhập Claude Code bằng gói Pro+; kiểm tra bằng `claude --version`, `node -v`, `pnpm -v`, `git --version` (transcript thật trên macOS).
- Lệnh cài đặt Claude Code lấy từ tài liệu chính thức tại thời điểm viết, có ghi nguồn.
- [ ] Test build `guides`.
- [ ] Viết nội dung theo quy trình khung → agy → biên tập.
- [ ] Commit.

### Task 3: Web app pocket-ledger (trạng thái `k4-start`) + `pnpm check`

**Files:** `labs/pocket-ledger/**` (repo lồng, khởi tạo bằng `create-next-app`, sau đó thêm shadcn)
- **Dữ liệu:**
  - `expenses(id, amount_vnd INTEGER, category_id, note, spent_at DATE, created_at)`;
  - `categories(id, name, icon, color)`;
  - `budgets(month TEXT 'YYYY-MM', category_id, limit_vnd)`.
  - Migration bằng Drizzle. `pnpm db:seed` sinh khoảng 3 tháng dữ liệu mẫu bằng tiếng Việt (ăn uống, đi lại, nhà ở…) với seed cố định.
- **Thư viện thuần (có test):** `src/lib/money.ts`
  - `formatVnd(n: number): string` → `1.250.000 ₫`;
  - `parseVnd(input: string): number` hiểu `35k`, `35.000`, `1tr2`, `1,5tr`, `1.250.000đ`; nhập sai thì ném `MoneyParseError`.
- **Có sẵn ở `k4-start`:**
  - layout và điều hướng;
  - Dashboard: tổng chi tháng, biểu đồ theo danh mục, 5 khoản gần nhất;
  - trang Khoản chi (danh sách, lọc theo tháng và danh mục);
  - trang Danh mục.
- **Chưa có ở `k4-start`** (để người học làm ở khóa 4):
  - form thêm và sửa khoản chi;
  - trang Ngân sách.
- **`pnpm check <stage>`:** chạy `vitest run tests/<stage>` cộng các kiểm tra tĩnh khai báo trong `checks/<stage>.ts` (ví dụ file `.claude/agents/*.md` có frontmatter hợp lệ). In ✓/✗ kèm gợi ý bằng tiếng Việt. Không gọi model, không cần mạng.
- **Driver SQLite:** ưu tiên driver có prebuilt cho win32-x64, darwin-arm64 và darwin-x64 trên Node 22/24 (ví dụ `better-sqlite3` có prebuild, hoặc `@libsql/client`). Ghi lý do chọn. Nếu dùng `node:sqlite` thì phải tắt được cảnh báo "experimental" một cách sạch sẽ.
- **Thiết kế:** chạy skill ui-ux-pro-max để chọn style, màu (dashboard tài chính sáng), font hỗ trợ tiếng Việt (Be Vietnam Pro). Dùng component shadcn.
- [ ] Viết test cho `money.ts` (Review Focus 4), cho data layer (truy vấn tổng theo tháng và danh mục), và test `pnpm check` cho stage mẫu.
- [ ] FAIL → implement → PASS.
- [ ] Chạy `pnpm dev` và chụp kiểm ở 1280px và 375px.
- [ ] Commit trong repo lồng với tag `k4-start`.

### Task 4: Các stage bài tập khóa 4 + `pnpm lab:pack`

**Files:**
- `labs/pocket-ledger/tests/k4-*/`, `labs/pocket-ledger/checks/k4-*.ts`
- `tools/src/lab/pack.ts` (root script `lab:pack`)
- `labs/pocket-ledger.bundle`
- `.gitignore` (bỏ qua `labs/pocket-ledger/`)

**Các stage:**

| Stage | Người học làm gì với Claude Code | Test hoặc check |
|---|---|---|
| k4-b02 | Chạy app, hỏi Claude giải thích codebase (không sửa code) | check: app build được |
| k4-b03 | Explore → Plan → Code → Commit: form thêm khoản chi, cho nhập kiểu "35k" | test server action và parse |
| k4-b05 | Viết `CLAUDE.md` cho dự án | check: có đủ mục lệnh chạy, quy ước tiền VND, cách test |
| k4-b06 | Review một nhánh có lỗi cài sẵn (làm tròn VND sai, lọc tháng lệch múi giờ) rồi sửa | test bắt đúng 2 lỗi |
| k4-b07 | Tạo subagent `test-runner` | check frontmatter |
| k4-b08 | Tạo skill `bao-cao-thang` | check `SKILL.md` |
| k4-b09 | Thêm MCP server có sẵn (đọc file trong `data/exports`) qua `.mcp.json` | check JSON |
| k4-b10 | Hook PostToolUse chạy `pnpm lint` | check `.claude/settings.json` |

**Lời giải:** mỗi stage có tag `-start` và `-solution`. Lời giải do Claude viết rồi chạy check cho xanh. Có test dựng lại: clone từ bundle, checkout từng tag `-solution`, chạy `pnpm check` (Review Focus 2).

**Lệnh `lab:pack`:**
- dựng `labs/pocket-ledger.bundle`;
- tạo `khoa-hoc/04-claude-code-nhap-mon/downloads/pocket-ledger.zip` (có thư mục `.git`, không có `node_modules`);
- có kèm `README.md` tiếng Việt.

- [ ] Viết test cho `pack` (bundle chứa đủ tag; zip không có `node_modules`).
- [ ] Implement.
- [ ] Commit.

### Task 5: Workflow CI (chỉ tạo file, chạy khi được push)

**Files:** `.github/workflows/ci.yml`
- **Job `site`:** `pnpm test && pnpm build && pnpm lint` trên Ubuntu.
- **Job `lab`:** chạy trên ma trận `macos-latest` và `windows-latest`, trong thư mục làm việc có dấu cách. Các bước:
  1. clone bundle;
  2. với mỗi tag `*-solution`: `pnpm install --frozen-lockfile && pnpm check <stage>`.
- Không cần secret.
- [ ] Kiểm cú pháp YAML (actionlint nếu có, hoặc parse).
- [ ] Commit.

### Task 6: Nội dung khóa 4

Thư mục: `site/courses/04-claude-code-nhap-mon/`. Thứ tự order là 4. Tiên quyết: khóa 1–3. Khóa 2 và 3 chưa tồn tại thì ghi dạng chữ "(sắp ra mắt)".

| Bài | Slug | Nguồn từ bài cũ (06) | Stage |
|---|---|---|---|
| 01 | `01-claude-code-la-gi` | 01 + 02: CLI, desktop, web, IDE; agent loop và tool | — |
| 02 | `02-cai-dat-va-chay-lan-dau` | 03 + 04 (trỏ sang trang cài đặt) | k4-b02 |
| 03 | `03-kham-pha-len-ke-hoach-code-commit` | 05 | k4-b03 |
| 04 | `04-quan-ly-context` | 06: `/context`, `/compact`, `/clear`, `/rewind` | — |
| 05 | `05-claude-md` | 08: đường dẫn đúng `./CLAUDE.md`, `~/.claude/CLAUDE.md` | k4-b05 |
| 06 | `06-review-code` | 07 | k4-b06 |
| 07 | `07-subagents` | 09 | k4-b07 |
| 08 | `08-skills-nhap-mon` | 10 (học sâu ở khóa 7) | k4-b08 |
| 09 | `09-mcp-nhap-mon` | 11 (học sâu ở khóa 6) | k4-b09 |
| 10 | `10-hooks-nhap-mon` | 12 (học sâu ở khóa 5) | k4-b10 |

Các bước:
1. Soạn khung, facts và blocks. Facts phải kiểm chứng với tài liệu Claude Code hiện hành tại code.claude.com/docs, ghi ngày tra. Đặc biệt kiểm: permission mode mặc định, tên tool hiện hành, cú pháp hook, đường dẫn skill.
2. Terminal capture thật trên repo lab.
3. Os-tabs cho mọi lệnh. Màn hình TUI tương tác không capture được thì dùng output `claude -p --output-format stream-json` rút gọn, hoặc mô tả bằng chữ, gắn nhãn "minh họa".
4. Kiểm chứng độc lập.
5. agy viết văn. Prompt áp 3 câu bổ sung trong `pilot-retro.md`.
6. Biên tập kỹ thuật.
7. Quiz 15 câu tình huống.

### Task 7: Build, kiểm trên trình duyệt, retro

- [ ] Chạy `pnpm build && pnpm lint && pnpm test`: 0 lỗi.
- [ ] Mở trên trình duyệt ở 1280px và 375px:
  - trang cài đặt;
  - khóa 4 (bài 02, 03, 06);
  - os-tabs và terminal;
  - tải zip;
  - chạy app từ zip trên một thư mục sạch.
- [ ] Ghi `docs/pilot-retro.md` mốc 2.
- [ ] Commit.
