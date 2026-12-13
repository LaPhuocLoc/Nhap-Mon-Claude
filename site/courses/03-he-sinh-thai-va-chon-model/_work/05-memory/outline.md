---
title: "Memory trên claude.ai: hoạt động thế nào và bạn kiểm soát ra sao"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Khóa 1 bài 06 đã nói qua Memory và Projects; bài này đào sâu cơ chế sản phẩm và quyền kiểm soát, KHÔNG dạy lại context window. KHÔNG có ví dụ "Claude trả lời" nào (cơ chế Memory không chạy được qua `claude -p`, xem F15): mọi thứ là việc người học tự làm. Tuyệt đối KHÔNG viết "tách biệt hoàn toàn" hay "không bao giờ lẫn sang" về Memory của Project (đó là lỗi của bản cũ, xem F10). Mọi đường dẫn giao diện phải kèm "(tên mục có thể khác)"; Memory thay đổi nhanh nên mọi khẳng định theo gói phải ghi "theo Help Center, tra ngày 13/12/2026". -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Giải thích Memory lưu và dùng lại thông tin ra sao hiện nay (theo từng topic, không phải tóm tắt cuối chat) và phân biệt nó với chat search [F1] [F2] [F4]
- Nói đúng Memory có ở gói nào và ai kiểm soát [F5]
- Phân biệt memory của Project và memory của tài khoản, và biết cách tách hẳn [F10]
- Xem, sửa, xóa, tạm dừng Memory, tắt cho một chat, dùng chat ẩn danh; biết giới hạn của việc xóa [F6] [F7] [F8] [F11] [F12]
- Tự kiểm toán Memory của chính bạn

## Memory hoạt động thế nào hiện nay
<!-- vai trò: giải thích -->
- Nhắc một câu về khóa 1: mỗi chat mới là trang giấy trắng; Memory là một cách có chủ đích đưa thông tin sang chat khác
- Lưu: theo từng topic ngay trong lúc trò chuyện, không phải chờ cuối chat để tóm tắt; bạn cũng có thể nhờ "hãy nhớ điều này" [F1]
- Dùng lại: Claude có thể tự lấy memory liên quan khi trả lời; tính năng này triển khai dần trên Pro, Max, Ultra và không áp dụng trong project, chat chia sẻ, chat ẩn danh hay chat đã tắt memory [F2]
- Dọn nền: trên Pro, Max, Ultra, Claude định kỳ gộp mục trùng và đưa dòng cũ xuống mục "History", không thêm sự kiện mới; dòng bị gỡ giữ tối đa 30 ngày [F3]
{{BLOCK:callout-how-it-works}}
- Chat search là việc khác: tìm lại chat cũ (gói trả phí), có công tắc riêng "Search and reference chats"; chat ẩn danh không bao giờ bị tìm [F4]
{{BLOCK:table-memory-vs-search}}

## Ai có Memory, ai kiểm soát
<!-- vai trò: giải thích -->
- Free, Pro, Max, Ultra: mặc định bật [F5]
- Team, Enterprise: owner tổ chức quyết định; hầu hết tổ chức tạo từ 31/10/2026 trở đi mặc định bật, tổ chức cũ hơn mặc định tắt; một số loại tổ chức không tự bật [F5]
- Owner tắt được cho cả tổ chức nhưng không xem hay sửa được memory từng thành viên [F5]
{{BLOCK:table-memory-plans}}
- Nhập hoặc xuất memory giữa Claude và AI khác: tính năng thử nghiệm, không hướng dẫn từng bước trong bài [F13]
{{BLOCK:callout-plan-verify}}

## Project và tài khoản: memory của ai, dùng ở đâu
<!-- vai trò: giải thích -->
- Mỗi project có memory riêng; Claude dùng nó cùng với memory tài khoản, nhưng không dùng memory của project khác [F10]
- Muốn tách hẳn một project khỏi memory tài khoản: tắt "Use account memory" ở mục Memory trên trang project [F10]
{{BLOCK:fig-memory-scope}}
- Sửa lại hiểu lầm hay gặp (và từng có trong bản cũ của khóa này): "Memory của Project tách biệt hoàn toàn, thông tin khách A không bao giờ lẫn sang B"; đúng là hai project không dùng memory của nhau, nhưng memory tài khoản vẫn được dùng trong project trừ khi bạn tắt [F10]
{{BLOCK:callout-project-correction}}
- Ứng dụng: việc nhạy cảm theo khách hàng, tạo project riêng và tắt "Use account memory"; việc chung, để mặc định
- Nhắc: tự động lấy lại memory (retrieval) không áp dụng trong project [F2]; khi nào cần bối cảnh trong project thì đưa vào knowledge hoặc instructions (bài 03)

## Quyền riêng tư và kiểm soát
<!-- vai trò: lời khuyên -->
- Nhìn và sửa: Settings, mục Your Claude, "Manage" cạnh "Your memory", đọc, sửa, xóa từng topic; hoặc nhờ Claude quên một điều ngay trong chat [F8]
- Tạm dừng và xóa hết: "Pause memory" giữ nhưng ngừng dùng và ngừng ghi mới; "Reset memory" xóa vĩnh viễn tất cả, kể cả memory project, không hoàn tác [F6]
- Tắt cho một chat: dấu "+" trong chat mới, tắt Memory trước tin đầu tiên; chat vẫn có trong lịch sử; chat ẩn danh thì không vào cả memory lẫn lịch sử; lưu ý ở Team/Enterprise, chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức [F7] [F11]
- Chủ đề nhạy cảm: mặc định không lưu (sức khỏe, tôn giáo, chính trị, bản dạng giới...); bật thì chỉ áp dụng từ lúc bật; một số thông tin không bao giờ lưu (giấy tờ định danh, tiền án, số tài khoản tài chính, tình trạng nhập cư) [F9]
- Giới hạn của việc xóa: xóa chat không xóa memory sinh từ chat đó; xóa memory không xóa chữ trong chat đã dùng; bản sao dữ liệu đã xóa có thể còn tối đa 30 ngày, hoặc lâu hơn nếu luật hoặc chính sách an toàn yêu cầu [F12]
{{BLOCK:callout-privacy}}
- Thói quen đề xuất của khóa (không phải quy định chính thức): xem lại Memory định kỳ, sửa hay xóa mục đã sai hoặc cũ, vì mục cũ có thể làm lệch câu trả lời

## Thử ngay: kiểm toán Memory của bạn
<!-- vai trò: thử ngay -->
- Mục tiêu: nhìn tận mắt Claude đang nhớ gì về bạn, thử thêm, thử tắt, rồi dọn [F6] [F7] [F8]
- Không có đáp án mẫu: kết quả phụ thuộc cài đặt và dữ liệu tài khoản của bạn; bài dặn ghi lại trạng thái cài đặt [F15]
{{BLOCK:try-memory-audit}}
- Bài mở rộng cho người có Project: kiểm tra công tắc "Use account memory" và thử một việc nhạy cảm theo khách hàng [F10]
{{BLOCK:try-project-memory}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
