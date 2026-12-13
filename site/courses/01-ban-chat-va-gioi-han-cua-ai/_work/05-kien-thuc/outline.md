---
title: "AI biết gì, không biết gì: kiến thức, mốc chốt dữ liệu và ảo giác"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", luôn dùng từ "file". Lần đầu nhắc hallucination viết "ảo giác (hallucination)", các lần sau chọn một cách và giữ nhất quán. Không gộp RAG với MCP. Các ví dụ "Claude trả lời" CHỈ được lấy từ blocks.md (output chạy thật); không tự viết thêm câu trả lời của Claude. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nói được kiến thức của Claude đến từ đâu (huấn luyện trên văn bản có sẵn, không phải tra cứu lúc trả lời) và vì sao nó có "mốc chốt dữ liệu" [F1] [F2]
- Dự đoán loại câu hỏi nào Claude làm tốt (kiến thức phổ biến) và loại nào dễ lệch (con số, tên, quy định cụ thể, tin mới) [F5] [F6] [F7]
- Nhận ra ảo giác (hallucination) và biết ba việc để giảm rủi ro: cho phép Claude nói "không chắc", yêu cầu trích dẫn, tự đối chiếu nguồn gốc [F8]
- Biết khi nào nên bật tìm kiếm web, khi nào nên tự đưa tài liệu vào chat, và phân biệt RAG với MCP [F9] [F10] [F11]
- Thực hành: tự lập "bản đồ tin cậy" cho lĩnh vực của bạn bằng phép thử 3 câu

## Kiến thức của Claude đến từ đâu, và "bản đồ ý nghĩa"
<!-- vai trò: giải thích -->
- Kiến thức hình thành khi huấn luyện trước (pretraining): đọc lượng văn bản rất lớn và học dự đoán từ tiếp theo (đã học ở bài 04); lúc trả lời, Claude không mở kho dữ liệu đó ra tra cứu [F1]
- Dữ liệu huấn luyện là một chuyện, "những gì Claude nhìn thấy trong cuộc trò chuyện này" (context window) là chuyện khác; bài 06 sẽ học [F1]
- Ý để người học hình dung: từ/ý gần nghĩa thì "ở gần nhau" trong cách máy biểu diễn văn bản. Widget cho thử bấm vào bản đồ để thấy 3 từ gần nhất [F12]
{{BLOCK:w-embed}}
{{BLOCK:callout-embed-simplified}}
- Gợi ý cách chơi: bấm vào giữa cụm "ăn uống", rồi bấm vào vùng giữa hai cụm (ví dụ giữa "tài chính" và "máy tính") và quan sát 3 từ gần nhất không còn cùng một cụm
- Nối sang phần sau: tìm kiếm theo nghĩa (tìm những đoạn tài liệu "gần" câu hỏi) chính là một cách để lấp khoảng trống kiến thức; ghi nhớ ở mục 5 [F10] [F12]

## Mốc chốt dữ liệu: ranh giới của những gì Claude biết
<!-- vai trò: giải thích -->
- Quá trình huấn luyện dừng ở một thời điểm: với Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 đều là tháng 6/2026: "reliable knowledge cutoff" (mốc kiến thức đáng tin nhất) và "training data cutoff" (mốc dữ liệu huấn luyện, phạm vi rộng hơn) là hai loại mốc khác nhau dù cùng ghi tháng 6/2026 [F2]
- Mỗi model được phát hành SAU mốc đó (Opus 5.5 22/9, Sonnet 5.5 28/9, Haiku 5.5 7/10, Fable 5.2 9/11/2026), nên khoảng trống luôn tồn tại và dài ra theo ngày bạn dùng [F3]
{{BLOCK:fig-moc}}
- Ví dụ chạy thật: hỏi Claude "model mới nhất bạn biết" và "hôm nay là ngày nào" [F4]
{{BLOCK:run-cutoff}}
- Rút ra: ở lần chạy này, model nêu đúng mốc khoảng tháng 6/2026 và nói mình có thể đã lạc hậu; không khái quát cho mọi model hay mọi lần chạy, và bạn không nên dựa vào chuyện model tự nhận biết mốc của mình. Với thông tin mới, chính bạn phải đưa nguồn vào hoặc bật tìm kiếm [F4]
- Chỉ nói về bốn model hiện hành, không so sánh với model cũ

## Ảo giác (hallucination): trôi chảy chưa chắc đúng
<!-- vai trò: ví dụ -->
- Định nghĩa: model đôi khi sinh ra nội dung sai sự thật hoặc không nhất quán với ngữ cảnh, và vẫn nói bằng giọng chắc chắn; Anthropic xác nhận đây là hiện tượng có thật kể cả ở model tiên tiến nhất [F5]
- Liên hệ bài 04: model viết chữ nghe hợp lý, không tra sự thật; chỗ dữ liệu mỏng thì chữ "hợp lý" dễ lệch khỏi sự thật
- Ví dụ 1 (chạy thật): một con số địa phương rất cụ thể; model có cảnh báo nhưng con số không khớp nguồn đối chiếu [F6]
{{BLOCK:run-population}}
- Ví dụ 2 (chạy thật, đối chứng): một điều luật nổi tiếng; model làm đúng. Nhấn mạnh sự thật cân bằng: ở lần thử này model không sai, nhưng độ đúng không đều [F7]
{{BLOCK:run-law}}
{{BLOCK:callout-halluc-checklist}}
- Ba cách giảm rủi ro theo tài liệu Anthropic: cho phép nói "không biết"; trích nguyên văn trước khi trả lời; dẫn nguồn cho từng nhận định và bỏ nhận định không có nguồn [F8]
{{BLOCK:tip-reduce}}

## Vá khoảng trống: tìm kiếm, công cụ và tài liệu của bạn
<!-- vai trò: lời khuyên -->
- Ba cách đưa thông tin mới vào đúng cuộc trò chuyện: tìm kiếm web có trích dẫn, tài liệu bạn dán hoặc tải lên, các công cụ khác mà Claude được phép dùng; không cách nào làm model "học thêm" [F9] [F10]
- Khi nào bật tìm kiếm: tin mới, giá cả, quy định thay đổi, bất cứ thứ gì sau mốc 6/2026 hoặc cần nguồn để kiểm tra; khi có trích dẫn, mở nguồn xem thay vì tin tóm tắt [F9]
{{BLOCK:callout-search-ui}}
- Khi nào đưa tài liệu của bạn: câu hỏi về nội bộ, dữ liệu riêng, văn bản bạn đã có; Projects trong claude.ai dùng RAG để xử lý khi tài liệu quá nhiều (gói trả phí) [F10]
- Phân biệt, một đoạn ngắn, không đi sâu: RAG khác MCP [F10] [F11]
{{BLOCK:callout-rag-mcp}}
- Tránh: nói "bật tìm kiếm là hết sai"; Anthropic nêu hiệu quả của RAG phụ thuộc chất lượng nguồn được truy xuất [F10], nên vẫn phải mở nguồn xem

## Thử ngay: bản đồ tin cậy trong lĩnh vực của bạn
<!-- vai trò: thử ngay -->
- Người học tự làm ba bước trên claude.ai: (1) hỏi 3 câu ở 3 tầng (phổ biến, cụ thể ít người nhắc, thông tin mới) khi KHÔNG tìm web; (2) chấm đúng/sai dựa trên điều bạn tự biết; (3) hỏi lại câu thông tin mới với tìm kiếm bật và mở nguồn
{{BLOCK:try-prompt-1}}
{{BLOCK:try-prompt-2}}
- Cách ghi kết quả: lập bảng 3 dòng (A, B, C) với cột "đúng bao nhiêu", "model có cảnh báo không", "cần tra lại"; đây chính là bản đồ tin cậy; cập nhật khi đổi model hoặc đổi chủ đề
- Cảnh báo khi làm bài tập: dùng câu hỏi bạn đã biết đáp án; không dán dữ liệu nhạy cảm của công ty khi chưa được phép (nhắc 1 câu)

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
