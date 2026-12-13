---
title: "CLAUDE.md: dạy Claude về dự án của bạn"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", "file", "prompt", "tool". Đây là bài thực hành thứ hai trên pocket-ledger. Đường dẫn trong bài PHẢI đúng như block (`./CLAUDE.md`, `~/.claude/CLAUDE.md`, `./CLAUDE.local.md`); tuyệt đối không viết `.CLAUDE.md` hay `~/.CLAUDE.md` ngoài chỗ callout cảnh báo. Mọi ví dụ "Claude trả lời / Claude viết" là output chạy thật đã có trong block real-init: nói rõ "lần chạy này", "file của bạn sẽ khác", không nói "Claude luôn tạo ra...". Không nêu tỷ lệ Claude tuân thủ. Hook (cách chặn cứng) học ở bài 10: chỉ nhắc và link ./10-hooks-nhap-mon.md, không dạy ở đây. Bài 04 (quản lý context) vừa dạy `/context`: ở đây dùng `/context all` để xác nhận CLAUDE.md đã nạp, link ./04-quan-ly-context.md. Không dùng output `claude -p` để "chứng minh" CLAUDE.md đã nạp (xem F15). Phần AGENTS.md: giải thích bằng bảng, đừng nói "Claude Code mặc định đọc AGENTS.md" mà không kèm điều kiện "khi không có CLAUDE.md". Đừng kể lại nội dung block ngay trước/sau block. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nói đúng CLAUDE.md nằm ở đâu: cấp dự án, cấp cá nhân, cấp cá nhân trong dự án [F1]
- Phân biệt điều đáng viết vào CLAUDE.md và điều Claude tự đọc được từ code, bằng hai câu hỏi [F4]
- Tạo CLAUDE.md bằng `/init`, rồi cắt tỉa và bổ sung điều chỉ bạn biết [F6] [F7]
- Hiểu quan hệ giữa `CLAUDE.md` và `AGENTS.md` và dùng `@AGENTS.md` để nối hai file [F8] [F10]
- Xác nhận Claude đã nạp file của bạn bằng `/context all`, và hiểu `pnpm check k4-b05` chấm gì [F6] [F13]

## CLAUDE.md là gì và nằm ở đâu
<!-- vai trò: giải thích -->
- Là file markdown Claude đọc ở đầu mỗi phiên; mỗi phiên mới bắt đầu trống, nên đây là cách "dạy" Claude những điều bạn không muốn nhắc lại (nối với bài 04) [F1] [F3]
- Bốn vị trí và ai thấy {{BLOCK:table-scopes}} [F1]
{{BLOCK:callout-wrong-paths}}
- Các file được nối lại, không ghi đè; file thư mục con nạp khi Claude làm việc ở đó [F1]
- Claude coi nó là context, không phải luật: câu cụ thể và ngắn thì được tuân thủ nhất quán hơn; việc tuyệt đối cấm thì cần hook {{BLOCK:callout-not-enforced}} [F3]
- Nói thoáng: Claude còn tự ghi chú riêng (auto memory) và bạn xem được bằng `/memory` {{BLOCK:table-memory-vs-claude-md}} [F11]

## Nên viết gì, không nên viết gì
<!-- vai trò: lời khuyên -->
- Viết những gì Claude không tự đọc được từ repo; nếu đọc code là thấy thì không cần viết (docs đã bỏ lời khuyên "mô tả kiến trúc trong CLAUDE.md") [F4]
{{BLOCK:table-what-to-write}}
- Phép thử hai câu hỏi {{BLOCK:checklist-two-questions}} [F4]
- Ngắn, có tiêu đề, cụ thể; dưới 200 dòng; tránh chỉ dẫn mâu thuẫn; `<!-- ghi chú -->` không tốn context [F5]
- Khi nào thêm một dòng: lần hai Claude mắc cùng lỗi, hoặc code review bắt được điều Claude nên biết [F4]
- Một câu về `.claude/rules/` cho phần dự án riêng, khi file quá dài [F12]

## AGENTS.md và dòng @ nhập file
<!-- vai trò: giải thích -->
- pocket-ledger đã có `AGENTS.md`; giải thích AGENTS.md là file hướng dẫn dùng chung cho nhiều công cụ AI {{BLOCK:callout-has-agents-md}} [F9]
- Ba trường hợp {{BLOCK:table-agents-md}} [F8]
- Cách nối: để `CLAUDE.md` bắt đầu bằng `@AGENTS.md` rồi thêm phần riêng cho Claude {{BLOCK:code-agents-import}} [F8]
{{BLOCK:callout-import-syntax}}
- Lưu ý: thêm `CLAUDE.local.md` cũng làm Claude thôi đọc AGENTS.md; muốn giữ cả hai cần dòng `@AGENTS.md` hoặc đổi "Project instructions" trong `/config` (một câu, không đi sâu) [F8]

## Thử ngay: /init, cắt tỉa, kiểm tra và dùng thử
<!-- vai trò: thử ngay -->
- Chuẩn bị: branch từ tag, check đỏ {{BLOCK:code-start-b05}} {{BLOCK:terminal-check-fail-b05}} [F13]
- Mở `claude` (Manual), gõ `/init`; lệnh này đọc dự án rồi viết `CLAUDE.md` {{BLOCK:code-init}} [F6]
- Ví dụ `/init` chạy thật (nói rõ là một lần chạy) {{BLOCK:real-init}} [F7]
{{BLOCK:callout-init-notes}}
- Cắt tỉa và bổ sung {{BLOCK:checklist-trim-init}} [F4] [F5]
- Chạy lại check; nói rõ nó chấm gì và chỉ là mức sàn {{BLOCK:terminal-check-pass-b05}} {{BLOCK:callout-check-floor}} [F13]
- Dùng thử trong phiên mới: thoát, mở lại, `/context all` tìm "Memory files", rồi hỏi một câu phụ thuộc quy ước vừa viết {{BLOCK:callout-verify-loaded}} {{BLOCK:prompt-verify-rule}} [F6]
- So với một bản tham khảo SAU khi tự làm: trích từ lời giải của lab (`git show k4-b05-solution:CLAUDE.md` để xem đủ) {{BLOCK:code-reference-solution}} [F14]
- Commit `CLAUDE.md` vào branch (nhắc lại bài 03); ghi chú: file này chia sẻ cho cả nhóm, còn sở thích riêng bỏ vào `CLAUDE.local.md` hoặc `~/.claude/CLAUDE.md` [F1]

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
