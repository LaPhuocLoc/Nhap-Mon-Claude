## Học xong bài này bạn làm được gì

Đi hết những bài vừa rồi, bạn đã đi qua một vòng khá đầy đủ cách làm việc cùng Claude qua các tình huống thực tế. Bài tổng kết này không nhồi thêm khái niệm mới, mà giúp bạn gom mọi thứ lại cho gọn trước khi bước sang chặng tiếp theo:

- Nhắc lại trọn vẹn bốn năng lực của khung AI Fluency (4D): **Delegation** (giao việc), **Description** (mô tả), **Discernment** (thẩm định) và **Diligence** (chịu trách nhiệm).
- Cầm trong tay một **checklist một trang** để dùng ngay cho công việc thật của bạn, dù là viết báo cáo, làm bảng tính hay nhờ AI dựng giao diện.
- Nắm rõ khóa kế tiếp trong lộ trình 9 khóa và hiểu vì sao thứ tự học được sắp xếp như vậy.

{{BLOCK:fig-tong-ket-4d}}

{{BLOCK:callout-nguon-4d}}

## Bốn năng lực nhìn lại

Khung AI Fluency (4D) do Dakan (Ringling College of Art and Design) và Feller (University College Cork) phát triển trong giai đoạn 2023–2024, sau đó hợp tác cùng Anthropic xây dựng thành khóa học *AI Fluency: Framework & Foundations*. Trong khóa học này, mình gọi bốn năng lực đó bằng bốn cái tên tiếng Việt gần gũi với thao tác hằng ngày của bạn:

- **Delegation (giao việc):** Bạn quyết định chiến lược xem phần nào nên giao cho AI và phần nào mình phải giữ lại. Ví dụ với app chi tiêu bằng VND xuyên suốt khóa, bạn có thể giao Claude phác thảo giao diện hay viết phần tính toán, nhưng chính bạn quyết định app cần tính năng gì và cách tính nào mới hợp thói quen tiêu dùng của mình.
- **Description (mô tả):** Bạn nói rõ với AI về sản phẩm muốn tạo, cách làm và kết quả mong đợi. Thay vì bảo chung chung "làm giúp mình chỗ nhập chi tiêu", bạn mô tả rõ số tiền dùng VND nguyên, hiển thị theo kiểu Việt Nam và nói rõ phần nào không được tự ý sửa.
- **Discernment (thẩm định):** Bạn đánh giá một cách có phê phán cả kết quả Claude trả ra, cách Claude làm lẫn hành vi của nó, rồi tinh chỉnh lại. Với app chi tiêu, đây là lúc bạn thử những con số bình thường lẫn những ca dễ sai, đọc lại xem kết quả có khớp không rồi mới yêu cầu sửa.
- **Diligence (chịu trách nhiệm):** Bạn chịu trách nhiệm về công việc có AI hỗ trợ qua việc cùng tạo ra, minh bạch khi cần và chỉ đưa ra dùng khi đã kiểm tra kỹ. Nói đơn giản, Claude là người phụ, còn bạn mới là người quyết định có đưa sản phẩm đó ra sử dụng hay không.

Một điểm rất quan trọng cần nhớ: bốn năng lực này không đi theo một đường thẳng từ bước 1 tới bước 4 rồi xong. Trong lúc làm việc thật, bạn sẽ quay lại bất kỳ năng lực nào khi thấy cần. Có khi đang thẩm định kết quả, bạn chợt nhận ra phần này vốn không nên giao cho AI tự quyết, thế là bạn quay lại bước Giao việc. Và phần lớn thời gian bạn làm việc với Claude sẽ nằm ở **vòng lặp giữa Mô tả và Thẩm định**: bạn mô tả yêu cầu, Claude trả kết quả, bạn soi chỗ lệch rồi mô tả lại cho rõ hơn.

## Những gì các lần chạy thật của khóa cho thấy

Từ bài 05 đến bài 07, mình đã cho chạy thử thật với Claude trên chính bài toán app chi tiêu bằng VND. Mỗi tình huống chỉ chạy từ 1 đến 3 lần, nên đây không phải một tỷ lệ chung để kết luận Claude giỏi hay dở ở mức bao nhiêu phần trăm, mà là những gì hiện ra ngay trước mắt khi làm việc thật:

- **Claude làm rất tốt ở những phần quen thuộc:** Các phép tính chia hóa đơn VND đều đúng 3/3 lần, kể cả ca chia cho 0 người thì trả về danh sách rỗng 3/3 lần. Hàm cộng lương theo tháng cũng đúng 3/3 lần. Ở phần giao diện, Claude tạo đủ ba trạng thái hiển thị ở 3/3 lần, xử lý định dạng tiền `vi-VN` quen thuộc và biết che email trong nhật ký hoạt động (log) ở 3/3 lần.
- **Claude hay lệch ở vùng rìa, môi trường, dữ liệu cá nhân và câu chữ:** Khi gặp file dữ liệu bị hỏng, 2/3 lần chạy làm xóa mất dữ liệu cũ. Ô nhập thử với số `"1,5"` và `"1.5"` chỉ hợp lệ ở 2/3 lần. Ở phần server, khi gửi 50 request tạo bản ghi thì đủ cả 50 bản ghi, nhưng trong 3 lần chạy số lượng `id` khác nhau chỉ là 11, 11 và 14 (tức có bị trùng). Hàm lọc theo tháng bị lệch do múi giờ. Trên giao diện, dù có báo lỗi, tổng tiền vẫn hiện `"0 ₫"` ở 3/3 lần khi đọc code, và cả 4 nhãn (`label`) trên biểu mẫu đều thiếu gắn kết `for` với ô nhập ở 3/3 lần. Còn trong log, email được che kỹ nhưng phần ghi chú (`note`) cá nhân của người dùng lại bị in nguyên văn ra ở 3/3 lần.

Điều đáng chú ý là ở bước tiếp theo: khi mình chỉ ra đúng điểm lệch vừa quan sát được, bản sửa sau đó (mỗi bản chạy kiểm tra lại một lần) đều xử lý được các lỗi này. Nói cách khác, Claude không tự hoàn hảo ngay từ lượt đầu, nhưng phản hồi rất tốt khi bạn thẩm định kỹ và mô tả trúng chỗ cần sửa.

{{BLOCK:callout-nhin-lai-lan-chay}}

## Checklist một trang

Thay vì phải nhớ lý thuyết dài dòng, bạn có thể gói toàn bộ khung 4D lại thành một checklist ngắn gọn trên một trang. Với mỗi năng lực, chỉ có từ 1 đến 3 câu hỏi ngắn, nhưng đủ dùng cho mọi đầu việc mà AI tham gia hỗ trợ: từ viết một đoạn code nhỏ, dựng giao diện, tổng hợp số liệu cho đến soạn một bản báo cáo ở công ty.

Cách dùng đơn giản nhất là in tờ checklist này ra bàn làm việc hoặc lưu sẵn vào ứng dụng ghi chú trên máy của bạn. Trước khi bạn tin vào một câu trả lời của Claude hay gửi kết quả đó cho người khác dùng, hãy dành một hai phút lướt qua từng câu hỏi trong bảng bên dưới.

{{BLOCK:checklist-mot-trang}}

## Thử ngay: một đầu việc thật qua bốn câu hỏi

Lý thuyết chỉ thực sự có ích khi bạn đặt nó lên một việc thật của chính mình. Trong tuần này, bạn hãy chọn một đầu việc bạn đang cần làm, mở `claude.ai`, dán prompt mẫu ở dưới vào rồi thay phần mô tả bằng việc của bạn.

Trước khi tự chạy, bạn hãy xem qua một lần chạy thật của mình cho app chi tiêu bằng VND: nhờ Claude lập kế hoạch 4D ngắn gọn cho tính năng "xuất báo cáo chi tiêu tháng ra file CSV". Khi đọc câu trả lời của Claude bên dưới, bạn đừng vội gật đầu ngay mà hãy thử đặt mình vào vai người **Thẩm định**:

- Có câu nào Claude trả lời còn chung chung, hoặc đưa ra những gợi ý kỹ thuật nghe có vẻ chuyên nghiệp nhưng bạn chưa kiểm chứng lại không?
- Trong các ca thử Claude gợi ý, ca nào thực sự là "ca ở rìa" dễ gây lỗi khi gặp tiếng Việt có dấu, số tiền VND hay dữ liệu đặc biệt?
- Nếu đây là app của bạn, bạn sẽ giữ lại ý nào và yêu cầu Claude làm rõ thêm ý nào trước khi bắt tay vào làm?

Xem xong ví dụ này, bạn hãy điền đầu việc thật của mình vào prompt mẫu và chạy thử ngay nhé.

{{BLOCK:run-ke-hoach-4d}}

{{BLOCK:prompt-thu-ngay}}

## Tiếp theo: khóa 3

Sau khi hoàn thành khóa 2, chặng kế tiếp trong lộ trình 9 khóa sẽ là **Khóa 3: Hệ sinh thái Claude và chọn model** (hiện đang chuẩn bị ra mắt nên chưa có đường dẫn).

Sở dĩ lộ trình sắp xếp theo thứ tự này là để bạn vững cách giao việc, mô tả, thẩm định và chịu trách nhiệm ngay trên giao diện quen thuộc trước, rồi mới mở rộng sang việc hiểu toàn bộ hệ sinh thái Claude và cách chọn đúng model cho từng loại việc. Về tài khoản học tập, từ khóa 1 đến khóa 3 bạn chỉ cần dùng `claude.ai` và hoàn toàn học được bằng gói **Free**. Từ khóa 4 trở đi, tài khoản cá nhân sẽ cần gói **Pro** trở lên (với Claude Code thì bạn cũng có thể dùng qua Team, Enterprise hoặc Console/API).

Một lưu ý nhỏ: khóa học này không cấp chứng chỉ, và phần kiểm tra ở cuối bài chỉ để bạn tự rà lại xem mình đã nắm chắc tới đâu.

Từ hôm nay, bất cứ khi nào bạn giao một việc cho Claude, hãy tập thói quen ghi chú nhanh lại hai dòng: *chỗ Claude làm đúng như bạn đoán* và *chỗ Claude đi lệch khỏi ý bạn*. Chỉ cần vài tuần giữ thói quen đó, trực giác làm việc với AI của bạn sẽ tăng lên rất rõ.

{{BLOCK:callout-khoa-3}}

## Kiểm tra nhanh

Dưới đây là bốn câu hỏi tình huống ngắn xoay quanh bốn năng lực 4D và lộ trình khóa tiếp theo. Bạn làm thử để tự kiểm tra lại những gì mình vừa đi qua nhé.

{{BLOCK:quickcheck}}
