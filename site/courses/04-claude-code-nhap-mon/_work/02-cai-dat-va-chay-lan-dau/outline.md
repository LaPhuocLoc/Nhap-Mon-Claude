---
title: "Cài đặt và chạy lần đầu trên pocket-ledger"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", "file", "prompt", "tool". KHÔNG chép các bước cài Git/Node/pnpm/Claude Code, KHÔNG chép lệnh cài: chỉ trỏ tới hướng dẫn cài đặt chung (link trong block callout-setup-first). Lệnh nằm trong block, không viết lại trong văn. Mọi output terminal là block `::: terminal`, KHÔNG tự viết output. Nhắc lại ngắn (một câu) rằng chế độ mặc định có thể là auto và vì sao ở bài này đặt Manual (bài 01 đã giải thích, link ./01-claude-code-la-gi.md). Giải thích "pocket-ledger là gì" bằng 2-3 câu: sổ chi tiêu cá nhân bằng VND; khóa 4-5 thêm tính năng cùng Claude Code; dùng tiếp tới khóa 8 (khóa 5 và sau chưa phát hành thì ghi "(sắp ra mắt)", không link). Đừng kể lại nội dung của block ngay trước/sau block. Ở bước hỏi Claude, người học sẽ nhận câu trả lời khác ví dụ; ví dụ chỉ để minh họa dạng câu trả lời. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Có app pocket-ledger chạy trên máy ở tag `k4-b02-start`, mở được trang Tổng quan trong trình duyệt [F3] [F5]
- Chạy `claude` trong thư mục dự án ở chế độ Manual và hỏi Claude giải thích codebase mà không sửa file nào [F6] [F7]
- Tự kiểm lại một câu trả lời của Claude bằng cách mở file nó nhắc tới, và dùng `git status` để chắc không có file nào bị sửa [F6] [F12]
- Chạy `pnpm check k4-b02` và hiểu lệnh này chấm cái gì [F13] [F14]

## Chuẩn bị: bạn đã sẵn sàng chưa
<!-- vai trò: lời khuyên -->
- Điều kiện: đã làm xong hướng dẫn cài đặt (Git, Node.js 22 trở lên, pnpm, Claude Code, đăng nhập bằng gói Pro trở lên, không cần API key) [F1] [F2]
{{BLOCK:callout-setup-first}}
- Kiểm tra nhanh bằng bốn lệnh phiên bản; số phiên bản trên máy bạn có thể khác và không cần trùng ví dụ [F1]
{{BLOCK:check-versions}}
- Giới thiệu pocket-ledger trong 2-3 câu: app thật, không phải bài tập giả; từ bài 03 bạn thêm tính năng vào nó cùng Claude Code [F4]

## Thử ngay: tải pocket-ledger và chạy app
<!-- vai trò: thử ngay -->
- Tải `../downloads/pocket-ledger.zip` (link tương đối), giải nén vào thư mục thường (không phải thư mục đồng bộ) [F3] [F5]
{{BLOCK:os-unzip}}
{{BLOCK:callout-sync-folder}}
- Chuyển về điểm bắt đầu của bài bằng tag; Git báo "detached HEAD" là bình thường ở bài này [F5] [F12]
{{BLOCK:code-checkout}}
{{BLOCK:terminal-checkout}}
{{BLOCK:callout-detached}}
- Cài thư viện rồi chạy app; lần đầu cần mạng; app tự tạo cơ sở dữ liệu và nạp dữ liệu mẫu [F3]
{{BLOCK:code-install-dev}}
{{BLOCK:terminal-install}}
{{BLOCK:terminal-dev}}
- Mở http://localhost:3000, xem ba trang chạy được (Tổng quan, Khoản chi, Danh mục) và hai trang "Sắp có" (Thêm khoản chi, Ngân sách); nhờ người học tự nói trang nào chưa làm [F4]
{{BLOCK:callout-port}}

## Thử ngay: phiên Claude Code đầu tiên, chỉ hỏi và đọc
<!-- vai trò: thử ngay -->
- Mở cửa sổ terminal thứ hai, vào thư mục dự án; cửa sổ đầu để `pnpm dev` chạy [F3]
{{BLOCK:callout-two-terminals}}
- Khởi động ở chế độ Manual để thấy từng bước xin quyền; thanh trạng thái hiện `⏸ manual mode on` [F7]
{{BLOCK:code-start-claude}}
{{BLOCK:callout-trust}}
- Dán prompt giải thích codebase (chỉ đọc, không sửa) [F6] [F11]
{{BLOCK:prompt-explain}}
- Đọc câu trả lời, so với một ví dụ chạy thật (nói rõ là ví dụ của mình, không phải kỳ vọng) [F6]
{{BLOCK:real-explain}}
{{BLOCK:callout-verify-answer}}
- Hỏi tiếp ba câu để làm quen với việc hỏi về code thật; câu thứ ba hướng tới việc sẽ làm ở bài 03 [F4] [F11]
{{BLOCK:prompts-followup}}
- Kiểm tra Claude không sửa gì [F12]
{{BLOCK:terminal-git-status}}

## Khi Claude xin quyền, và cách thoát ra rồi quay lại
<!-- vai trò: giải thích -->
- Ý nghĩa ba lựa chọn trong hộp thoại xin quyền và phạm vi "đừng hỏi lại"; lệnh chỉ đọc không cần hỏi nên bài này ít gặp [F8]
{{BLOCK:callout-permission-prompt}}
- Thoát bằng `/exit` hoặc `Ctrl+D` hai lần; tiếp tục bằng `claude --continue`, chọn phiên cũ bằng `claude --resume` [F10]
{{BLOCK:callout-exit}}
- Dặn người học: để Claude hỏi trước khi sửa (Manual) ở bài 03; sau khi quen mới cân nhắc auto (nhắc link bài 01) [F7]

## Chấm bài: pnpm check k4-b02
<!-- vai trò: thử ngay -->
- Lệnh `pnpm check <stage>` chạy test và kiểm tra tĩnh của bài; không gọi AI, không cần mạng, chỉ chấm hành vi [F13]
{{BLOCK:code-check}}
{{BLOCK:terminal-check}}
- Bài này check xem app còn nguyên vẹn: có migration, đủ ba trang, TypeScript sạch, test dữ liệu của k4-start còn đạt; không có bước build, nên không cần mạng [F14]
{{BLOCK:callout-check-explain}}
- Nếu ✗: đọc gợi ý tiếng Việt; hai nguyên nhân hay gặp là chưa `pnpm install` hoặc sai tag [F13]

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
