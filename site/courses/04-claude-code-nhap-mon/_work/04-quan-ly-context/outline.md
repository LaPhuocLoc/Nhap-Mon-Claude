---
title: "Quản lý context: /context, /compact, /clear, /rewind"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", "file", "prompt", "tool". Người học đã học khóa 1 bài 06 (context window, chat dài): KHÔNG giải thích lại từ đầu, chỉ nhắc một đoạn và link ../../01-ban-chat-va-gioi-han-cua-ai/lessons/06-bo-nho-lam-viec.md; bài này nói riêng cho Claude Code. KHÔNG viết con số token cụ thể cho thứ gì ngoài những con số có trong facts (400.000, 1 triệu); không dùng con số trong ví dụ mô phỏng của docs. KHÔNG mô tả màu hay hình dạng lưới `/context` (chưa chụp); nói bằng lời "một lưới màu cho biết phần nào của context bị chiếm". Bài này không có stage và không có `pnpm check`. Bài 05 (CLAUDE.md) là bài kế tiếp: link ./05-claude-md.md. Đừng kể lại nội dung của block ngay trước/sau block. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nói được những gì đang nằm trong context của một phiên Claude Code, và cái gì vào trước khi bạn gõ gì [F1] [F2]
- Đọc kết quả `/context` và chỉ ra mục nào đang chiếm nhiều [F5]
- Chọn đúng giữa `/compact` và `/clear` theo tình huống, kèm hướng cho bản tóm tắt [F4] [F6] [F9]
- Dùng `/rewind` (hoặc `Esc` hai lần) hoàn tác file Claude sửa, và biết khi nào nó không cứu được bạn [F10] [F11]
- Biết vì sao quy tắc lâu dài phải đặt vào CLAUDE.md thay vì dặn trong chat [F7]

## Context của Claude Code chứa gì
<!-- vai trò: giải thích -->
- Nhắc lại khóa 1 bài 06 trong một đoạn ngắn: context window là mọi thứ Claude nhìn thấy khi viết câu trả lời; link về bài đó [F1]
- Với Claude Code, context không chỉ là cuộc trò chuyện: còn có file Claude đọc, output lệnh, CLAUDE.md, mô tả skill... {{BLOCK:table-context-contents}} [F1] [F2]
- Mỗi phiên mới bắt đầu trống; phiên không nhớ phiên trước, trừ phần qua CLAUDE.md và auto memory [F3]
- Mỗi file đọc, mỗi output lệnh đều thêm vào context; docs nhắc cả trường hợp một file hay output quá lớn làm context đầy lại ngay sau mỗi lần compact, khi đó Claude Code dừng tự compact và báo lỗi [F2] [F6]

## Nhìn context bằng /context
<!-- vai trò: giải thích -->
- `/context` hiện mức dùng theo mục, kèm gợi ý nếu có mục nặng; trong phiên tương tác là lưới màu, trong `-p` là bảng chữ [F4] [F5]
{{BLOCK:terminal-context}}
- Đọc từng mục (diễn giải theo tên mục) {{BLOCK:table-context-categories}} [F5]
- Mục "Messages" là mục bạn kiểm soát được nhiều nhất: nó lớn lên theo cuộc trò chuyện; các mục còn lại phần lớn do cấu hình quyết định [F5]
- `/context all` cho danh sách từng mục; dùng nó để xác nhận CLAUDE.md đã nạp (mục "Memory files"), sẽ dùng ở bài 05 [F4]

## Bốn lệnh giữ context gọn
<!-- vai trò: giải thích -->
- Bảng tình huống và lệnh {{BLOCK:table-commands}} [F4]
- `/compact` và `/clear` khác nhau thế nào; tiêu chí chọn bằng một câu hỏi {{BLOCK:callout-compact-vs-clear}} [F4] [F9]
- Cái gì sống sót qua compact {{BLOCK:table-survive}} [F7]
{{BLOCK:callout-rule-in-claude-md}}
- Claude tự compact khi gần đầy, nên bạn ít khi chạm giới hạn; lý do chính để dọn là chất lượng và chi phí {{BLOCK:callout-auto-compact}} [F8] [F9]
- Mẹo của docs: sửa sai hai lần mà vẫn sai thì `/clear` rồi viết prompt tốt hơn, đừng sửa lần ba; `/btw` cho câu hỏi bên lề; subagent có context riêng (nói thoáng, bài 07 dạy) [F9] [F4] [F12]

## Hoàn tác bằng /rewind và giới hạn của nó
<!-- vai trò: giải thích -->
- Cách mở menu: `/rewind` hoặc `Esc` hai lần khi ô nhập trống; menu liệt kê các prompt đã gửi [F10]
- Các hành động trong menu: khôi phục code và hội thoại; chỉ hội thoại; chỉ code; tóm tắt từ mốc này; tóm tắt tới mốc này; thôi; prompt gốc được đưa lại vào ô nhập để gửi lại hoặc sửa [F10]
- `/clear` không mất hẳn: cuộc trò chuyện cũ vẫn mở lại được bằng `/resume` vì phiên lưu cục bộ [F4] [F13]
{{BLOCK:callout-rewind-limit}}
- Quy tắc ngón tay cái: hoàn tác file Claude sửa bằng `/rewind`, hoàn tác mọi thứ khác bằng git; commit trước khi thử việc táo bạo [F11] [F9]

## Thử ngay: đo, compact, rewind và clear trên pocket-ledger
<!-- vai trò: thử ngay -->
- Chuẩn bị: branch từ tag có app chạy được, mở Claude Code ở Manual {{BLOCK:code-start-b04}}
- Bước 1: gõ `/context`, ghi lại số của "Messages" và "Free space" (chỉ để so)
- Bước 2: cho Claude đọc hai file, rồi `/context` lần nữa và so "Messages" {{BLOCK:prompt-read}}
- Bước 3: compact có hướng, rồi `/context` nữa; hỏi một câu để xem Claude còn nhớ nội dung {{BLOCK:prompt-compact}} {{BLOCK:prompt-after-compact}}
- Bước 4: rewind. Nhờ Claude sửa một dòng nhỏ, duyệt, thấy `git diff` có thay đổi; mở `/rewind`, chọn prompt đó, chọn khôi phục code; rồi kiểm tra git {{BLOCK:prompt-edit-rewind}} {{BLOCK:code-git-status-short}}
- Bước 5: `/clear`, hỏi một câu về cuộc trò chuyện trước để thấy Claude không còn nhớ; sau đó `/resume` để mở lại cuộc cũ {{BLOCK:prompt-after-clear}}
- Gợi ý người viết: đây là thử ngay tự làm, không có output mẫu; người học tự so số của mình; không hứa số liệu cụ thể

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
