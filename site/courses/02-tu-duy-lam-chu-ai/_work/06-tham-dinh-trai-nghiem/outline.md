---
title: "Discernment cho trải nghiệm: kiểm giao diện và câu chữ AI thiết kế"
minutes: 40
verified: 2026-12-13
---
## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Dùng thử một giao diện AI viết và chỉ ra chỗ khó dùng bằng điều cụ thể (không phải “nhìn hơi rối”), rồi chuyển thành yêu cầu Claude sửa được [F6]
- Bốn nguyên tắc kiểm: rõ ràng, thứ bậc thông tin, tiếp cận, phản hồi; đây là khung riêng của khóa, không phải chuẩn ngành [F6]
- Kiểm được những thứ đo được: nhãn gắn ô nhập, độ tương phản chữ, trạng thái rỗng/lỗi/đang tải, câu chữ tiếng Việt
- Discernment (thẩm định) quay về vòng lặp với Description (mô tả): bạn nói điều đã thấy, Claude sửa, bạn kiểm lại [F1]
- {{BLOCK:fig-bon-nguyen-tac}}

## “Làm cho đẹp” chưa phải yêu cầu
<!-- vai trò: lời khuyên -->
- Nhận xét với người khác (“hơi rối”) khác với chỉ dẫn cho model; phải đổi thành điều cụ thể có thể kiểm [F6]
- Ba ví dụ đổi nhận xét thành yêu cầu: số còn lại cỡ lớn nhất; nhãn gắn bằng for/id; lỗi hiện nút Thử lại
- Quy trình: mô tả rõ, xem kết quả, nói khoảng chênh, lặp lại
- {{BLOCK:callout-lam-cho-dep}}

## Bốn màn hình chạy thật
<!-- vai trò: ví dụ -->
- Mỗi nguyên tắc một màn hình Claude Sonnet 5.5 viết thật (danh sách, tổng quan, form, tải danh sách), kèm cách kiểm bằng grep, đọc CSS và tính tương phản, rồi một bước sửa [F7–F10]
- Kết quả nên đọc có chọn lọc: tiền vi-VN đúng; ba trạng thái tải/rỗng/lỗi đều có ở cả 3 lần; nhưng nút Xóa không hỏi lại 3/3, hai số chính cùng cỡ 3/3, nhãn không gắn ô 3/3, tổng “0 ₫” khi lỗi 3/3
- Ngưỡng tiếp cận nên biết: WCAG 2.1 AA (chuẩn quốc tế, không phải luật Việt Nam) [F2–F5]
- {{BLOCK:fig-bon-trang-thai}}
- {{BLOCK:steer-bon-nguyen-tac}}
- {{BLOCK:callout-wcag}}

## Tiếng Việt trong giao diện
<!-- vai trò: ví dụ -->
- Câu chữ dịch từ tiếng Anh dễ gượng: “Nộp”, “số lượng tiền”, “Đầu vào không hợp lệ”, “Hủy” cho nút xóa [F11]
- Nhờ Claude đọc lại như người dùng Việt, hai lần chạy cùng bắt các lỗi này [F11]
- Giới hạn: model không biết người dùng của bạn; bạn đọc lại bằng giọng của họ
- Thông báo lỗi tốt nói điều đã xảy ra và việc người dùng làm tiếp (so “Số tiền chỉ được chứa chữ số” với bản sửa kèm ví dụ ở bài 05)
- {{BLOCK:out-tieng-viet}}
- {{BLOCK:callout-tieng-viet}}

## Thử ngay: năm việc kiểm trên giao diện Claude viết
<!-- vai trò: thử ngay -->
- Nhờ Claude viết một form + danh sách chi tiêu bằng một file HTML, lưu và mở bằng trình duyệt
- Làm năm việc: Tab, bấm nhãn, phóng to 200%, danh sách rỗng, nhập sai kiểu (“1,5”, “50k”)
- Quay lại Claude, kể đúng điều đã thấy, nhờ chỉ trả đoạn thay đổi
- {{BLOCK:prompt-thu-ngay}}

## Tóm tắt và kiểm tra nhanh
<!-- vai trò: tóm tắt -->
- Bốn nguyên tắc; mỗi nguyên tắc là một cách dùng thử cụ thể; đổi nhận xét thành yêu cầu kiểm được
- Trong 3 lần thử của bài, Claude tự xử lý phần cơ bản (ba trạng thái, tiền vi-VN) dù prompt không nhắc; chỗ còn hở nằm ở chi tiết và cách thông báo (không khái quát thành "model luôn làm tốt")
- {{BLOCK:quickcheck}}
