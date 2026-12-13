<!-- BLOCK:fig-five -->
::: figure diagrams/nam-nguyen-tac.svg
Năm nguyên tắc xuyên suốt khóa 3, mỗi nguyên tắc gắn với các bài đã học: chọn điểm bắt đầu, thêm lớp tính năng khi cần, chọn model và effort, coi ngữ cảnh là ngân sách, và luôn kiểm tra kết quả.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-five -->
::: callout tip Bằng chứng từ chính khóa này, và lời cảnh báo kèm theo
Ở bài 06, Sonnet và Haiku không có tool vẫn cộng đúng file chi tiêu 40 dòng, và Claude còn nhắc rằng quyết định bỏ hai dòng trùng là của bạn. Ở bài 07, trong ba lần thử, Haiku xếp sai một email mơ hồ ở lần đầu rồi đúng ở hai lần sau. Ở bài 02, cùng một cấu hình chạy ba lần cho ba bản chữ khác nhau. Đó chỉ là vài lần chạy, không phải thống kê và không phải quy luật. Điều bài giữ lại là một lý do thực tế: trong các lần chạy này, kết quả đúng khung nhưng chi tiết vẫn có lần khác, nên mình giữ bước kiểm tra trong quy trình của bạn.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-cheatsheet -->
Mở một ghi chú mới và chép mẫu bên dưới. Điền cho ba việc lặp lại trong công việc thật của bạn. Nếu việc nào bạn chưa chắc, hãy chọn phương án ít tốn công hơn (Chat) và ghi chú "thử một tuần rồi xem lại".

```
Việc 1: ...
- Điểm bắt đầu: Chat / Project / Artifact / Research
- Thêm gì: code execution / Skill / không
- Model và effort: ... (gói Free: Sonnet 5.5 hoặc Haiku 5.5)
- Cách kiểm trước khi dùng: ...
- Khi nào mở chat mới: ...

Việc 2: ...
Việc 3: ...

Ngày xem lại bảng này: ...
```

Nhắc nhanh để điền: gói Free không có Research, Opus và Fable; Project có tối đa 5 cái ở gói Free; code execution và tạo file có ở mọi gói; Skill dựng sẵn dùng được ở mọi gói (theo Help Center, gói Free cũng tải skill riêng lên được; tài liệu cho nhà phát triển ghi từ Pro trở lên, nếu không thấy mục này hãy kiểm tra lại gói); Research và Claude Code cần gói trả phí. Thông tin theo tài liệu tra ngày 13/12/2026, hãy kiểm tra lại menu và trang giá khi dùng.
<!-- /BLOCK -->

<!-- BLOCK:callout-next -->
::: callout note Chuẩn bị cho khóa 4 (sắp ra mắt)
Khóa 4 "Claude Code nhập môn" cần một gói trả phí từ Pro trở lên (theo trang giá của Claude tra ngày 13/12/2026, gói Free không có Claude Code). Bạn không cần biết lập trình trước khi học. Khóa 4 sẽ hướng dẫn cài đặt và những thứ cần chuẩn bị. Sản phẩm bạn sẽ dựng là `pocket-ledger`, một web app quản lý chi tiêu cá nhân bằng đồng Việt Nam, và sẽ mở rộng ở các khóa sau. Khóa 4 chưa phát hành, nên bạn chưa thể đăng ký học; hãy xem lại lộ trình khi khóa ra mắt.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Mỗi tuần bạn soạn cùng một loại báo cáo theo một khuôn, dùng bảng số liệu mới. Theo nguyên tắc 1 và 2, cách làm hợp lý nhất?"
  options:
    - { text: "Project giữ khuôn và quy tắc; thêm code execution cho phần tính toán và xuất file; thêm Skill nếu muốn file đúng khuôn mỗi lần.", correct: true, explain: "Việc lặp lại cần Project, có tính toán và file cần code execution, Skill là bước nâng cấp." }
    - { text: "Mỗi tuần mở chat mới và dán lại toàn bộ khuôn.", correct: false, explain: "Làm được nhưng tốn công và dễ lệch; đó là dấu hiệu để chuyển sang Project." }
    - { text: "Dùng Research, vì việc nào lặp lại cũng cần Research.", correct: false, explain: "Research dành cho thông tin mới từ nhiều nguồn, không phải việc xử lý số liệu của bạn." }
- id: q2
  prompt: "Nguyên tắc 3: bạn dùng gói Pro, menu có Opus 5.5 là mặc định, và Claude hay bỏ sót chỉ dẫn ở một việc dài. Bước đầu tiên hợp lý?"
  options:
    - { text: "Tăng effort ở model hiện tại, kiểm tra lại, rồi mới cân nhắc Fable 5.2 nếu vẫn chưa đạt.", correct: true, explain: "Chỉnh effort trước, model sau, và mỗi lần chỉ đổi một thiết lập." }
    - { text: "Đổi ngay sang Haiku 5.5 cho nhanh.", correct: false, explain: "Hạ model không giải quyết việc bỏ sót chỉ dẫn." }
    - { text: "Mở chat mới và dán lại toàn bộ, không đổi gì khác.", correct: false, explain: "Mở chat mới hợp khi chat đã quá dài hoặc chuyển sang việc khác (bài 08); còn bỏ sót chỉ dẫn ở một việc dài trước hết gợi ý tăng effort." }
- id: q3
  prompt: "Nguyên tắc 5. Cách nào phản ánh đúng nhất việc dùng Claude cho việc có hậu quả?"
  options:
    - { text: "Cấu hình tốt (Project, Skill, Memory) có thể đưa kết quả về đúng khung hơn, nhưng vẫn kiểm tra trước khi dùng vì mỗi lần chạy có thể khác.", correct: true, explain: "Các ví dụ chạy thật của khóa chỉ là vài lần chạy, không phải quy luật, nhưng đủ để nhắc rằng đúng khung chưa có nghĩa là giống hệt hay đã đúng chi tiết." }
    - { text: "Khi đã có Project và Skill thì không cần kiểm tra nữa.", correct: false, explain: "Trong các lần chạy của khóa này, cấu hình sẵn vẫn không làm mọi chi tiết giống nhau hay đúng, nên kiểm tra vẫn cần." }
    - { text: "Chạy ba lần thấy đúng nghĩa là model luôn đúng.", correct: false, explain: "Ba lần chạy không phải thống kê." }
- id: q4
  prompt: "Bạn dùng gói Free và muốn học tiếp khóa 4 (sắp ra mắt). Điều gì cần chuẩn bị?"
  options:
    - { text: "Một gói trả phí từ Pro trở lên, vì gói Free không có Claude Code theo trang giá tra ngày 13/12/2026.", correct: true, explain: "Khóa 1 đến 3 học được bằng Free, nhưng khóa 4 trở đi cần Pro trở lên." }
    - { text: "Không cần gì, Free có Claude Code.", correct: false, explain: "Trang giá ghi Free không có Claude Code." }
    - { text: "Phải biết lập trình thành thạo.", correct: false, explain: "Khóa 4 dạy từ đầu và không đòi biết lập trình trước." }
:::
<!-- /BLOCK -->
