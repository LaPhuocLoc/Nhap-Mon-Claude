---
title: "Hooks: tự động chạy lệnh mỗi khi Claude sửa file"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file", "prompt", "tool". Nhập môn; hook nâng cao (chặn lệnh nguy hiểm bằng PreToolUse, hook prompt/agent, hook HTTP, đưa lỗi về cho Claude) ở khóa 5 "Claude Code thực chiến" (sắp ra mắt). Bài KHÔNG dạy script chặn lệnh (bản cũ có lỗi). Bài KHÔNG dùng `jq`, `&&`, `$(...)`, vì phải chạy được trên Windows [F7] [F8] [F14]. Mọi output hook là từ capture, không tự viết [F17]. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nói được hook khác gì lời dặn trong CLAUDE.md [F1] [F16]
- Đọc được cấu trúc `hooks` trong `.claude/settings.json`: sự kiện, matcher, handler [F2] [F5] [F6]
- Viết một hook `PostToolUse` chạy `pnpm lint` sau mỗi lần Claude sửa hoặc tạo file, và chạy được cả trên Windows [F7] [F8]
- Kiểm tra bằng `/hooks` và `pnpm check k4-b10` [F12]

## Hook là gì: chắc chắn chạy, không phụ thuộc Claude nhớ
<!-- vai trò: giải thích -->
- Hook: lệnh shell Claude Code tự chạy ở một thời điểm cố định trong vòng đời (trước hoặc sau một tool, khi Claude xong lượt, khi gửi prompt…) [F1] [F4]
- Khác CLAUDE.md: dặn "luôn chạy lint" trong CLAUDE.md là một lời đề nghị Claude có thể quên; hook chạy mỗi lần điều kiện xảy ra [F1] [F16]
{{BLOCK:fig-hook-flow}}
- Vài sự kiện hay gặp: `PreToolUse` (trước khi tool chạy), `PostToolUse` (sau khi tool chạy xong), `Stop`, `Notification`; còn nhiều sự kiện khác trong tài liệu [F4]
- Hạn chế quan trọng: hook `PostToolUse` chạy sau khi file đã được sửa, nên không hoàn tác được [F10]

## Cấu hình hook trong settings.json
<!-- vai trò: giải thích -->
- Hook nằm trong file settings: `.claude/settings.json` (của dự án, commit được), `.claude/settings.local.json` (riêng bạn), `~/.claude/settings.json` (mọi dự án); các tầng gộp lại với nhau [F3]
- Ba tầng lồng nhau: tên sự kiện, nhóm matcher, danh sách handler [F2]
{{BLOCK:code-hook-schema}}
- Matcher của PostToolUse so với tên tool: `Edit|Write` nghĩa là "khi dùng Edit hoặc Write"; để trống thì khớp mọi tool [F5]
{{BLOCK:table-hook-fields}}
- `/hooks` mở danh sách hook đang có (chỉ đọc) để bạn kiểm tra nguồn của từng hook [F12]
- Sửa file settings thường được nhận ngay; nếu không, khởi động lại phiên [F13]

## Hook nhận gì và trả gì
<!-- vai trò: giải thích -->
- Hook nhận thông tin sự kiện dạng JSON qua stdin (tên tool, đường dẫn file…); hook đơn giản như `pnpm lint` không cần đọc nó [F9]
- Mã thoát: 0 là ổn; 2 là chặn và gửi stderr cho Claude (với sự kiện chặn được); mã khác là lỗi không chặn, hiện thông báo "hook failed" [F10]
{{BLOCK:table-exit-codes}}
- Trong bài này `pnpm lint` thất bại (lint đỏ) sẽ là lỗi không chặn: bạn thấy thông báo; đưa chi tiết lỗi lint ngược lại cho Claude tự sửa cần thêm một script nhỏ, để ở khóa 5 (sắp ra mắt) [F10]
{{BLOCK:callout-security-hooks}}

## Viết hook chạy được trên cả macOS và Windows
<!-- vai trò: lời khuyên -->
- Mặc định hook chạy bằng bash (Git Bash trên Windows); nếu máy Windows không có Git Bash thì dùng PowerShell [F7]
- Quy tắc cho lệnh dùng chung hai nơi: một lệnh đơn như `pnpm lint`; tránh `jq`, `$(...)`, `&&`, `||`, dấu nháy đơn lồng nhau, đường dẫn kiểu `/` hoặc `\` cố định [F7] [F9] [F14]
- Không dùng dạng `command: "pnpm"` kèm `args` trên Windows: dạng này không gọi được file `.cmd` mà pnpm thường là [F8]
{{BLOCK:table-cross-platform}}
- Windows không có Git Bash: hook dạng shell mà thất bại có thể chặn luôn thao tác; cài Git for Windows (lab đã yêu cầu Git) để có Git Bash [F11]
{{BLOCK:callout-cwd}}

## Thử ngay: hook lint cho Pocket Ledger
<!-- vai trò: thử ngay -->
{{BLOCK:lab-spec}}
{{BLOCK:prompt-create-hook}}
{{BLOCK:code-hook-answer-shape}}
- Kiểm tra: gõ `/hooks` xem hook; bảo Claude sửa một file nhỏ (prompt dưới) và quan sát dòng trạng thái khi hook chạy
{{BLOCK:prompt-try-hook}}
{{BLOCK:terminal-hooks-view}}
{{BLOCK:terminal-check-b10}}
- Tự đánh giá: hook lint làm mỗi lần sửa chậm đi bao nhiêu trong dự án này, và bạn thấy có đáng không? Khi nào bạn nên đổi sang chạy lint ở sự kiện `Stop`?
{{BLOCK:callout-next}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
