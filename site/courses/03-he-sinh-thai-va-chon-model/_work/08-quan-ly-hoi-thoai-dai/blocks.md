<!-- BLOCK:callout-auto -->
::: callout note Claude.ai tự quản lý ngữ cảnh khi chat dài (Help Center, tra ngày 13/12/2026)
Với gói trả phí và khi code execution đang bật, khi cuộc trò chuyện gần chạm giới hạn, Claude tóm tắt các tin nhắn cũ để có chỗ cho nội dung mới, còn lịch sử chat đầy đủ vẫn được giữ để Claude tham chiếu. Trong claude.ai, context window của bốn model hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) là 1 triệu token; một số model cũ là 500 nghìn hoặc 200 nghìn. Help Center nói cơ chế này cho phép cuộc trò chuyện tiếp tục "trong hầu hết trường hợp", và hiếm khi bạn vẫn chạm giới hạn (ví dụ tin nhắn đầu tiên quá lớn). Hai điều cần biết: chat dài kích hoạt cơ chế này sẽ dùng nhiều hạn mức hơn; và trang chính thức không nói gì về gói Free, nên đừng giả định Free cũng hoạt động như vậy. Tên mục và con số có thể đổi theo thời gian.
:::
<!-- /BLOCK -->

<!-- BLOCK:w-auto -->
::: widget predict-reveal
Câu hỏi dự đoán: gói trả phí, code execution bật, chat gần chạm giới hạn; điều gì xảy ra theo Help Center?
{"question": "Bạn dùng gói trả phí, đã bật code execution, và một chat dài sắp chạm giới hạn context window. Theo Help Center (tra ngày 13/12/2026), điều gì xảy ra?", "choices": ["Claude tóm tắt các tin nhắn cũ để lấy chỗ; lịch sử chat đầy đủ vẫn được giữ", "Claude lặng lẽ xóa vĩnh viễn các tin nhắn cũ nhất", "Chat bị khóa, bạn buộc phải mở chat mới"], "answerIndex": 0, "explain": "Theo Help Center, khi cuộc trò chuyện gần chạm giới hạn, Claude tóm tắt các tin nhắn cũ để nhường chỗ cho nội dung mới và lịch sử đầy đủ vẫn còn để Claude tham chiếu. Hai phương án còn lại sai với mô tả đó. Cũng lưu ý: bản tóm tắt có thể làm mất chi tiết nhỏ, và chat dài tốn hạn mức nhiều hơn, nên mở chat mới cho việc mới vẫn là thói quen tốt."}
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-where -->
::: figure diagrams/dat-thong-tin-o-dau.svg
Chọn nơi đặt thông tin: dùng một lần thì dán vào chat; dùng lại nhiều chat cho một dự án thì Project knowledge; quy tắc ngắn về vai trò và định dạng thì Project instructions; điều chung về bạn thì Memory; quy trình có khuôn thì Skill. Đây là đề xuất của khóa học.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-where -->
| Thông tin của bạn | Nên đặt ở | Vì sao (đề xuất của khóa học, có cơ sở từ Help Center) |
| --- | --- | --- |
| Một đoạn email, một file chỉ dùng cho việc hôm nay | Dán hoặc tải thẳng vào chat | Dùng một lần, không cần lưu; nhớ rằng nó nằm trong ngữ cảnh của chat đó |
| Bộ tài liệu của một dự án, dùng qua nhiều chat | Project knowledge | Project nạp phần liên quan khi cần; trên gói trả phí kho kiến thức lớn được RAG xử lý |
| Quy tắc ngắn: Claude đóng vai gì, giọng văn, định dạng báo cáo | Project instructions (giữ ngắn) | Help Center khuyên hướng dẫn Project chỉ gồm bối cảnh chung, nguyên tắc chính, vai trò |
| Điều chung về bạn: nghề nghiệp, sở thích trình bày | Memory | Claude lưu theo chủ đề và dùng ở các chat sau; bạn xem và sửa được |
| Quy trình nhiều bước có khuôn và script (báo cáo tuần xuất file) | Skill (bài 06 của khóa này) | Skill đóng gói hướng dẫn, nạp khi việc khớp mô tả |
| Việc cần Claude "quên" ngay sau khi xong | Chat Incognito hoặc tắt Memory cho chat đó | Incognito không vào lịch sử hay memory (ở Team và Enterprise, chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức) |
<!-- /BLOCK -->

<!-- BLOCK:callout-memory -->
::: callout note Memory trong claude.ai (Help Center, tra ngày 13/12/2026)
Memory mặc định bật cho gói Free, Pro, Max và Ultra trên web, desktop và di động. Claude lưu thành từng chủ đề trong lúc bạn trò chuyện, không phải bản tóm tắt sau mỗi cuộc trò chuyện. Bạn xem, sửa, xóa ở Settings > Your Claude, bấm "Manage" cạnh "Your memory" (tên mục có thể khác), hoặc nhắn trong chat bảo Claude nhớ, đổi hay quên điều gì. Để tắt Memory cho riêng một chat: tạo chat mới, bấm "+", bấm "Memory" để tắt, rồi mới gửi tin đầu tiên; không đổi được sau khi chat đã bắt đầu. Trên Pro, Max và Ultra, Claude còn định kỳ rà soát memory: gộp mục trùng và chuyển mục cũ xuống phần History; dòng bị xóa được giữ tối đa 30 ngày. Mỗi Project có memory riêng: trong Project, Claude dùng memory của Project đó cộng với memory tài khoản từ các chat ngoài Project (không dùng memory của Project khác). Muốn tách hẳn, tắt "Use account memory" ở trang Project. Team và Enterprise do chủ tổ chức quyết định bật hay không.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-memory-security -->
::: callout security Memory giữ thông tin về bạn: đừng để nó giữ thứ không nên giữ
Xem định kỳ những gì Claude đã lưu và xóa điều bạn không muốn giữ. Với dữ liệu nhạy cảm của công ty hoặc khách hàng, hãy mở chat Incognito hoặc tắt Memory cho chat đó trước khi gửi tin đầu, và hỏi bộ phận IT nếu tài khoản của bạn thuộc tổ chức (Team, Enterprise). Chat Incognito không được lưu vào lịch sử hay memory, và Claude không tìm kiếm trong đó; tuy nhiên ở Team và Enterprise, chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức (Help Center, tra ngày 13/12/2026).
:::
<!-- /BLOCK -->

<!-- BLOCK:try-audit -->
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
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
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
<!-- /BLOCK -->
