---
title: "Kỳ vọng đúng với AI tạo sinh trong công việc hằng ngày"
minutes: 15
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Bài NGẮN, chủ yếu ôn và nối khóa 1 với phần sản phẩm. Mỗi kỳ vọng chỉ 2 đến 3 câu và luôn trỏ về đúng bài khóa 1 (ghi slug trong ngoặc ở outline này, bài viết nên ghi "khóa 1, bài ..." bằng tên bài, không đặt link nếu hệ thống chưa có). KHÔNG dạy lại temperature, token, context window. Ví dụ "Claude trả lời" CHỈ lấy block run-project-three. Dùng "ảo giác (hallucination)" ở lần nhắc đầu. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nêu được năm kỳ vọng đúng khi giao việc cho Claude, mỗi kỳ vọng nối về một bài của khóa 1 [F2] [F4] [F5]
- Thấy qua một ví dụ chạy thật rằng cấu hình sẵn (Project, Memory, hướng dẫn) có thể đưa kết quả về đúng khung nhưng câu chữ vẫn khác giữa các lần, nên vẫn cần bước soát lại [F2] [F7]
- Có sẵn một "quy tắc soát" cho riêng mình: việc nào dùng thẳng, việc nào kiểm trước khi dùng

## Năm kỳ vọng đúng
<!-- vai trò: giải thích -->
- Kỳ vọng 1, câu trả lời sẽ khác giữa các lần hỏi: hai lần hỏi cùng một câu có thể ra hai bản khác nhau, cả hai đều dùng được; đừng coi bản nào là "đáp án duy nhất"; ngay cả khi chỉnh temperature về 0 qua API cũng chưa đảm bảo giống hệt (khóa 1, bài 04 `04-du-doan-token`) [F2]
- Kỳ vọng 2, giọng chắc chắn không phải bằng chứng đúng: câu viết mượt như nhau dù đúng hay sai; ảo giác (hallucination) đọc lên vẫn rất tự tin (khóa 1, bài 05 `05-kien-thuc`, bài 08 `08-khi-dac-tinh-va-cham`) [F5]
- Kỳ vọng 3, Claude chỉ nhìn thấy cái đang nằm trong context window: chat mới là trang giấy trắng, trừ khi Memory hoặc Projects đưa thông tin vào (khóa 1, bài 06 `06-bo-nho-lam-viec`) [F4] [F6]
- Kỳ vọng 4, kiến thức dừng ở một mốc: các model hiện hành có mốc đến tháng 6/2026; chuyện mới hơn cần tìm kiếm web (giao diện cũ có công tắc; giao diện mới không có công tắc, Claude tự tìm khi thấy hữu ích) hoặc bạn tự đưa nguồn vào (khóa 1, bài 05) [F1] [F3]
- Kỳ vọng 5, cấu hình sẵn có thể giúp kết quả đúng khung hơn nhưng không bảo đảm giống hệt từng chữ (docs: ngay cả temperature 0 cũng chưa hoàn toàn xác định); vẫn cần soát. Ví dụ chạy thật ở mục sau chỉ là 3 lần chạy [F2] [F7]
{{BLOCK:callout-five}}

## Ví dụ chạy thật: ba lần chạy cùng một cấu hình
<!-- vai trò: ví dụ -->
- Thiết lập: mô phỏng một Project nhỏ (hướng dẫn: đúng 3 mục, mỗi mục tối đa 2 gạch đầu dòng; kiến thức: việc trễ quá 2 ngày là rủi ro Cao), cùng một tin nhắn, chạy 3 lần [F7]
- Nói rõ đây là mô phỏng bằng Claude Code với system prompt, không phải claude.ai; "Việc A, B, C" chỉ là nhãn giả định
{{BLOCK:run-project-three}}
- Điểm để người học nhìn: 3/3 lần cùng khung và cùng gắn Việc B mức Cao; nhưng chữ khác nhau, và nhãn cho Việc C chỉ có ở 1/3 lần [F7]
- Rút ra: ở 3 lần chạy này, "đúng khung" không đồng nghĩa với "giống hệt"; chỉ nói theo 3 lần chạy này, không khái quát thành quy luật
{{BLOCK:callout-run-caveat}}

## Việc nào dùng thẳng, việc nào soát lại
<!-- vai trò: lời khuyên -->
- Đây là quy tắc ngón tay cái của khóa học, không phải tuyên bố của Anthropic
- Nhìn theo "giá của một lỗi": lỗi rẻ và dễ thấy thì dùng thẳng được; lỗi đắt hoặc khó thấy thì soát
{{BLOCK:table-trust}}
- Cách soát gọn: đối chiếu số, tên, ngày, trích dẫn với nguồn gốc; với tài liệu bạn đưa vào, hỏi Claude chỉ rõ đoạn nào hỗ trợ từng ý, rồi tự mở đoạn đó
- Quan điểm: kỳ vọng đúng không phải là bớt tin, mà là biết tin ở đâu

## Thử ngay: ba phép thử mười phút
<!-- vai trò: thử ngay -->
- Phép thử 1: cùng một prompt, hai chat mới, so sánh chỗ giống và chỗ khác (kỳ vọng 1)
- Phép thử 2: hỏi Claude dữ liệu của nó đến khi nào, rồi hỏi một sự kiện gần đây mà bạn biết; xem nó nói gì (kỳ vọng 4)
- Phép thử 3: viết quy tắc soát ba dòng cho công việc của chính bạn
{{BLOCK:try-three-tests}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
