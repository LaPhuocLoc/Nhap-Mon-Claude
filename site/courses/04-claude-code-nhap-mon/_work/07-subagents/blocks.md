<!-- BLOCK:fig-subagent-context -->
::: figure diagrams/subagent-context.svg
Subagent làm việc trong ngữ cảnh riêng của nó (output dài như kết quả chạy test nằm ở đó); hội thoại chính chỉ nhận bản tóm tắt.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-builtin-agents -->
Một số subagent có sẵn (theo tài liệu Claude Code tra ngày 13/12/2026; danh sách có thể đổi theo phiên bản):

| Tên | Làm gì |
|---|---|
| Explore | Tìm kiếm code nhanh, chỉ đọc (không có Edit, Write) |
| Plan | Lập kế hoạch ở plan mode, không sửa file |
| general-purpose | Việc nhiều bước cần cả khám phá lẫn sửa |
| claude-code-guide | Trả lời câu hỏi về tính năng Claude Code |
<!-- /BLOCK -->

<!-- BLOCK:code-agent-example -->
Ví dụ từ tài liệu Claude Code, lưu thành `.claude/agents/code-reviewer.md`:

```markdown
---
name: code-reviewer
description: Reviews code for quality and best practices
tools: Read, Glob, Grep
model: sonnet
---

You are a code reviewer. When invoked, analyze the code and provide
specific, actionable feedback on quality, security, and best practices.
```

Phần giữa hai dòng `---` là frontmatter; phần còn lại là system prompt (chỉ dẫn nền) của subagent. Bạn có thể viết thân file bằng tiếng Việt.
<!-- /BLOCK -->

<!-- BLOCK:table-agent-fields -->
| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `name` | Có | Tên duy nhất, không chứa dấu `:`, không bắt đầu bằng `-` |
| `description` | Có | Khi nào Claude nên giao việc cho subagent này |
| `tools` | Không | Danh sách tool được phép; bỏ trống thì kế thừa hết |
| `disallowedTools` | Không | Tool bị trừ khỏi tập kế thừa |
| `model` | Không | `sonnet`, `opus`, `haiku`, `fable`, ID đầy đủ hoặc `inherit` |

Còn nhiều trường nâng cao (quyền, skill đi kèm, hook, bộ nhớ…) sẽ gặp ở khóa 5 "Claude Code thực chiến" (sắp ra mắt).
<!-- /BLOCK -->

<!-- BLOCK:callout-bash-limit -->
::: callout warning Giới hạn tool chưa phải ổ khóa tuyệt đối
Khi bạn cho subagent tool `Bash`, nó vẫn có thể chạy lệnh làm thay đổi file. Với `test-runner`, hãy bỏ `Edit` và `Write` khỏi `tools` và dặn rõ trong prompt "chỉ chạy test và báo cáo, không sửa file". Hai lớp này giảm rủi ro chứ không loại bỏ hẳn; vẫn đọc hộp thoại xin quyền như thường.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-use-agent -->
Gọi một subagent bằng lời (sau khi bạn đã có `test-runner`):

```text
Dùng subagent test-runner chạy toàn bộ test của dự án và tóm tắt cho mình: bao nhiêu test đạt, test nào hỏng, hỏng vì lý do gì.
```
<!-- /BLOCK -->

<!-- BLOCK:lab-spec -->
Yêu cầu của bài tập (stage `k4-b07`):

- File: `.claude/agents/test-runner.md` ở thư mục gốc dự án.
- `name: test-runner`.
- `description` có nhắc tới test (chạy test, báo kết quả).
- `tools` giới hạn: ví dụ `Bash, Read, Grep, Glob`, không có `Edit`, `Write`.
- Thân file: chỉ dẫn bằng tiếng Việt, nói rõ chạy `pnpm test`, báo cáo ngắn, không sửa file.
<!-- /BLOCK -->

<!-- BLOCK:prompt-create-agent -->
Nhờ Claude viết file giúp (rồi bạn đọc lại, chỉnh nếu cần):

```text
Tạo giúp mình một subagent tên test-runner, lưu tại .claude/agents/test-runner.md. Nhiệm vụ: chạy `pnpm test` của dự án này và báo cáo ngắn gọn số test đạt, test hỏng và nguyên nhân. Chỉ cho dùng các tool Bash, Read, Grep, Glob; không được sửa file. Phần mô tả (description) phải nói rõ khi nào nên dùng nó.
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-agent-run -->
::: terminal captures/k4-b07-agent-run.txt
Giao việc cho test-runner bằng `claude -p` ở stage k4-b07-solution. Output có thể khác nhau giữa các lần chạy.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-b07 -->
::: terminal captures/k4-b07-check-pass.txt
`pnpm check k4-b07` đạt khi file subagent đúng yêu cầu.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Trong `.claude/agents/viet-test.md` bạn gõ nhầm `tool: Read` thay vì `tools: Read`. Điều gì nhiều khả năng xảy ra?"
  options:
    - { text: "Trường sai bị bỏ qua mà không báo lỗi, nên subagent kế thừa mọi tool.", correct: true, explain: "Claude Code âm thầm bỏ qua trường không nhận ra; thiếu `tools` thì subagent kế thừa tool, tức là giới hạn bạn định đặt không có hiệu lực." }
    - { text: "Claude Code báo lỗi và không khởi động được.", correct: false, explain: "Trường lạ không gây lỗi khởi động; nó chỉ bị bỏ qua." }
    - { text: "Subagent chỉ có đúng tool Read.", correct: false, explain: "Chỉ trường `tools` đúng chính tả mới giới hạn tool." }
- id: q2
  prompt: "Hai trường bắt buộc trong frontmatter của một subagent là gì?"
  options:
    - { text: "`name` và `description`", correct: true, explain: "Thiếu một trong hai thì file bị bỏ qua." }
    - { text: "`name` và `tools`", correct: false, explain: "`tools` là tùy chọn; bỏ trống thì kế thừa tool." }
    - { text: "`description` và `model`", correct: false, explain: "`model` là tùy chọn; không đặt thì dùng thứ tự chọn model mặc định." }
- id: q3
  prompt: "Việc nào hợp để giao cho subagent nhất?"
  options:
    - { text: "Chạy toàn bộ test và chỉ báo cáo test hỏng, để output dài không làm đầy hội thoại chính.", correct: true, explain: "Giữ output dài ngoài hội thoại chính là một trong các lý do chính của subagent." }
    - { text: "Đổi một chữ trong một file đang mở.", correct: false, explain: "Việc nhỏ làm trực tiếp rẻ và nhanh hơn; subagent tốn token và phải thu thập bối cảnh lại." }
    - { text: "Hỏi một câu ngắn về cú pháp.", correct: false, explain: "Việc nhỏ như thế không cần ngữ cảnh riêng." }
- id: q4
  prompt: "Bạn gõ `/agents` trên Claude Code bản mới (2.1.198 trở lên). Bạn thấy gì?"
  options:
    - { text: "Một dòng nhắc rằng bạn có thể nhờ Claude tạo subagent hoặc sửa trực tiếp thư mục `.claude/agents/`.", correct: true, explain: "Từ bản 2.1.198, `/agents` in một dòng nhắc thay cho giao diện tương tác cũ." }
    - { text: "Một wizard hỏi từng trường để tạo subagent.", correct: false, explain: "Wizard là hành vi của v2.1.197 trở xuống." }
    - { text: "Danh sách mọi file trong dự án.", correct: false, explain: "`/agents` không liên quan tới danh sách file dự án." }
:::
<!-- /BLOCK -->
