# factcheck — 06-tham-dinh-trai-nghiem

Kiểm ngày 2026-12-13. Bỏ qua output `claude -p`. Tính lại các tỷ lệ tương phản bằng công thức WCAG (script trong scratchpad).

| Fact | Verdict | Evidence | Suggested correction |
|---|---|---|---|
| WCAG 2.1 SC 1.4.3 (AA): chữ thường tối thiểu 4,5:1; chữ lớn 3:1; không làm tròn (4,499 không đạt) | ĐÚNG | https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html : "at least 4.5:1"; "at least 18 point or 14 point bold"; "4.499:1 does not meet" | Giữ. |
| "Chữ lớn: từ 18pt, hoặc 14pt nếu in đậm; khoảng 24px hoặc 18,5px" | CẦN SỬA CÁCH NÓI | 18pt = 24px (đúng); 14pt = 18,67px (96dpi) | Sửa "18,5px" thành "khoảng 18,7px" (18,67). |
| Tiêu đề callout "WCAG 2.1, mức AA", gồm 1.4.1 và 1.3.1 | CẦN SỬA CÁCH NÓI | https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html : "(Level A)"; https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html : "(Level A)"; status-messages.html : "(Level AA)" | Không sai (đạt mức AA gồm cả mức A), nhưng nên ghi "1.4.1 và 1.3.1 là mức A; 1.4.3 và 4.1.3 là mức AA". Có thể ghi thêm WCAG 2.2 là bản mới hơn, đánh số các tiêu chí này giữ nguyên. |
| 1.4.1 Use of Color: màu không là cách duy nhất truyền thông tin | ĐÚNG | w3.org: "Color is not used as the only visual means of conveying information" | Giữ. |
| 1.3.1 Info and Relationships: nhãn của control gắn được bằng code | ĐÚNG | w3.org: "can be programmatically determined"; kỹ thuật H44 "label elements to associate text labels with form controls" | Giữ. |
| 4.1.3 Status Messages: thông báo trạng thái trình đọc màn hình nhận ra mà không cần chuyển focus | ĐÚNG | w3.org: "presented to the user by assistive technologies without receiving focus" | Giữ. |
| "Đây là chuẩn quốc tế, không phải luật Việt Nam" | ĐÚNG | WCAG là khuyến nghị của W3C; không phải văn bản pháp luật VN | Giữ. |
| Tương phản: #9ca3af 2,54:1; #7a8296 3,85:1; #16a34a 3,30:1; #dc2626 4,83:1 (nền trắng) | ĐÚNG | Tính lại: 2,539; 3,845; 3,296; 4,829 | Giữ. |
| Sau sửa: #4b5563 7,56:1 (nền #f2f4f8: 6,86:1); #15803d 5,02:1; #b91c1c 6,47:1; #166534 7,13:1; #be123c 6,29:1 | ĐÚNG | Tính lại: 7,557; 6,863; 5,016; 6,470; 7,130; 6,285 | Giữ. Facts ghi model nói 6,4 cho #be123c; số đúng 6,29 (đã ghi đúng). |
| #27ae60 = 2,87:1; chữ trắng trên #6366f1 = 4,47:1 ("thiếu một chút so với 4,5:1") | ĐÚNG | Tính lại: 2,873; 4,467 | Giữ. Lưu ý 4,47 chỉ thiếu nếu chữ nút được coi là chữ thường; nếu nút chữ lớn hoặc đậm từ 14pt thì ngưỡng là 3:1. Nên ghi rõ cỡ chữ nút. |
| `<label>` không có `for` và không bọc ô nhập thì bấm vào chữ không đưa con trỏ vào ô, trình đọc màn hình không biết tên ô | ĐÚNG | Nhãn trong facts là `<label>Số tiền (VND)</label>` đứng riêng, không bọc input; hành vi HTML chuẩn | Giữ. Chính xác hơn: có thể ngoại lệ nếu input bọc trong label; ở đây không bọc. |
| "ba trạng thái còn lại (tải, rỗng, lỗi) thường chỉ lộ ra khi bạn chủ động đi qua" | CẦN SỬA CÁCH NÓI | Không có nguồn; là nhận định của khóa | Chấp nhận như lời khuyên, nhưng nên ghi "theo kinh nghiệm của khóa" hoặc bỏ "thường". |
| "Model hiện hành làm tốt phần cơ bản này" (ba trạng thái tải, rỗng, lỗi, cả 3 lần) | CẦN SỬA CÁCH NÓI | Facts F10: 3 lần chạy, `try/catch`, "Đang tải..." | Sửa thành "trong 3 lần thử này, Claude tự xử lý ba trạng thái dù prompt không nhắc". Bỏ "Model hiện hành làm tốt". Quickcheck cuối đã nói "chỉ có 3 lần chạy; không khái quát được". |
| "fetch failed" khi fetch tới cổng đóng (Node 22), "chưa đo ở trình duyệt" | ĐÚNG | Bài đã ghi rõ chưa đo ở trình duyệt (Chrome báo "Failed to fetch", Safari khác) | Giữ cách nói. |
| Khung "bốn nguyên tắc UX" là khung của khóa, không phải chuẩn ngành | ĐÚNG | Facts F6 | Giữ lời ghi rõ. |
| Nhận định "AI không có gu thẩm mỹ", "AI thường không tự xử lý accessibility" | ĐÚNG | Đã bỏ khỏi bài | Đảm bảo không còn trong blocks (grep không thấy). |
| 3 lần: "label không for 3/3", "0 aria-/role" | ĐÚNG | Evidence F9 (grep) | Giữ cách nói theo số lần. |
