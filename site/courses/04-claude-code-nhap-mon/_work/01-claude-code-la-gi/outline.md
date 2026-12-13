---
title: "Claude Code là gì và nó làm việc thế nào"
minutes: 25
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file", "prompt", "tool" (khi nói tool Claude gọi). Đây là bài mở đầu khóa 4. Người học đã học khóa 1-3: KHÔNG giải thích lại "model khác sản phẩm"; chỉ nhắc một câu và trỏ về khóa 3 bài 01 (../../03-he-sinh-thai-va-chon-model/lessons/01-gioi-thieu.md). Bài này KHÔNG có bước cài đặt và KHÔNG chép lệnh cài (bài 02 lo); chỉ nói Claude Code cần gói Pro trở lên. Không nêu giá. Mọi tên chế độ, tên tool, phím lấy từ facts; không thêm phím tắt hay slash command ngoài những cái có trong facts/blocks. Phiên bản Claude Code lần đầu nhắc: giải thích "số phiên bản trên máy bạn có thể khác". Tên mục trên giao diện có thể đổi: khi nhắc tên nhãn thì thêm "(tên có thể khác)". Đừng kể lại nội dung của block ngay trước/sau block. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nói được Claude Code là gì bằng một câu: trợ lý lập trình dạng agent, đọc code, sửa file, chạy lệnh ngay trên máy bạn [F1] [F6]
- Kể được vòng lặp agent gồm ba giai đoạn và chỉ ra giai đoạn nào đang diễn ra khi xem Claude làm việc [F5]
- Gọi tên các nhóm tool và nhận ra khi Claude gọi `Read`, `Edit`, `Write` hay `Bash` [F7] [F8]
- Đọc đúng chế độ quyền đang bật, biết nhấn `Shift+Tab` để đổi, và biết chế độ nào không được bật trên máy làm việc [F10] [F11] [F12] [F15]
- Biết đây là khóa làm việc trên một app thật (`pocket-ledger`) từ bài 02, không phải khóa chỉ đọc

## Claude Code khác chat trên claude.ai ở điểm nào
<!-- vai trò: giải thích -->
- Nhắc một câu về khóa 3: cùng một họ model, khác "sản phẩm" bao quanh (link khóa 3 bài 01) [F6]
- Chat trên claude.ai: bạn dán code vào, Claude trả lời bằng chữ. Claude Code: nó tự vào dự án, đọc file, sửa file, chạy lệnh, xem kết quả [F1] [F6]
- Claude Code là lớp bao quanh model: cung cấp tool và quản lý context mà model nhìn thấy (thuật ngữ agentic harness, giải thích ngắn) [F6]
- Việc nó nhìn thấy khi bạn chạy `claude` trong một thư mục: file trong dự án, terminal, trạng thái git, CLAUDE.md (bài 05) [F19]
- Cần gói Pro trở lên, hạn mức dùng chung với claude.ai; không cần API key; xem hướng dẫn cài đặt ở bài 02 {{BLOCK:callout-plan-limit}} [F4]

## Bốn nơi chạy và vì sao khóa này dùng terminal
<!-- vai trò: giải thích -->
- Cùng một Claude Code, nhiều "surface": terminal, VS Code, JetBrains, Desktop app (tab Code), web [F1]
{{BLOCK:table-surfaces}}
- Cả năm nối vào cùng engine, nên CLAUDE.md và settings dùng chung [F2]
- Khóa này dùng terminal vì mọi lệnh hiện nguyên văn, dễ chép và dễ so; VS Code chỉ để xem file cho tiện [F1]
- Có ba môi trường chạy (Local, Cloud, Remote Control); khóa này chỉ dùng Local, nghĩa là code chạy ngay trên máy bạn [F18]

## Vòng lặp agent và các tool
<!-- vai trò: giải thích -->
- Ba giai đoạn: thu thập context, hành động, kiểm chứng; chúng trộn vào nhau, lặp đến khi xong [F5]
{{BLOCK:fig-loop}}
- Tool là thứ làm Claude "hành động" được; không có tool, Claude chỉ trả lời bằng chữ; mỗi tool call trả thông tin mới để quyết định bước sau [F6] [F7]
{{BLOCK:table-tools}}
- Ví dụ trong docs: "fix the failing tests" thành sáu bước (chạy test, đọc lỗi, tìm file, đọc file, sửa, chạy lại) [F7]
- Ví dụ chạy thật trên pocket-ledger: một yêu cầu chỉ đọc, hai lượt tool call rồi trả lời; giải thích nó thuộc giai đoạn nào [F9]
{{BLOCK:trace-demo}}
- Bạn nằm trong vòng lặp: ngắt bằng `Esc`, gõ chỉnh hướng, hoặc nhờ làm lại [F5]
- Claude Code có thể sai: hiểu nhầm, làm quá tay, báo xong khi chưa kiểm tra; cách giảm: cho nó cách tự kiểm (test), và bạn xem diff (bài 03) [F21]

## Quyền hạn: Claude được làm gì mà không hỏi bạn
<!-- vai trò: giải thích -->
- Mọi hành động đi qua lớp quyền; "chế độ quyền" quyết định cái gì chạy thẳng, cái gì hỏi bạn, cái gì bị chặn [F10]
{{BLOCK:table-modes}}
- Mặc định lúc mở phiên: auto mode (từ v2.1.283), không phải Manual; auto dùng một model classifier chặn việc rủi ro (như `curl | bash`, force push, deploy production) và quay lại hỏi nếu bị chặn 3 lần liên tiếp [F11] [F14]
{{BLOCK:callout-default-mode}}
- Cách xin quyền ở Manual: lệnh Bash và sửa file hiện hộp thoại có lựa chọn đồng ý, "đồng ý và đừng hỏi lại", từ chối; "đừng hỏi lại" với Bash lưu theo từng repo và từng lệnh, với sửa file chỉ đến hết phiên [F16]
- Đổi chế độ: `Shift+Tab` xoay vòng, hoặc `claude --permission-mode <tên>`; thanh trạng thái hiện chế độ đang bật [F12] [F13]
{{BLOCK:callout-bypass}}
- Hai lưới an toàn khác nhau: `Esc` dừng ngay; checkpoint và git để quay lại (chi tiết bài 04) [F17]
{{BLOCK:callout-esc-undo}}

## Thử ngay: đoán vòng lặp trước khi xem nó chạy
<!-- vai trò: thử ngay -->
- Mục đích: kiểm tra bạn đã hiểu vòng lặp; bài 02 bạn sẽ xem nó chạy thật trên máy mình
- Làm một câu dự đoán dưới đây, bấm xem đáp án, so với ví dụ chạy thật ở mục trước
{{BLOCK:try-predict}}
- Việc tiếp theo: làm hết bài này, qua bài 02 để cài và chạy `claude` lần đầu (nhắc: lúc đó nhớ kiểm tra chế độ quyền)

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
