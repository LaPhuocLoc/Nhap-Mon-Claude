---
title: "Claude Code nhập môn"
description: "Cài Claude Code và dựng tiếp Pocket Ledger, app quản lý chi tiêu cá nhân bằng VND: viết tính năng, quản lý context, review code, rồi làm quen subagent, skill, MCP và hook."
order: 4
prerequisites:
  - 01-ban-chat-va-gioi-han-cua-ai
  - 02-tu-duy-lam-chu-ai
  - 03-he-sinh-thai-va-chon-model
---
Khóa này dành cho người đi làm đã học ba khóa đầu, muốn dùng Claude Code, tức là Claude chạy ngay trong terminal và làm việc trực tiếp trên code của bạn, thay vì chỉ trò chuyện trên claude.ai. Bạn chỉ cần biết dùng máy tính và chịu gõ lệnh trong terminal; mọi lệnh đều có hướng dẫn cho macOS và Windows, bạn không cần là lập trình viên chuyên nghiệp.

Xuyên suốt khóa, bạn dựng tiếp Pocket Ledger: sổ chi tiêu cá nhân bằng tiền Việt (Next.js, TypeScript, SQLite), chạy hoàn toàn trên máy bạn, không có đăng nhập hay thanh toán. Mỗi bài kết thúc bằng một bài tập ở một "stage" của app, và bạn tự chấm bằng lệnh `pnpm check` (lệnh này chạy test trên máy bạn, không gọi AI và không cần mạng). Bạn sẽ thêm tính năng cùng Claude Code, giữ context gọn, review và sửa lỗi có test, rồi làm quen bốn cách mở rộng: subagent, skill, MCP và hook. Mỗi cách chỉ ở mức nhập môn, phần đi sâu nằm ở các khóa sau trong lộ trình.

Claude Code cần gói trả phí Pro trở lên (khóa này không cần API key). Trước khi bắt đầu, làm theo [hướng dẫn cài đặt](../../guides/cai-dat.md) và tải app thực hành tại [downloads/pocket-ledger.zip](downloads/pocket-ledger.zip). Thông tin về lệnh và tính năng của Claude Code trong khóa dựa trên tài liệu chính thức tra ngày 13/12/2026; giao diện và tên lệnh có thể đổi theo phiên bản. Đây là khóa 4 trong 9 khóa của lộ trình "Làm chủ Claude thực chiến".
