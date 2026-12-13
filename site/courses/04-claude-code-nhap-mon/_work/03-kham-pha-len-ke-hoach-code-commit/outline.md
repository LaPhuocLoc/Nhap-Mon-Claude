---
title: "Khám phá, lên kế hoạch, code, commit: thêm form Thêm khoản chi"
minutes: 50
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", "file", "prompt", "tool", "diff". Đây là bài thực hành chính đầu tiên: người học làm thật trên pocket-ledger. Lệnh, prompt, checklist nằm trong block; văn xuôi chỉ dẫn dắt và giải thích VÌ SAO, đừng chép lại nội dung block. Mọi output terminal là block `::: terminal`. Hai ví dụ "Claude trả lời" (kế hoạch) là output chạy thật đã có trong block real-plan; nói rõ "kế hoạch của bạn sẽ khác". KHÔNG hứa Claude sẽ viết đúng ngay; nói người học sẽ lặp: check đỏ, dán lỗi, sửa. KHÔNG nêu thời gian Claude cần làm. Không dạy git: chỉ ba lệnh cần (switch, status/log/diff, commit qua Claude). Ba chế độ quyền đã giải thích ở bài 01: chỉ nhắc, link ./01-claude-code-la-gi.md. Bài 04 sẽ nói /rewind: ở đây chỉ nhắc "nếu đi sai hướng thì Esc, và bài sau học hoàn tác" (link ./04-quan-ly-context.md). Không viết rằng "docs gọi tên Explore-Plan-Code-Commit" (xem callout-workflow-note). -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Làm trọn một tính năng thật (form Thêm khoản chi, gõ số tiền `35k`, `1tr2`) theo bốn bước khám phá, lên kế hoạch, code, commit [F1] [F4]
- Dùng plan mode để đọc và chốt kế hoạch trước khi Claude sửa file [F2] [F3]
- Đọc diff có chủ đích bằng một checklist, phát hiện thay đổi không nên chấp nhận (nhất là sửa test cho qua) [F8]
- Hiểu `pnpm check k4-b03` chấm hành vi gì và tự làm cho nó từ đỏ sang xanh [F5] [F6] [F7]
- Nhờ Claude commit với lời nhắn rõ ràng và tự kiểm tra bằng git [F9]

## Bốn bước làm việc và chuẩn bị đề bài
<!-- vai trò: giải thích -->
- Bốn bước và việc bạn kiểm ở từng bước {{BLOCK:table-workflow}} [F1]
{{BLOCK:callout-workflow-note}}
- Vì sao không bảo Claude "làm form đi": không có kế hoạch thì bạn chỉ biết kết quả sau khi file đã đổi; lên kế hoạch trước rẻ hơn sửa sau [F2]
- Chuẩn bị: tạo branch riêng từ tag `k4-b03-start` (để commit không bị mất), cài thư viện, chạy check để thấy nó đỏ [F12]
{{BLOCK:code-start-b03}}
{{BLOCK:terminal-check-fail}}
{{BLOCK:callout-red-ok}}
- Đề bài nằm ở hai chỗ: chú thích trong `src/lib/expense-input.ts` và các test; test kiểm tra hành vi gì {{BLOCK:table-tests}} [F4] [F5] [F6]
- Mở `pnpm dev` ở một terminal, Claude Code ở terminal thứ hai (như bài 02); mở `/khoan-chi/moi` để thấy trang "Sắp có" [F4]

## Bước 1 và 2: khám phá rồi lên kế hoạch
<!-- vai trò: thử ngay -->
- Khám phá: ba prompt chỉ đọc; yêu cầu kèm đường dẫn file để bạn kiểm; Claude đọc nhiều lượt, mỗi lần mỗi khác [F1] [F13]
{{BLOCK:prompts-explore}}
- Vào plan mode (phím hoặc `/plan` hoặc cờ khởi động) rồi dán prompt kế hoạch [F2]
{{BLOCK:code-plan-mode}}
{{BLOCK:prompt-plan}}
- Ví dụ kế hoạch chạy thật; chỉ ra hai quyết định thiết kế Claude đã chọn sẵn và vì sao bạn phải đọc [F3]
{{BLOCK:real-plan}}
- Đọc kế hoạch bằng bốn câu hỏi {{BLOCK:checklist-plan}} [F3]
- Duyệt kế hoạch: ba hướng trong hộp chọn; chọn duyệt thủ công ở bài này {{BLOCK:callout-plan-approve}} [F2]

## Bước 3: code và duyệt từng thay đổi
<!-- vai trò: thử ngay -->
- Cho Claude làm theo kế hoạch, kèm chỉ dẫn chạy check sau mỗi bước lớn; khi check đỏ, dán dòng ✗ cho Claude sửa; vòng lặp này là vòng lặp agent của bài 01 (thu thập, hành động, kiểm chứng) [F5] [F7]
{{BLOCK:prompts-code}}
{{BLOCK:callout-manual-approve}}
- Đọc diff có chủ đích: checklist sáu câu; nhấn mạnh quy tắc "không sửa test để cho qua" và quy tắc tiền, tiếng Việt, `force-dynamic` lấy từ AGENTS.md của dự án [F8] [F13]
{{BLOCK:checklist-diff}}
- Tự thử trên trình duyệt: những giá trị nên thử và kết quả mong đợi (khớp hành vi test) [F5]
{{BLOCK:try-browser}}
- Khi `pnpm check k4-b03` xanh {{BLOCK:terminal-check-pass}} [F7]
- Nếu Claude đi sai hướng: `Esc` để dừng; bài 04 dạy hoàn tác bằng `/rewind` [F11]

## Bước 4: commit
<!-- vai trò: thử ngay -->
- Vì sao commit ngay khi xong: một điểm quay lại; commit nhỏ, một việc [F9]
{{BLOCK:callout-git-identity}}
- Nhờ Claude commit với phạm vi rõ ràng, rồi tự kiểm tra [F9]
{{BLOCK:prompt-commit}}
{{BLOCK:terminal-git-log}}
{{BLOCK:callout-attribution}}
- Việc kiểm cuối: `git show` xem nội dung commit; nếu thấy file lạ, nhờ Claude sửa commit hoặc tự làm; không dạy sâu git [F9] [F10]
- Việc tiếp theo: nếu muốn đối chiếu, `git diff k4-b03-start k4-b03-solution`; bài 04 sẽ học cách giữ context gọn khi làm việc dài [F12]

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
