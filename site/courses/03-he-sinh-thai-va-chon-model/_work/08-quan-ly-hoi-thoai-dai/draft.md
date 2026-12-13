## Học xong bài này bạn làm được gì

Ở khóa 1, bài 06 "Bộ nhớ làm việc", mình và bạn đã làm quen với khái niệm context window và thói quen nhờ Claude viết bản bàn giao khi cuộc trò chuyện kéo dài. Bài này sẽ không lặp lại phần đó mà đi thẳng vào cách claude.ai tự xử lý hội thoại dài, khi nào bạn nên chủ động can thiệp và cần bấm vào đâu trên giao diện.

Học xong bài này, bạn sẽ:

- Nêu được claude.ai tự xử lý chat dài như thế nào, áp dụng cho gói nào và cần điều kiện gì (`code execution`).
- Quyết định được lúc nào nên mở một cuộc trò chuyện mới thay vì cố kéo dài chat cũ.
- Chọn đúng chỗ để đặt thông tin: dán thẳng vào chat, Project knowledge, Project instructions, Memory hay Skill.
- Biết cách xem, sửa, tắt Memory cho riêng một chat và dùng chế độ Incognito khi cần.
- Tự làm được một lượt "kiểm tra sức khỏe" ngay trên tài khoản claude.ai của mình.

## Claude.ai tự lo gì khi chat dài

Để biết claude.ai có thể chứa được bao nhiêu thông tin trong một cuộc trò chuyện, mình cần nhìn vào kích thước context window. Theo Help Center, tra ngày 13/12/2026, trên các gói trả phí trong claude.ai:

- **1 triệu token** áp dụng cho các model Fable 5.2, Fable 5.1, Opus 5.5, Opus 5, Sonnet 5.5, Sonnet 5 và Haiku 5.5.
- **500 nghìn token** áp dụng cho các model cũ hơn gồm Fable 5, Opus 4.8, Opus 4.7, Opus 4.6 và Sonnet 4.6 (riêng Sonnet 4.6 chỉ có trên Team và Enterprise).
- **200 nghìn token** áp dụng cho các model nằm ngoài danh sách trên.

Lưu ý nhỏ là Claude Code và Claude Cowork có kích thước riêng được tách thành mục riêng trong tài liệu.

Khi bạn trò chuyện rất dài trên gói trả phí, claude.ai có cơ chế quản lý ngữ cảnh tự động. Theo Help Center, tra ngày 13/12/2026, lúc cuộc trò chuyện gần chạm giới hạn, Claude sẽ tự tóm tắt các tin nhắn cũ để chừa chỗ cho nội dung mới. Toàn bộ lịch sử chat đầy đủ vẫn còn nguyên để Claude tham chiếu lại khi cần. Tuy nhiên, để cơ chế này chạy được, tài khoản của bạn phải thuộc gói trả phí và đã bật `code execution` (tên mục có thể khác).

{{BLOCK:callout-auto}}

Cơ chế tự tóm tắt giúp bạn đi tiếp được trong một chat dài, nhưng nó cũng có cái giá của mình. Theo Help Center, tra ngày 13/12/2026, những cuộc trò chuyện dài có kích hoạt quản lý ngữ cảnh tự động sẽ tiêu tốn nhiều hạn mức sử dụng hơn bình thường. Ngoài ra, trong một số tình huống hiếm gặp — chẳng hạn tin nhắn đầu tiên quá lớn hoặc xảy ra lỗi hệ thống — cuộc trò chuyện vẫn có thể chạm giới hạn. Các yếu tố như độ phức tạp của cuộc trò chuyện, model bạn chọn, mức effort hay việc bật nhiều công cụ và connector cũng làm tăng lượng token tiêu thụ.

Còn với gói Free thì sao? Trang trợ giúp chính thức của Help Center (tra ngày 13/12/2026) không nêu con số context window hay hành vi tự quản lý ngữ cảnh cho gói Free. Vì vậy, mình và bạn không nên tự suy đoán hay giả định gói Free sẽ hoạt động giống như các gói trả phí.

Một điểm nữa bạn cần nhớ rõ: "chứa được nhiều" hoàn toàn khác với "nhớ chính xác mọi chi tiết". Ngay cả khi dung lượng lớn, việc nhồi quá nhiều lượt trao đổi vào một chỗ vẫn có thể làm câu trả lời kém sắc bén hơn; nếu muốn ôn lại lý do, bạn có thể xem lại khóa 1, bài 06 "Bộ nhớ làm việc".

{{BLOCK:w-auto}}

## Khi nào mở chat mới

Nhiều bạn mới dùng hay hỏi: "Nhắn đến bao nhiêu tin nhắn thì nên mở chat mới?". Câu trả lời thẳng thắn là **không có một ngưỡng cố định nào kiểu sau X tin nhắn thì phải đổi chat cả**.

Thay vì đếm số tin nhắn, bạn hãy dựa vào các dấu hiệu thực tế. Dưới đây là những dấu hiệu nên mở chat mới (đề xuất của khóa học):

- **Bạn đổi sang một việc khác:** Ví dụ đang nhờ Claude soạn email công việc rồi chuyển sang lên kế hoạch đọc sách cuối tuần, bạn nên tách riêng ra hai chat.
- **Claude bắt đầu lặp lại ý hoặc quên quy ước:** Những yêu cầu về giọng văn hay định dạng bạn dặn từ đầu chat không còn được giữ đều nữa.
- **Cuộc trò chuyện đã chồng quá nhiều lần sửa:** Chẳng hạn bạn sửa đi sửa lại một bản nháp qua nhiều lượt góp ý, khiến trong chat lẫn lộn cả bản cũ lẫn bản mới.
- **Bạn sắp chạm giới hạn sử dụng:** Theo Help Center, tra ngày 13/12/2026, mở một cuộc trò chuyện mới sẽ giúp ích khi bạn gần chạm giới hạn dùng; bạn có thể theo dõi mức dùng của mình trong `Settings > Usage` (tên mục có thể khác). Help Center cũng khuyên nên tắt các connector và tìm kiếm web khi không cần thiết để tiết kiệm hạn mức.

Khi mở chat mới mà vẫn cần giữ lại mạch làm việc cũ, bạn có hai cách rất gọn: hoặc nhờ Claude viết một bản bàn giao như đã học ở khóa 1, bài 06 "Bộ nhớ làm việc" để dán sang chat mới, hoặc đưa sẵn tài liệu và các quy ước dùng lại nhiều lần vào một Project.

## Dán vào chat, Project hay Memory

Ngoài việc dán tài liệu thẳng vào ô chat, claude.ai còn có **Project** và **Memory** để lưu thông tin dùng lâu dài.

Theo Help Center, tra ngày 13/12/2026, **Project** là những không gian làm việc độc lập, mỗi Project có lịch sử chat, kho kiến thức (`project knowledge`) và hướng dẫn (`instructions`) riêng (tên mục có thể khác). Mọi người dùng đều có thể tạo Project, kể cả gói Free (gói Free được tối đa 5 project). Bạn có thể tải tài liệu, văn bản, code hoặc các file khác vào kho kiến thức của Project. Riêng trên các gói trả phí (Pro, Max, Ultra, Team, Enterprise), khi kho kiến thức gần chạm giới hạn context, Claude sẽ tự động bật chế độ RAG (Retrieval Augmented Generation) để chỉ nạp những phần nội dung liên quan vào ngữ cảnh, giúp mở rộng sức chứa lên tới khoảng 10 lần.

Với phần hướng dẫn của Project (`instructions`), Help Center khuyên bạn nên viết ngắn gọn: chỉ cần nêu bối cảnh chung, các nguyên tắc chính và vai trò của Claude. Đồng thời, bạn nên bỏ bớt những file trong Project không còn dùng nữa để tránh làm nặng cuộc trò chuyện và tốn hạn mức.

Còn **Memory** là nơi lưu thông tin theo từng chủ đề về bản thân bạn xuyên suốt các cuộc trò chuyện. Tuy nhiên, bạn cần chú ý cách Memory hoạt động bên trong Project (theo Help Center, tra ngày 13/12/2026): mỗi Project có một memory riêng. Khi bạn chat bên trong một Project, Claude sẽ dùng memory của Project đó **kết hợp với** memory tài khoản từ các chat ngoài Project (nhưng không dùng memory của các Project khác). Nếu muốn tách hẳn một Project ra để không dính dáng gì tới memory chung của tài khoản, bạn hãy tắt tùy chọn `"Use account memory"` nằm dưới mục `Memory` ngay tại trang của Project đó (tên mục có thể khác).

{{BLOCK:fig-where}}

{{BLOCK:table-where}}

Để bạn dễ chọn nhanh khi bắt đầu một việc mới, mình tóm gọn lại thành 5 trường hợp (lưu ý đây là **đề xuất của khóa học**, vì Help Center không so sánh trực tiếp giữa việc dùng Project với việc dán file vào chat, và cũng không đưa ra con số dung lượng file cụ thể):

- **Dùng một lần rồi thôi:** Dán thẳng nội dung hoặc file vào ô chat.
- **Dùng lại qua nhiều chat cho một việc hoặc một dự án:** Đặt tài liệu vào kho kiến thức của Project (`Project knowledge`).
- **Quy tắc ngắn về vai trò, giọng văn, định dạng cho dự án đó:** Ghi vào phần hướng dẫn của Project (`Project instructions`).
- **Thông tin chung về bạn áp dụng cho nhiều việc khác nhau:** Để ở `Memory`.
- **Quy trình có khuôn sẵn và kèm script:** Đóng gói thành `Skill` (sẽ gặp ở bài 06 của khóa này).

Một lưu ý nhỏ về giao diện: theo Help Center, tra ngày 13/12/2026, tính năng Projects hiện có phiên bản mới (beta) đang được triển khai dần — trong phiên bản mới này, một project là một cuộc trò chuyện và có thể chạy các luồng song song trên cloud. Bài học này mô tả theo giao diện Projects cổ điển, nên khi bạn mở claude.ai trên máy mình, giao diện thực tế có thể khác bài một chút.

## Memory: bốn thao tác dọn dẹp

Ở bài 05 của khóa này, mình đã tìm hiểu cách Memory tự lưu theo chủ đề và truy xuất lại ngữ cảnh, nên ở đây mình sẽ không dạy lại cơ chế mà chỉ nhắc bốn thao tác thực tế giúp bạn kiểm soát và dọn dẹp Memory gọn gàng.

Theo Help Center, tra ngày 13/12/2026, Memory mặc định được bật trên các gói Free, Pro, Max và Ultra (trên cả web, desktop và di động). Với gói Team và Enterprise, quyền bật hay tắt do chủ tổ chức quyết định; hầu hết tổ chức tạo từ ngày 31/10/2026 trở đi đều mặc định bật Memory cho thành viên (ngoại trừ tổ chức HIPAA, nền tảng chính phủ và Claude for Teachers).

Khi sử dụng hằng ngày, bạn nắm bốn thao tác chính sau đây (tên mục có thể khác tùy bản cập nhật):

1. **Xem, sửa hoặc xóa Memory:** Vào `Settings > Your Claude`, bấm `"Manage"` cạnh mục `"Your memory"` để xem danh sách những gì Claude đã ghi lại về bạn, chỉnh sửa hoặc xóa dòng không còn đúng. Bạn cũng có thể nhắn trực tiếp ngay trong ô chat để bảo Claude nhớ thêm, đổi lại hoặc quên đi một thông tin; thay đổi sẽ áp dụng cho các cuộc trò chuyện sau. Trên gói Pro, Max và Ultra, Claude sẽ định kỳ rà soát lại Memory, gộp các ý trùng lặp và chuyển những dòng cũ vào mục `History`; các dòng bạn xóa được giữ tối đa 30 ngày. Dù vậy, bạn vẫn nên tự vào xem và dọn thủ công bất cứ khi nào thấy cần.
2. **Tắt Memory cho riêng một cuộc trò chuyện:** Nếu muốn chat một chuyện mà không ảnh hưởng tới Memory, bạn **phải tắt trước khi gửi tin nhắn đầu tiên**. Cách làm: mở chat mới, bấm nút `"+"`, rồi bấm `"Memory"` để tắt (trên điện thoại: bấm `"+"`, tắt công tắc `"Memory"`, có thể bạn cần bấm `"More"` trước). Cuộc trò chuyện này vẫn được lưu vào lịch sử chat và vẫn tìm lại được bình thường.
3. **Dùng chế độ Incognito khi cần riêng tư:** Khi bắt đầu một chat ngoài Project, bạn bấm vào biểu tượng hình bóng ma ở góc trên bên phải để mở chat Incognito. Chat này không lưu vào lịch sử, không ghi vào Memory và bị loại khỏi tính năng tìm kiếm lịch sử chat (`Search and reference chats` — có trên các gói trả phí Pro, Max, Ultra, Team, Enterprise và có thể tắt trong `Settings > Your Claude`). Khi đóng cửa sổ chat Incognito, bạn quay lại chế độ Memory bình thường. Riêng với tài khoản Team và Enterprise, bạn cần lưu ý thêm: chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và tuân theo chính sách lưu giữ của tổ chức.
4. **Tách Memory cho Project khi cần:** Như mình vừa đề cập ở mục trước, nếu một Project cần tách biệt hẳn khỏi thói quen chung của tài khoản, bạn hãy vào trang Project đó và tắt `"Use account memory"` dưới mục `Memory`.

{{BLOCK:callout-memory}}

{{BLOCK:callout-memory-security}}

## Thử ngay: kiểm tra sức khỏe tài khoản

Đọc lý thuyết xong, bạn hãy mở tài khoản claude.ai thật của mình lên và làm thử năm việc nhỏ dưới đây, rồi ghi lại những gì bạn quan sát được (nhớ là tùy gói bạn đang dùng và giao diện thực tế, tên mục có thể khác một chút):

1. Mở `Settings > Usage` để xem bạn đang ở gói nào và mức sử dụng hiện tại hiển thị ra sao.
2. Vào `Settings > Your Claude`, bấm `"Manage"` cạnh `"Your memory"` để đọc thử xem Claude đang nhớ những chủ đề gì về bạn và dọn bớt một dòng nếu thấy không cần thiết.
3. Mở một cuộc trò chuyện mới, bấm nút `"+"` trước khi gõ tin nhắn đầu tiên để tìm công tắc tắt `"Memory"`.
4. Nếu bạn dùng gói trả phí, kiểm tra trong `Settings > Your Claude` xem mục `"Search and reference chats"` đang bật hay tắt.
5. Quay ra ngoài Project, tìm biểu tượng hình bóng ma ở góc trên bên phải để mở thử một chat Incognito và nhận diện giao diện của nó.

{{BLOCK:try-audit}}

## Kiểm tra nhanh

Trước khi kết thúc bài, bạn làm nhanh vài câu hỏi ngắn bên dưới để chốt lại các nguyên tắc và thao tác vừa học nhé.

{{BLOCK:quickcheck}}
