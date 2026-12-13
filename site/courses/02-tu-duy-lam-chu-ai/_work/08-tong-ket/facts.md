# facts.md — 08-tong-ket

Ngày tra / chạy: 2026-12-13. Output "Claude" (E1) chạy bằng `claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --strict-mcp-config --system-prompt "Bạn là Claude, trợ lý trò chuyện bằng tiếng Việt. Trả lời gọn." "<prompt>"`, thư mục tạm mới.

[F1] AI Fluency (4D): Delegation, Description, Discernment, Diligence. Dakan (Ringling College of Art and Design) và Feller (University College Cork) phát triển 2023–2024; Anthropic hợp tác làm khóa học. Mô tả các năng lực theo mục tiêu khóa: Delegation = quyết định chiến lược giao gì cho AI; Description = giao tiếp rõ với AI về sản phẩm, quy trình, hiệu suất; Discernment = đánh giá có phê phán output, quy trình, hành vi của AI và tinh chỉnh; Diligence = chịu trách nhiệm về công việc có AI hỗ trợ qua tạo ra, minh bạch, đưa ra dùng. Giấy phép: tài liệu và video của khóa AI Fluency phát hành theo CC BY-NC-SA 4.0 (Dakan, Feller, Anthropic 2025); không nói chung cho mọi tài liệu của khung (Practical Summary ở Ringling ghi CC BY-NC-ND 4.0). Khóa "AI Fluency: Framework & Foundations": 14 bài, khoảng 4 giờ, có bài "The Description-Discernment loop". Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations . Tra 2026-12-13. Tên tiếng Việt của bốn năng lực (Delegation, Description, Discernment, Diligence) là cách dịch của khóa (quyết định của điều phối).
[F2] Tổng hợp các lần chạy thật của bài 05–07 (không khái quát): xem facts của bài 05 [F4–F8], bài 06 [F7–F10], bài 07 [F12–F13]. Số liệu dùng trong callout-nhin-lai-lan-chay: chia hóa đơn VND đúng 3/3, chia cho 0 người trả [] 3/3; server: 50 request đủ 50 bản ghi, id khác nhau 11/11/14 (3 lần), file hỏng: 2/3 lần xóa dữ liệu cũ; hàm tháng: cộng lương 3/3, múi giờ lệch (kiểm trên L3_1); ô nhập: "1,5"/"1.5" hợp lệ ở 2/3 lần; log: che email 3/3, in nguyên note 3/3; UI: ba trạng thái 3/3, tổng "0 ₫" khi lỗi 3/3 (đọc code), 4 label không for 3/3. Bản sửa: mỗi bản một lần chạy.
[F3] Lộ trình 9 khóa và gói dịch vụ: theo brief (khóa 1–3 chỉ cần claude.ai, Free học được; từ khóa 4 cần Pro trở lên với tài khoản cá nhân; Claude Code cũng dùng được với Team, Enterprise hoặc Console/API theo code.claude.com/docs/en/setup). Khóa 3 "Hệ sinh thái Claude và chọn model" (sắp ra mắt), không đặt link. Không hứa chứng chỉ.
[F4] Chạy thật E1 (kế hoạch 4D cho tính năng xuất CSV). Prompt:
```text
Mình muốn thêm tính năng "xuất báo cáo chi tiêu tháng ra file CSV" cho app chi tiêu cá nhân bằng VND mà mình đang làm với sự giúp đỡ của AI. Hãy lập cho mình một kế hoạch ngắn (tối đa 14 dòng) theo bốn câu hỏi:
1. Giao việc: phần nào mình có thể giao cho AI, phần nào mình nên tự quyết?
2. Mô tả: mình cần nói rõ những gì trong prompt để AI làm đúng?
3. Thẩm định: mình sẽ kiểm kết quả bằng cách nào (nêu ít nhất ba ca thử cụ thể, kể cả ca tiếng Việt có dấu và số tiền VND)?
4. Chịu trách nhiệm: trước khi cho người khác dùng, mình cần xem lại điều gì?
```
Output nguyên văn:
```text
**Kế hoạch xuất CSV chi tiêu tháng (≤14 dòng)**

**1. Giao việc**
- Giao AI: viết hàm xuất CSV, gom nhóm theo danh mục, định dạng ngày, viết test, làm nút/menu xuất.
- Mình tự quyết: cột nào có trong file, dùng mã hóa nào (UTF-8 có BOM để Excel đọc đúng tiếng Việt), dấu phân cách (`,` hay `;`), số tiền ghi thô (`45000`) hay có dấu chấm, lưu file ở đâu.

**2. Mô tả (nội dung prompt)**
- Bối cảnh: ngôn ngữ/framework, cấu trúc dữ liệu giao dịch hiện có (ngày, danh mục, ghi chú, số tiền VND là số nguyên).
- Yêu cầu: các cột và thứ tự, định dạng ngày `dd/MM/yyyy`, UTF-8 BOM, escape dấu phẩy/ngoặc kép/xuống dòng trong ghi chú, dòng tổng cuối file.
- Ràng buộc: không dùng số thực cho tiền, không sửa code khác, tháng không có giao dịch thì vẫn xuất file có tiêu đề.

**3. Thẩm định (ca thử)**
- Ca tiếng Việt: ghi chú "Cà phê sữa đá – quán Bà Năm" → mở bằng Excel/Google Sheets, không lỗi font.
- Ca tiền: 1.250.000 ₫ và 500 ₫ → file ghi đúng `1250000`, `500`; tổng khớp với màn hình app.
- Ca đặc biệt: ghi chú có dấu phẩy và ngoặc kép (`Mua "sách", bút`) → không vỡ cột; tháng trống → chỉ có dòng tiêu đề; giao dịch ngày 01 và 31 → vào đúng tháng.

**4. Chịu trách nhiệm**
- Tự đọc lại code AI viết, chạy test, đối chiếu tổng với dữ liệu thật.
- Kiểm tra quyền riêng tư (file chứa dữ liệu tài chính, nơi lưu/chia sẻ), chống CSV injection (ghi chú bắt đầu bằng `=`, `+`, `-`, `@`), và thử trên cả Excel lẫn điện thoại trước khi đưa người khác dùng.
```
Output chỉ minh họa cách hỏi; bài không dùng các khẳng định kỹ thuật trong đó (như CSV injection, BOM) làm dữ kiện. Đó là output minh họa của model, chưa được kiểm bằng nguồn ngoài.

## Đã bỏ
- "Nhận chứng chỉ hoàn thành" và "bài kiểm tra ngắn để nhận chứng chỉ" của bài cũ; "phần tài liệu tham khảo/blueprint" không tồn tại.
- Bảng "AI mạnh ở giữa, yếu ở hai đầu" (sáu năng lực builder) và lời khuyên "gạt bỏ (veto) tính năng": khái quát không nguồn; chỉ giữ ý "bạn quyết định có phát hành không" ở mức lời khuyên.
- Gợi ý nghiên cứu an toàn AI (Interpretability, Alignment, Societal Impacts, Frontier Red Team): không cần cho bài tổng kết, không có nguồn đã tra.
