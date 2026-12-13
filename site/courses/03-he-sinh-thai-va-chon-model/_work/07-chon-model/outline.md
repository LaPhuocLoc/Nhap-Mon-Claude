---
title: "Chọn model và effort: bốn model Claude hiện hành"
minutes: 40
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Mọi thông tin gói/model ghi "theo tài liệu chính thức tra ngày 13/12/2026". Chỉ dùng bốn model: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5. KHÔNG nói "Opus chậm", KHÔNG nói "Sonnet là điểm bắt đầu cho mọi người" hay "luôn bắt đầu từ Opus": dùng đúng kết luận ở F10 (phụ thuộc gói và mặc định). Số liệu chạy thật là MỘT lần chạy mỗi cấu hình: dùng "ở lần chạy này", "trong ba lần thử của mình"; không dùng "rõ rệt", "hơn hẳn", "luôn luôn". Không đưa giá tiền các gói. Giá API chỉ dùng để so tỉ lệ. Người học Free học được toàn bài, nhưng chỉ có Sonnet và Haiku; mọi lời khuyên "dùng Opus" phải kèm phương án cho Free. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nêu được mỗi model trong bốn model hiện hành dùng cho việc gì, và model nào có trên gói của bạn [F1] [F7]
- Biết hai nút chỉnh (model, effort), nút nào chỉnh trước, và dấu hiệu nên tăng hay giảm [F5] [F6]
- Có một quy tắc bắt đầu rõ ràng theo gói của mình, và hiểu vì sao hướng dẫn "bắt đầu từ Opus" và "bắt đầu từ Sonnet" không mâu thuẫn [F10]
- Hiểu hạn mức sử dụng và "chi phí trên mỗi tác vụ" để không chọn model chỉ theo đơn giá [F9] [F3] [F13]
- Tự chạy cùng một prompt trên hai đến ba model có trong menu và ghi lại kết quả [F12]
{{BLOCK:w-effort}}

## Bốn model và hai nút chỉnh
<!-- vai trò: giải thích -->
- Bốn model hiện hành, mỗi cái một vai: Fable 5.2 cho việc hóc búa và dài; Opus 5.5 cho việc phức tạp và công việc tri thức; Sonnet 5.5 cân bằng tốc độ và năng lực; Haiku 5.5 cho việc khối lượng lớn cần nhanh [F1]
- Điểm chung của cả bốn: context window 1 triệu token, mốc kiến thức đáng tin đến tháng 6/2026 [F1]
{{BLOCK:fig-models}}
{{BLOCK:callout-models}}
- Nút thứ nhất, model: quyết định năng lực nền; nút thứ hai, effort: quyết định Claude dồn sức đến đâu cho mỗi việc (Low, Medium, High, Extra high, Max; mức nào hiện ở menu tùy model) [F5]
- Effort cao: kỹ hơn, lâu hơn, tốn nhiều token và hạn mức hơn; effort thấp: gọn, nhanh, ít tốn hơn, nhưng có thể bỏ sót chỉ dẫn [F5] [F6]
- Thinking là công tắc riêng, không phải effort; model luôn suy nghĩ thì không có công tắc, muốn giảm thì hạ effort [F5]
{{BLOCK:callout-effort}}
- Đổi giữa chừng được, áp dụng từ câu trả lời kế tiếp [F5]

## Nên bắt đầu từ model nào
<!-- vai trò: lời khuyên -->
- Câu trả lời hiện hành (13/12/2026), gọn trong bốn dòng theo F10: có Opus làm mặc định → Opus 5.5; mặc định Sonnet hoặc gói Free → Sonnet 5.5; việc đơn giản khối lượng lớn → Haiku 5.5; Opus ở effort cao vẫn chưa đạt → thử Fable 5.2 nếu gói cho phép [F2] [F3] [F10]
- Thứ tự chỉnh: ở mặc định trước, đổi effort, rồi mới đổi model [F3] [F5] [F6]
{{BLOCK:callout-start}}
- Ma trận gợi ý hai câu hỏi: nếu không có AI bạn mất bao lâu, và đầu ra đúng được xác định rõ đến đâu [F11]
{{BLOCK:fig-matrix}}
{{BLOCK:table-matrix}}
- Nói rõ đây là gợi ý khởi điểm của khóa, không phải bảng chính thức; cách đúng nhất là thử (mục "Thử ngay") [F11]

## Hạn mức sử dụng và chi phí trên mỗi tác vụ
<!-- vai trò: giải thích -->
- Cách hạn mức hoạt động: phiên 5 giờ, giới hạn tuần chung, một số gói có giới hạn tuần riêng cho Fable; claude.ai, Claude Code, Claude Desktop dùng chung [F9]
{{BLOCK:callout-limits}}
- Bốn thứ làm bạn tốn hạn mức: độ dài chat, tính năng bật, model, effort; cách tiết kiệm: hạ effort trước, tắt connector và tìm kiếm web khi không cần, mở chat mới khi gần chạm [F9]
- "Chi phí trên mỗi tác vụ" khác "đơn giá mỗi token": model mạnh hơn đắt hơn mỗi token nhưng ở việc khó có thể xong trong ít lượt hơn; ở việc đơn giản thì model nhỏ rẻ hơn mà không mất chất lượng [F3] [F4]
- Ví dụ số: tỉ lệ đơn giá API bốn model, và ước lượng chi phí output của ví dụ chạy thật [F1] [F13]
{{BLOCK:callout-cost}}
- Cảnh báo: ví dụ chạy thật chỉ có một lượt nên không chứng minh "model mạnh rẻ hơn"; bạn phải tự đếm lượt trên việc của mình [F13]

## Ví dụ chạy thật: cùng một prompt, nhiều model
<!-- vai trò: ví dụ -->
- Việc A, đầu ra rõ ràng (phân loại 6 email): Haiku 5.5 chạy 3 lần, Sonnet 5.5 và Opus 5.5 mỗi cái một lần [F12]
- Haiku lần 1 xếp email số 1 khác đáp án của mình; hai lần sau đúng: kể đúng như vậy, đây là biến thiên giữa các lần chạy, không phải kết luận về Haiku [F12]
- Việc B, cần giả định (so sánh hai báo giá in ấn): bốn model đều tính đúng và đều chọn B; khác nhau ở chi tiết giả định [F12]
{{BLOCK:run-compare}}
- Đọc kết quả thận trọng: một lần chạy, thời gian và độ dài chỉ để tham khảo, không xếp hạng model [F12] [F14]
{{BLOCK:w-pick}}

## Thử ngay
<!-- vai trò: thử ngay -->
- Chọn hai việc có thật của bạn: một việc gọn, rõ; một việc dài hoặc mơ hồ [F3]
- Chạy cả hai ở effort mặc định trên hai model trong menu của bạn (Free: Haiku 5.5 và Sonnet 5.5; gói trả phí: Opus 5.5 và Sonnet 5.5) [F7]
- Ghi bảng: việc, model, effort, số lượt chỉnh, thời gian cảm nhận, ghi chú [F3]
{{BLOCK:try-compare}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
