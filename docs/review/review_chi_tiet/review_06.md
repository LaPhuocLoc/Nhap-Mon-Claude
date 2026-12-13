# Review khóa 06 – Nhập môn lập trình cùng Claude Code

Phạm vi: đã đọc toàn bộ 13 file `lessons/*.md` (~133 KB), đối chiếu `.html` của bài 01, 07, 12, 13 (và grep toàn bộ html), mở 28/32 ảnh bằng Read, kiểm tra 205 liên kết/`src` (không có liên kết nào gãy; 32 ảnh đều tồn tại và đều được tham chiếu). Không sửa file nào trong repo.

Lưu ý phương pháp: kiến thức của reviewer về Claude Code chắc chắn tới khoảng giữa 2026. Những chỗ sau thời điểm đó hoặc chưa tự xác minh được được ghi "cần kiểm chứng".

---

## 1. Điểm theo từng mặt

| Mặt | Điểm | Nhận xét ngắn |
|---|---|---|
| Kiến thức & độ chính xác kỹ thuật | 6.5/10 | Phần lớn lệnh/phím tắt/format đúng và khá cập nhật (install, `/context`, `/rewind`, `/diff`, hooks event + JSON). Nhưng có lỗi rõ ở đường dẫn CLAUDE.md, 2 lỗi trong script hook mẫu, 1 nhận định sai về "semantic search", mâu thuẫn nội bộ về permission mode mặc định, và nhiều ảnh/ví dụ ghi Opus 4.6/Haiku 4.5. |
| Cấu trúc & mạch bài | 7.5/10 | Mạch tốt: khái niệm, cài đặt, prompt đầu, workflow, context, review, rồi tùy biến (CLAUDE.md, subagents, skills, MCP, hooks). Hạn chế: lặp nội dung (hộp thoại Bash approval lặp ở 4 bài, `/context` lặp ở 02/06/09/11), bài 01-02 nhồi quá nhiều chi tiết UI vụn. |
| Tiếng Việt | 7/10 | Đọc được, không phải dịch máy thô; bài 07 và 12 tự nhiên nhất. Có vài câu gãy nghĩa/sai nghĩa, thuật ngữ chưa nhất quán (tệp/file, tác nhân/subagent). |
| Ảnh & minh họa | 6.5/10 | Ảnh khớp nội dung, alt text tiếng Việt tốt. Nhưng toàn bộ ảnh là tiếng Anh, chưa chú thích, nhiều ảnh lỗi thời (Opus 4.6, v2.1.70-81, Haiku 4.5), 1 ảnh lệch với văn bản, nhiều ảnh là crop/phóng to từ video nên mờ và cắt cụt; mỗi ảnh 3840x2160 (~0.8 MB) quá nặng. Bài 01, 07, 09, 10 không có ảnh/sơ đồ. |
| Hands-on | 4/10 | Không có project mẫu; ví dụ chạy trên "TaskFlow", "friend-database", "sample-project" mà người học không có. Bài tập "Thực hành ngay" chỉ ở bài 04, 06, 08. Bài 07 (tương tác) mất hết khi offline. Bài 09-12 không có bài tập làm theo. |
| Quiz (bài 13) | 1/10 | Không có câu hỏi nào, không có đáp án. File chỉ chứa một dòng thông báo "không có nội dung văn bản offline". |
| Trải nghiệm người học | 5.5/10 | Điều hướng ổn (prev/next, mục lục, md+html). Nhưng widget chết, quiz rỗng, lỗi chính tả mã (`2&1`), người học Windows/Mac bị lẫn lộn, thiếu giải đáp "bước tiếp theo". |

---

## 2. Vấn đề theo mức độ

### NGHIÊM TRỌNG

**N1. Bài 13 (quiz) rỗng – không có câu hỏi, không có đáp án**
- File: `lessons/13_course_quiz.md` và `.html`
- Hiện trạng: `> Mục này là bài Quiz / Khảo sát tương tác trực tuyến (không có nội dung văn bản offline).` README vẫn quảng cáo "13. Bài kiểm tra cuối khóa". Người học offline không có cách tự kiểm tra.
- Sửa: viết lại bài quiz 10-15 câu trắc nghiệm kèm đáp án và giải thích, bám vào 12 bài (đề xuất câu hỏi gợi ý ở mục 6). Nếu chưa kịp, bỏ khỏi README/mục lục thay vì để trang trống.

**N2. Sai đường dẫn file CLAUDE.md (bài 08)**
- `lessons/08_the_claude_md_file.md`: "`project/.CLAUDE.md`" và "`~/.CLAUDE.md`".
- Đúng (theo tài liệu Claude Code tới cuối 2025/giữa 2026): cấp dự án là `./CLAUDE.md` (hoặc `./.claude/CLAUDE.md`); cấp cá nhân là `~/.claude/CLAUDE.md`; cấp cá nhân-theo-dự án là `CLAUDE.local.md` (không commit). Người học làm theo đường dẫn trong bài sẽ tạo file Claude không đọc. Bài cũng chỉ nhắc thoáng `CLAUDE.local.md` ở đoạn AGENTS.md mà không giải thích.
- Sửa: sửa đường dẫn, thêm bảng 3-4 cấp (user / project / local / thư mục con), nhắc `/memory` và `#`-style/"auto memory" nếu bản hiện hành còn.

**N3. Script hook mẫu có lỗi chạy thực tế (bài 12)**
- (a) Ví dụ `DROP TABLE`: script `echo "✗ Blocked..."` ra stdout rồi mới `jq -n '{hookSpecificOutput...}'` ra stdout, sau đó `exit 0`. Khi exit 0, Claude Code parse toàn bộ stdout như JSON, dòng `echo` làm JSON hỏng nên quyết định `deny` bị bỏ qua. Phải `echo ... >&2` hoặc bỏ dòng echo.
- (b) Regex chặn force push: `git\s+push\s+.*--force[^-]` cần một ký tự sau `--force`, nên `git push origin main --force` (cờ ở cuối lệnh) lọt qua. Đồng thời regex `rm` chặn nhầm `rm -rf ./build` nhưng lọt `rm -r /` (không có `f`) và `rm --recursive`. Ví dụ dùng để dạy "áp đặt quy tắc cứng" mà lại có lỗ hổng là mâu thuẫn với thông điệp bài.
- Sửa: dùng `--force([[:space:]]|$)` hoặc `(^|\s)--force(\s|$)`; ghi chú rõ đây là ví dụ minh họa, không phải bộ lọc an toàn đầy đủ; sửa ví dụ JSON.

**N4. Quiz-like widget và bài tập ở bài 07 hỏng khi offline, không có đáp án**
- `lessons/07_code_review.md` / `.html`: nội dung widget `SummaryOrDiff` còn sót dạng text rác ("Đã tìm thấy 0/3", "1. 1", "- -", 32 nút "Đánh dấu" không có script). Bài tập phân loại 4 phát hiện thành "Sửa ngay / Hỏi lại lý do / Để sau" và "đánh dấu 3 file đáng ngờ" không bao giờ đưa ra đáp án. Người học không thể biết mình đúng hay sai.
- Đáp án nên đưa vào (suy ra từ diff): 3 file đáng ngờ = `SignupForm.test.tsx` (test bị `it.skip` + assertion nới lỏng), `src/config.ts` (hard-code `localhost:3000` thay biến môi trường), `package.json` (thêm dependency `validator` chỉ cho 1 hàm). Phân loại: #1 sửa ngay, #2 hỏi lại lý do (dòng 4 đã có `trim()`, đây là báo động giả), #3 sửa ngay, #4 để sau.
- Thêm lỗi dữ liệu: ở mục "Diff của các file khác", diff của `package-lock.json` bị dán nhầm nội dung của file test (`it.skip ...`), trong khi tiêu đề ghi "+14".
- Sửa: chuyển widget thành bài tập tĩnh có `<details>` đáp án (hoặc bảng đáp án cuối bài), sửa diff `package-lock.json`.

**N5. Mâu thuẫn về permission mode mặc định, và hướng dẫn "mặc định auto mode" cần kiểm chứng**
- `01`: "Mặc định, các phiên làm việc tương tác mới trên terminal và VS Code sẽ khởi chạy ở auto mode…". `04`: "Theo mặc định, các phiên làm việc trên terminal sẽ khởi chạy ở auto mode". `02`: Manual "là cơ chế mặc định phổ biến" và "Phiên làm việc mới sẽ khởi chạy ở chế độ nào còn tùy thuộc vào phiên bản Claude Code và các thiết lập".
- Theo tài liệu tôi biết, chế độ mặc định tên là `default`; `auto` là chế độ có điều kiện (gói/model/quản trị). Khẳng định "mặc định là auto" ở bài 01/04 cần kiểm chứng và có thể sai với phần lớn người học (nhất là gói Pro). Đây là nội dung an toàn nên sai là nghiêm trọng.
- Thiếu hẳn: `bypassPermissions` / `--dangerously-skip-permissions` và cảnh báo; quy tắc `permissions.allow/deny` trong settings; `dontAsk`. Bài 04 chốt bằng "chọn chế độ nào khiến mình cảm thấy thoải mái nhất" mà không nêu rủi ro.
- Sửa: thống nhất một đoạn mô tả duy nhất (đặt ở bài 02), các bài khác trỏ về; ghi rõ "mặc định = hỏi quyền (default)", auto mode là tùy chọn có điều kiện; thêm cảnh báo bypass.

### TRUNG BÌNH

**T1. Nhận định sai/gây hiểu nhầm về "semantic search" (bài 02)**
- "Claude Code sử dụng cơ chế tìm kiếm theo ngữ nghĩa (semantic search) để xác định đúng thời điểm cần gọi công cụ…". Claude Code khám phá codebase bằng công cụ Glob/Grep/Read (agentic search), không dùng index embedding; việc chọn tool do mô hình quyết định. Bài 01 thì nói đúng ("dò tìm có chiến lược"), nên 02 còn tự mâu thuẫn.
- Sửa: "Mô hình tự quyết định khi nào gọi công cụ nào (đọc tệp, tìm bằng Grep/Glob, chạy lệnh…) dựa trên mô tả của từng công cụ."

**T2. Ảnh và ví dụ lỗi thời so với Claude Code/Claude hiện tại**
- Ảnh hiện Claude Code `v2.1.70`/`v2.1.72`/`v2.1.81`, model `Opus 4.6` (03_05, 04_02, 04_03, 06_05, 11_01, 11_05, 11_06), `claude-haiku-4-5-20251001` (06_06); văn bản bài 02/06/09 cũng ghi `claude-haiku-4-5-20251001`, `claude-opus-4-6`. Bài 03 ghi "chọn mô hình (ví dụ `Opus 4.6`)". Hiện dòng chính là Claude 5 (Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2).
- Bài 09 liệt kê model của subagent tích hợp: `general-purpose: sonnet`, `Explore: haiku`, `Plan: inherit`, `claude-code-guide: haiku`; model mặc định của các subagent này đã/ có thể đổi theo phiên bản (cần kiểm chứng). Bài 09/02 còn dùng tên công cụ `Task(...)`, `SlashCommand`, `TodoWrite`, `BashOutput`: tool `Task` đã đổi tên sang `Agent` ở các bản mới, `SlashCommand` đã gộp vào `Skill` (bài 10 chính nó cũng nói custom command đã gộp vào skills) và `TodoWrite` đã/đang chuyển sang task list (cần kiểm chứng).
- Sửa: chụp lại tối thiểu 03_05, 04_02-04_03, 06_06, 11_01/05 trên bản hiện hành; hoặc thêm ghi chú "ảnh chụp ở bản 2.1.x; số phiên bản/tên model của bạn có thể khác"; bỏ danh sách tool trong bài 02 hoặc ghi "ví dụ minh họa, thay đổi theo phiên bản".

**T3. Ảnh 06_06 không khớp văn bản**
- `06_context_management.md`: phần chữ mô tả `Estimated usage by category`, `claude-opus-4-6 · 21k/200k tokens (11%)`, Custom agents, Skills, `MCP tools · /mcp (loaded on-demand)`, autocompact `33k tokens (16.5%)`. Ảnh 06_06 thực tế là bản `/context` đời cũ: `claude-haiku-4-5-20251001 · 64k/200k tokens (32%)`, "SlashCommand Tool", autocompact 45.0k (22.5%). Hai bộ số khác nhau xuất hiện trong cùng một bài (45k/22.5% vs 33k/16.5%) mà không giải thích. Bài còn nói "biểu đồ thanh" trong khi bài 01 và ảnh là lưới ô.
- Sửa: thay ảnh bằng ảnh `/context` khớp với đoạn mô tả (ảnh 06_04 có phần Custom agents/Skills nhưng bị cắt), hoặc viết lại đoạn chữ theo đúng ảnh.

**T4. Danh sách phím tắt VS Code trộn phím của VS Code với phím của Claude Code (bài 03)**
- "`Cmd+Shift+I` (mở khung chat *Open Chat*), `Cmd+Shift+P` (*Show All Commands*), `` Ctrl+` `` (*Toggle Terminal*)" là phím tắt gốc của VS Code (và `Cmd+Shift+I` thường gắn với chat của Copilot), trình bày như phím tắt của tiện ích Claude Code. Phím thực sự của tiện ích (ví dụ `Cmd+Esc` để chuyển tiêu điểm, `Alt+K` để chèn tham chiếu `@file`) không được nhắc cho VS Code. Mức độ: cần kiểm chứng với bản mới nhất, nhưng như hiện tại thì gây nhầm.
- Cũng cần kiểm chứng: "Claude Desktop … Linux (beta)" (bài 03), gói "Ultra" (bài 01/03), và việc "bắt buộc Git for Windows".

**T5. Khẳng định `AGENTS.md` (bài 08) cần kiểm chứng**
- "Claude Code sẽ mặc định đọc AGENTS.md để thay thế". Theo tài liệu tôi biết, cách chuẩn là tạo `CLAUDE.md` chỉ chứa `@AGENTS.md`. Nếu hành vi đã đổi trong 2026 thì giữ, nhưng phải ghi phiên bản; nếu không, người học dùng AGENTS.md sẽ không thấy Claude đọc.

**T6. Bài 09 (subagents) thiếu ví dụ tệp subagent thật**
- Bài nói "định nghĩa trong tệp Markdown có YAML frontmatter" và chỉ hướng dẫn nhờ Claude tự tạo, nhưng không hiển thị bất kỳ file `.claude/agents/code-reviewer.md` nào (name, description, tools, model). Người học không biết "chế độ chỉ đọc" nghĩa là cấu hình `tools:` nào. Ngoài ra "cuộc hội thoại bên trong subagent sẽ bị xóa bỏ hoàn toàn" nói quá; transcript subagent vẫn được lưu.
- Sửa: thêm 1 file mẫu đầy đủ (frontmatter + system prompt), giải thích `description` quyết định khi nào được gọi, `tools`, `model`.

**T7. Bài 10 (skills): ví dụ không chạy được nếu chép nguyên văn**
- Cây thư mục: `commit-message/` không có `SKILL.md` bên trong, chỉ `pr-review/` có. Nội dung `commit-message/SKILL.md` được trình bày không có frontmatter `name`/`description`; nếu người học chép y nguyên, skill sẽ không được nhận diện/kích hoạt. Lệnh `cd .claude/skills` được giới thiệu cho "personal skills" nhưng personal nằm ở `~/.claude/skills`.
- Thiếu: file phụ trợ trong thư mục skill, `allowed-tools`, `$ARGUMENTS`, cách kiểm tra skill đã được nạp (`/skills`), chạy thử.
- Sửa: bổ sung frontmatter đầy đủ cho ví dụ commit-message, sửa cây thư mục, thêm một bài tập "tạo skill đầu tiên".

**T8. Bài 11 (MCP): lệnh có nhưng thiếu các mảnh để làm theo**
- Có `claude mcp add --transport http …` và scope local/user/project nhưng không có cờ `--scope`/`-s`, không có `claude mcp list/get/remove`, không có mẫu `.mcp.json`. Hands-on dùng Linear (cần tài khoản/workspace) và đường dẫn stdio `C:/Users/lewis/mcp-server/server.py` (tên người thật từ bản gốc, chỉ chạy được trên Windows, người học không có file này). Không có ví dụ miễn phí không cần tài khoản (Context7 được nhắc nhưng không có lệnh cài).
- Sửa: thêm ví dụ `claude mcp add --scope project …` + `.mcp.json` mẫu; thay ví dụ stdio bằng một server `npx` công khai; thêm cảnh báo bảo mật khi cài MCP lạ.

**T9. Mâu thuẫn/diễn đạt chưa chuẩn ở một số câu "cơ chế"**
- `02`: "Thanh trạng thái còn hỗ trợ chuyển đổi phiên giữa CLI và web thông qua lệnh `/remote-control`": thanh trạng thái không làm việc này; đó là lệnh. Hơn nữa mô tả ảnh 04_02 không giải thích banner `/remote-control` đang hiện trong ảnh (gây rối cho người mới).
- `06`: "các phiên bản mới như Opus cũng hỗ trợ mặc định tới 1M token" mơ hồ, trái với các ví dụ 200k ngay bên trên; cần kiểm chứng và nêu rõ model/gói nào.
- `12`: `"async": true` cho hook command, cần kiểm chứng theo phiên bản (tính năng khá mới). Không nhắc user-level `~/.claude/settings.json` và `settings.local.json`; không có cảnh báo bảo mật rằng hook chạy lệnh tùy ý với quyền của bạn.

**T10. Lỗi dữ liệu/chính tả trong lệnh mẫu**
- `01_what_is_claude_code.md` (2 chỗ): `npx tsc --noEmit 2&1 | head -30` (thiếu `>`; đúng là `2>&1`, như bài 02 đã viết đúng). Bản html cũng `2&amp;1`. Lệnh mẫu sai sẽ chạy lỗi nếu chép.

**T11. Dung lượng ảnh**
- 32 ảnh JPG đều 3840x2160, 0.3-1.5 MB (26 MB cho cả khóa). Không có gif/video. Phần lớn là screenshot terminal có chữ to, nén lại 1600-1920px, quality ~80 hoặc WebP sẽ còn khoảng 3-5 MB mà vẫn đọc tốt. Các ảnh lớn nhất: `03_03` (1.5 MB), `03_04` (1.4 MB), `04_02`, `04_03` (1.3 MB). Một số là crop phóng to từ video nên mờ (12_01, 12_02, 08_01, 08_02, 06_07), không có thêm thông tin nào ở 4K.

### NHỎ

- Metadata "Loại bài: Bài học tương tác" đặt cho cả những bài tĩnh (01-06, 08-12); trong khi widget không còn. Nên đổi thành "Bài học".
- `10_skills.md`: có `## Nội dung bài học` rồi ngay sau là `## Skills trong Claude Code` (cấp heading sai so với các bài khác dùng `###`).
- Chỗ nhắc "Khóa 07 – Claude Code thực chiến" (bài 09) và "Khóa 09 – Đóng gói kỹ năng cho AI Agent" (bài 10) đúng với repo (có thư mục 07, 09). Bài 12 (hooks) và bài 11 (MCP) lại không trỏ sang khóa 07 (bài 05 hooks) / khóa 08 (MCP), nên bỏ lỡ cơ hội liên kết.
- Link `claude://code/new?q=…` (bài 04, 05, 09): prompt trong URL bằng tiếng Anh trong khi nội dung hiển thị là tiếng Việt; offline/máy không cài desktop thì không có tác dụng. Nên bỏ hoặc chú thích.
- Bài 07: "Khóa học này không đi sâu hướng dẫn về bản thân git" nhưng vẫn yêu cầu repo git, không có hướng dẫn `git init` tối thiểu.
- Hộp thoại phê duyệt Bash (Yes / Yes don't ask again / No + Esc/Tab/Ctrl+E) được kể lại đầy đủ ở bài 01, 02, 04, 05, 11: thừa, nên giữ 1 lần.
- Phím `Shift+Enter` xuống dòng không chạy trên mọi terminal (cần `/terminal-setup`), bài 01 không nói.
- Bài 08 giọng văn "Chúng mình khuyên bạn" trong khi các bài khác dùng "mình/bạn" hoặc trung tính.

---

## 3. Đối chiếu .md và .html

- Nội dung văn bản md và html khớp (bài 01, 12, 13 đối chiếu trực tiếp; số ảnh html = 32 = số ảnh trong md).
- Không có `<script>` nào trong 13 file html. Chỉ bài 07 còn markup widget (32 `<button>` vô tác dụng, text "Đã tìm thấy 0/3" đứng yên; chỉ 1/8 file – `config.ts` – được mở sẵn). Bài 13: chỉ có một thẻ `quiz-card` với 1 câu thông báo.
- html có CSS dark mode, topbar, breadcrumb, nút trước/sau tốt; điều hướng `../index.html` và `../../index.html` đều hợp lệ.
- Bài 07 md lộ rác từ widget ("Đã tìm thấy 0/3", "1. 1", "- -") và diff `package-lock.json` sai.

## 4. Đánh giá ảnh (28/32 ảnh đã xem)

- Liên quan nội dung: đa số tốt (02_01 sơ đồ agentic loop, 02_02 hộp thoại Bash, 03_01 cài đặt, 03_02 chọn đăng nhập, 03_03-03_06 VS Code/JetBrains/Desktop/Web, 04_x plan mode, 05_02 plan approval, 05_04 subagent code-reviewer, 06_01 context window, 06_03 compact summary, 06_04 `/compact`, 06_05 `/clear`, 06_07/08_01 CLAUDE.md, 11_x MCP, 12_x hooks).
- Còn tiếng Anh: 100% ảnh (UI Claude Code vốn tiếng Anh nên chấp nhận được; nhưng sơ đồ 02_01 "Your prompt / Gather context / Take action / Verify results / You interrupt, steer or add context" và 06_01 "Context Window / Available / Taken" là sơ đồ minh họa nên nên Việt hóa).
- Lỗi thời: xem T2. 03_05 (Claude Desktop, Opus 4.6, thanh Chat/Cowork/Code), 04_02/04_03 (v2.1.72, Opus 4.6; có banner `/remote-control` gây rối), 06_06 (Haiku 4.5, "SlashCommand Tool"), 11_01/11_05/11_06 (v2.1.81, Opus 4.6; `plugin:figma:figma` nằm dưới "Built-in MCPs", không còn chính xác), 03_01/03_02 (v2.1.70-72).
- Chất lượng: một số crop xấu (06_06 cắt mất tiêu đề cửa sổ, 12_01/12_02 mờ và chỉ thấy một phần `settings.json`, 08_02 chữ bị cắt ở mép phải). Ảnh 03_04 (JetBrains) chứa nhiều tên plugin bên thứ ba và `Anthropic PBC`, hợp với nội dung bài.
- Ảnh 03_03: số tải/đánh giá/“9 months ago” của marketplace sẽ nhanh lỗi thời.
- Thông tin nhạy cảm: ảnh dùng tên giả (`you@example.com`, `your-username`, `guest`); riêng văn bản bài 11 có `C:/Users/lewis/...`.

## 5. Độ chính xác kỹ thuật – đối chiếu chi tiết

Đúng (theo hiểu biết của reviewer, tới giữa 2026):
- Lệnh cài đặt `curl -fsSL https://claude.ai/install.sh | bash`, PowerShell `irm https://claude.ai/install.ps1 | iex`, CMD `install.cmd`, `brew install --cask claude-code`, `winget install Anthropic.ClaudeCode` (không tự cập nhật); vị trí `~/.local/bin/claude`.
- Các slash command: `/init`, `/compact [hướng dẫn]`, `/clear`, `/context`, `/rewind` (hoặc Esc Esc), `/agents`, `/skills`, `/mcp`, `/hooks` (chỉ đọc), `/config`, `/doctor`, `/status`, `/export`, `/resume`, `/add-dir`, `/theme`, `/effort`, `/remote-control`, `/diff`, `/code-review [low|high]`.
- Phím tắt: `Shift+Tab` xoay chế độ, `Ctrl+O`, `Ctrl+B`, `Ctrl+G`, `Esc`, `?`, `Ctrl+T` (todo).
- Plan mode lưu vào `~/.claude/plans/`; skill: `.claude/skills/<tên>/SKILL.md`, frontmatter `name`/`description`, `disable-model-invocation: true`, custom command gộp vào skills; subagent: `.claude/agents/` và `~/.claude/agents/`; MCP: `claude mcp add --transport http|stdio`, scope local/user/project, `.mcp.json`, tool search; hooks: sự kiện `UserPromptSubmit`, `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `Notification`, `Stop`, cấu trúc `hooks → sự kiện → [{matcher, hooks:[{type, command, timeout}]}]`, exit code 2 chặn + stderr phản hồi Claude, `hookSpecificOutput.permissionDecision`, `$CLAUDE_PROJECT_DIR`.
- Cờ `--chrome`, `--resume`, `--agent`.

Sai / lỗi: N2 (đường dẫn CLAUDE.md), N3 (script hook), T1 (semantic search), T10 (`2&1`).

Cần kiểm chứng: auto mode mặc định (N5); gói "Ultra"; Claude Desktop trên Linux (beta); bắt buộc Git for Windows; `AGENTS.md` được đọc thay thế `CLAUDE.md`; `"async": true` của hook; model mặc định các subagent tích hợp; tên công cụ `Task`/`SlashCommand`/`TodoWrite`; "Opus mặc định 1M token"; tên/hành vi `/code-review` và `/diff` trên bản mới nhất; Claude in Chrome "Beta"/gói áp dụng.

Thiếu so với một khóa nhập môn cuối 2026: tên các model Claude 5 và cách chọn (`/model`); `bypassPermissions`/allow-deny rules; `/memory`; `--continue`; `/cost`/`/usage`; `claude update`; MCP `--scope`; plugins và marketplace (khóa 07 có nhưng khóa này không nhắc); cảnh báo bảo mật prompt injection/MCP lạ; headless (`claude -p`) tối thiểu.

## 6. Quiz đề xuất (nếu viết lại bài 13)

Gợi ý câu hỏi + đáp án (để người sửa tham khảo):
1. Vòng lặp agentic gồm những bước nào? (Thu thập ngữ cảnh, hành động, kiểm chứng) 
2. Khi nào dùng `/compact`, khi nào `/clear`? (compact: đang dở tính năng; clear: chuyển việc mới)
3. Plan mode có sửa file không? (Không, chỉ đọc + lập kế hoạch)
4. Đường dẫn CLAUDE.md cấp dự án/cấp cá nhân? (`./CLAUDE.md`, `~/.claude/CLAUDE.md`)
5. Subagent giúp gì cho context? (context riêng, chỉ trả bản tóm tắt)
6. Khác biệt skill và CLAUDE.md? (skill nạp theo nhu cầu, CLAUDE.md nạp mọi phiên)
7. MCP scope nào lưu vào `.mcp.json`? (project)
8. Hook nào chặn được lệnh nguy hiểm và bằng cách nào? (PreToolUse, exit 2 hoặc permissionDecision deny)
9. Vì sao dùng hook thay vì dặn trong CLAUDE.md? (tất định)
10. Với kết quả review có 4 phát hiện, phát hiện nào là báo động giả? (isValidEmail đã `trim()`)

## 7. Kết luận

Chưa ok để phát hành. Khóa có mạch bài tốt và phần lớn kiến thức đúng, nhưng bài kiểm tra cuối khóa rỗng, bài tương tác 07 hỏng khi offline, có lỗi kỹ thuật thật (đường dẫn CLAUDE.md, script hook), mâu thuẫn về permission mặc định, ảnh/model lỗi thời và gần như không có hands-on tự làm theo được.

3 việc nên làm đầu tiên:
1. Viết lại bài 13 (quiz có đáp án) và chuyển bài tập widget bài 07 thành bài tập tĩnh có đáp án + sửa diff `package-lock.json`.
2. Sửa lỗi nội dung: đường dẫn CLAUDE.md (bài 08), 2 lỗi script hook (bài 12), thống nhất permission mode mặc định + thêm cảnh báo `bypassPermissions` (bài 01/02/04), bỏ "semantic search" (bài 02), `2&1` (bài 01), và kiểm chứng các mục "cần kiểm chứng".
3. Thêm hands-on: kèm một project mẫu nhỏ (một repo/zip: web app TypeScript có test, có `.git`) và gắn bài tập vào bài 05-12; cập nhật ảnh/ghi chú model/phiên bản (Claude 5) và nén ảnh 4K xuống ~1600px (cắt từ ~26 MB còn ~4-5 MB).
