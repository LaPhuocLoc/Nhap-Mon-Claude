---
title: "MCP: cho Claude Code đọc dữ liệu ngoài, có kiểm soát"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file", "prompt", "tool". Nhập môn; viết MCP server và dùng MCP sâu ở khóa 6 (sắp ra mắt). Phần an toàn là trọng tâm, không được lược. Server dùng: filesystem chính thức của dự án MCP [F8], chạy ở chế độ `--read-only` [F9]. YÊU CẦU NODE 24 [F10] phải xuất hiện ở "Thử ngay" (callout-node). Không nói output của `claude mcp list` hay `/mcp` nếu chưa có capture (đang chờ). Windows dùng `cmd /c` và ghi "chưa kiểm thử" [F11]. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Giải thích MCP là gì bằng một câu và biết khi nào Claude Code cần nó
- Thêm một MCP server bằng `claude mcp add` và biết nó ghi vào đâu (`.mcp.json` hay `~/.claude.json`) [F1] [F3] [F4]
- Cấp quyền hẹp cho server: một thư mục, chỉ đọc [F9]
- Nhận ra rủi ro khi cài server lạ [F6]
- Làm bài tập k4-b09 và `pnpm check k4-b09`

## MCP là gì
<!-- vai trò: giải thích -->
- MCP (Model Context Protocol): một chuẩn để Claude kết nối với tool và dữ liệu bên ngoài thông qua "server"; Claude Code là bên dùng (client) [F4]
- Server cung cấp các tool; Claude gọi như gọi tool có sẵn; tên tool dạng `mcp__<server>__<tool>` [F7]
- Hai kiểu server hay gặp: chạy ngay trên máy bạn (stdio: Claude Code khởi động một tiến trình) và chạy từ xa qua mạng (http) [F4] [F5]
{{BLOCK:fig-mcp-flow}}
- Khi nào cần: dữ liệu nằm ngoài dự án (một thư mục khác, một dịch vụ); không cần nếu Claude đã đọc được file trong dự án
- Bài này chỉ dùng server stdio chạy local; làm MCP server của riêng bạn là việc của khóa 6 (sắp ra mắt)

## Thêm server và các phạm vi lưu
<!-- vai trò: giải thích -->
- `claude mcp add <tên> -- <lệnh server>`: thêm server stdio; dấu `--` tách cờ của Claude khỏi lệnh chạy server [F4]
- Ba phạm vi qua `--scope`: local (mặc định, riêng bạn trong dự án), project (ghi vào `.mcp.json`, chia sẻ qua git), user (mọi dự án của bạn) [F1]
{{BLOCK:table-scopes}}
- Server ở phạm vi project cần bạn duyệt lần đầu; ai clone repo cũng sẽ được hỏi [F2]
- Quản lý: `claude mcp list`, `claude mcp get <tên>`, `claude mcp remove <tên>`; trong phiên có `/mcp` [F3]
{{BLOCK:callout-list-starts-server}}

## An toàn: server là code chạy trên máy bạn
<!-- vai trò: lời khuyên -->
- Tài liệu cảnh báo: chỉ kết nối server bạn tin; server lấy nội dung bên ngoài có thể mở đường cho prompt injection (nội dung lạ chứa chỉ dẫn lừa Claude làm việc ngoài ý bạn) [F6]
{{BLOCK:callout-security-mcp}}
- Nguyên tắc ít quyền nhất: cho một thư mục thay vì cả ổ đĩa, và chỉ đọc nếu chỉ cần đọc [F9]
{{BLOCK:table-fs-tools}}
- Đừng viết khóa bí mật thẳng vào `.mcp.json` nếu file được commit; dùng biến môi trường `${TEN_BIEN}` [F5]

## Thử ngay: server filesystem chỉ đọc cho data/exports
<!-- vai trò: thử ngay -->
{{BLOCK:callout-node}}
{{BLOCK:lab-spec}}
{{BLOCK:cmd-mcp-add}}
{{BLOCK:terminal-mcp-json}}
- Kiểm tra: mở phiên Claude Code mới trong thư mục dự án, duyệt server khi được hỏi, gõ `/mcp` xem trạng thái
{{BLOCK:terminal-mcp-list}}
- Hỏi thử một việc đọc, rồi một việc ghi để thấy giới hạn chỉ đọc có tác dụng
{{BLOCK:prompt-mcp-try}}
{{BLOCK:terminal-mcp-write-denied}}
{{BLOCK:terminal-check-b09}}
{{BLOCK:callout-next}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
