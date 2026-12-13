<!-- BLOCK:fig-mcp-flow -->
::: figure diagrams/mcp-flow.svg
Claude Code gọi tool của MCP server; server filesystem ở chế độ chỉ đọc chỉ cung cấp tool đọc và chỉ được chạm vào thư mục bạn chỉ định.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-scopes -->
| Phạm vi (`--scope`) | Dùng ở đâu | Chia sẻ qua git | Lưu ở |
|---|---|---|---|
| `local` (mặc định) | Chỉ dự án hiện tại, chỉ bạn | Không | `~/.claude.json` |
| `project` | Dự án hiện tại, mọi người | Có | `.mcp.json` ở thư mục gốc dự án |
| `user` | Mọi dự án của bạn | Không | `~/.claude.json` |
<!-- /BLOCK -->

<!-- BLOCK:callout-list-starts-server -->
::: callout note `claude mcp list` khởi động server để kiểm tra
Lệnh này kiểm tra sức khỏe từng server đã duyệt, tức là nó chạy các server đó. Server chưa duyệt trong `.mcp.json` hiện "Pending approval" và chưa được chạy. Đây là một lý do để chỉ duyệt server bạn đã đọc kỹ cấu hình.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-security-mcp -->
::: callout security Trước khi thêm một MCP server của người khác
Một server stdio là chương trình chạy trên máy bạn với quyền của bạn, và một server lấy nội dung từ bên ngoài có thể chuyển cho Claude những chỉ dẫn lạ (prompt injection). Hãy tự hỏi: ai viết ra nó, lệnh khởi động chạy cái gì, nó cần quyền gì. Với `.mcp.json` trong một repo bạn mới clone, đọc kỹ file trước khi bấm duyệt.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-fs-tools -->
Server filesystem chính thức có hai nhóm tool (theo README của nó, tra ngày 13/12/2026); cờ `--read-only` giữ lại nhóm chỉ đọc:

| Nhóm | Tool |
|---|---|
| Chỉ đọc (còn lại khi có `--read-only`) | `read_text_file`, `read_media_file`, `read_multiple_files`, `list_directory`, `list_directory_with_sizes`, `directory_tree`, `search_files`, `get_file_info`, `list_allowed_directories` |
| Ghi (bị ẩn khi có `--read-only`) | `create_directory`, `write_file`, `append_file`, `edit_file`, `move_file`, `copy_file` |
<!-- /BLOCK -->

<!-- BLOCK:callout-node -->
::: callout verify Kiểm tra phiên bản Node trước khi làm
Gói `@modelcontextprotocol/server-filesystem` (bản 2.4.3, tra ngày 13/12/2026) khai báo cần Node.js 24 trở lên. Chạy `node -v`: nếu thấp hơn 24, hãy nâng Node trước khi làm bài này, nếu không server có thể báo lỗi hoặc không khởi động.
:::
<!-- /BLOCK -->

<!-- BLOCK:lab-spec -->
Yêu cầu của bài tập (stage `k4-b09`):

- Thêm một MCP server tên `filesystem` ở phạm vi `project`, nên có file `.mcp.json` ở thư mục gốc dự án.
- Dùng gói `@modelcontextprotocol/server-filesystem`, chạy bằng `npx -y`.
- Có cờ `--read-only`.
- Thư mục được phép: chỉ `./data/exports`. Không dùng thư mục home, thư mục gốc dự án hay `..`.
<!-- /BLOCK -->

<!-- BLOCK:cmd-mcp-add -->
Chạy ở thư mục gốc dự án (thư mục có `package.json`):

:::: os-tabs
@macos ✓ 2026-12-13
```bash
claude mcp add --scope project filesystem -- npx -y @modelcontextprotocol/server-filesystem --read-only ./data/exports
```
@windows chưa kiểm thử
```powershell
claude mcp add --scope project filesystem -- cmd /c npx -y @modelcontextprotocol/server-filesystem --read-only ./data/exports
```
::::

Trên Windows, `npx` thực chất là một file `.cmd`, nên cần bọc bằng `cmd /c` để chạy được như một lệnh.
<!-- /BLOCK -->

<!-- BLOCK:terminal-mcp-json -->
::: terminal captures/k4-b09-mcp-json.txt
Sau khi thêm, file `.mcp.json` ở thư mục gốc dự án có mục `filesystem` với các `args` bạn vừa đưa vào (lệnh `cat .mcp.json`).
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-mcp-list -->
::: terminal captures/k4-b09-mcp-list.txt
`claude mcp list` sau khi đã duyệt server; cần Node.js phù hợp để server chạy được.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-mcp-try -->
Thử hai prompt, mỗi lần một cái:

```text
Dùng MCP server filesystem để liệt kê các file trong thư mục exports và cho mình biết file nào mới nhất.
```

```text
Dùng MCP server filesystem tạo một file ghi-chu.txt trong thư mục exports với nội dung "thử".
```

Với prompt thứ hai, hãy xem Claude trả lời gì: tool ghi không có trong server chỉ đọc. Claude có thể thử cách khác để ghi file (ví dụ bằng tool khác), nên đọc kỹ hộp thoại xin quyền và từ chối nếu nó muốn ghi vào `data/exports`.
<!-- /BLOCK -->

<!-- BLOCK:terminal-mcp-write-denied -->
::: terminal captures/k4-b09-write-denied.txt
Phản hồi của Claude với yêu cầu ghi file qua MCP server chỉ đọc (chạy bằng `claude -p`). Lời lẽ có thể khác giữa các lần chạy.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-b09 -->
::: terminal captures/k4-b09-check-pass.txt
`pnpm check k4-b09` đạt khi cấu hình đúng yêu cầu.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-next -->
::: callout note Đi sâu hơn ở khóa 6
Bài này dừng ở việc thêm một server có sẵn. Hiểu giao thức, viết MCP server của riêng bạn để Claude đọc dữ liệu chi tiêu, và quản lý nhiều server nằm ở khóa 6 "MCP" (sắp ra mắt).
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn chạy `claude mcp add` không kèm `--scope`. Server được lưu ở đâu?"
  options:
    - { text: "Phạm vi local: chỉ bạn, chỉ trong dự án hiện tại, lưu trong `~/.claude.json`.", correct: true, explain: "Local là mặc định; muốn chia sẻ qua git phải chọn `--scope project`." }
    - { text: "Trong `.mcp.json` để cả nhóm dùng.", correct: false, explain: "Chỉ phạm vi project mới ghi vào `.mcp.json`." }
    - { text: "Chỉ trong phiên hiện tại, tắt Claude Code là mất.", correct: false, explain: "Cấu hình local được lưu lâu dài; không phải cài đặt tạm theo phiên." }
- id: q2
  prompt: "Cờ `--read-only` của server filesystem làm gì?"
  options:
    - { text: "Chỉ cung cấp các tool đọc; tool ghi như `write_file` không được liệt kê.", correct: true, explain: "Theo README của server, tool ghi không xuất hiện và lời gọi tới chúng thất bại." }
    - { text: "Đổi quyền file trên ổ đĩa thành chỉ đọc cho mọi chương trình.", correct: false, explain: "Cờ chỉ áp dụng cho server này; muốn khóa ở cấp hệ điều hành thì dùng quyền file." }
    - { text: "Ẩn nội dung file khỏi Claude.", correct: false, explain: "Server vẫn cho đọc nội dung; chỉ bỏ khả năng ghi." }
- id: q3
  prompt: "Bạn clone một repo lạ có sẵn `.mcp.json` khai báo một server. Việc nên làm trước khi duyệt?"
  options:
    - { text: "Đọc `.mcp.json` xem lệnh khởi động chạy gì và server là của ai.", correct: true, explain: "Server stdio chạy trên máy bạn với quyền của bạn; cần tin nó trước khi duyệt." }
    - { text: "Duyệt luôn vì Claude Code đã hỏi nghĩa là an toàn.", correct: false, explain: "Hộp hỏi chính là chỗ bạn quyết định, không phải bằng chứng an toàn." }
    - { text: "Chạy `claude mcp list` để thử nó chạy được không.", correct: false, explain: "Lệnh này khởi động các server đã duyệt; hãy đọc cấu hình trước khi cho chạy." }
- id: q4
  prompt: "Vì sao bài này trỏ server tới `./data/exports` thay vì cả thư mục dự án hay thư mục home?"
  options:
    - { text: "Cho ít quyền nhất đủ làm việc: server chỉ chạm được vào thư mục cần đọc.", correct: true, explain: "Nguyên tắc ít quyền nhất giới hạn thiệt hại nếu có điều gì sai." }
    - { text: "Vì server không đọc được thư mục nào khác.", correct: false, explain: "Server đọc được bất kỳ thư mục nào bạn liệt kê; việc giới hạn là do bạn chọn." }
    - { text: "Vì `pnpm check` bắt buộc dùng thư mục đó và không có lý do nào khác.", correct: false, explain: "Bài tập chọn thư mục đó chính vì lý do ít quyền nhất." }
:::
<!-- /BLOCK -->
