# Dữ kiện: 09-mcp-nhap-mon (tra ngày 2026-12-13)
Nguồn chính: https://code.claude.com/docs/en/mcp (tra 2026-12-13; trang dài, đọc 100.000 ký tự đầu và tìm kiếm phần sau); `claude mcp --help` và `claude mcp add --help` (Claude Code 2.1.339, 2026-12-13); https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem; npm registry (`npm view @modelcontextprotocol/server-filesystem`, 2026-12-13).

[F1] Ba phạm vi (scope) khi thêm server: local (mặc định; chỉ bạn, chỉ dự án hiện tại; lưu trong `~/.claude.json`), project (chia sẻ qua version control; lưu trong `.mcp.json` ở thư mục gốc dự án), user (bạn, mọi dự án; `~/.claude.json`). Chọn bằng `--scope` (viết tắt `-s`): `local`, `user`, `project`. Nguồn: mcp docs, bảng "MCP installation scopes"; `claude mcp add --help`.
[F2] Phê duyệt: Claude Code hỏi xác nhận (phiên tương tác) trước khi dùng server phạm vi project từ `.mcp.json`; đặt lại các lựa chọn bằng `claude mcp reset-project-choices`. Nguồn: mcp docs.
[F3] Lệnh quản lý (từ `claude mcp --help`): `add`, `add-json`, `add-from-claude-desktop` (macOS và WSL), `get <tên>`, `list`, `remove`, `login`, `logout`, `reset-project-choices`, `serve`. `claude mcp list` health-check các server đã duyệt (tức là KHỞI ĐỘNG chúng); server `.mcp.json` chưa duyệt hiện "Pending approval". Trong phiên: `/mcp` quản lý kết nối và đăng nhập OAuth. Nguồn: `claude mcp --help`; commands.
[F4] Cú pháp stdio: `claude mcp add [cờ] <tên> -- <lệnh> [đối số...]`; dấu `--` tách cờ của Claude khỏi lệnh chạy server. `-t/--transport` nhận stdio, sse, http (mặc định stdio). `-e/--env KEY=value`, `-H/--header`. Nguồn: `claude mcp add --help`; mcp docs.
[F5] Schema `.mcp.json`: khóa `mcpServers`; server stdio có `command`, `args`, `env` (và `type`); server từ xa có `type: "http"` và `url`; entry có `url` mà thiếu `type` là lỗi cấu hình. Hỗ trợ `${VAR}` và `${VAR:-mặc định}` trong command, args, env, url, headers. Nguồn: mcp docs.
[F6] Cảnh báo bảo mật của tài liệu: "Verify you trust each server before connecting it. Servers that fetch external content can expose you to prompt injection risk." Nguồn: mcp docs.
[F7] Tên tool MCP có dạng `mcp__<server>__<tool>` (ví dụ matcher `mcp__memory__.*` trong tài liệu hooks). Nguồn: https://code.claude.com/docs/en/hooks (2026-12-13).
[F8] Server tham chiếu của dự án MCP: gói npm `@modelcontextprotocol/server-filesystem` (repo `modelcontextprotocol/servers`, thư mục `src/filesystem`). Bản mới nhất lúc tra: 2.4.3, đăng 2026-12-11. Nguồn: npm registry; GitHub.
[F9] `--read-only` chỉ đăng ký các tool không thể đổi hệ thống file, nên tool ghi không xuất hiện và lời gọi tới chúng thất bại. Tool chỉ đọc: `read_text_file`, `read_media_file`, `read_multiple_files`, `list_directory`, `list_directory_with_sizes`, `directory_tree`, `search_files`, `get_file_info`, `list_allowed_directories`. Tool ghi: `create_directory`, `write_file`, `append_file`, `edit_file`, `move_file`, `copy_file`. Thư mục được phép liệt kê sau tên server dòng lệnh (cách khuyến nghị); đường dẫn tương đối tính từ thư mục làm việc. README còn khuyên thêm phân quyền ở cấp hệ điều hành cho chắc. Nguồn: GitHub README (đọc qua WebFetch) và README bản 2.4.3 trên npm (`npm view ... readme`), 2026-12-13.
[F10] YÊU CẦU NODE: gói 2.4.3 khai báo `engines: { node: ">=24" }` (npm view), README cũng ghi cần Node.js 24 trở lên khi chạy bằng npx. README của lab ghi "Node.js LTS từ 22 trở lên", máy soạn dùng Node v22.23.3. Hệ quả: người học Node 22 có thể gặp cảnh báo hoặc lỗi. Chưa kiểm chứng được cách server chạy trên Node 22 (không chạy thử được trong lần soạn, xem "Chưa kiểm"). Cần người làm lab quyết định: nâng yêu cầu Node lên 24 cho khóa, hoặc nêu bước nâng Node riêng cho bài này.
[F11] README server trên Windows: ví dụ cấu hình bọc lệnh bằng `cmd /c` (đọc qua WebFetch GitHub 2026-12-13). Docs Claude Code (100.000 ký tự đầu) không có ghi chú `cmd /c`. Bài dùng `cmd /c npx` cho Windows và đánh dấu "chưa kiểm thử".
[F12] CHẠY THẬT (chỉ ghi cấu hình, không khởi động server). Thư mục tạm trống, macOS, Claude Code 2.1.339, 2026-12-13. Lệnh: `claude mcp add --scope project filesystem -- npx -y @modelcontextprotocol/server-filesystem --read-only ./data/exports`. Output: `Added stdio MCP server filesystem with command: npx -y @modelcontextprotocol/server-filesystem --read-only ./data/exports to project config` rồi dòng `File modified: <đường dẫn thư mục tạm>/.mcp.json`. Nội dung `.mcp.json` sinh ra:
```
{
  "mcpServers": {
    "filesystem": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "--read-only", "./data/exports"],
      "env": {}
    }
  }
}
```
(file thật được in nhiều dòng; đây là bản gọn.) Với `-- cmd /c npx -y ...` file sinh ra có `"command": "cmd"` và `"args": ["/c", "npx", "-y", ...]`. Chạy tự động, cùng ngày.
[F13] CHƯA KIỂM: chưa chạy được server filesystem thật (npx tải gói bên thứ ba bị trình phân loại quyền của phiên soạn từ chối), nên chưa có output của `claude mcp list`, `/mcp`, hay một lần hỏi Claude đọc file qua MCP. Mọi output đó nằm trong captures-todo.
[F14] Dữ liệu: thư mục `data/exports` là yêu cầu của bài tập; hiện lab chưa có thư mục này (LAB-DEP).

## Phụ thuộc lab (LAB-DEP)
- LAB-DEP-1: `data/exports` có file gì (CSV xuất từ app?) và do lệnh nào tạo; bài dùng ví dụ prompt trung tính "liệt kê các file trong thư mục exports".
- LAB-DEP-2: yêu cầu Node (F10).
- LAB-DEP-3: `pnpm check k4-b09` kiểm gì. Bài giả định kiểm `.mcp.json` ở gốc dự án có server dùng `@modelcontextprotocol/server-filesystem`, có `--read-only` và đường dẫn tới `data/exports`, không trỏ lên thư mục cha hay thư mục home. Chỉnh block `lab-spec` nếu khác.
- LAB-DEP-4: `.mcp.json` nằm trong git hay bị `.gitignore`.
