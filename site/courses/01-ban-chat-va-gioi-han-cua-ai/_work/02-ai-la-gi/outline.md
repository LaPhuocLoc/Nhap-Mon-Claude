---
title: "AI là gì? Model, sản phẩm và AI tạo sinh"
minutes: 20
verified: 2026-12-13
---
## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Phân biệt được AI tạo sinh (tạo nội dung mới) với AI phân loại, xếp hạng, dự đoán mà bạn dùng hằng ngày mà không để ý.
- Phân biệt được "model" (bộ não, ví dụ Claude Sonnet 5.5) với "sản phẩm" (nơi bạn gặp model: claude.ai, Claude Code, API).
- Hiểu một ý sẽ chạy suốt khóa: điểm mạnh và điểm yếu của AI tạo sinh phần lớn đến từ cùng một cơ chế.

## AI tạo sinh khác gì AI phân loại
<!-- vai trò: giải thích -->
- "AI" là cái tên rất rộng. Bộ lọc thư rác, gợi ý video tiếp theo, gắn thẻ khuôn mặt trong ảnh đều là AI nhưng chủ yếu làm việc phân loại, xếp hạng hoặc dự đoán trên dữ liệu có sẵn.
- AI tạo sinh (generative AI) tạo ra nội dung mới: văn bản, hình, mã, âm thanh. Khóa này nói về model ngôn ngữ lớn (LLM), sinh văn bản từng token một [F2, F8].
- Đường ranh không phải lúc nào cũng sắc nét: dịch thuật hiện nay có thể làm bằng model tạo sinh. Dùng điều này để nhắc người học "đừng tìm đáp án tuyệt đối, hãy hỏi: nó đang gán nhãn cho thứ có sẵn hay đang viết ra thứ mới?"
- Chỉ dùng ví dụ chung (spam, gợi ý video), không gắn tên công ty hay sản phẩm cụ thể.
{{BLOCK:callout-ranh-gioi}}

## Model và sản phẩm: "Claude" là cái nào?
<!-- vai trò: giải thích -->
- Người ta nói "Claude" cho cả hai thứ khác nhau:
  - Model: bộ não đã huấn luyện, có tên và phiên bản. Dòng hiện hành: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5, mỗi cái có ID dùng trong API [F1].
  - Sản phẩm: nơi bạn dùng model. Ba cửa chính: ứng dụng claude.ai (web, desktop, di động) [F3]; Claude Code, công cụ lập trình agentic dùng ở terminal, IDE, desktop, web [F4]; Claude API (Messages API), nơi lập trình viên gọi model từ code của họ [F5].
- Cùng một model có thể xuất hiện ở nhiều sản phẩm; một sản phẩm cho đổi model (claude.ai có bộ chọn model, danh sách tùy tài khoản [F3]).
- Sản phẩm quyết định bạn có công cụ gì (ví dụ Claude Code đọc codebase, sửa file, chạy lệnh [F4]), model quyết định chất lượng "suy nghĩ" nền.
- Vì vậy khi ai đó nói "Claude làm sai", câu hỏi đầu tiên: model nào, trong sản phẩm nào, với chỉ dẫn gì?
{{BLOCK:fig-mo-hinh-va-san-pham}}

## Nhìn tận mắt: cùng prompt, hai model
<!-- vai trò: ví dụ -->
- Cùng một prompt, cùng một sản phẩm (Claude Code), đổi model từ Sonnet 5.5 sang Haiku 5.5: cùng ý chính, cách diễn đạt khác (một lần chạy mỗi model) [F6]. Prompt dùng giới hạn "tối đa 3 câu" (kiểm được bằng mắt), không dùng giới hạn số từ.
- Rút ra: model là biến số bạn đổi được; Haiku nhanh và rẻ hơn, Sonnet cân bằng tốc độ và độ thông minh [F1]. Không nói model nào "tốt hơn" hay "kém hơn" từ một ví dụ; không nêu kết luận tuân thủ hay vi phạm giới hạn từ.
- Output đã chạy thật; người viết văn không được sửa chữ trong output.
{{BLOCK:run-hai-model}}

## Một cơ chế, hai mặt: năng lực và giới hạn
<!-- vai trò: giải thích -->
- AI tạo sinh được tạo ra bằng cách học dự đoán phần văn bản tiếp theo trên lượng văn bản rất lớn, sau đó được tinh chỉnh thành trợ lý [F2, F7]. Bài sau kể kỹ hơn.
- Cùng cơ chế đó cho ra điểm mạnh (viết trôi chảy, tóm tắt, đổi giọng văn) và điểm yếu (có thể viết trôi chảy cả điều sai, gọi là hallucination hay "bịa").
- Bốn đặc tính của khóa (dự đoán token, kiến thức, bộ nhớ làm việc, điều hướng) là bốn "trục" để định vị việc của bạn nằm ở vùng làm tốt hay vùng dễ sai.
- "Niềm tin có cân chỉnh": đặt ba câu hỏi trước một việc quan trọng: việc này ở đâu trên dải phổ; có sát vùng hạn chế không; nếu sai thì cái giá là gì.
- Không nói AI "thông minh như người" hay "chỉ là máy đoán chữ" theo hướng khinh thường; giữ giọng trung tính.

## Thử ngay: phân loại năm tính năng AI bạn dùng
<!-- vai trò: thử ngay -->
- Người học tự liệt kê năm tính năng có AI họ đã dùng tuần này, tự đoán "tạo sinh" hay "phân loại/xếp hạng/dự đoán", rồi nhờ Claude kiểm tra (tự làm trên claude.ai).
- Prompt mẫu kèm danh sách mẫu năm tính năng chung; kèm một output chạy thật để so với phán đoán của mình [F7].
- Quan sát: mục nào bạn đoán khác Claude? Mục nào mơ hồ (ví dụ dịch thuật)? Tự hỏi: mục nào dễ gặp kiểu lỗi mà khóa này sẽ giúp hiểu?
- Bước cuối: ghi lại một việc bạn định giao cho Claude sắp tới; các bài sau sẽ quay lại việc này.
{{BLOCK:prompt-thu-ngay}}
{{BLOCK:run-phan-loai}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
