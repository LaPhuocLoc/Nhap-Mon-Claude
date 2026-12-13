---
title: "Discernment cho code: kiểm thứ AI viết khi bạn không phải chuyên gia"
minutes: 40
verified: 2026-12-13
---
## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Nhắc lại ngắn: Discernment (thẩm định) là một trong bốn năng lực của khung AI Fluency (4D): Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm); do Rick Dakan và Joseph Feller phát triển, Anthropic đưa vào Academy [F1]
- Sau bài này bạn làm được: chạy, thử rìa, hỏi giả định và soi năm lăng kính với một đoạn code AI viết, không cần đọc hiểu từng dòng
- Lưu ý ngay: năm lăng kính là khung riêng của khóa (từ bài cũ), không phải thuật ngữ chuẩn của ngành [F2]
- Ví dụ xuyên bài là app chi tiêu cá nhân bằng VND (loại app của lộ trình), và toàn bộ output Claude là chạy thật [F4–F8]

## Vì sao “chạy được” chưa đủ
<!-- vai trò: giải thích -->
- Code AI viết thường chạy ngay với ví dụ mẫu; phần dễ lỗi nằm ngoài ví dụ: giá trị rìa, dữ liệu thật, môi trường khác, người dùng thật
- Discernment = đánh giá kết quả (và cả cách làm) của AI rồi chỉnh tiếp [F1]; đây là phần việc không giao được cho model
- Ví dụ làm tròn VND: mối lo hay gặp, nhưng ở lần chạy của bài model xử lý đúng ở cả 3 lần; lỗi nằm chỗ khác [F4]. Bài dạy cách tìm lỗi, không dạy danh sách lỗi
- {{BLOCK:fig-nam-lang-kinh}}

## Bộ công cụ kiểm cho người không chuyên
<!-- vai trò: lời khuyên -->
- Năm thao tác: chạy thật; thử giá trị rìa (0, âm, rỗng, số lẻ, rất lớn, có dấu tiếng Việt, VND không có đồng lẻ); nhờ Claude chỉ trả đoạn thay đổi khi sửa (để đọc “diff” nhỏ); hỏi “ngầm giả định gì?”; nhờ viết test rồi chạy test thật [F3]
- Chạy ở đâu nếu không phải dev: sandbox của claude.ai, hoặc Console trình duyệt [F3]
- Khi sửa: nói lại đúng điều đã thấy (ca nào, kết quả gì), đừng nói “sửa lỗi đi”
- {{BLOCK:fig-quy-trinh-kiem}}
- {{BLOCK:callout-claude-chay-code}}
- {{BLOCK:callout-test-chua-chay}}

## Năm lăng kính qua năm lần chạy thật
<!-- vai trò: ví dụ -->
- Mỗi tình huống là một lăng kính, một đoạn code Claude Sonnet 5.5 viết thật, một cách kiểm và kết quả; có chỗ model làm đúng, có chỗ lộ lỗi ở rìa [F4–F8]
- Lăng kính 1 chia hóa đơn: VND đúng, lỗi ở n = 0, n lẻ, hóa đơn lẻ [F4]; lăng kính 2 server lưu file: id trùng, mất dữ liệu khi file hỏng [F5]; lăng kính 3 tổng theo tháng: cộng cả lương, lệch múi giờ [F6]; lăng kính 4 ô nhập tiền: “1,5”, “50k”, thông báo khó hiểu [F7]; lăng kính 5 log: email che nhưng ghi chú không [F8]
- Mỗi tình huống có bước sửa bằng prompt nói đúng điều đã thấy, rồi kiểm lại bản sửa
- {{BLOCK:steer-nam-lang-kinh}}

## Thử ngay: bắt Claude tự thử code của nó
<!-- vai trò: thử ngay -->
- Mở claude.ai, dán prompt mẫu (chia hóa đơn bằng Python, tự chạy, tự thử giá trị rìa, liệt kê giả định) [F3]
- Việc của bạn: đọc kết quả chạy thật, tìm ca nào trả kết quả “im lặng sai” (không báo lỗi), rồi chọn một lăng kính để soi thêm
- Câu hỏi tự kiểm: ca nào bạn sẽ chặn ở tầng prompt, ca nào ở tầng code?
- {{BLOCK:prompt-thu-ngay}}
- {{BLOCK:callout-viet-truoc}}

## Tóm tắt và kiểm tra nhanh
<!-- vai trò: tóm tắt -->
- Ví dụ mẫu đúng chưa đủ; thử rìa; hỏi giả định; soi năm lăng kính; sửa bằng cách báo lại đúng điều đã thấy
- Model hiện hành hiếm sai ở ví dụ quen thuộc (VND), nhưng vẫn lộ lỗi ở rìa, môi trường và dữ liệu cá nhân
- {{BLOCK:quickcheck}}
