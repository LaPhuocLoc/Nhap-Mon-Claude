---
title: "Bản đồ hệ sinh thái Claude và khóa học này đi qua những đâu"
minutes: 15
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Đây là bài mở đầu khóa 3. Người học đã học khóa 1 và 2 nên KHÔNG giải thích lại "model khác sản phẩm" dài dòng: chỉ một câu nhắc và trỏ về khóa 1, bài 02. Mọi con số/tên model lấy từ facts. Tên mục trên giao diện có thể đổi: khi nhắc tên nút thì thêm "(tên mục có thể khác)". KHÔNG nêu giá gói. KHÔNG viết "bốn quyết định" hay khung 3 bậc cũ. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Gọi tên đúng ba "cửa vào" của Claude: claude.ai, Claude Code, Claude API, và nói mỗi cửa dành cho việc gì [F2] [F3] [F4]
- Biết cả ba cửa dùng chung một họ model, nên "Claude" là tên của cả model lẫn sản phẩm (nhắc ngắn khóa 1 bài 02) [F1] [F4] [F9]
- Nói được mình đang ở gói nào và gói đó có gì: Free khác Pro ở những tính năng nào mà khóa này sẽ dùng [F6]
- Biết khóa này đi qua những gì: điểm bắt đầu trong claude.ai (Chat, Projects, Artifacts), Research và tìm kiếm web, Memory, rồi chọn model

## Một Claude, nhiều cửa vào
<!-- vai trò: giải thích -->
- Cùng một họ model nhưng có nhiều chỗ để dùng, giống một dịch vụ có app, có công cụ cho dân kỹ thuật, có cổng cho lập trình viên [F4]
- Cửa 1, claude.ai: web, Claude Desktop (Mac, Windows), ứng dụng di động; dùng bằng giao diện, không cần viết code; đây là cửa của khóa này [F2]
- Cửa 2, Claude Code: công cụ làm việc với file và code ngay trên máy bạn; chạy ở terminal, IDE, app Desktop (tab Code) và web; cần gói trả phí; học ở khóa 4 và 5 (sắp ra mắt) [F3] [F10]
- Cửa 3, Claude API (Claude Platform): chương trình của bạn gọi model, tính tiền theo token, có SDK; học ở khóa 8 (sắp ra mắt) [F4] [F5]
{{BLOCK:fig-map}}
- Còn có Cowork và Claude in Chrome (đều có trong Help Center): khóa này chỉ nhắc tên, không đi sâu; riêng Cowork, chỉ nói "có ở Claude Desktop trên các gói trả phí; trên web và di động tùy gói" [F2] [F8]

## Cùng model, khác chỗ đứng
<!-- vai trò: giải thích -->
- Nhắc một câu: khóa 1 đã nói model là cỗ máy viết văn bản, sản phẩm là lớp bao quanh nó (tool, bộ nhớ, giao diện); bài này đặt tên cho các lớp bao quanh đó [F9]
- Bốn model hiện hành, ID và vai trò (chỉ liệt kê, chưa dạy cách chọn) [F1]
{{BLOCK:table-models}}
- Vì sao quan trọng: cùng một model nhưng trong claude.ai có Projects, Artifacts, Memory, còn qua API thì những thứ đó bạn phải tự dựng; ngược lại Claude Code có quyền đụng vào file trên máy mà chat thường không có [F3] [F4]
- Giao diện đang thay đổi: trải nghiệm mới gộp Chat và Cowork thành một điểm vào, triển khai theo đợt, nên nút của bạn có thể khác ảnh trong bài [F7]
{{BLOCK:callout-ui-changes}}

## Gói tài khoản: Free dùng được những gì
<!-- vai trò: giải thích -->
- Sáu tên gói: Free, Pro, Max, Ultra, Team, Enterprise; khóa này chỉ cần Free, tính năng nào cần gói trả phí sẽ nói rõ ở từng bài [F2] [F6] [F10]
- Free có: web search, Memory, Artifacts, tối đa 5 project, model Sonnet và Haiku; Free không có: Research, Claude Code [F6]
{{BLOCK:table-plans}}
- Không nêu giá: giá và hạn mức đổi theo thời điểm, nên xem trang giá chính thức [F6]
- Không cần API key ở khóa 1 đến 3; API không có gói miễn phí nên đây cũng là lý do khóa này không dùng nó [F5]
{{BLOCK:callout-plan-verify}}

## Khóa này đi qua những gì
<!-- vai trò: lời khuyên -->
- Bài 2: kỳ vọng đúng với AI tạo sinh trong công việc hằng ngày (ôn nhanh khóa 1)
- Bài 3: Chat, Projects, Artifacts: chọn điểm bắt đầu cho một việc, có so sánh chạy thật
- Bài 4: tìm kiếm web và Research: khi nào dùng cái nào, cách kiểm tra nguồn
- Bài 5: Memory: nó hoạt động thế nào, kiểm soát ra sao
- Các bài sau: chọn model theo việc và giới hạn dùng (khóa này kết thúc ở đó); không hứa nội dung cụ thể hơn vì do bài khác phụ trách
- Nguyên tắc cả khóa: giao diện đổi nhanh, nên bài dạy "việc này dùng cái gì và vì sao", không học thuộc vị trí nút

## Thử ngay: kiểm kê tài khoản của bạn
<!-- vai trò: thử ngay -->
- Mở claude.ai, tìm bộ chọn model và ghi lại model nào bạn thấy (danh sách phụ thuộc gói) [F2] [F6]
- Tìm Settings, mục Capabilities, ghi những công tắc bạn thấy (ví dụ tạo file, Memory)
- Hỏi Claude một câu nhỏ để làm quen: prompt mẫu trong block
{{BLOCK:try-inventory}}
- Mục đích: có sẵn một "bản đồ tài khoản của mình" để so với các bài sau

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
