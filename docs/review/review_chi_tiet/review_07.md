# Review khóa 07 - Claude Code thực chiến: Tự động hóa quy trình lập trình

Ngày review: 2026-12-13. Phạm vi: đọc toàn bộ 10 file `lessons/*.md` (~20.400 từ, ~132 KB), đối chiếu `.html` (bài 01-09: số khối code và bảng khớp với `.md`, `<script>` = 0, không có `<img>`), đọc `README.md`, `index.html`, danh sách bài khóa 06 và đọc nhanh 06/02, 04, 06, 07, 12. Không sửa file nào trong repo.

Lưu ý phương pháp: không tra tài liệu chính thức trực tuyến trong lúc review. Nhận định "đúng/sai" dựa trên kiến thức đến giữa 2026 và mức nhất quán nội bộ giữa các bài. Mục không chắc đều ghi "cần kiểm chứng".

---

## 1. Điểm theo từng mặt

| Mặt | Điểm | Tóm tắt |
|---|---|---|
| Kiến thức và độ chính xác kỹ thuật | 7/10 | Phần lớn đúng và cập nhật (hook, exit code, `updatedInput`, `--bare`, worktree, plugin). Có 1 workflow mẫu sẽ không chạy, vài mâu thuẫn nội bộ, vài chỗ cần kiểm chứng. |
| Cấu trúc, mạch bài, quan hệ với 06 | 6.5/10 | Mạch "điều hướng -> cấu hình -> tự động hóa -> kiểm chứng -> đóng gói" hợp lý, nối tiếp 06 đúng. Nhưng không có câu nối/điều kiện tiên quyết nào về 06, có lặp giữa các bài. |
| Tiếng Việt | 6.5/10 | Đọc trôi, ít lỗi chính tả, nhưng dài dòng, còn giọng dịch, thuật ngữ Anh-Việt không nhất quán. |
| Ảnh và minh họa | 3/10 | Không có ảnh. Khóa mô tả rất nhiều giao diện terminal/web mà người học không nhìn thấy. 06 có 32 ảnh. |
| Hands-on | 4/10 | Nhiều đoạn config copy được, nhưng không có repo/project mẫu, không có bài tập, vài đoạn code là mảnh cắt, 1 workflow chính sẽ lỗi. |
| Quiz/kiểm tra | 1/10 | Bài 10 trống. |
| Trải nghiệm người học | 5/10 | Nhãn "Bài học tương tác" gây hiểu lầm, bài dày, không có mục tiêu đầu bài, "60 phút" không thực tế. |
| **Trung bình** | **~5.3/10** | |

---

## 2. Dẫn chứng chi tiết theo mặt

### 2.1 Kiến thức và độ chính xác

Điểm mạnh (theo kiến thức hiện có, cho là chính xác):
- `05_hooks.md`: `exit 2` chặn, `exit 1` không chặn; `permissionDecision` allow/deny/ask/defer; `updatedInput` thay toàn bộ object (phải trả lại các trường không sửa); `SessionStart` matcher `compact` để bơm lại ngữ cảnh; Stop hook chặn bằng JSON `{"decision":"block"}` và kiểm `stop_hook_active`. Đây là phần giá trị nhất của khóa.
- `01`: `/compact <hướng dẫn>`, `/rewind` (Esc Esc), `claude --worktree`, `.worktreeinclude`, `/goal`, `/loop` (hết hạn sau 7 ngày) khớp bản Claude Code đang dùng (một số chi tiết UI cần kiểm chứng, xem dưới).
- `07`: tham số `anthropics/claude-code-action@v1` (`anthropic_api_key`, `claude_code_oauth_token`, `claude_args`, `prompt`, `trigger_phrase`, `use_bedrock/vertex/foundry`, `plugins`, `plugin_marketplaces`) và cú pháp `/code-review [low|medium|high|xhigh|max] [--fix] [--comment] [<target>]`.
- `06`: `claude -p`, `--output-format json`, `--json-schema` + `structured_output`, `--resume <session_id>`, `--bare`, Agent SDK `query()` (TS và Python).
- `09`: `/plugin install name@marketplace`, `/reload-plugins`, `claude --plugin-dir`, `${CLAUDE_PLUGIN_ROOT}`, `.claude-plugin/plugin.json` (chỉ `name` bắt buộc), `hooks/hooks.json`, `.mcp.json`.

Lỗi và mâu thuẫn:
1. `07` workflow Daily Report không chạy được: dùng `--permission-mode dontAsk --allowedTools 'Read,Glob,Grep'` nhưng prompt yêu cầu `git log` và `gh issue create` (Bash). Dưới `dontAsk`, lệnh Bash ngoài danh sách bị từ chối, nên job không đăng được issue. Bài có nói "rồi sau đó mới bổ sung..." nhưng YAML minh họa không bổ sung.
2. `04_permission_modes.md` ghi định danh của chế độ đầu là `manual` ("**Manual** (`manual`)"), còn `06` (Agent SDK) dùng `permissionMode: "default"` và 04 không nhắc `default`. Mâu thuẫn nội bộ; cần kiểm chứng tên đúng trong bản hiện hành.
3. Khuyến nghị chế độ cho job tự động mâu thuẫn: `04` ("Don't ask ... cực kỳ phù hợp cho các CI pipeline") và `07` (dùng `dontAsk`) so với `08` ("Giữ các lượt chạy tự động ở auto mode"). Người học không biết chọn gì cho CI.
4. `03_verification_skills.md`: "Toàn bộ luồng này chạy hoàn toàn tự động ... nó sẽ đi qua đúng từng đó bước ở mọi lần chạy". Việc kích hoạt skill do model quyết định theo `description`, không tất định; chính `02`/`05` dạy chỉ hook mới đảm bảo. Nên nói "thường tự kích hoạt", muốn chắc thì thêm Stop hook.
5. `03`: "Được liên kết từ `SKILL.md` bằng cú pháp `@reference.md`". Ở `02` khóa này nói `@` import được mở rộng inline ngay lúc nạp, tức là nạp luôn nội dung, ngược với ý "chỉ đọc khi cần". Cần kiểm chứng; hướng dẫn skill thường dùng liên kết Markdown tương đối.
6. `05`: ví dụ kiểm thử nói kết quả in ra `STRIPE_SECRET_KEY=***REDACTED***`, nhưng script bash trong bài chỉ thay bằng `REDACTED` (`***REDACTED***` chỉ có ở bản Python).
7. `05`: "Bạn cũng có thể thiết lập để hook này tự động chặn khi gặp lỗi" nhưng không nói cách làm (fail-closed); đoạn Windows/PowerShell sau đó dựa vào ý này nên khó hiểu.
8. `07`: `actions/checkout@v6` ở workflow 1 nhưng `@v4` ở workflow 2; `--model claude-sonnet-5` trong khi Sonnet 5.5 có ID `claude-sonnet-5-5` (cần kiểm chứng `claude-sonnet-5` còn hợp lệ không, hoặc dùng alias); workflow 1 dùng `anthropic_api_key`, workflow 2 dùng `claude_code_oauth_token` mà không giải thích.
9. `07` bảng nhà cung cấp: "Chạy trên Google Cloud's Agent Platform | `use_vertex`". Tên sản phẩm lạ, pha tiếng Anh; cần kiểm chứng tên hiện hành.
10. `06`: `--bare` "ít phụ thuộc vào môi trường máy" nhưng "vẫn đọc `~/.claude/settings.json`" và "hook truyền qua `--settings` vẫn không chạy". Cần kiểm chứng.
11. Chế độ mặc định: `04` "mặc định sẽ khởi chạy ngay ở chế độ auto", `06/04` cũng nói vậy, nhưng `06/02` hedge "còn tùy thuộc vào phiên bản". Cần kiểm chứng và thống nhất. `04` còn mô tả auto là "chấp thuận mọi thao tác" (dễ nhầm với bypass).

Cần kiểm chứng (không khẳng định sai):
- Danh sách ~30 event trong sơ đồ `05` (`MessageDisplay`, `TeammateIdle`, `UserPromptExpansion`, `PostToolBatch`, `TaskCreated`...), trường `"args": []`, tool `Monitor`, quirk "`No such file`/`can't open` làm Stop hook bị bỏ qua".
- `/goal` (evaluator, thông báo `Goal achieved`), hộp thoại `Schedule` của `/loop`, các lựa chọn plan "Yes, and use auto mode", "No, refine with Ultraplan on Claude Code on the web".
- `09`: khái niệm "mod", 4 trạng thái skill (`on`/`name-only`/`user-invocable-only`/`off`), khóa `subagentStatusLine`.
- `07`: mặc định của action là "auto mode" khi không có `--permission-mode`.
- `06`: tần suất tối thiểu "mỗi giờ" và nhánh `claude/` của cloud scheduled task.

Lỗi thời: không thấy mô tả cũ trong 07. Khóa 07 không nhắc model nào trừ `claude-sonnet-5` trong YAML, nên không có chỗ nào đề cập Opus 5.5 / Sonnet 5.5 / Haiku 5.5 / Fable 5.2, không hướng dẫn chọn model cho job tự động. Ghi chú khóa khác: `06/06_context_management.md` còn ví dụ `claude-opus-4-6 · 21k/200k tokens`.

Khoảng trống nội dung so với tiêu đề "thực chiến":
- Không dạy `permissions.allow/deny/ask` trong `settings.json`, `/permissions`, thứ tự ưu tiên managed/user/project/local, dù 02 và 04 đều nhắc "quy tắc phân quyền trong phần cài đặt".
- Không có kiểm soát chi phí cho job tự động (`--max-budget-usd` hoặc tương đương; Code Review mặc định "chạy mỗi push" chỉ nhắc một dòng).
- Không có an toàn cho GitHub Action: prompt injection từ nội dung PR/issue, ai được gọi `@claude`, PR từ fork. Không có sandbox.

### 2.2 Cấu trúc, mạch bài, quan hệ với khóa 06

06 (13 bài): giới thiệu, cách vận hành, cài đặt, prompt đầu tiên, explore-plan-code-commit, context management, code review, CLAUDE.md, subagents, skills, MCP, hooks, quiz. 07 bắt đầu đúng chỗ 06 dừng.

Nối tiếp hợp lý, không trùng lặp có hại: 06/05-06 (plan mode, `/compact`, `/clear`) -> 07/01; 06/08 -> 07/02; 06/10 -> 07/03; 06/04+02 (permission) -> 07/04; 06/12 -> 07/05; 06/07 -> 07/07. 07 đào sâu hơn nhiều (06/12 chỉ có PreToolUse/PostToolUse cơ bản; 07/05 có JSON, `updatedInput`, SessionStart).

Vấn đề:
- Không có điều kiện tiên quyết ("nên hoàn thành 06") hay tóm lược 06; README chỉ nói "Khoảng 60 phút". Người vào thẳng 07 sẽ thiếu nền.
- Lặp giữa các bài trong khóa: "quy tắc cứng nên là hook" ở 02, 03, 05; `--bare`/exit 2/Stop hook JSON ở 05, 06, 08; cú pháp `/code-review` ở 07 và 08; auto/classifier ở 04 và 08. Bài 08 gần như là tóm tắt 04+05+07.
- Subagent và MCP có ở 06 nhưng 07 gần như không nối lại. Bài 08 phần tổng kết hứa "Kiểm chứng các lượt chạy headless thông qua kết quả JSON và mã thoát (exit code)" nhưng thân bài không có nội dung này.
- Thứ tự: 01 (goal/loop/worktree, tự chạy) đứng trước 04 (permission) và 05 (hook). Nên đặt 04 -> 05 -> 01 hoặc thêm nhắc.
- Không có "mục tiêu bài học" đầu mỗi bài; chỉ có tổng kết cuối.
- Tên file bài là tiếng Anh, nội dung tiếng Việt (quy ước toàn repo, chỉ ghi nhận).

### 2.3 Tiếng Việt

Tổng thể: mượt, ít lỗi chính tả, nhưng nhiều câu dài kiểu "dịch mở rộng" (thêm từ đệm "cực kỳ", "hoàn toàn", "rất đáng giá") và còn vài chỗ dịch máy.

Câu tệ nhất (trích -> đề xuất):
1. `05_hooks.md`: "giúp bạn đảm bảo nhiều quy tắc nghiêm ngặt hơn hẳn việc chỉ tự động format code trong các phiên chạy không có người giám sát." -> "cho phép bạn cưỡng chế cả những quy tắc nghiêm ngặt, chứ không chỉ tự động format code, ngay cả khi không ai theo dõi phiên chạy."
2. `05`: "Bạn cũng có thể thiết lập để hook này tự động chặn khi gặp lỗi. Cách đó sẽ chặn toàn bộ lệnh `Bash` và `Monitor` đối với bất kỳ ai không chạy được script này." -> thiếu cách làm; "Nếu muốn hook đóng cửa khi lỗi (fail-closed), hãy bọc script để lỗi thì thoát mã 2. Hệ quả: mọi lệnh `Bash`/`Monitor` của người chưa chạy được script sẽ bị chặn."
3. `02`: "Bạn không thể tự ý loại trừ riêng file này. Tuy nhiên, một phiên làm việc sẽ bỏ qua nó nếu tính năng tải `CLAUDE.md` bị tắt..." -> "Bạn không thể loại trừ riêng file này; nó chỉ bị bỏ qua khi cả cơ chế nạp `CLAUDE.md` bị tắt (ví dụ chạy với `--bare`)."
4. `04`: "**Auto** (`auto`): chấp thuận mọi thao tác, đi kèm một classifier model riêng biệt đứng ra kiểm duyệt hầu hết các hành động" -> mâu thuẫn "mọi/hầu hết". Gợi ý: "Auto: Claude tự duyệt thao tác thay bạn, còn một mô hình phân loại riêng kiểm tra từng hành động và chặn những hành động rủi ro."
5. `08`: "mà không hề biết quá trình tạo ra đoạn code đó trước đó ra sao" (lặp "trước đó") -> "mà không biết đoạn code ấy đã được tạo ra thế nào". Tiêu đề mục "Tham khảo thêm một góc nhìn đánh giá hoàn toàn khách quan" -> "Nhờ một người review độc lập".
6. `06`: "Bạn sẽ có Claude đi kèm công cụ Bash, đọc file và sửa file" -> "Claude chỉ còn các công cụ Bash, đọc file và sửa file".
7. `09`: "mình sẽ cùng bạn đi qua" (xưng "mình"), khác giọng các bài còn lại.

Thuật ngữ không nhất quán (đếm theo `.md`):
- "tệp" chỉ có ở bài 05 (11 lần); mọi bài khác dùng "file" (~140 lần). Khóa 06 lại dùng "tệp" nhiều.
- "sub-agent" (08, 5 lần) vs "subagent" (05, 09).
- "bộ phân loại" (04, 06, 08) vs "classifier" vs "classifier model" (04).
- "scheduled task" (16 lần ở bài 06) vs "routine" (3) vs "tác vụ định kỳ"; ví dụ in "Routine created" trong khi bài nói routines là tên cũ.
- "headless mode" vs "non-interactive mode".
- "lượt chạy" dùng cho cả "run" (một lần chạy job) lẫn "turn"; nên tách "lần chạy" và "lượt".
- Sơ đồ vòng đời hook (05) và sơ đồ skill (03) trộn nhãn tiếng Anh với ghi chú tiếng Việt.

Lỗi định dạng nhỏ: `03_verification_skills.md` ~dòng 129 "bị chỉnh sửa.Phần `## Report`" (thiếu xuống dòng sau list lồng nhau); mô tả skill mẫu "Use when create a PR" sai ngữ pháp (giữ từ bản gốc).

### 2.4 Ảnh và minh họa

Không có ảnh. Các chỗ cần ảnh, theo ưu tiên:
1. `01`: màn hình xác nhận kế hoạch (4 lựa chọn), menu `/rewind` (có `6 files changed +34 -34`, 5 lựa chọn), hộp thoại `Schedule` của `/loop`.
2. `04`: thanh trạng thái 4 trạng thái (`accept edits on`, `plan mode on`, `auto mode on`, `don't ask on`); ví dụ bộ phân loại chặn `rm -rf ~/sample-project`.
3. `05`: vẽ lại sơ đồ vòng đời event thành SVG/ảnh (ASCII hiện tại dài, trộn ngôn ngữ, dễ vỡ trên mobile); màn hình `/hooks`; dòng `Stop hook error: ...`.
4. `06`: giao diện tạo routine tại `claude.ai/code/routines` (Name, Instructions, Select a repository, Select a trigger); sơ đồ "dải lựa chọn" cloud task -> `claude -p` -> `--bare` -> Agent SDK (bài nói "dải lựa chọn liên tục" nhưng chỉ có chữ).
5. `07`: trang cài đặt Code Review, inline comment kèm `Extended reasoning...`, tab Actions với nút **Run workflow**.
6. `09`: `/plugin` với 4 tab, trang **Plugin Details**.
7. Sơ đồ khái niệm còn thiếu: "CLAUDE.md vs skill vs hook, ai thực thi cứng"; "auto classifier + Stop hook".
Điểm cộng: cây thư mục `.claude/` và plugin dạng text khá rõ.

### 2.5 Hands-on

Tốt: nhiều đoạn copy-paste được và có cách kiểm thử (`echo sk_live_test123`, `claude --worktree feature-auth`, `/goal ...`).

Vấn đề:
- Không có repo/project mẫu. Ví dụ gắn với project của tác giả gốc: `src/timeline/time.ts` (`formatDuration`, `formatClock`), `src/cli.tsx`, `src/billing`, "lcut filler-suite", "svg-splitter-review" (eslint ES3/ExtendScript, `build.js`), `src/core/style.js`. Người học không tái hiện được kết quả như `Tests: 74 passed (2 files)`.
- Nhiều đoạn code là mảnh cắt: `redact_guardrail.py` thiếu `DANGEROUS`, `SECRETS`, import, `main()`; ví dụ Python Agent SDK thiếu import/`options`; PostToolUse ở 05 có `"command": "\"$CLAUDE_PROJECT_DIR\"/..."` (dấu `...` thật); `stop.py`/`posttooluse.py` ở 08 không có nội dung; `review-file.ts` cần `.env`, `tsx`, `package.json` nhưng không hướng dẫn.
- Workflow Daily Report sẽ lỗi (mục 2.1 điểm 1).
- Không có phần "Thực hành ngay"/bài tập (06/06 có), không có checkpoint "bạn sẽ thấy gì".
- Điều kiện hạ tầng không nêu trước: gói Team/Enterprise (Code Review), quyền admin repo GitHub, `ANTHROPIC_API_KEY`, `jq`, Node/`tsx`, Python/`anyio`, tài khoản trả phí cho cloud routines. Người học cá nhân có thể không làm được phần lớn bài 06, 07, 09.
- Cơ hội bỏ lỡ: có thể kiểm thử hook cục bộ không cần Claude, ví dụ `echo '{"tool_input":{"command":"echo sk_live_x"}}' | .claude/hooks/redact-secrets.sh`; khóa không dạy cách này.

### 2.6 Quiz

`10_course_quiz.md/.html` chỉ có: "Mục này là bài Quiz / Khảo sát tương tác trực tuyến (không có nội dung văn bản offline)." README vẫn liệt kê "10. Bài kiểm tra cuối khóa". Không có tự kiểm tra giữa khóa. Gợi ý câu hỏi ở mục 5.

### 2.7 Trải nghiệm người học

- `README.md`/`index.html` gắn "Bài học tương tác" cho 9 bài; thực tế mất widget thì chỉ còn văn bản, không có cảnh báo hay phần thay thế.
- "Khoảng 60 phút" không thực tế: ~20.400 từ và ~40 khối code/bảng; chỉ đọc cũng khoảng 90-120 phút, làm thực hành thì nhiều giờ.
- Bài dày (05 ~22 KB, 06 ~16 KB), không mục lục đầu bài, không "bạn sẽ học".
- Tốt: tổng kết cuối bài rõ, bảng ở 05/07 hữu ích, HTML responsive, có dark mode, nút bài trước/sau, nội dung `.html` khớp `.md`.
- Thiếu cheat sheet toàn khóa (phím tắt, flag, event hook, permission mode) và gợi ý học tiếp (khóa 08 MCP, 09 Skill).

---

## 3. So sánh .md và .html

- Số khối code (`<pre>`) và bảng (`<table>`) trong `.html` bằng `.md` ở cả 9 bài; số heading chênh 1 do dòng meta "## Nội dung bài học" chỉ có ở `.md`.
- `<script>` = 0; không có `<img>`, `<iframe>`, widget. Không có gì bị "vỡ" ngoài việc mất phần tương tác và quiz.
- `10_course_quiz.html` chỉ có card chứa một câu thông báo.
- Không phát hiện chênh lệch nội dung `.md` và `.html`.

---

## 4. Vấn đề theo mức độ

### NGHIÊM TRỌNG

| # | File | Mô tả | Đề xuất |
|---|---|---|---|
| N1 | `10_course_quiz.md/.html` | Quiz trống; khóa kết thúc bằng trang rỗng. | Viết quiz offline 10-15 câu có đáp án (có thể dùng `<details>`, không cần script), hoặc ghi rõ quiz chỉ có bản online và thêm checklist tự kiểm tra. |
| N2 | `07` workflow Daily Report | `dontAsk` + `--allowedTools 'Read,Glob,Grep'` nhưng prompt cần `git log` và `gh issue create`; `--max-turns 5` có thể thấp. Đây là workflow cron duy nhất của khóa. | Thêm các pattern `Bash(...)` cần thiết vào `--allowedTools`, nâng `max-turns`, hoặc ghi rõ đây là bản khung. Cần kiểm chứng cú pháp pattern trên bản hiện hành. |
| N3 | Toàn khóa | Không có repo/project mẫu; ví dụ gắn vào `src/timeline`, `lcut`, `svg-splitter`, `src/billing`. | Tạo 1 repo mẫu nhỏ có test dùng xuyên suốt, kèm bước setup và đáp án; đổi mọi ví dụ về repo này. |
| N4 | `04` vs `06` (SDK) vs `07` vs `08` | Mâu thuẫn: `manual` vs `default`; CI dùng `dontAsk` (04, 07) vs "giữ auto" (08). | Kiểm chứng tên mode, thống nhất; viết một bảng "chọn mode theo bối cảnh" ở 04 và dẫn lại ở 07/08. |
| N5 | Toàn khóa | 0 ảnh dù bài mô tả nhiều UI. | Bổ sung ảnh/sơ đồ theo mục 2.4 (ưu tiên 01, 04, 05, 06, 07). |

### TRUNG BÌNH

| # | File | Mô tả | Đề xuất |
|---|---|---|---|
| T1 | `03` | "Chạy hoàn toàn tự động ... mọi lần chạy" quá mức; trái thông điệp của 02/05. | Sửa thành "thường tự kích hoạt; muốn chắc chắn thì kết hợp Stop hook". |
| T2 | `03` | `@reference.md` trong SKILL.md có thể nạp inline. | Kiểm chứng; dùng liên kết Markdown tương đối hoặc ghi rõ hành vi. |
| T3 | `05` | Kết quả kiểm thử `***REDACTED***` không khớp script bash (`REDACTED`). | Cho hai bên khớp nhau. |
| T4 | `05` | "tự động chặn khi gặp lỗi" không có cách làm; đoạn Windows khó hiểu. | Thêm 3-5 dòng ví dụ fail-closed; nói rõ Windows native chưa chạy được script bash. |
| T5 | `05`, `06`, `08` | Code không đầy đủ (`redact_guardrail.py`, Python SDK, `"command": "...""`, `stop.py`, `posttooluse.py`). | Cung cấp file đầy đủ trong repo mẫu. |
| T6 | `07` | `checkout@v6` vs `@v4`; `claude-sonnet-5`; API key vs OAuth không giải thích; "Google Cloud's Agent Platform". | Thống nhất phiên bản, cập nhật model (hoặc alias), sửa tên nhà cung cấp sau khi kiểm chứng. |
| T7 | `06` | Ghi chú `--bare` tự mâu thuẫn. Cần kiểm chứng. | Kiểm tra với CLI hiện hành, viết lại ngắn gọn. |
| T8 | `README.md`, `index.html` | "Khoảng 60 phút" sai thực tế; nhãn "Bài học tương tác" không còn đúng. | Sửa thành khoảng 2-3 giờ kể cả thực hành; đổi nhãn thành "Bài đọc". |
| T9 | Toàn khóa | Thiếu điều kiện tiên quyết (khóa 06) và chuẩn bị tài khoản/công cụ. | Thêm khung "Trước khi bắt đầu" ở README và đầu bài 01; ghi bài nào cần gói trả phí. |
| T10 | Toàn khóa | Thiếu `permissions.allow/deny`, `/permissions`, kiểm soát chi phí, an toàn GitHub Action (prompt injection, fork). | Thêm vào 04 và 07 (một mục hoặc một bài ngắn). |
| T11 | `01` | Dạy goal/loop/worktree trước permission mode và hook. | Đổi thứ tự hoặc thêm nhắc. |
| T12 | `08` | Lặp 04/05/07; tổng kết hứa phần "headless qua JSON và exit code" mà thân bài không có. | Rút gọn hoặc thêm ví dụ kiểm tra `claude -p --output-format json` + exit code. |
| T13 | Toàn khóa | Thuật ngữ không nhất quán (tệp/file, sub-agent/subagent, bộ phân loại/classifier, lượt chạy, scheduled task/routine). | Lập glossary 10-15 thuật ngữ và thay đồng loạt. |

### NHỎ

| # | File | Mô tả | Đề xuất |
|---|---|---|---|
| M1 | `09_plugins.md` | `"author": {"name": "Lewis Menelaws"}`: tên người trong khóa gốc. | Thay bằng tên giả lập. |
| M2 | `03` | Thiếu xuống dòng ("chỉnh sửa.Phần"); mô tả skill "Use when create a PR". | Sửa định dạng/ngữ pháp. |
| M3 | `05` | Sơ đồ ASCII dài, trộn Việt-Anh; tên event cần kiểm chứng. | Vẽ lại SVG, đối chiếu danh sách event. |
| M4 | `03` | Ví dụ `svg-verify` (ES3/ExtendScript) quá đặc thù. | Thay bằng ví dụ phổ thông (lint + test + build). |
| M5 | `06` | "Routine created" trong khi bài nói routines là tên cũ. | Chú thích giao diện có thể còn hiển thị "Routine". |
| M6 | `09` | Xưng "mình" lẫn với giọng khác. | Thống nhất xưng hô. |
| M7 | `06/06_context_management.md` (khóa khác) | Ví dụ `claude-opus-4-6` đã cũ. | Cập nhật khi review khóa 06. |
| M8 | Toàn khóa | Không có cheat sheet, không có "học tiếp". | Thêm bảng tổng kết cuối khóa. |

---

## 5. Gợi ý quiz

(1) Hook PreToolUse trả mã nào để chặn? exit 1 thì sao? (2) `updatedInput` bỏ sót trường thì sao? (3) Vì sao "không push main" nên là hook thay vì CLAUDE.md? (4) `@import` trong CLAUDE.md có giảm ngữ cảnh không; cái gì giới hạn theo đường dẫn? (5) Chọn mode nào cho job CI không người trực? (6) Classifier của auto kiểm tra gì và không kiểm tra gì? (7) Khác biệt Code Review và GitHub Action. (8) Vì sao `--bare` làm hook không chạy và hệ quả cho CI? (9) Hook trong plugin dùng `${CLAUDE_PLUGIN_ROOT}` thay cho gì? (10) Vì sao Stop hook chạy test nên chặn bằng JSON và kiểm `stop_hook_active`?

---

## 6. Kết luận

**Chưa nên phát hành ở trạng thái hiện tại.** Nội dung kỹ thuật khá tốt và cập nhật (mạnh nhất: bài 05 hook, 01, 09), nhưng thiếu quiz, thiếu ảnh, thiếu repo thực hành, có một workflow chính sẽ lỗi và vài mâu thuẫn nội bộ về permission mode.

3 việc nên làm đầu tiên:
1. Sửa lỗi kỹ thuật/nhất quán: workflow Daily Report (N2), tên mode `manual`/`default` và khuyến nghị CI `dontAsk` vs auto (N4), tên model `claude-sonnet-5`, rồi kiểm chứng các mục "cần kiểm chứng" ở 2.1.
2. Làm một repo/project mẫu nhỏ dùng xuyên suốt, thay các ví dụ đặc thù (`src/timeline`, `lcut`, `svg-splitter`, tên Lewis Menelaws), kèm đầy đủ script (`redact-secrets.sh`, `stop.py`, `posttooluse.py`, `redact_guardrail.py`) và hướng dẫn chuẩn bị tài khoản/công cụ.
3. Viết quiz cuối khóa offline (10-15 câu có đáp án), bổ sung ảnh/sơ đồ cho các màn hình then chốt (rewind, plan confirmation, `/hooks`, vòng đời event, Code Review, routines), sửa README ("60 phút", nhãn "Bài học tương tác") và thêm phần "Trước khi bắt đầu" nối với khóa 06.
