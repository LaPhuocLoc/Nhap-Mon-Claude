---
title: "Quản lý hội thoại dài trong claude.ai: chat mới, Projects và Memory"
minutes: 30
verified: 2026-12-13
---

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

::: callout note Claude.ai tự quản lý ngữ cảnh khi chat dài (Help Center, tra ngày 13/12/2026)
Với gói trả phí và khi code execution đang bật, khi cuộc trò chuyện gần chạm giới hạn, Claude tóm tắt các tin nhắn cũ để có chỗ cho nội dung mới, còn lịch sử chat đầy đủ vẫn được giữ để Claude tham chiếu. Trong claude.ai, context window của bốn model hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) là 1 triệu token; một số model cũ là 500 nghìn hoặc 200 nghìn. Help Center nói cơ chế này cho phép cuộc trò chuyện tiếp tục "trong hầu hết trường hợp", và hiếm khi bạn vẫn chạm giới hạn (ví dụ tin nhắn đầu tiên quá lớn). Hai điều cần biết: chat dài kích hoạt cơ chế này sẽ dùng nhiều hạn mức hơn; và trang chính thức không nói gì về gói Free, nên đừng giả định Free cũng hoạt động như vậy. Tên mục và con số có thể đổi theo thời gian.
:::

Cơ chế tự tóm tắt giúp bạn đi tiếp được trong một chat dài, nhưng nó cũng có cái giá của mình. Theo Help Center, tra ngày 13/12/2026, những cuộc trò chuyện dài có kích hoạt quản lý ngữ cảnh tự động sẽ tiêu tốn nhiều hạn mức sử dụng hơn bình thường. Ngoài ra, trong một số tình huống hiếm gặp — chẳng hạn tin nhắn đầu tiên quá lớn hoặc xảy ra lỗi hệ thống — cuộc trò chuyện vẫn có thể chạm giới hạn. Các yếu tố như độ phức tạp của cuộc trò chuyện, model bạn chọn, mức effort hay việc bật nhiều công cụ và connector cũng làm tăng lượng token tiêu thụ.

Còn với gói Free thì sao? Trang trợ giúp chính thức của Help Center (tra ngày 13/12/2026) không nêu con số context window hay hành vi tự quản lý ngữ cảnh cho gói Free. Vì vậy, mình và bạn không nên tự suy đoán hay giả định gói Free sẽ hoạt động giống như các gói trả phí.

Một điểm nữa bạn cần nhớ rõ: "chứa được nhiều" hoàn toàn khác với "nhớ chính xác mọi chi tiết". Ngay cả khi dung lượng lớn, việc nhồi quá nhiều lượt trao đổi vào một chỗ vẫn có thể làm câu trả lời kém sắc bén hơn; nếu muốn ôn lại lý do, bạn có thể xem lại khóa 1, bài 06 "Bộ nhớ làm việc".

::: widget predict-reveal
Câu hỏi dự đoán: gói trả phí, code execution bật, chat gần chạm giới hạn; điều gì xảy ra theo Help Center?
{"question": "Bạn dùng gói trả phí, đã bật code execution, và một chat dài sắp chạm giới hạn context window. Theo Help Center (tra ngày 13/12/2026), điều gì xảy ra?", "choices": ["Claude tóm tắt các tin nhắn cũ để lấy chỗ; lịch sử chat đầy đủ vẫn được giữ", "Claude lặng lẽ xóa vĩnh viễn các tin nhắn cũ nhất", "Chat bị khóa, bạn buộc phải mở chat mới"], "answerIndex": 0, "explain": "Theo Help Center, khi cuộc trò chuyện gần chạm giới hạn, Claude tóm tắt các tin nhắn cũ để nhường chỗ cho nội dung mới và lịch sử đầy đủ vẫn còn để Claude tham chiếu. Hai phương án còn lại sai với mô tả đó. Cũng lưu ý: bản tóm tắt có thể làm mất chi tiết nhỏ, và chat dài tốn hạn mức nhiều hơn, nên mở chat mới cho việc mới vẫn là thói quen tốt."}
:::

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

::: figure diagrams/dat-thong-tin-o-dau.svg
Chọn nơi đặt thông tin: dùng một lần thì dán vào chat; dùng lại nhiều chat cho một dự án thì Project knowledge; quy tắc ngắn về vai trò và định dạng thì Project instructions; điều chung về bạn thì Memory; quy trình có khuôn thì Skill. Đây là đề xuất của khóa học.
:::

| Thông tin của bạn | Nên đặt ở | Vì sao (đề xuất của khóa học, có cơ sở từ Help Center) |
| --- | --- | --- |
| Một đoạn email, một file chỉ dùng cho việc hôm nay | Dán hoặc tải thẳng vào chat | Dùng một lần, không cần lưu; nhớ rằng nó nằm trong ngữ cảnh của chat đó |
| Bộ tài liệu của một dự án, dùng qua nhiều chat | Project knowledge | Project nạp phần liên quan khi cần; trên gói trả phí kho kiến thức lớn được RAG xử lý |
| Quy tắc ngắn: Claude đóng vai gì, giọng văn, định dạng báo cáo | Project instructions (giữ ngắn) | Help Center khuyên hướng dẫn Project chỉ gồm bối cảnh chung, nguyên tắc chính, vai trò |
| Điều chung về bạn: nghề nghiệp, sở thích trình bày | Memory | Claude lưu theo chủ đề và dùng ở các chat sau; bạn xem và sửa được |
| Quy trình nhiều bước có khuôn và script (báo cáo tuần xuất file) | Skill (bài 06 của khóa này) | Skill đóng gói hướng dẫn, nạp khi việc khớp mô tả |
| Việc cần Claude "quên" ngay sau khi xong | Chat Incognito hoặc tắt Memory cho chat đó | Incognito không vào lịch sử hay memory (ở Team và Enterprise, chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức) |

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

::: callout note Memory trong claude.ai (Help Center, tra ngày 13/12/2026)
Memory mặc định bật cho gói Free, Pro, Max và Ultra trên web, desktop và di động. Claude lưu thành từng chủ đề trong lúc bạn trò chuyện, không phải bản tóm tắt sau mỗi cuộc trò chuyện. Bạn xem, sửa, xóa ở Settings > Your Claude, bấm "Manage" cạnh "Your memory" (tên mục có thể khác), hoặc nhắn trong chat bảo Claude nhớ, đổi hay quên điều gì. Để tắt Memory cho riêng một chat: tạo chat mới, bấm "+", bấm "Memory" để tắt, rồi mới gửi tin đầu tiên; không đổi được sau khi chat đã bắt đầu. Trên Pro, Max và Ultra, Claude còn định kỳ rà soát memory: gộp mục trùng và chuyển mục cũ xuống phần History; dòng bị xóa được giữ tối đa 30 ngày. Mỗi Project có memory riêng: trong Project, Claude dùng memory của Project đó cộng với memory tài khoản từ các chat ngoài Project (không dùng memory của Project khác). Muốn tách hẳn, tắt "Use account memory" ở trang Project. Team và Enterprise do chủ tổ chức quyết định bật hay không.
:::

::: callout security Memory giữ thông tin về bạn: đừng để nó giữ thứ không nên giữ
Xem định kỳ những gì Claude đã lưu và xóa điều bạn không muốn giữ. Với dữ liệu nhạy cảm của công ty hoặc khách hàng, hãy mở chat Incognito hoặc tắt Memory cho chat đó trước khi gửi tin đầu, và hỏi bộ phận IT nếu tài khoản của bạn thuộc tổ chức (Team, Enterprise). Chat Incognito không được lưu vào lịch sử hay memory, và Claude không tìm kiếm trong đó; tuy nhiên ở Team và Enterprise, chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức (Help Center, tra ngày 13/12/2026).
:::

## Thử ngay: kiểm tra sức khỏe tài khoản

Đọc lý thuyết xong, bạn hãy mở tài khoản claude.ai thật của mình lên và làm thử năm việc nhỏ dưới đây, rồi ghi lại những gì bạn quan sát được (nhớ là tùy gói bạn đang dùng và giao diện thực tế, tên mục có thể khác một chút):

1. Mở `Settings > Usage` để xem bạn đang ở gói nào và mức sử dụng hiện tại hiển thị ra sao.
2. Vào `Settings > Your Claude`, bấm `"Manage"` cạnh `"Your memory"` để đọc thử xem Claude đang nhớ những chủ đề gì về bạn và dọn bớt một dòng nếu thấy không cần thiết.
3. Mở một cuộc trò chuyện mới, bấm nút `"+"` trước khi gõ tin nhắn đầu tiên để tìm công tắc tắt `"Memory"`.
4. Nếu bạn dùng gói trả phí, kiểm tra trong `Settings > Your Claude` xem mục `"Search and reference chats"` đang bật hay tắt.
5. Quay ra ngoài Project, tìm biểu tượng hình bóng ma ở góc trên bên phải để mở thử một chat Incognito và nhận diện giao diện của nó.

Làm lần lượt, ghi mỗi bước một dòng "mình thấy gì":

1. **Xem hạn mức.** Mở Settings > Usage (tên mục có thể khác). Ghi lại: mức dùng của phiên hiện tại, và ngày giờ đặt lại. Claude.ai, Claude Code và Claude Desktop dùng chung một hạn mức.
2. **Xem Memory.** Vào Settings > Your Claude, bấm "Manage" cạnh "Your memory". Đọc các chủ đề đang lưu. Xóa hoặc sửa một mục đã cũ hoặc không muốn giữ. Nếu tài khoản của bạn chưa có memory nào, ghi lại là "trống".
3. **Thử tắt Memory cho một chat.** Tạo chat mới, bấm "+", tắt "Memory", rồi gửi:

```
Hôm qua mình có nhắc tới sở thích trình bày báo cáo của mình. Bạn còn nhớ không?
```

Ghi lại câu trả lời. Kết quả phụ thuộc cài đặt của bạn: ngoài Memory, trên gói trả phí còn có tính năng tìm kiếm lịch sử chat (mục "Search and reference chats", tên mục có thể khác), là một tính năng riêng. Hãy ghi lại cả hai cài đặt đang bật hay tắt để so sánh với lần thử sau; lần chạy của bạn có thể khác mình.

4. **Tạo một Project nhỏ.** Tạo Project mới, thêm một tài liệu bạn đang có (ví dụ một quy định nội bộ), viết hướng dẫn Project thật ngắn (một hai câu về vai trò và giọng văn). Hỏi một câu về nội dung tài liệu trong Project, rồi hỏi lại đúng câu đó ở một chat ngoài Project có dán nội dung tài liệu. Ghi lại: câu trả lời khác nhau thế nào, bước nào tiện hơn cho việc bạn lặp lại hằng tuần? (Gói Free dùng được tối đa 5 project.)
5. **Quyết định mở chat mới.** Nhìn một chat dài bạn đang có. Nó đã sang việc khác chưa? Claude có còn bám đúng quy ước bạn đặt ở đầu không? Quyết định: tiếp tục, hay nhờ Claude viết bản bàn giao (xem khóa 1, bài 06) rồi mở chat mới. Không có đáp án đúng chung; ghi lý do của bạn.

## Kiểm tra nhanh

Trước khi kết thúc bài, bạn làm nhanh vài câu hỏi ngắn bên dưới để chốt lại các nguyên tắc và thao tác vừa học nhé.

::: quickcheck
- id: q1
  prompt: "Bạn muốn một chat không dùng và không lưu vào Memory. Theo Help Center, cách nào đúng?"
  options:
    - { text: "Mở chat Incognito, hoặc tạo chat mới và tắt Memory trước khi gửi tin đầu tiên.", correct: true, explain: "Memory phải tắt trước tin đầu; Incognito thì không lưu vào lịch sử hay memory." }
    - { text: "Gửi vài tin nhắn rồi mới tắt Memory.", correct: false, explain: "Help Center nói Memory phải được tắt trước khi gửi tin đầu tiên, sau đó không đổi được." }
    - { text: "Xóa memory trong Settings thì chat nào cũng không lưu nữa.", correct: false, explain: "Xóa mục memory chỉ bỏ những mục đã lưu; các cuộc trò chuyện sau vẫn có thể lưu thêm nếu Memory đang bật." }
- id: q2
  prompt: "Bạn xử lý một bộ tài liệu của dự án trong nhiều tuần, dùng qua nhiều chat, kèm một vài quy tắc ngắn về giọng văn. Nên đặt thế nào?"
  options:
    - { text: "Tài liệu ở Project knowledge, quy tắc ngắn ở Project instructions.", correct: true, explain: "Đây là đề xuất của khóa học dựa trên Help Center: Project nạp phần liên quan, và hướng dẫn Project nên giữ ngắn." }
    - { text: "Dán toàn bộ tài liệu vào đầu mỗi chat mới.", correct: false, explain: "Cách này chưa hẳn sai với việc dùng một lần, nhưng với việc dùng đi dùng lại thì Project tiện hơn và tránh làm đầy chat bằng cùng một nội dung." }
    - { text: "Viết toàn bộ tài liệu vào Project instructions.", correct: false, explain: "Help Center khuyên giữ hướng dẫn Project ngắn: chỉ bối cảnh chung, nguyên tắc chính, vai trò của Claude." }
- id: q3
  prompt: "Bạn dùng gói trả phí và đã bật code execution. Chat gần chạm giới hạn. Điều nào đúng?"
  options:
    - { text: "Claude tóm tắt tin nhắn cũ để có chỗ; chat dài kiểu này dùng nhiều hạn mức hơn.", correct: true, explain: "Help Center ghi cả hai ý này, và mở chat mới khi gần chạm giới hạn là cách giảm mức dùng." }
    - { text: "Claude xóa hẳn tin nhắn cũ và bạn không xem lại được.", correct: false, explain: "Lịch sử chat đầy đủ vẫn được giữ để Claude có thể tham chiếu." }
    - { text: "Tính năng này tự bật cho cả gói Free với cùng cách hoạt động.", correct: false, explain: "Trang chính thức nêu điều kiện gói trả phí có code execution và không nói gì về Free." }
- id: q4
  prompt: "Mệnh đề nào về Memory trong Project là đúng?"
  options:
    - { text: "Trong Project, Claude dùng memory của Project đó và memory tài khoản từ chat ngoài Project; muốn tách hẳn thì tắt 'Use account memory' ở trang Project.", correct: true, explain: "Memory không 'tách biệt hoàn toàn' theo mặc định; bạn phải tắt tùy chọn đó." }
    - { text: "Memory của Project tách biệt hoàn toàn khỏi mọi thứ, không bao giờ lẫn.", correct: false, explain: "Mặc định Claude vẫn dùng memory tài khoản từ chat ngoài Project." }
    - { text: "Claude dùng memory của mọi Project khác trong tài khoản của bạn.", correct: false, explain: "Claude không dùng memory của các Project khác." }
:::
