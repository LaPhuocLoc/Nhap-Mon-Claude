Chúng ta đã đi hết chín bài của khóa 3 "Hệ sinh thái Claude và chọn model". Trước khi khép lại khóa học này, mình cùng bạn gom lại những điểm cốt lõi nhất để bạn dùng được ngay và chuẩn bị bước sang khóa tiếp theo.

## Học xong bài này bạn làm được gì

- Nhắc lại năm nguyên tắc xuyên suốt khóa và gắn mỗi nguyên tắc với đúng bài đã học từ bài 01 đến bài 09.
- Tự điền được một "bảng nhớ nhanh" cho riêng bạn gồm ba việc lặp lại hằng ngày, điểm bắt đầu, cách chọn model và cách kiểm tra kết quả.
- Biết trước khóa 4 "Claude Code nhập môn" (sắp ra mắt) cần gì từ bạn, đặc biệt là việc chuẩn bị một gói trả phí từ Pro trở lên.

{{BLOCK:fig-five}}

## Năm nguyên tắc

- **Một: chọn điểm bắt đầu trước khi viết prompt (bài 03, bài 04, bài 09).** Việc làm một lần thì mở Chat. Việc lặp lại với ngữ cảnh ổn định (có kho kiến thức và hướng dẫn riêng) thì đưa vào Project. Sản phẩm cần gửi cho người khác xem hoặc dùng lại thì tạo Artifact. Câu hỏi cần thông tin mới từ nhiều nguồn thì dùng Research — tính năng dành cho gói trả phí và cần tìm kiếm web, mở bằng `/deep-research` hoặc nút `+` (theo tài liệu tra ngày 13/12/2026).
- **Hai: thêm lớp tính năng chỉ khi việc thật sự cần (bài 05, bài 06, bài 09).** Dùng code execution khi cần tính toán trên file hoặc xuất file Excel, Word, PowerPoint, PDF (có ở cả gói Free, tối đa 30 MB mỗi file theo tài liệu tra ngày 13/12/2026); dùng Skill cho quy trình lặp lại theo khuôn; dùng Memory cho những thông tin chung về bạn. Ở ví dụ chạy thật của bài 06 với file chi tiêu 40 dòng, model vẫn cộng đúng ngay cả khi không bật tool — điều đó cho thấy giá trị của code execution nằm ở việc xử lý file thật, dữ liệu lớn và kiểm tra lại được, chứ không phải để "cứu" phép cộng. Bài 09 cũng đã nhắc bạn tránh "dùng quá tay".
- **Ba: model và mức effort là sự đánh đổi giữa năng lực, tốc độ và hạn mức (bài 07).** Theo tài liệu tra ngày 13/12/2026, bốn model hiện hành gồm Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5. Bạn cứ bắt đầu theo gói và mặc định sẵn có: dùng Opus 5.5 nếu gói có hỗ trợ và đang là mặc định; dùng Sonnet 5.5 nếu mặc định là Sonnet hoặc bạn đang dùng gói Free; chọn Haiku 5.5 cho việc đơn giản, khối lượng lớn; và chuyển sang Fable 5.2 khi Opus ở mức effort cao vẫn chưa đạt. Hãy chỉnh effort trước rồi mới đổi model, mỗi lần chỉ đổi một thiết lập và thử trực tiếp trên công việc của chính bạn.
- **Bốn: ngữ cảnh là một ngân sách có hạn (bài 08, khóa 1 bài 06).** Trên claude.ai gói trả phí, cả bốn model hiện hành đều có context window 1 triệu token; ở gói trả phí có code execution, Claude tự tóm tắt phần cũ khi cuộc trò chuyện gần chạm giới hạn, nhưng chat càng dài thì càng tốn hạn mức hơn (theo tài liệu tra ngày 13/12/2026). Vì vậy, hãy giữ nguyên tắc mỗi việc một chat, đặt thông tin đúng chỗ (dán vào chat, Project knowledge, Project instructions ngắn, Memory hoặc Skill), và mở chat mới kèm bản bàn giao (như đã học ở khóa 1 bài 06) khi cần.
- **Năm: kết quả khác nhau giữa các lần chạy, nên kiểm tra là một phần của quy trình (bài 02, bài 06, bài 07).** Dù bạn đã cài sẵn Project, Skill hay Memory, kết quả vẫn không giống hệt nhau ở mỗi lần chạy. Trong các ví dụ chạy thật của chính khóa này: ở bài 02, cùng một cấu hình chạy 3 lần cho ra 3 bản chữ khác nhau; ở bài 06, dù tính đúng, Claude vẫn nhắc quyết định bỏ dòng trùng thuộc về người dùng; còn ở bài 07, Haiku 5.5 xếp sai một email mơ hồ ở 1 trong 3 lần thử.

{{BLOCK:callout-five}}

Những ví dụ trên là quan sát từ vài lần chạy cụ thể trong khóa học, không phải số liệu thống kê hay quy luật cứng, nên bạn đừng khái quát quá mức mà hãy xem bước tự kiểm tra như thói quen mặc định mỗi khi dùng Claude.

## Bảng nhớ nhanh của bạn

Thay vì phải nhớ hết mọi quy tắc trong đầu, bạn chỉ cần gói gọn lại thành một bảng một trang cho riêng mình. Bạn chọn ra ba việc lặp lại nhiều nhất của bản thân, rồi điền đủ năm cột cho mỗi việc: tên việc, điểm bắt đầu (Chat, Project, Artifact hay Research), lớp tính năng cần thêm (code execution, Skill, Memory hay không thêm gì), model cùng mức effort dự kiến dùng, và cách bạn tự kiểm tra lại đầu ra.

Bạn hãy lưu bảng này thành một ghi chú riêng để tiện mở xem trước khi bắt tay vào việc. Tên model và quyền lợi các gói thay đổi khá nhanh, nên mỗi khi gói bạn đang dùng hoặc danh sách model có cập nhật, bạn nhớ mở bảng ra chỉnh lại cho khớp nhé.

{{BLOCK:try-cheatsheet}}

## Khóa 4: Claude Code nhập môn (sắp ra mắt)

Nếu ở khóa 3 bạn làm việc chủ yếu trên giao diện web, thì sang khóa 4 "Claude Code nhập môn" (sắp ra mắt), bạn sẽ làm quen với Claude Code — công cụ làm việc trực tiếp với file và code ngay trên máy của bạn (đã được nhắc qua ở bài 01). Khóa 4 dạy từ đầu nên bạn không cần biết lập trình trước.

Trong môi trường của khóa 3 này, bạn dùng gói Free vẫn học trọn vẹn được đến hết bài. Tuy nhiên, để bước sang khóa 4, điều kiện duy nhất bạn cần chuẩn bị từ bây giờ là một gói trả phí từ Pro trở lên. Theo bài hỗ trợ của Claude tra ngày 13/12/2026, Claude Code dùng được với các gói cá nhân Pro, Max và Ultra (gói Team và Enterprise có hướng dẫn riêng), còn theo trang giá của Claude tra cùng ngày 13/12/2026 thì gói Free không có Claude Code. Vì giá gói thay đổi thường xuyên nên bài không nêu con số cụ thể; bạn xem trực tiếp trên trang giá của Claude, còn cách cài đặt Claude Code và các bước thiết lập khác sẽ được hướng dẫn ở khóa 4.

Một tin vui là Claude.ai, Claude Code và Claude Desktop dùng chung một hạn mức sử dụng (theo tài liệu tra ngày 13/12/2026). Nhờ vậy, mọi kinh nghiệm tiết kiệm hạn mức bạn đã học ở bài 07 và bài 08 đều mang sang khóa 4 dùng tiếp được. Sản phẩm thực hành xuyên suốt của bạn từ khóa 4 đến khóa 8 (sắp ra mắt) là web app `pocket-ledger` — ứng dụng quản lý chi tiêu cá nhân bằng VND, nối tiếp bản mô tả (brief) bạn đã viết từ khóa 2.

{{BLOCK:callout-next}}

Sau khóa 4, lộ trình các khóa tiếp theo sẽ đi dần từ thực hành đến mở rộng ứng dụng:
- Khóa 5: Claude Code thực chiến (sắp ra mắt)
- Khóa 6: MCP (sắp ra mắt)
- Khóa 7: Agent Skills (sắp ra mắt)
- Khóa 8: Xây ứng dụng với Claude API (sắp ra mắt)
- Khóa 9: Triển khai Claude trong doanh nghiệp (sắp ra mắt)

## Kiểm tra nhanh

Trước khi khép lại khóa 3, bạn làm nhanh phần kiểm tra dưới đây để chắc mình đã nắm vững năm nguyên tắc cốt lõi nhé.

{{BLOCK:quickcheck}}
