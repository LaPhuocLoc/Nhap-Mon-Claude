---
title: "Diligence: đứng sau thứ bạn xây với AI"
minutes: 40
verified: 2026-12-13
---
## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Diligence (chịu trách nhiệm) là năng lực thứ tư của khung AI Fluency, sau Delegation (giao việc), Description (mô tả) và Discernment (thẩm định); Anthropic chia thành ba mảng: khi tạo ra, minh bạch, khi đưa ra dùng [F1]
- Sau bài này bạn lập được bản checklist 10 mục cho một app nhỏ trước khi người lạ dùng: dữ liệu, đồng ý, bên thứ ba, khóa, log, giấy phép, trung thực về AI
- Lưu ý: bài nêu văn bản và mốc ngày đã tra qua bản toàn văn của bên thứ ba (hethongphapluat.com, luatvietnam.vn), không phải công báo; không phải tư vấn pháp lý, hãy đối chiếu văn bản chính thức
- {{BLOCK:callout-khong-phai-tu-van}}

## Dữ liệu cá nhân: luật Việt Nam hiện hành
<!-- vai trò: giải thích -->
- Mốc văn bản: Luật 91/2025/QH15 (hiệu lực 01/01/2026); Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023; Luật Trí tuệ nhân tạo và Luật An ninh mạng 2025 cũng có hiệu lực 2026 [F2, F5, F7, F8]
- Quyền của người dùng và nguyên tắc thu đúng mục đích, đổi thành câu hỏi thiết kế cho app [F3]
- Đồng ý kiểm chứng được; danh mục dữ liệu nhạy cảm mở rộng, có thể chạm app tài chính [F6]
- Mức phạt chỉ nêu để biết: 5% doanh thu (chuyển dữ liệu xuyên biên giới), 10 lần khoản thu (mua bán dữ liệu), 3 tỷ đồng (vi phạm còn lại), cá nhân bằng một nửa mức của tổ chức [F4]
- {{BLOCK:callout-moc-phap-ly}}
- {{BLOCK:fig-du-lieu-di-dau}}
- {{BLOCK:callout-quyen-chu-the}}
- {{BLOCK:callout-nd356}}
- {{BLOCK:callout-phat}}

## Hỏi Claude về luật, rồi đối chiếu nguồn
<!-- vai trò: ví dụ -->
- Prompt hỏi nghĩa vụ dữ liệu cá nhân cho app chi tiêu; hai lần chạy thật [F13]
- Phần đúng khớp nguồn: tên luật, số hiệu, ngày hiệu lực, nghị định thay thế
- Phần cần đọc kỹ điều kiện: 60 ngày khớp Điều 21 Luật 91 và Điều 19 NĐ 356 (15 ngày và 30 ngày là thời hạn của cơ quan); 72 giờ chỉ áp cho vi phạm có thể gây tổn hại (Điều 23); doanh nghiệp nhỏ/khởi nghiệp có quyền chọn không thực hiện trong 5 năm, có ngoại lệ; ghi chú chi tiêu tự gõ có phải dữ liệu nhạy cảm hay chưa rõ, nên xử lý cẩn thận [F6, F13]
- Cách dùng: model là bản đồ, điều khoản gốc là sự thật
- {{BLOCK:run-kiem-chung-phap-ly}}
- {{BLOCK:callout-doi-chieu}}

## Bảo mật cơ bản: khóa, bí mật, log
<!-- vai trò: lời khuyên -->
- Nhờ Claude rà một đoạn code có khóa giả, log toàn bộ request, không xác thực; output thật, 5 điểm theo thứ tự ưu tiên [F12]
- Khóa API như mật khẩu có hạn mức: biến môi trường, khóa riêng từng môi trường, xoay khóa, hạn mức chi tiêu, thu hồi khi lộ [F9]
- Đừng dán khóa thật vào chat; log không ghi văn bản tự do của người dùng
- {{BLOCK:run-ra-soat-bao-mat}}
- {{BLOCK:callout-key}}
- {{BLOCK:callout-key-khong-dan}}

## Giấy phép và trung thực về việc dùng AI
<!-- vai trò: giải thích -->
- Hai chuyện giấy phép: thư viện mã nguồn mở (ví dụ MIT, giữ thông báo bản quyền) và quyền của bạn với thứ Claude viết [F10, F11]
- Trung thực về vai trò AI: với người review, với người dùng; “do AI viết” không giải thích gì và không giảm trách nhiệm [F1]
- Luật Trí tuệ nhân tạo Điều 11: nhà cung cấp làm cho người dùng biết khi tương tác trực tiếp với AI và đánh dấu máy đọc được cho âm thanh/hình ảnh/video; bên triển khai thông báo khi nội dung có thể gây nhầm lẫn; Điều 3 loại dùng thuần cá nhân, phi thương mại [F7]
- {{BLOCK:callout-giay-phep}}
- {{BLOCK:callout-trung-thuc}}

## Thử ngay: lập checklist Diligence cho app của bạn
<!-- vai trò: thử ngay -->
- Dán prompt mẫu vào Claude, điền mô tả app và danh sách dữ liệu; nhờ lập bảng dữ liệu và danh sách điều cần xác minh với văn bản gốc, nói rõ chỗ không chắc
- Phản biện: chỗ nào Claude nêu con số hoặc ngày mà không nói nguồn? Tra lại từng chỗ
- Chốt checklist 10 mục
- {{BLOCK:prompt-thu-ngay}}
- {{BLOCK:checklist-chiu-trach-nhiem}}

## Tóm tắt và kiểm tra nhanh
<!-- vai trò: tóm tắt -->
- Diligence là phần bạn không giao được: biết dữ liệu đi đâu, giữ khóa, trung thực về AI, đọc nguồn gốc cho từng con số pháp lý
- Văn bản pháp luật đổi nhanh; nhìn ngày
- {{BLOCK:quickcheck}}
