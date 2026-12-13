---
title: "Review code cùng Claude Code: đọc diff, tìm lỗi, viết test trước khi sửa"
minutes: 40
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file", "prompt". Bài này KHÔNG tiết lộ vị trí hai lỗi cài sẵn trước phần "Thử ngay"; chỉ nêu loại lỗi ở khối gợi ý (có thể gập). Mọi output của Claude lấy từ block terminal (chụp thật), không tự viết. Thuật ngữ: diff (phần khác biệt giữa hai phiên bản code, giải thích lần đầu), test (bài kiểm tra tự động). Giả định người học đã biết khởi động `claude`, trả lời hộp thoại xin quyền và dùng `/clear` ở các bài trước. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Đọc diff của một thay đổi bằng `/diff` và biết ba thứ cần để ý trước [F1]
- Viết prompt review khiến Claude báo lỗi có bằng chứng, chưa sửa vội [F4] [F5] [F6]
- Dùng `/code-review` làm bước kiểm tra thứ hai bằng một phiên chưa thấy cuộc trò chuyện [F2] [F3]
- Bắt Claude viết test làm lỗi hiện ra trước, rồi mới sửa, rồi chạy `pnpm check k4-b06` để tự chấm [F5] [F10]

## Vì sao phải review đoạn code Claude vừa viết
<!-- vai trò: giải thích -->
- Bản tóm tắt cuối của Claude có thể đúng từng chữ mà vẫn bỏ sót thay đổi bạn cần biết; phiên vừa viết code không phải người review khách quan nhất [F3]
- Bạn không cần hiểu từng dòng: bắt đầu từ tên file, rồi dò ba dạng dấu hiệu
{{BLOCK:callout-diff-checklist}}
- Khi Claude báo "đã xong", hãy đòi bằng chứng: lệnh đã chạy và output, không chấp nhận mỗi câu "test đều pass" [F4]
- Hai lớp kiểm tra: bạn đọc diff (lớp 1) và một reviewer chưa thấy quá trình viết (lớp 2) [F3]

## Đọc diff: xem Claude đã đổi gì
<!-- vai trò: giải thích -->
- `/diff` cho xem thay đổi trong thư mục làm việc, gồm cả những gì Claude vừa sửa [F1]
- Diff đọc từ git, nên dự án phải nằm trong git repository (lab đã là repo); file mới tạo chưa thêm vào git có thể không hiện nội dung, mở file đó trực tiếp
{{BLOCK:terminal-git-log}}
- Cách đọc: tên file trước (file nào không liên quan tới việc đã yêu cầu?), rồi dòng bị xóa (-) và dòng thêm (+)
- Muốn hoàn tác cả một lượt sai: `/rewind` (hoặc nhấn `Esc` hai lần khi ô nhập trống) [F7]

## Prompt review: hỏi gì, và đừng cho sửa vội
<!-- vai trò: lời khuyên -->
- Bốn phần của một prompt review tốt: phạm vi ("thay đổi gần đây nhất"), loại lỗi cần soi, định dạng báo cáo (vị trí + cách tái hiện), và "chưa sửa" [F5] [F6]
{{BLOCK:prompt-review}}
- Với app tiền bạc, nêu sẵn các nhóm lỗi hay gặp: làm tròn, chia cho 0, đầu/cuối tháng, múi giờ; chỉ là gợi ý nhóm, không tiết lộ lỗi cụ thể [F9]
- `/code-review`: skill có sẵn, mở một reviewer mới; chọn mức bằng `low`, `medium`, `high`…; `low` ít cảnh báo nhầm hơn; chưa nên dùng `--fix` ở lần đầu vì bạn chưa phán xét xong từng phát hiện [F2]
{{BLOCK:callout-code-review}}
- Phân loại từng phát hiện thành ba nhóm: sửa ngay, hỏi lại lý do, để sau; báo động giả là bình thường, đòi Claude chỉ ra cách tái hiện [F6]

## Test trước, sửa sau
<!-- vai trò: giải thích -->
- Với mỗi lỗi nghi ngờ: nhờ Claude viết test thất bại chứng minh lỗi tồn tại, chạy cho thấy test đỏ, rồi mới sửa tới khi xanh [F5]
- Lợi ích: loại báo động giả (test không đỏ thì chưa phải lỗi), và có sẵn bảo vệ chống lỗi quay lại
{{BLOCK:prompt-test-first}}
- Nhắc Claude không sửa test cho khớp code sai: đây chính là dấu hiệu "test bị làm yếu" ở mục diff [F4]
- Sau khi sửa: xem lại `/diff` một lần nữa, thay đổi có đúng phạm vi hai lỗi không

## Thử ngay: bài tập stage k4-b06
<!-- vai trò: thử ngay -->
- Mục tiêu: stage `k4-b06-start` có 2 lỗi cài sẵn trong thay đổi gần đây; bạn nhờ Claude Code review, tìm ra, viết test, sửa, rồi `pnpm check k4-b06` đạt [F10]
{{BLOCK:lab-setup}}
{{BLOCK:terminal-check-fail}}
- Bước 1: review (prompt ở mục trước); ghi ra giấy hai nhận định trước khi cho Claude sửa
- Bước 2: test trước; bước 3: sửa; bước 4: `pnpm check k4-b06`
{{BLOCK:terminal-check-pass}}
{{BLOCK:hint-ladder}}
- Tự đánh giá: Claude có báo thêm lỗi không có thật không? Bạn xử lý thế nào (hỏi lại lý do, đòi tái hiện)?
{{BLOCK:callout-safety-review}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
