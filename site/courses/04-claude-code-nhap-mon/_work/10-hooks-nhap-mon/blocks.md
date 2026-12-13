<!-- BLOCK:fig-hook-flow -->
::: figure diagrams/hook-flow.svg
Claude sửa file bằng tool Edit hoặc Write; ngay sau đó Claude Code tự chạy hook PostToolUse (ở bài này là `pnpm lint`).
:::
<!-- /BLOCK -->

<!-- BLOCK:code-hook-schema -->
Khung chung của một hook (ví dụ ghi lại tên file vào log, chỉ để xem cấu trúc, chưa phải bài tập):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "echo da-sua-file" }
        ]
      }
    ]
  }
}
```

Đọc từ ngoài vào trong: sự kiện `PostToolUse`, nhóm có `matcher`, rồi danh sách `hooks` với từng handler `type: "command"`.
<!-- /BLOCK -->

<!-- BLOCK:table-hook-fields -->
| Trường | Ý nghĩa |
|---|---|
| `matcher` | Tên tool cần khớp (`Edit\|Write`); để trống khớp mọi tool |
| `type` | `command` là chạy lệnh shell (còn các loại khác ở khóa 5) |
| `command` | Lệnh cần chạy |
| `timeout` | Số giây tối đa trước khi hủy; lệnh `command` mặc định 600 giây |
| `statusMessage` | Chữ hiện khi hook đang chạy |
<!-- /BLOCK -->

<!-- BLOCK:table-exit-codes -->
| Mã thoát | Ý nghĩa |
|---|---|
| 0 | Thành công |
| 2 | Lỗi chặn: với sự kiện chặn được, hành động dừng và stderr gửi cho Claude; riêng PostToolUse, Claude thấy stderr nhưng tool đã chạy xong rồi |
| Mã khác | Lỗi không chặn: hành động vẫn tiếp tục, bạn thấy thông báo hook thất bại |
<!-- /BLOCK -->

<!-- BLOCK:callout-security-hooks -->
::: callout security Hook chạy lệnh bằng quyền của bạn
Hook là lệnh shell chạy tự động trên máy bạn. Nếu repo bạn clone có sẵn `.claude/settings.json` chứa hook, hãy mở và đọc các `command` trước khi tin. Dùng `/hooks` để xem mọi hook đang có và nguồn của chúng. Muốn tắt tạm toàn bộ hook, đặt `"disableAllHooks": true` trong settings.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-cross-platform -->
| Nên | Tránh | Lý do |
|---|---|---|
| `"command": "pnpm lint"` | `"command": "pnpm"` kèm `"args"` | Trên Windows dạng `args` không chạy được file `.cmd` |
| Một lệnh đơn | `lệnh1 && lệnh2`, `$(...)` | Cú pháp khác nhau giữa bash và PowerShell |
| Không cần đọc JSON | Dùng `jq` để lấy đường dẫn file | `jq` không có sẵn trên Windows |
| Đường dẫn tương đối trong dự án | Đường dẫn tuyệt đối kiểu `/Users/...` hay `C:\...` | Mỗi máy một khác |
<!-- /BLOCK -->

<!-- BLOCK:callout-cwd -->
::: callout note Khởi động Claude Code từ thư mục gốc dự án
Lệnh `pnpm lint` cần chạy ở thư mục có `package.json`. Hãy mở `claude` ngay trong thư mục gốc `pocket-ledger`, như các bài trước, để hook tìm đúng dự án.
:::
<!-- /BLOCK -->

<!-- BLOCK:lab-spec -->
Yêu cầu của bài tập (stage `k4-b10`):

- File: `.claude/settings.json` ở thư mục gốc dự án (nếu đã có file, thêm khóa `hooks` vào, đừng xóa nội dung cũ).
- Một hook ở sự kiện `PostToolUse`.
- `matcher` khớp cả `Edit` và `Write`.
- Handler `type: "command"` với `command` là `pnpm lint`, viết sao cho chạy được cả trên Windows (không `jq`, không `&&`, không `args`).
<!-- /BLOCK -->

<!-- BLOCK:prompt-create-hook -->
Bạn có thể tự gõ file, hoặc nhờ Claude tạo (rồi đọc lại kết quả):

```text
Tạo hoặc cập nhật .claude/settings.json của dự án này, thêm một hook PostToolUse với matcher "Edit|Write" chạy lệnh `pnpm lint` (type command, timeout 120 giây, statusMessage "Đang chạy lint..."). Lệnh phải chạy được cả trên Windows PowerShell lẫn bash, nên không dùng jq, &&, hay args. Nếu file đã có nội dung thì giữ nguyên và chỉ thêm khóa hooks.
```
<!-- /BLOCK -->

<!-- BLOCK:code-hook-answer-shape -->
Hình dạng file bạn cần có sau khi xong (đối chiếu, đừng chép máy móc nếu file của bạn đã có nội dung khác):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "pnpm lint",
            "timeout": 120,
            "statusMessage": "Đang chạy lint..."
          }
        ]
      }
    ]
  }
}
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-try-hook -->
Sau khi lưu file settings, mở phiên Claude Code mới trong thư mục dự án và thử:

```text
Thêm một dòng chú thích tiếng Việt ở đầu file src/lib/stats.ts nói file này chứa các hàm tính phần trăm.
```

Quan sát: khi Claude sửa xong, dòng "Đang chạy lint..." xuất hiện trong lúc hook chạy.
<!-- /BLOCK -->

<!-- BLOCK:terminal-hooks-view -->
::: terminal captures/k4-b10-hooks-view.txt
Màn hình `/hooks` trong phiên Claude Code (chụp từ phiên tương tác): hook PostToolUse với matcher Edit|Write và nguồn là Project.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-b10 -->
::: terminal captures/k4-b10-check-pass.txt
`pnpm check k4-b10` đạt khi file settings đúng yêu cầu.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-next -->
::: callout note Đi sâu hơn ở khóa 5
Hook chặn lệnh nguy hiểm trước khi chạy, đưa lỗi lint về cho Claude tự sửa, hook dạng prompt hoặc HTTP, và cách chia sẻ hook cho cả nhóm nằm ở khóa 5 "Claude Code thực chiến" (sắp ra mắt).
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Vì sao dặn \"luôn chạy lint sau khi sửa file\" trong CLAUDE.md chưa thay được hook?"
  options:
    - { text: "CLAUDE.md là lời đề nghị Claude có thể bỏ sót; hook chạy mỗi khi điều kiện xảy ra.", correct: true, explain: "Hook cho kiểm soát tất định: việc nhất định xảy ra, không phụ thuộc Claude nhớ làm." }
    - { text: "CLAUDE.md không đọc được tiếng Việt.", correct: false, explain: "CLAUDE.md đọc tiếng Việt bình thường; vấn đề là nó chỉ là chỉ dẫn." }
    - { text: "Hook luôn chạy nhanh hơn CLAUDE.md.", correct: false, explain: "Tốc độ không phải điểm khác biệt; điểm khác là tính chắc chắn." }
- id: q2
  prompt: "Matcher `Edit|Write` của một hook PostToolUse khớp với trường hợp nào?"
  options:
    - { text: "Khi Claude dùng tool Edit hoặc tool Write.", correct: true, explain: "Với PreToolUse và PostToolUse, matcher được so với tên tool." }
    - { text: "Khi bạn tự gõ lệnh `/edit` hoặc `/write`.", correct: false, explain: "Matcher so với tên tool Claude gọi, không phải lệnh `/` của bạn." }
    - { text: "Với mọi tool, kể cả Bash và Read.", correct: false, explain: "Chỉ matcher trống hoặc `*` mới khớp mọi thứ." }
- id: q3
  prompt: "Hook `pnpm lint` của bạn báo lỗi (lint đỏ, mã thoát khác 0 và khác 2). Điều gì xảy ra?"
  options:
    - { text: "Bạn thấy thông báo hook thất bại, còn việc Claude làm vẫn tiếp tục và file đã sửa vẫn nằm đó.", correct: true, explain: "Mã khác 0 và 2 là lỗi không chặn; PostToolUse lại chạy sau khi tool xong nên không hoàn tác được." }
    - { text: "File Claude vừa sửa tự động quay về bản cũ.", correct: false, explain: "PostToolUse không thể hoàn tác tool đã chạy." }
    - { text: "Claude Code đóng phiên làm việc.", correct: false, explain: "Hook thất bại không đóng phiên." }
- id: q4
  prompt: "Bạn muốn hook chạy được cả trên Windows. Cách viết nào hợp nhất cho việc chạy lint?"
  options:
    - { text: "`\"command\": \"pnpm lint\"` ở dạng một lệnh đơn.", correct: true, explain: "Một lệnh đơn chạy giống nhau trong bash và PowerShell, không cần công cụ ngoài." }
    - { text: "`f=$(jq -r '.tool_input.file_path') && pnpm lint`", correct: false, explain: "Dùng `jq` và `$(...)` dễ hỏng trên Windows; `jq` không có sẵn." }
    - { text: "`\"command\": \"pnpm\"` kèm `\"args\": [\"lint\"]`", correct: false, explain: "Trên Windows dạng `args` không chạy trực tiếp được file `.cmd`, mà pnpm thường là file như vậy." }
- id: q5
  prompt: "Bạn clone repo của người khác, thấy sẵn `.claude/settings.json` có hook. Việc đầu tiên nên làm?"
  options:
    - { text: "Mở file và `/hooks` đọc các `command` xem nó chạy gì.", correct: true, explain: "Hook là lệnh shell tự chạy với quyền của bạn, cần tin trước khi dùng." }
    - { text: "Không làm gì, vì hook chỉ chạy khi bạn bật thủ công.", correct: false, explain: "Hook cấu hình trong settings tự chạy khi đến sự kiện." }
    - { text: "Xóa thư mục `.claude` luôn để chắc ăn.", correct: false, explain: "Xóa mù quáng có thể mất cấu hình hợp lệ; đọc trước rồi quyết định." }
:::
<!-- /BLOCK -->
