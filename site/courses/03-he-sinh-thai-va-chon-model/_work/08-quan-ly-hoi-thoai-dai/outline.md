---
title: "Quản lý hội thoại dài trong claude.ai: chat mới, Projects và Memory"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Bài này KHÔNG giảng lại context window, "mất giữa chừng", bản bàn giao: đã có ở khóa 1, bài 06 "Bộ nhớ làm việc" (nhắc một câu, đúng tên bài, không chép lại). Bài này trả lời: claude.ai tự làm gì khi chat dài, bạn nên làm gì, ở đâu bấm gì. Mọi thông tin sản phẩm ghi "theo Help Center, tra ngày 13/12/2026" và kèm "(tên mục có thể khác)". Không nêu ngưỡng "sau X tin nhắn", không nêu số phút. Không tả hành vi của gói Free khi chat quá dài (trang chính thức không nói). -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nêu được claude.ai tự xử lý chat dài thế nào, trên gói nào, và điều kiện (code execution) [F1] [F2]
- Quyết định đúng lúc nào mở chat mới thay vì kéo dài chat cũ [F3] [F8] [F9]
- Chọn đúng nơi đặt thông tin: dán vào chat, Project knowledge, Project instructions, Memory, hay Skill [F3] [F4] [F9]
- Xem, sửa, tắt Memory cho một chat, và dùng Incognito khi cần [F5] [F7]
- Làm một lượt "kiểm tra sức khỏe" cho tài khoản của mình
- Nhắc: khái niệm context window và thói quen bản bàn giao đã học ở khóa 1, bài 06 "Bộ nhớ làm việc"

## Claude.ai tự lo gì khi chat dài
<!-- vai trò: giải thích -->
- Con số hiện hành trong claude.ai (gói trả phí): 1 triệu token với bốn model hiện hành; model cũ có thể 500 nghìn hoặc 200 nghìn; ghi "theo Help Center, tra 13/12/2026" [F1]
- Quản lý ngữ cảnh tự động: gần chạm giới hạn thì Claude tóm tắt các tin nhắn cũ để có chỗ, lịch sử đầy đủ vẫn còn; điều kiện: gói trả phí và đã bật code execution [F2]
{{BLOCK:callout-auto}}
- Cái giá: chat dài kích hoạt cơ chế này tốn hạn mức nhiều hơn; hiếm khi vẫn chạm giới hạn [F2] [F8]
- Gói Free: trang chính thức không nói gì, nên đừng giả định [F1] [F2]
- Hiểu đúng: "chứa được nhiều" khác "nhớ chính xác mọi chi tiết"; quay lại khóa 1, bài 06 nếu cần [F2]
{{BLOCK:w-auto}}

## Khi nào mở chat mới
<!-- vai trò: lời khuyên -->
- Dấu hiệu (đề xuất của khóa học): đổi sang việc khác; Claude lặp lại hoặc quên quy ước bạn nêu từ đầu; chat đã chồng nhiều lần sửa; sắp chạm giới hạn dùng [F8] [F9]
- Help Center cũng khuyên mở chat mới khi gần chạm giới hạn [F8]
- Cách mang theo thứ cần giữ: nhờ Claude viết bản bàn giao (khóa 1 bài 06) hoặc đặt tài liệu và quy ước vào Project [F9]
- Không có ngưỡng "bao nhiêu tin nhắn thì phải mở mới": nói thẳng điều này [F9]

## Dán vào chat, Project hay Memory
<!-- vai trò: giải thích -->
- Project: không gian riêng có lịch sử chat, kho kiến thức, hướng dẫn riêng; có cả ở Free (tối đa 5 project); trên gói trả phí, kho kiến thức lớn được RAG nạp từng phần liên quan, dung lượng mở rộng tới khoảng 10 lần [F3] [F4]
- Hướng dẫn Project nên ngắn: bối cảnh chung, nguyên tắc chính, vai trò của Claude [F3]
- Memory: lưu chủ đề về bạn; trong Project có memory riêng, và muốn tách hẳn phải tắt "Use account memory" ở trang Project [F5] [F6]
{{BLOCK:fig-where}}
{{BLOCK:table-where}}
- Nói rõ: bảng chọn là đề xuất của khóa học; Help Center không so sánh Project với việc dán file vào chat [F4] [F9]
- Giao diện Projects có phiên bản mới đang triển khai (beta): dặn "có thể khác bài" [F4]

## Memory: bốn thao tác dọn dẹp
<!-- vai trò: giải thích -->
- Cơ chế Memory (lưu theo topic, tự truy xuất, chat search) đã học ở bài 05 của khóa này; đây chỉ là bản nhắc thao tác, không dạy lại cơ chế
- Memory lưu theo chủ đề trong lúc trò chuyện, mặc định bật ở Free, Pro, Max, Ultra [F5]
- Xem và sửa: Settings > Your Claude, "Manage" cạnh "Your memory" (tên mục có thể khác) [F5]
- Tắt cho một chat: phải làm trước khi gửi tin đầu: chat mới, bấm "+", tắt "Memory" [F5]
- Incognito: chat không vào lịch sử hay memory; ở Team/Enterprise chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức [F7]
- Pro, Max, Ultra: Claude định kỳ rà soát, gộp trùng, đẩy dòng cũ vào History; dòng xóa giữ tối đa 30 ngày [F5]
{{BLOCK:callout-memory}}
{{BLOCK:callout-memory-security}}

## Thử ngay: kiểm tra sức khỏe tài khoản
<!-- vai trò: thử ngay -->
- Năm việc nhỏ, làm trên tài khoản thật của bạn, ghi lại điều bạn thấy [F5] [F7] [F8]
{{BLOCK:try-audit}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
