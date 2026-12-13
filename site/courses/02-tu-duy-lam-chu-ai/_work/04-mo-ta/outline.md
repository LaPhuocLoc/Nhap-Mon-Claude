---
title: "Description (mô tả): viết brief cho Pocket Ledger"
minutes: 35
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Viết được bản brief một trang cho Pocket Ledger (app quản lý chi tiêu cá nhân bằng VND): thêm khoản chi, danh mục, ngân sách tháng, dashboard.
- Nhờ Claude phản biện brief, trả lời các câu hỏi nó nêu và sửa brief thành bản v0.2.
- Phân biệt ba lớp của Description (sản phẩm, quy trình, cách AI cư xử) và viết "thế nào là xong" ở dạng kiểm được.
- Giữ lại brief này: khóa 4 dùng nó để dựng app. Bài này chưa viết code.

## Description không chỉ là viết prompt
<!-- vai trò: giải thích -->
- Description (mô tả) là chữ D thứ hai của 4D; khung gốc chia thành ba kỹ năng con: mô tả sản phẩm cần có (product), quy trình làm (process), cách AI nên cư xử trong lúc làm (performance). {{BLOCK:table-ba-lop}} [F1]
- Claude bám sát chữ bạn viết (khóa 1, bài Điều hướng): điều bạn không viết ra thì nó phải đoán. Description là cách thu hẹp chỗ phải đoán. Chỉ nhắc ngắn.
- Dữ liệu Anthropic: trong 9.830 cuộc trò chuyện, làm rõ mục tiêu có ở 51,1%, đưa ví dụ về kết quả tốt 41,1%, xác định đối tượng đầu ra 17,6%, hỏi Claude về cách tiếp cận trước khi làm 10,1%. Nhắc giới hạn mẫu. {{BLOCK:note-chi-so-mo-ta}} [F2]
- Brief là bản Description viết ra giấy, dùng được lại nhiều lần.

## Chuỗi mô tả: từ lời người dùng đến chỉ dẫn cho AI
<!-- vai trò: giải thích -->
- Bốn mắt xích: lời người dùng; yêu cầu sản phẩm; đặc tả; chỉ dẫn cho AI. Mỗi mắt xích là một lần bạn "dịch" và mỗi lần dịch có thể làm rơi ý. {{BLOCK:fig-chuoi-mo-ta}}
- Ví dụ minh họa với Pocket Ledger: "cuối tháng mình không biết tiền đi đâu" → yêu cầu "xem tổng chi theo danh mục của tháng này" → đặc tả "mỗi khoản chi có số tiền (số nguyên, VND), danh mục, ngày" → chỉ dẫn cho Claude có ví dụ có số. (Ví dụ do khóa soạn, không phải kết quả chạy thật.)
- Khi code chạy đúng mà sản phẩm vẫn không dùng được: theo cách nhìn của khóa (nhận định của khóa, không có nguồn ngoài), nên nghi ngờ phần mô tả trước khi nghi lỗi kỹ thuật. Lần ngược từ mắt xích 4 về 1.
- Tiêu chí "xong" kiểm được (đạt/trượt) là dạng Description chính xác nhất; bạn dùng ngay ở mục sau.
- Khung "chuỗi mô tả" là cách nhìn của khóa, không phải thuật ngữ chính thức của Anthropic.

## Một bản brief tốt có gì
<!-- vai trò: giải thích -->
- Tám phần của brief và mỗi phần trả lời câu hỏi nào. {{BLOCK:table-brief}}
- Cặp "yếu → mạnh": đổi từ cảm tính sang kiểm được. {{BLOCK:table-yeu-manh}} Con số trong ví dụ là minh họa; bạn tự chọn con số của mình.
- Được phép ghi "chưa quyết" ở mục câu hỏi còn mở; không nên đoán rồi viết như đã chốt.
- Nhờ Claude nháp được, nhưng quyết định nội dung là của bạn (Delegation (giao việc), bài trước). {{BLOCK:tip-claude-nhap}}

## Thử ngay (1): viết brief v0.1 theo mẫu
<!-- vai trò: thử ngay -->
- Việc: điền mẫu dưới đây (khoảng 20 đến 30 phút). {{BLOCK:template-brief}}
- Gợi ý nếu bí: dùng lại prompt ở bài giới thiệu để Claude hỏi ngược lại về ý tưởng, rồi trả lời bằng lời của bạn; chỉ nhờ Claude sắp xếp, đừng nhờ nó quyết.
- Mỗi tính năng cần: hành vi, ít nhất một ví dụ có số, ít nhất một trường hợp biên (ví dụ số tiền 0, nhập nhầm, qua tháng mới).
- Mục "Khi nào coi là xong": 3 đến 5 kiểm tra mà người khác làm được và trả lời đạt hoặc không đạt.
- Không dán dữ liệu tài chính thật vào brief hay chat (nhắc lại hộp bảo mật ở bài Delegation); khi cần ví dụ, dùng số tự bịa.

## Thử ngay (2): nhờ Claude phản biện, rồi sửa
<!-- vai trò: thử ngay -->
- Bước 1: xem brief mẫu (cố ý còn yếu, do khóa soạn); tự dự đoán Claude sẽ phản biện chỗ nào. {{BLOCK:brief-mau}} {{BLOCK:predict-reveal-phan-bien}}
- Bước 2: dán prompt phản biện cùng brief của bạn vào claude.ai. {{BLOCK:prompt-phan-bien}}
- Bước 3: đối chiếu với lần chạy thật trên brief mẫu. {{BLOCK:run-phan-bien}} [F3] [F4]
- Quan sát: ở cả 3 lần chạy trên brief mẫu, Claude đều chỉ ra ba điểm: "không đăng nhập" khó cùng đúng với dữ liệu an toàn hoặc dùng cả hai thiết bị; brief chỉ có "thêm" mà không có sửa hoặc xóa khoản chi; phần "xong" không kiểm được. Câu chữ và các ca biên khác thì khác nhau giữa các lần.
- Bước 4: tự trả lời 3 câu hỏi Claude nêu (không nhờ Claude trả lời hộ), sửa brief thành v0.2, lưu lại cho khóa 4. {{BLOCK:note-gioi-han-phan-bien}}
- Discernment (thẩm định): Claude chỉ thấy chữ bạn viết, nên nó không biết ý bạn; phản biện tốt không thay được việc bạn hỏi người dùng thật (hoặc nhìn lại chính mình, vì bạn là người dùng đầu tiên).

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
