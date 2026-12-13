---
title: "Giới thiệu khóa học: Bản chất và giới hạn của AI"
minutes: 10
verified: 2026-12-13
---
## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Nói được khóa này dạy gì và không dạy gì: khóa dạy "AI hoạt động ra sao nên mạnh ở đâu, yếu ở đâu", không dạy mẹo viết prompt cho một model cụ thể.
- Đây là khóa 1 trong lộ trình 9 khóa. Không cần biết lập trình. Khóa kế tiếp (khóa 2) là "Tư duy làm chủ AI khi xây sản phẩm"; không cần học xong khóa 2 mới hiểu khóa này, và ngược lại không nhắc 4D ở bài này.
- Bạn cần: một tài khoản claude.ai (gói Free là đủ; tính năng khác nhau tùy gói) và khoảng 10 phút. Các bài thử ngay chạy trực tiếp trên claude.ai [F8]. Nhắc ngắn: từ khóa 4 (Claude Code) cần gói trả phí Pro trở lên; khóa 1 đến 3 chỉ cần tài khoản claude.ai.
- Sau bài này bạn gọi được tên bốn đặc tính của model ngôn ngữ và biết mỗi đặc tính trả lời một câu hỏi gì.
{{BLOCK:callout-khoa-1-9}}

## Một cơ chế, bốn đặc tính
<!-- vai trò: giải thích -->
- Điểm mạnh và điểm yếu của AI tạo sinh phần lớn đến từ cùng một cơ chế, nên có thể đoán trước. Ví dụ: vì model được luyện để viết tiếp văn bản [F2], nó viết trôi chảy, và cũng chính vì vậy nó có thể viết trôi chảy cả những điều sai.
- Bốn đặc tính, mỗi đặc tính là một câu hỏi (đây là khung của khóa, không phải thuật ngữ chuẩn của ngành [F6]):
  - Dự đoán token tiếp theo (next-token prediction): câu trả lời đến từ đâu? Giải thích ngắn "token" = mẩu văn bản nhỏ, có thể là từ, một phần của từ hoặc dấu câu [F9].
  - Kiến thức (knowledge): model biết gì, biết đến lúc nào? Có mốc cắt dữ liệu (cutoff) [F1].
  - Bộ nhớ làm việc (working memory): model đang "nhìn thấy" gì lúc này? Chính là context window, phần văn bản model đọc được khi sinh câu trả lời [F3].
  - Khả năng điều hướng (steerability): bạn lái được model đến mức nào bằng chỉ dẫn?
- Mỗi đặc tính là một dải phổ từ vùng làm tốt đến vùng dễ sai, không phải "làm được / không làm được". Các bài sau mới đi sâu; bài này chỉ cho thấy bản đồ.
{{BLOCK:fig-bon-dac-tinh}}

## Vì sao học bản chất mà không học mẹo
<!-- vai trò: lời khuyên -->
- Model đổi liên tục: dòng Claude 5 hiện hành có bốn model là Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 [F1]. Mẹo viết cho model này có thể hết tác dụng ở model sau; cơ chế thì đổi chậm hơn nhiều.
- Mục tiêu là "niềm tin có cân chỉnh": không tin mù quáng, cũng không bác bỏ hết. Trước mỗi việc bạn tự hỏi: việc này nằm ở đâu trên bốn dải phổ, và nếu sai thì mất gì.
- Không hứa "học xong là hết bị AI nói sai". Hứa: học xong bạn biết khi nào cần kiểm lại.
- Tránh nói về giao diện claude.ai chi tiết (menu, tên nút) vì thay đổi; chỉ nói chung là web, desktop, di động [F8].

## Thử ngay: hỏi Claude về chính nó
<!-- vai trò: thử ngay -->
- Mở claude.ai, dán prompt mẫu (một câu hỏi chạm vào đặc tính "kiến thức" và "dự đoán token").
- Cho người học xem một output chạy thật để so sánh, nhấn mạnh: đó là chạy bằng Claude Code với tool tắt [F5], nên khác claude.ai ở chỗ không có tìm kiếm web. Câu trả lời của bạn có thể khác; khác biệt đó chính là điểm học.
- Quan sát: (1) model nêu mốc cutoff; (2) model nói rõ có hay không tra Internet; (3) nhắc đến việc sau mốc đó nó có thể không biết.
- Hỏi lại cùng câu một lần nữa trong cuộc trò chuyện mới: câu chữ khác dù ý gần giống. Đó là dấu vết của sinh văn bản có yếu tố ngẫu nhiên (sampling) [F4]; bài sau giải thích.
{{BLOCK:prompt-thu-ngay}}
{{BLOCK:run-thu-ngay}}

## Lộ trình và bước tiếp theo
<!-- vai trò: tóm tắt -->
- Khóa 1 gồm: AI là gì, tính cách của AI hình thành thế nào, rồi đi sâu từng đặc tính trong bốn đặc tính (người viết văn chỉ nêu theo thứ tự này, không bịa số bài).
- Bài kế tiếp: "AI là gì" (phân biệt AI tạo sinh với AI phân loại; model khác sản phẩm).
- Nhắc lại: bốn đặc tính + một câu hỏi cho mỗi cái.

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
