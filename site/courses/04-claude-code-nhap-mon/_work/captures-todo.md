| ten | tag lab để checkout | cwd | lệnh |
|---|---|---|---|
| k4-b06-git-log | k4-b06-start | labs/pocket-ledger | `git log --stat -3` |
| k4-b06-check-fail | k4-b06-start | labs/pocket-ledger | `pnpm check k4-b06` (kỳ vọng: chưa đạt, 2 dòng ✗) |
| k4-b06-check-pass | k4-b06-solution | labs/pocket-ledger | `pnpm check k4-b06` |
| k4-b07-agent-run | k4-b07-solution | labs/pocket-ledger | `claude -p --model claude-sonnet-5-5 "Dùng subagent test-runner chạy toàn bộ test của dự án và tóm tắt: bao nhiêu test đạt, test nào hỏng." </dev/null` (ghi lệnh, model, ngày trong file capture; nếu -p không đủ quyền chạy pnpm thì chụp phiên tương tác) |
| k4-b07-check-pass | k4-b07-solution | labs/pocket-ledger | `pnpm check k4-b07` |
| k4-b08-skill-run | k4-b08-solution | labs/pocket-ledger | `claude -p --model claude-sonnet-5-5 "/bao-cao-thang <YYYY-MM>" </dev/null` (chọn tháng có trong dữ liệu mẫu; cần tên script báo cáo của lab) |
| k4-b08-check-pass | k4-b08-solution | labs/pocket-ledger | `pnpm check k4-b08` |
| k4-b09-mcp-json | k4-b09-solution | labs/pocket-ledger | `cat .mcp.json` (macOS) |
| k4-b09-mcp-list | k4-b09-solution | labs/pocket-ledger | `claude mcp list` (cần Node >= 24; lệnh này khởi động server; cần đã duyệt server dự án trước) |
| k4-b09-write-denied | k4-b09-solution | labs/pocket-ledger | `claude -p --model claude-sonnet-5-5 "Dùng MCP server filesystem tạo file ghi-chu.txt trong thư mục exports với nội dung thử." </dev/null` (nếu -p không nạp server `.mcp.json` chưa duyệt thì chụp phiên tương tác; ghi lại đúng phản hồi, kể cả khi Claude đề nghị cách khác) |
| k4-b09-check-pass | k4-b09-solution | labs/pocket-ledger | `pnpm check k4-b09` |
| k4-b10-hooks-view | k4-b10-solution | labs/pocket-ledger | phiên tương tác: `claude`, gõ `/hooks`, chụp màn hình (hook PostToolUse, matcher Edit|Write). Không dùng `claude -p` cho hook (xem facts bài 10 F17) |
| k4-b10-check-pass | k4-b10-solution | labs/pocket-ledger | `pnpm check k4-b10` |
| k4-b02-git-checkout | (vừa giải nén zip, chưa checkout; HEAD ở nhánh mặc định) | labs/pocket-ledger | `git checkout k4-b02-start` (kỳ vọng: Git in ghi chú "detached HEAD"; chụp đủ) |
| k4-b02-pnpm-install | k4-b02-start | labs/pocket-ledger | `pnpm install` (lần đầu, node_modules chưa có; che đường dẫn home) |
| k4-b02-pnpm-dev | k4-b02-start | labs/pocket-ledger | `pnpm dev` (lệnh chạy mãi: chụp khoảng 15 giây đầu rồi dừng bằng Ctrl+C; cần có dòng báo cổng 3000) |
| k4-b02-git-status | k4-b02-start | labs/pocket-ledger | `git status` (sau `pnpm install` và `pnpm dev`; cần kết quả "working tree clean". Nếu `pnpm dev` làm file nào được theo dõi bị đổi thì báo tác giả lab) |
| k4-b02-check | k4-b02-start | labs/pocket-ledger | `pnpm check k4-b02` (kỳ vọng: đạt, 4 kiểm tra tĩnh) |
| k4-b03-check-fail | k4-b03-start | labs/pocket-ledger | `pnpm check k4-b03` (kỳ vọng: chưa đạt, 34 test + 1 kiểm tra tĩnh ✗; thoát mã 1; output dài, giữ nguyên) |
| k4-b03-check-pass | k4-b03-solution | labs/pocket-ledger | `pnpm check k4-b03` (kỳ vọng: đạt, 35 test, 3 kiểm tra tĩnh) |
| k4-b03-git-log | k4-b03-solution | labs/pocket-ledger | `git log --oneline -5` |
| k4-b04-context | k4-b03-solution | labs/pocket-ledger | `claude -p --model claude-sonnet-5-5 --setting-sources "" "/context" \| head -16` (ghi lệnh, model, ngày trong file capture; chỉ lấy bảng "Estimated usage by category"; thêm `</dev/null` nếu cần) |
| k4-b05-check-fail | k4-b05-start | labs/pocket-ledger | `pnpm check k4-b05` (kỳ vọng: chưa đạt, 5 dòng ✗ "Chưa có CLAUDE.md") |
| k4-b05-check-pass | k4-b05-solution | labs/pocket-ledger | `pnpm check k4-b05` (kỳ vọng: đạt, "CLAUDE.md dài vừa phải (20–200 dòng) (45 dòng)") |

<!-- Bài 01-05 (khóa 4): màn hình tương tác KHÔNG chụp được bằng `pnpm capture`, bài chỉ mô tả bằng lời; nếu muốn có ảnh, chụp tay: hộp thoại xin quyền lệnh Bash (Manual), thanh trạng thái `⏸ manual mode on`, hộp duyệt kế hoạch của plan mode, lưới `/context` (phiên tương tác), menu `/rewind`, mục "Memory files" của `/context all`, hộp thoại tin cậy thư mục lần đầu. -->
