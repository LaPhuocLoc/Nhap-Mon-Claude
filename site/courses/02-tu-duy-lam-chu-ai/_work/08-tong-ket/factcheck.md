# factcheck — 08-tong-ket

Kiểm ngày 2026-12-13. Không kiểm lại output `claude -p` (E1); kiểm cách nói tổng hợp các lần chạy.

| Fact | Verdict | Evidence | Suggested correction |
|---|---|---|---|
| 4D do Dakan (Ringling) và Feller (UCC) phát triển 2023 đến 2024; Anthropic hợp tác làm khóa tiếng Anh | ĐÚNG | https://aifluencyframework.org/ ; tài liệu khóa Anthropic (qua tìm kiếm) "2023-2024" | Giữ. |
| Khóa "AI Fluency: Framework & Foundations" có 14 bài, khoảng 4 giờ | ĐÚNG | https://academy.claude.com/courses/ai-fluency-framework-foundations : "14 lessons, about four hours" | Giữ (có "theo trang khóa học"). Một số trang bên thứ ba ghi 10 hoặc 12 bài; giữ ghi nguồn là trang khóa. |
| Bản quyền khóa CC BY-NC-SA 4.0 (Dakan, Feller, Anthropic 2025) (facts F1; bài không nêu giấy phép) | ĐÚNG | academy page: "Released under the CC BY-NC-SA 4.0 license" | Nếu thêm, chỉ nói cho "tài liệu và video của khóa", vì Practical Summary ở Ringling là BY-NC-ND 4.0. |
| Bốn năng lực: Delegation = quyết định giao gì, Description = giao tiếp rõ về sản phẩm/quy trình/hiệu suất, Discernment = đánh giá có phê phán output, quy trình, hành vi, Diligence = chịu trách nhiệm (tạo ra, minh bạch, đưa ra dùng) | ĐÚNG | academy page và Ringling (xem 02) | Giữ. |
| Vòng lặp Mô tả - Thẩm định | ĐÚNG | academy page: "Description-Discernment loop" | Giữ; hình vẽ của khóa. |
| Tên tiếng Việt là cách dịch của khóa | ĐÚNG | Đã ghi trong callout-nguon-4d | Giữ. |
| Tổng hợp các lần chạy 05 đến 07 (3/3, 2/3, 11/11/14 id, v.v.) đã gắn "mỗi tình huống 1 đến 3 lần, không phải tỷ lệ chung" | ĐÚNG | Cách nói của callout-nhin-lai-lan-chay | Giữ. Ghi chú: câu "Ở các bản sửa của bài ... các điểm đã nêu đều được xử lý" là kết quả một lần chạy mỗi bản; nên thêm "trong một lần chạy mỗi bản" cho khớp 05 (bài 05 đã tự nói "chưa thể nói bản sửa luôn đúng"). |
| Câu kết "Bài học không phải 'model hay sai' hay 'model hay đúng'" | ĐÚNG | Là kết luận sư phạm, không phải khẳng định dữ kiện | Giữ. |
| "Khóa 1 đến 3 chỉ cần claude.ai, Free học được; từ khóa 4 cần gói Pro trở lên" | CẦN SỬA CÁCH NÓI | https://code.claude.com/docs/en/setup : Claude Code cần "Pro, Max, Ultra, Team, Enterprise, or Console account"; Free không có Claude Code | Đúng với người dùng cá nhân; nếu muốn chặt, thêm "hoặc tài khoản Console/Team/Enterprise". Phần "khóa 3 chỉ cần claude.ai" là dữ kiện nội bộ lộ trình, không kiểm bằng nguồn ngoài. |
| Khóa 3 "Hệ sinh thái Claude và chọn model" "sắp ra mắt", không hứa chứng chỉ | KHÔNG RÕ | Dữ kiện nội bộ (BRIEF.md) | Không kiểm bằng nguồn ngoài. Lưu ý: khóa Anthropic Academy gốc có badge/quiz; bài chỉ nói khóa này không có chứng chỉ, không nói về khóa gốc: đúng. |
| Checklist "xin đồng ý", "khóa không nằm trong code" trong q3 (tham chiếu bài 07) | ĐÚNG | Xem factcheck 07: Điều 6 NĐ 356 và hướng dẫn khóa API của Anthropic | Giữ. |
| Output E1 (CSV): UTF-8 BOM cho Excel, CSV injection với ghi chú bắt đầu bằng `=`, `+`, `-`, `@` | KHÔNG RÕ | Đây là output Claude, bài đã tuyên bố "không dùng các khẳng định kỹ thuật làm dữ kiện" (facts) | Đúng thông lệ kỹ thuật thường thấy (OWASP nêu CSV injection), nhưng khối `run-ke-hoach-4d` hiện in output nguyên văn; giữ nhãn "output thật, chỉ minh họa cách hỏi". |
