---
title: "Tìm kiếm web và Research: khi nào dùng, kiểm tra nguồn thế nào"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Giao diện đang đổi (trải nghiệm mới không có công tắc web search, Research bật qua dấu "+" hoặc /deep-research [F2] [F3]): mọi tên nút phải kèm "(tên mục có thể khác)". KHÔNG nêu thời gian chạy Research như cam kết; KHÔNG nói Research "luôn chính xác" hay "trích dẫn đảm bảo đúng". Ví dụ "Claude trả lời" CHỈ lấy block run-search; nói rõ đó là Claude Code (`claude -p`) có tool WebSearch, KHÔNG phải tìm kiếm của claude.ai. Dùng "ảo giác (hallucination)" ở lần nhắc đầu. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Phân biệt ba lựa chọn khi cần thông tin: tìm kiếm web, Research, và để Claude suy luận không tra cứu [F1]
- Biết cách bật từng cái, ở gói nào có, và những điều kiện đi kèm (Research cần gói trả phí; web search là điều kiện ở giao diện cũ, còn trải nghiệm mới không có công tắc) [F2] [F3]
- Làm được quy trình kiểm tra nguồn năm bước trên kết quả Claude trả về [F7]
- Tự chạy một câu hỏi có tìm kiếm trên claude.ai của bạn và đối chiếu với trang chính thức [F5]

## Ba lựa chọn khi cần thông tin
<!-- vai trò: giải thích -->
- Nhắc lại lý do: model có mốc kiến thức (các model hiện hành dừng ở tháng 6/2026), nên chuyện mới hơn cần nguồn bên ngoài; chi tiết ở khóa 1 bài 05 [F6]
- Tìm kiếm web: câu hỏi thực tế đơn giản, một hai lần tra cứu; ví dụ tin mới, thông tin một công ty [F1]
- Research: việc thu thập rộng, nhiều nguồn, theo Help Center cần từ năm lần gọi tool trở lên trong khoảng một đến ba phút (đây là dấu hiệu để chọn việc, không phải cam kết thời gian); kết quả là báo cáo dài [F1]
- Suy luận không tra cứu (extended thinking, tên mục có thể khác): bài toán, gỡ lỗi code, cân nhắc nhiều góc nhìn không cần tin mới; có thể kết hợp với Research [F1]
{{BLOCK:table-three-modes}}
- Mẹo chọn nhanh: hỏi "trả lời được bằng một hai lần tra không?"; được thì web search, không thì Research [F1]

## Bật thế nào và có ở gói nào
<!-- vai trò: giải thích -->
- Web search: dấu "+" ở góc dưới bên trái, chọn Web search; có trên các gói kể cả Free; trải nghiệm mới thì không có công tắc, Claude tự tìm khi thấy hữu ích; Team và Enterprise cần owner bật cho workspace trước [F2]
- Research: chỉ gói trả phí; giao diện cũ: cần bật web search rồi "+" > Research (chỉ báo xanh); trải nghiệm mới (gộp Chat và Cowork, không quay lại được; Team/Enterprise chỉ khi bật "Chat and Cowork unified"): không có công tắc web search, Claude tự tìm khi thấy hữu ích, mở Research bằng /deep-research hoặc "+" [F3]
- Bên trong: Research chạy bằng Claude Opus 5.5 và dự phòng Opus 4.8 bất kể model bạn chọn cho chat; nếu admin (Team/Enterprise) tắt cả hai thì Research không chạy; dùng hạn mức nhanh hơn chat thường [F3]
{{BLOCK:callout-plan-verify}}
- Connector: Research dùng được Google Workspace và connector bật cho chat, tool chạy không hỏi duyệt từng lần; trên di động chỉ tìm web [F3]
{{BLOCK:callout-research-connectors}}
- Riêng tư của web search: có thể dùng vị trí xấp xỉ từ địa chỉ IP để trả kết quả địa phương; tìm kiếm tính vào giới hạn dùng, gói Free reset mỗi 5 giờ [F2]

## Ví dụ chạy thật: có tìm kiếm và không tìm kiếm
<!-- vai trò: ví dụ -->
- Đoán trước: hỏi giá model rẻ nhất hiện nay khi KHÔNG có tìm kiếm, Claude sẽ làm gì? [F5]
{{BLOCK:predict-search}}
- Nói rõ trước khi cho xem: chạy bằng Claude Code với tool tìm web của nó, KHÔNG phải claude.ai; một lần chạy mỗi bên; ở lần có tìm kiếm mình có dặn "ghi nguồn URL" [F5]
{{BLOCK:run-search}}
- Điều nên nhìn: bên không tìm nói thẳng giới hạn và đưa số cũ kèm cảnh báo; bên có tìm kiếm liệt kê model đúng và dẫn link; mình đã mở hai trang đó và đối chiếu: khớp tại ngày 13/12/2026 [F5]
- Chỉ nói theo một lần chạy: ở lần chạy này, model nói rõ giới hạn thay vì đoán; không kết luận model mới hiếm khi đoán bừa; bên không tìm vẫn không biết bốn model hiện hành, nên nếu bạn bỏ qua cảnh báo thì bạn dùng số cũ; lưu ý bên có tìm kiếm có thêm yêu cầu ghi nguồn nên hai bên không so công bằng hoàn toàn [F5]
{{BLOCK:callout-run-caveat}}

## Kiểm tra nguồn: năm bước
<!-- vai trò: lời khuyên -->
- Có nguồn không có nghĩa là đúng: Claude có thể hiểu sai trang, hoặc trích dẫn đúng trang nhưng sai ý; ảo giác (hallucination) vẫn có thể lọt vào bản tổng hợp; vì vậy mới cần tự kiểm [F4] [F7]
- Năm bước: (1) mở link thật, đừng chỉ đọc tên nguồn; (2) tìm trong trang đúng câu hoặc con số Claude nói; (3) nguồn gốc hay chỉ trang đăng lại; (4) ngày của nguồn; (5) con số quan trọng thì chéo với nguồn thứ hai [F7]
{{BLOCK:checklist-sources}}
- Với báo cáo dài của Research: đừng kiểm hết, chọn ba ý quan trọng nhất cho quyết định của bạn, ưu tiên con số và ngày; nhờ Claude liệt kê "ý, nguồn, đoạn trích" rồi tự mở [F7]
- Khi nguồn là tài liệu nội bộ đã kết nối: kiểm vẫn như vậy, vì hiểu sai vẫn có thể xảy ra

## Thử ngay: hai phép thử trên claude.ai của bạn
<!-- vai trò: thử ngay -->
- Phép thử A (mọi gói): bật web search (nếu có công tắc), hỏi đúng câu ví dụ và mở trang chính thức đối chiếu; ghi lại model bạn thấy và kết quả khớp hay lệch [F2] [F5]
{{BLOCK:try-websearch}}
- Phép thử B (gói trả phí): chạy Research cho một câu hỏi thật từ công việc; chọn ba ý, kiểm theo năm bước; ghi lại bao nhiêu ý đúng hoàn toàn, đúng một phần, sai [F3] [F7]
{{BLOCK:try-research}}
- Nếu bạn dùng Free: làm A, rồi làm B bản thu nhỏ (tự chia câu hỏi thành ba câu con và tìm từng câu); ghi lại bạn mất bao lâu, để thấy giá trị của việc Research làm tự động [F3]

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
