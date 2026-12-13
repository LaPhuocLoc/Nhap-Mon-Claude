---
title: "Chat, Projects và Artifacts: chọn nơi bắt đầu cho từng việc"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Mọi tên nút, tên mục trên claude.ai khi nhắc phải thêm "(tên mục có thể khác)" ít nhất một lần mỗi mục; giao diện đang đổi [F1]. Chỉ dạy Project kiểu cổ điển (classic) [F3] [F7]. KHÔNG nói "ba điểm bắt đầu ngang hàng": Artifact là dạng đầu ra tạo trong chat, kể cả chat trong Project [F10]. KHÔNG dùng số phút "40 và 25" của bản cũ. Ví dụ "Claude trả lời" CHỈ lấy block run-compare; nói rõ đó là mô phỏng bằng Claude Code (`claude -p`), KHÔNG phải claude.ai. Phần giao diện claude.ai là việc người học tự làm (mục "Thử ngay"). -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Phân biệt Chat, Project và Artifact: mỗi thứ giải quyết việc gì [F3] [F8] [F10]
- Biết một Project có hai phần bạn tự đặt (instructions và knowledge) cộng memory riêng của nó, và biết khi nào đáng tạo [F4] [F5] [F6]
- Tự tạo một Project và một Artifact trên claude.ai của mình, và biết việc nào cần gói trả phí [F3] [F4] [F8]
- Chọn nơi bắt đầu cho một việc cụ thể bằng ba câu hỏi [F10]

## Chat và Projects: hai nơi để bắt đầu một việc
<!-- vai trò: giải thích -->
- Chat: điểm bắt đầu mặc định, cuộc trò chuyện tự do; hợp câu hỏi lẻ, bản nháp nhanh, thử prompt; chat được lưu vào lịch sử, và gói trả phí có thể tìm lại chat cũ; Memory cũng đưa thông tin sang chat khác (chi tiết ở bài 05) [F2]
- Dấu hiệu Chat đã "hết sức": tuần nào bạn cũng mở chat mới rồi dán lại đúng đoạn bối cảnh cũ
{{BLOCK:callout-chat-limit}}
- Project: không gian có lịch sử chat và knowledge riêng; mở được trên mọi gói, Free tối đa 5 project [F3]
- Hai phần bạn tự đặt: instructions (cách Claude phải trả lời trong mọi chat của project) và knowledge (tài liệu, file văn bản, đoạn code tải lên một lần) [F4] [F5]
{{BLOCK:table-project-parts}}
- Điều Project không làm: context không tự mang qua các chat nếu bạn không đưa vào knowledge; chạy thử một ví dụ dưới đây [F5]
- Gói trả phí: khi knowledge nhiều gần chạm giới hạn context window, RAG tự bật để mở rộng sức chứa; Free thì không có [F4]
{{BLOCK:callout-project-plan}}
- Project có memory riêng; tách khỏi memory tài khoản bằng "Use account memory" (chi tiết ở bài 05) [F6]
- Nhắc một câu: có bản Project mới (beta, có "coordinator") đang triển khai hạn chế; bài chỉ dạy bản cổ điển [F7]

## Artifacts: khi kết quả là một sản phẩm
<!-- vai trò: giải thích -->
- Artifact, theo Help Center, là bất cứ thứ gì Claude làm ra mà bạn sẽ đưa cho người khác xem (dùng như diễn giải, ghi nguồn; không trích câu "significant, self-contained..."): tài liệu, bộ slide, thiết kế, dashboard, công cụ tương tác nhỏ; hiện cạnh khung chat, bạn sửa, xem lại, chia sẻ [F8]
- Có trên mọi gói; muốn tạo hoặc sửa trong chat cần bật "Create and edit files" ở Settings, mục Capabilities [F8]
{{BLOCK:callout-artifact-setting}}
- Hai kiểu hay gặp: chat artifact (Claude tự tạo khi đầu ra dài, dùng lại được) và template artifact (Docs, Slides, Design có trên mọi gói kể cả Free; Data chỉ gói trả phí; Motion beta chỉ Team/Enterprise) [F9]
{{BLOCK:table-artifact-types}}
- Sửa: nhắc Claude trong chat, hoặc bôi đen một đoạn rồi bấm "Edit with Claude"; mỗi lần sửa lưu một phiên bản; "Undo" thuộc tính năng "inline beta" nên có thể chưa thấy; artifact mặc định riêng tư; xuất file theo từng loại (Docs: Word, PDF, Markdown, HTML, Google Docs; deck: PowerPoint, PDF; MP4 chỉ cho animation), đừng viết gộp [F9]
- Khi nào KHÔNG cần artifact: trả lời ngắn để trao đổi tiếp ngay trong chat

## So sánh chạy thật: cùng một tin nhắn, Chat và Project
<!-- vai trò: ví dụ -->
- Thiết lập: một tin nhắn ngắn về tiến độ ba việc giả định (A, B, C); một bên không cấu hình gì, một bên có "Project" gồm instructions và một quy ước rủi ro; mỗi bên chạy 2 trong 3 lần ghi trong facts [F11]
- Nhấn mạnh trước khi cho xem: đây là mô phỏng bằng Claude Code với system prompt, KHÔNG phải claude.ai [F11]
{{BLOCK:run-compare}}
- Điều nên nhìn: bên Chat tự thêm nhiều mục, bảng, kế hoạch tuần tới và lời mời bổ sung thông tin; bên Project đúng 3 mục, không mở đầu hay kết luận, Việc B gắn mức Cao (chỉ trong các lần chạy này) [F11]
- Điều không nên rút ra: Project không "thông minh hơn", chỉ là bạn đã nói trước cách làm; và mô phỏng này không đo thời gian tiết kiệm; thời gian bạn tự đo ở mục sau
{{BLOCK:callout-run-caveat}}

## Chọn nơi bắt đầu bằng ba câu hỏi
<!-- vai trò: lời khuyên -->
- Câu 1: việc này làm một lần hay lặp lại? Một lần thì Chat [F10]
- Câu 2: nếu lặp lại, bối cảnh nền có giống nhau và định dạng đầu ra có cố định không? Đúng từ 2 trong 3 điều (lặp lại, bối cảnh ổn định, định dạng nhất quán) thì đáng lập Project; đây là quy tắc của khóa học, không phải của Anthropic [F10]
- Câu 3: kết quả có cần mở ra dùng ngay như một sản phẩm (trang, bảng, tài liệu)? Có thì nhờ Claude tạo Artifact trong chat hoặc trong Project [F8] [F10]
{{BLOCK:fig-choose}}
- Ghi nhớ: có thể kết hợp; Project cho bối cảnh, Artifact cho sản phẩm
{{BLOCK:callout-rule}}

## Thử ngay: dựng một Project và một Artifact cho việc của bạn
<!-- vai trò: thử ngay -->
- Phần A (Free làm được): chọn một việc bạn lặp lại hằng tuần; tạo Project; điền instructions theo mẫu; tải một file knowledge ngắn; chạy cùng một tin nhắn trong Project và trong chat thường; ghi lại số lần phải nhắc thêm [F3] [F4] [F5]
{{BLOCK:try-project}}
- Phần B: bật "Create and edit files" nếu chưa có, nhờ Claude tạo một artifact bảng theo dõi, rồi sửa hai lần và thử "Undo" nếu thấy (tính năng beta) [F8] [F9]
{{BLOCK:try-artifact}}
- Ghi lại: việc bạn chọn, số lượt bạn phải chỉnh ở Chat và ở Project, bạn có muốn giữ Project này không

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
