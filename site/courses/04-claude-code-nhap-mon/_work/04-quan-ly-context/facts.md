# Facts: bài 04, Quản lý context

Ngày tra: 2026-12-13. Claude Code trên máy soạn: 2.1.339. Bài này không có stage riêng; bài tập dùng lab ở tag `k4-b03-solution` (app chạy được, có form Thêm khoản chi).

[F1] Context window của Claude Code chứa: lịch sử hội thoại, nội dung file Claude đã đọc, output lệnh, CLAUDE.md, auto memory, skill đã nạp và system instructions. Khi làm việc, context đầy dần; Claude tự compact, nhưng chỉ dẫn từ đầu cuộc trò chuyện có thể bị mất; quy tắc cần giữ lâu thì đặt trong CLAUDE.md. Khái niệm chung (context window, vì sao chat dài thì chất lượng giảm) đã dạy ở khóa 1 bài 06: link `../../01-ban-chat-va-gioi-han-cua-ai/lessons/06-bo-nho-lam-viec.md`; bài này chỉ nói riêng cho Claude Code. Nguồn: https://code.claude.com/docs/en/how-claude-code-works mục "The context window" (2026-12-13)

[F2] Trước khi bạn gõ gì, đã có trong context: system prompt, auto memory (`MEMORY.md`), thông tin môi trường, tên MCP tool, mô tả skill, `~/.claude/CLAUDE.md` và CLAUDE.md của dự án (AGENTS.md có thể nạp thay CLAUDE.md). Trong khi làm việc, mỗi file đọc, mỗi kết quả tìm kiếm, mỗi output lệnh, mỗi lần sửa đều thêm vào. Tài liệu có mô phỏng với số token minh họa ("The counts are illustrative"): bài KHÔNG dùng các con số đó như số thật. Nguồn: https://code.claude.com/docs/en/context-window (2026-12-13)

[F3] Mỗi phiên mới bắt đầu với context window trống; phiên không nhớ phiên trước (trừ khi qua CLAUDE.md và auto memory). Nguồn: https://code.claude.com/docs/en/how-claude-code-works mục "Work with sessions" (2026-12-13)

[F4] Lệnh (bảng commands, 2026-12-13):
  - `/context [all]`: "Visualize current context usage as a colored grid. Shows optimization suggestions for context-heavy tools, memory bloat, and capacity warnings." `all` mở rộng danh sách từng mục ở chế độ fullscreen. Docs memory: chạy `/context all` ở phiên mới và xem mục "Memory files" để xác nhận CLAUDE.md đã nạp.
  - `/compact [instructions]`: "Free up context by summarizing the conversation so far. Optionally pass focus instructions for the summary."
  - `/clear [name]`: "Start a new conversation with empty context." Có thể đặt tên để gắn nhãn cuộc trò chuyện cũ trong danh sách `/resume`. Alias `/reset`, `/new`. Quay lại cuộc trò chuyện cũ bằng `/resume`, hoặc (trong cùng tiến trình Claude Code) bằng mục "previous session" ở menu rewind. Để giải phóng context mà vẫn giữ cuộc trò chuyện thì dùng `/compact`.
  - `/rewind`: "Rewind the conversation and/or code to a previous point, or summarize from a selected message." Alias `/checkpoint`, `/undo`. `Esc` hai lần khi ô nhập trống cũng mở menu rewind.
  - `/autocompact [auto|<tokens>]`: đặt cửa sổ auto-compact (cần v2.1.221 trở lên); không dạy sâu ở bài này.
  - `/btw [question]`: hỏi một câu bên lề về phiên hiện tại mà không thêm vào cuộc trò chuyện.
  - `/resume [session]` (alias `/continue`): chọn lại phiên cũ.
  Chạy `claude --help` (2.1.339): có `-c/--continue`, `-r/--resume`, cờ `--autocompact <auto|tokens>`.

[F5] Chạy thật `/context` (không tương tác). Lệnh: `claude -p --model claude-sonnet-5-5 --strict-mcp-config --setting-sources "" "/context"` trong bản clone tạm của lab ở tag `k4-b03-solution`, ngày 2026-12-13, Claude Code 2.1.339. Phần đầu output nguyên văn:
```
## Context Usage

**Model:** claude-sonnet-5-5  
**Tokens:** 30.6k / 1m (3%)

### Estimated usage by category

| Category | Tokens | Percentage |
|----------|--------|------------|
| System prompt | 3k | 0.3% |
| System tools | 23.1k | 2.3% |
| System tools (deferred) | 22k | 2.2% |
| Skills | 2.9k | 0.3% |
| Messages | 1.5k | 0.2% |
| Free space | 936.4k | 93.6% |
| Autocompact buffer | 33k | 3.3% |
```
  Sau đó là mục "Skills" liệt kê skill dựng sẵn. Ghi chú: (a) đây là chế độ không tương tác, định dạng bảng; ở giao diện tương tác `/context` hiện lưới màu; (b) `--setting-sources ""` bỏ qua settings của người dùng nên không có plugin/skill riêng của máy soạn; trên máy người học có thể thêm mục "Memory files", "Custom agents", "MCP tools"... (c) 1m = cửa sổ 1 triệu token của model này; (d) con số máy người học sẽ khác: bài KHÔNG viết sẵn con số, chỉ nói tên các mục và cách đọc. Tên mục "Autocompact buffer" chưa có định nghĩa chính thức trong docs đã đọc; bài chỉ diễn giải theo tên ("phần dành riêng cho việc tự compact"), đánh dấu là theo tên mục.
  Không chụp được lưới màu tương tác (xem captures-todo).

[F6] Compact: Claude Code tự compact khi gần chạm cửa sổ auto-compact; bản tóm tắt giữ yêu cầu của bạn và các đoạn code quan trọng, nhưng chỉ dẫn chi tiết từ đầu có thể mất. Điều khiển thứ được giữ: thêm mục "Compact Instructions" vào CLAUDE.md, hoặc `/compact` kèm hướng như `/compact focus on the API changes`. Nếu một file/output quá lớn khiến context đầy lại ngay sau mỗi lần compact, Claude Code dừng tự compact sau vài lần và báo lỗi thay vì lặp. Nguồn: https://code.claude.com/docs/en/how-claude-code-works mục "When context fills up"; https://code.claude.com/docs/en/context-window (2026-12-13)

[F7] Cái gì sống sót qua compact (context-window docs): system prompt và output style vẫn áp dụng; CLAUDE.md gốc dự án và rule không có `paths:` được nạp lại từ disk; auto memory nạp lại; mô tả skill được dựng lại; plan viết trong plan mode được nạp lại từ disk; CLAUDE.md ở thư mục con và rule có `paths:` nạp lại theo nhu cầu; tối đa năm file được đọc/sửa gần nhất được trả lại (nội dung hoặc đường dẫn); tiến trình nền vẫn chạy; thứ hooks đã thêm trước đó bị tóm tắt cùng phần còn lại; chỉ dẫn gõ trong hội thoại thì nằm trong bản tóm tắt và có thể mất. => Bài học: "luật phải nhớ lâu thì đặt trong CLAUDE.md, đừng chỉ nói trong chat". Nguồn: https://code.claude.com/docs/en/context-window mục "What survives compaction" (2026-12-13)

[F8] Cửa sổ và ngưỡng: model hiện hành (Fable 5.2, Sonnet 5.x, Haiku 5.5, Opus từ 4.7 trở lên, gồm Opus 5.5) có cửa sổ 1 triệu token; Claude Code mặc định (chế độ `auto` của auto-compact window) compact quanh 400K token trên các model đó, "nhằm giảm chi phí phiên dài" (docs: "On `auto` at 400K, compaction runs at about 367K tokens"; `/autocompact 1M` để dùng đủ 1M; chạy `/autocompact` không đối số để xem cửa sổ hiện tại). Nên ở thực tế bạn ít khi chạm giới hạn cứng. Nguồn: https://code.claude.com/docs/en/model-config mục "Context window and auto-compaction"; https://code.claude.com/docs/en/best-practices (2026-12-13)

[F9] Lời khuyên chính thức hiện hành (best-practices): "Most current models have a 1M-token window and compaction happens on its own, so running out is rare. `/clear` between tasks is still worth doing, because a focused context gets you better answers and costs less." `/clear` giữa các việc không liên quan; `/clear oauth-migration` đặt tên cuộc trò chuyện sắp rời để quay lại. Khi lỡ sửa sai hai lần mà vẫn sai, `/clear` rồi viết một prompt tốt hơn thay vì sửa lần ba ("after two failed corrections run /clear and write a better prompt instead of a third"). `Esc` dừng giữa chừng và giữ mọi thứ đã làm. `/rewind` (hoặc Esc hai lần) cho phép quay lại prompt trước, mã, hội thoại hoặc cả hai, nên "an toàn để thử cách táo bạo trước". Nguồn: https://code.claude.com/docs/en/best-practices (2026-12-13)

[F10] Menu rewind (checkpointing docs): liệt kê các prompt đã gửi; chọn mốc rồi chọn hành động: "Restore code and conversation"; "Restore conversation" (giữ code hiện tại); "Restore code" (hoàn tác file, giữ hội thoại); "Summarize from here" (nén từ mốc đó về sau, giải phóng context); "Summarize up to here" (nén phần trước mốc, giữ phần sau); "Never mind". Hai lựa chọn khôi phục code chỉ hiện khi mốc đó có thay đổi file được theo dõi. Sau khi khôi phục hội thoại hoặc chọn Summarize from here, prompt gốc của mốc được đưa lại vào ô nhập để gửi lại hoặc sửa. Summarize không đổi file trên disk. Mỗi prompt bắt đầu một lượt tạo một checkpoint; giữ snapshot của 100 checkpoint gần nhất; snapshot bị dọn sau khoảng 30 ngày theo mặc định. Nguồn: https://code.claude.com/docs/en/checkpointing (2026-12-13)

[F11] Giới hạn của checkpoint (cùng trang): (1) thay đổi do lệnh Bash: nếu Claude đã sửa một file bằng tool sửa file trong cuộc trò chuyện thì `/rewind` hoàn tác cả thay đổi Bash sau đó trên file ấy; file CHỈ bị lệnh Bash đổi thì không được theo dõi, phải dùng git; (2) edit của subagent thường không được phục hồi; (3) thay đổi bạn hoặc phiên khác làm sau mốc trên file Claude đã sửa có thể bị mất khi khôi phục code: commit hoặc sao chép trước; (4) file symlink/hard link không được khôi phục (cảnh báo "Restored the code, but skipped N files"; docs lưu ý file pnpm hard-link vào dự án thuộc nhóm này); (5) "Not a replacement for version control". Hành động lên hệ thống từ xa không checkpoint được. Nguồn: https://code.claude.com/docs/en/checkpointing ; https://code.claude.com/docs/en/how-claude-code-works (2026-12-13)

[F12] Subagent chạy trong context window riêng; lượt tool call của subagent không vào context của bạn, Claude chỉ nhận bản tóm tắt. (Chi tiết ở bài 07 của khóa này.) Docs best-practices nói subagent hữu ích cho việc song song, giữ output ồn khỏi cuộc trò chuyện chính, review độc lập, nhưng tốn thêm token; "Running out of context is rarely the problem anymore". Nguồn: https://code.claude.com/docs/en/how-claude-code-works ; https://code.claude.com/docs/en/best-practices (2026-12-13)

[F13] Phiên được lưu cục bộ (JSONL dưới `~/.claude/projects/`), nên `/clear` không xóa lịch sử khỏi máy; cuộc trò chuyện cũ vẫn mở lại được bằng `/resume`. Nguồn: https://code.claude.com/docs/en/how-claude-code-works (2026-12-13)

[F14] Hành vi nhập/xuất của mỗi lệnh ở giao diện tương tác (lưới `/context`, màn hình menu `/rewind`, bản tóm tắt `/compact`) KHÔNG chụp được bằng `pnpm capture`; bài dùng mô tả bằng lời + captures-todo cho phần `claude -p "/context"`. Mọi con số người học thấy là của họ.

## Đã bỏ

- Con số cụ thể trong ví dụ mô phỏng docs (22,225 token...), vì là số minh họa.
- "200k tokens" như giới hạn mặc định (bản cũ): hiện các model đều có cửa sổ 1 triệu token (trừ Opus 4.6/Sonnet 4.6 nếu không chọn `[1m]`), nên bài không dùng 200k.
- Mô tả lưới màu và màu từng ô: chưa chụp, không bịa.
- "Compact an toàn 100%": docs nói chỉ dẫn chi tiết có thể mất.
- `/cost`/`/usage`: chỉ nhắc nếu cần, `/usage` có trong docs nhưng không phải trọng tâm.
