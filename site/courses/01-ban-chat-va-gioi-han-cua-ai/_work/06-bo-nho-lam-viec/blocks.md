<!-- BLOCK:w-memory -->
::: widget memory-span
Trò nhớ 15 từ: lần lượt hiện 15 từ tiếng Việt, mỗi từ khoảng 1,5 giây; xong bạn gõ lại những từ còn nhớ.
{"words": ["ghế", "cá", "cam", "đồng hồ", "dù", "sách", "xe đạp", "ly nước", "núi", "cửa sổ", "bàn phím", "mèo", "ngôi sao", "giày", "báo"], "msPerWord": 1500}
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-memory-result -->
::: callout note Cách đọc kết quả của bạn
Đếm xem bạn nhớ được bao nhiêu từ, và quan trọng hơn, nhớ từ ở vị trí nào trong dãy: đầu, giữa hay cuối. Trong tâm lý học, hiện tượng nhớ tốt các mục đầu (primacy) và cuối (recency) danh sách hơn các mục giữa gọi là hiệu ứng vị trí chuỗi (serial-position effect), được nghiên cứu từ lâu (một nghiên cứu kinh điển là của Murdock năm 1962). Đây là chuyện của trí nhớ con người. Bài này mượn nó để làm quen với khái niệm "bộ nhớ làm việc"; không có nghĩa Claude nhớ y hệt người.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-context -->
::: figure diagrams/context-window.svg
Context window gồm mọi thứ Claude nhìn thấy khi viết câu trả lời: hướng dẫn hệ thống, tài liệu bạn đưa vào, các lượt hỏi và đáp trước, tin nhắn mới và chính câu trả lời đang viết. Những thứ nằm ngoài (cuộc trò chuyện hôm qua, file chưa tải lên, các chat khác) thì Claude không thấy, trừ khi được đưa vào.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-sizes -->
::: callout note Con số hiện hành (theo tài liệu Anthropic, tra ngày 13/12/2026)
Bốn model Claude hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) đều có context window 1 triệu token qua API. Anthropic quy đổi 1 triệu token xấp xỉ 555 nghìn từ; tài liệu không nêu ngôn ngữ, nên đây là ước lượng chung. Con số này có thể lạc quan với tiếng Việt (một phép đo mẫu ở bài 04 thấy khoảng 1,5 lần số token so với tiếng Anh cho cùng ý). Trong ứng dụng claude.ai trên gói trả phí, bốn model này cũng được ghi là 1 triệu token, và một phần được dành riêng cho câu trả lời của Claude. Một số model cũ hơn có 500 nghìn hoặc 200 nghìn token. Các con số này thay đổi theo thời gian, hãy xem lại trang trợ giúp của Claude khi cần.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-needle -->
Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, qua dòng lệnh Claude Code). Người soạn bài sinh một file nhật ký 1000 dòng (khoảng 10.900 chữ đếm theo khoảng trắng, 61 KB) toàn câu ghi chép lặp lại như "Dòng 0001: Kho số 12 đã được kiểm tra xong." rồi thay đúng dòng giữa (dòng 500) bằng một dòng khác. Sau đó đưa cả file cho Claude và hỏi:

```
Dòng 0500: Lưu ý riêng: mã tủ locker của tổ kỹ thuật là 7421-KT.   (dòng được cài vào giữa file)

Yêu cầu: Trên đây là một file nhật ký 1000 dòng. Mã tủ locker của tổ kỹ thuật là gì? Chỉ trả lời mã, kèm số dòng chứa nó.

Claude trả lời:
7421-KT (Dòng 0500)
```

Claude trả lời đúng. Hãy đọc kết quả này một cách thận trọng: file chỉ cỡ 61 KB, rất xa giới hạn 1 triệu token, và dòng cần tìm khác hẳn phần lặp lại xung quanh. Một ví dụ dễ như vậy không chứng minh rằng chuyện "lạc ở giữa" không còn tồn tại; nó chỉ cho thấy ở một tình huống đơn giản này, trong lần thử này, model làm đúng.
<!-- /BLOCK -->

<!-- BLOCK:callout-lost-middle -->
::: callout note "Lạc ở giữa" và "ngữ cảnh càng dài càng khó nhớ chính xác"
Một nghiên cứu năm 2023 (Liu và cộng sự, "Lost in the Middle: How Language Models Use Long Contexts") ghi nhận rằng hiệu năng của các model thường cao nhất khi thông tin cần dùng nằm ở đầu hoặc cuối ngữ cảnh, và giảm đáng kể khi nó nằm ở giữa một ngữ cảnh dài, kể cả với model được thiết kế cho ngữ cảnh dài. Nghiên cứu này dùng các model thời đó; bạn không nên suy ra Claude hiện hành bị y hệt. Tài liệu của Anthropic nói ở mức chung hơn: nhiều ngữ cảnh hơn không tự động tốt hơn, vì khi số token tăng thì độ chính xác và khả năng nhớ lại có thể giảm (họ gọi là context rot). Vì vậy việc chọn lọc cái gì đưa vào cũng quan trọng ngang với việc còn bao nhiêu chỗ trống.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-blank -->
Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, một cuộc trò chuyện mới, không bật Memory):

```
Yêu cầu: Hôm qua mình có kể với bạn tên con mèo nhà mình. Nhắc lại giúp mình tên nó là gì nhé.

Claude trả lời:
Mình không nhớ được tên con mèo nhà bạn. Mỗi cuộc trò chuyện của mình bắt đầu độc lập và mình không xem được nội dung các cuộc trước, nên mình không có thông tin về cuộc nói chuyện hôm qua. Mình cũng không muốn đoán bừa một cái tên.

Nếu bạn nhắn lại tên bé, mình sẽ dùng trong cuộc trò chuyện này. Bạn cũng có thể kể thêm về bé nếu muốn, ví dụ giống mèo, tính cách hay thói quen của bé.
```

Claude không bịa một cái tên mà nói thẳng là không có thông tin. Đây là cách cư xử tốt, nhưng cũng cho thấy giới hạn: ngoài những gì đang nằm trong context window (và những gì tính năng như Memory hay Projects chủ động đưa vào), Claude không có gì để dựa vào.
<!-- /BLOCK -->

<!-- BLOCK:callout-memory-feature -->
::: callout note Memory và Projects: hai cách mang thông tin sang cuộc trò chuyện mới
Theo các trang trợ giúp của Claude (tra ngày 13/12/2026). Memory: Claude lưu các chủ đề về bạn khi trò chuyện và dùng lại khi trả lời; mặc định bật với các gói Free, Pro, Max và Ultra; bạn xem và sửa được những gì đã lưu (Settings, mục "Your Claude", nút "Manage"), có thể tắt cho từng chat trước khi gửi tin đầu tiên, và chat ẩn danh không lưu vào bộ nhớ. Projects: mỗi project có tài liệu, hướng dẫn và bộ nhớ riêng; khi tài liệu của project quá nhiều để đưa hết vào context window, tính năng RAG tự bật để chỉ nạp phần liên quan (gói trả phí). Giao diện có thể đổi, nếu không thấy đúng tên nút thì tìm theo ý nghĩa.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-memory-security -->
::: callout security Memory lưu thông tin về bạn: kiểm soát thứ được lưu
Vì Memory giữ lại các chủ đề từ cuộc trò chuyện của bạn, hãy xem định kỳ trong phần quản lý Memory xem Claude đã lưu gì, sửa hoặc xóa chi tiết không muốn giữ. Với công việc có dữ liệu nhạy cảm của công ty hay khách hàng, hãy hỏi bộ phận công nghệ thông tin về quy định trước khi dùng, và tắt Memory cho chat đó nếu cần.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-layout -->
::: callout tip Tài liệu dài ở trên, câu hỏi ở dưới
Anthropic khuyên với tài liệu lớn (từ khoảng 20 nghìn token): đặt tài liệu ở đầu prompt, còn câu hỏi và chỉ dẫn ở cuối. Họ ghi nhận câu hỏi đặt cuối có thể cải thiện chất lượng câu trả lời tới 30% trong các thử nghiệm của họ, nhất là với đầu vào phức tạp nhiều tài liệu. Khi bạn dán tài liệu vào prompt, hãy đặt tài liệu trước và câu hỏi sau cùng. Khóa không khẳng định claude.ai tự sắp xếp theo thứ tự này cho bạn.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-handoff -->
Chọn một công việc bạn đang làm với Claude và đã qua khoảng 10 lượt trao đổi (hoặc bắt đầu một việc mới và cho nó trao đổi tới chừng đó). Khi chat đã dài, dán prompt này:

```
Chat này đã dài. Hãy viết một "bản bàn giao" để tôi dán vào một chat mới và làm tiếp, gồm:
1. Mục tiêu của công việc (1 đến 2 câu).
2. Những quyết định đã chốt (gạch đầu dòng).
3. Những điều còn dang dở hoặc chưa chắc.
4. Quy tắc, giọng văn, định dạng tôi đã yêu cầu.
5. Việc cần làm tiếp theo.
Chỉ ghi những gì có trong cuộc trò chuyện này, không thêm thông tin mới. Mục nào thiếu thông tin thì ghi "chưa có".
```

Mở một chat mới, dán bản bàn giao rồi gõ:

```
Dựa trên bản bàn giao trên, hãy làm tiếp việc cần làm tiếp theo. Nếu có chỗ nào chưa rõ, hãy hỏi tôi trước khi làm.
```
<!-- /BLOCK -->

<!-- BLOCK:try-blank -->
Thí nghiệm ngắn về "trang giấy trắng". Trong một chat mới, gõ:

```
Quy ước làm việc của mình: mọi báo cáo phải có phần "Rủi ro" ở cuối và không quá 5 câu. Hãy nhắc lại quy ước này để mình biết bạn đã hiểu.
```

Sau đó mở một chat mới khác (không dùng Projects, và tắt Memory nếu bạn đang bật) rồi gõ:

```
Viết giúp mình một báo cáo ngắn về việc dời lịch họp tuần sau.
```

Quan sát Claude có áp dụng quy ước ở chat đầu không. Rồi thử lại: đặt quy ước đó vào hướng dẫn của một Project, tạo chat mới trong Project và gõ lại yêu cầu thứ hai.
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Context window là gì?"
  options:
    - { text: "Toàn bộ văn bản Claude có thể tham chiếu khi viết câu trả lời: hướng dẫn hệ thống, tài liệu, các lượt trước, tin nhắn mới và cả câu trả lời đang viết.", correct: true, explain: "Đúng. Anthropic mô tả đây là \"bộ nhớ làm việc\" của model, và mọi thứ đưa vào yêu cầu đều tính vào giới hạn." }
    - { text: "Chỉ tin nhắn mới nhất bạn vừa gửi.", correct: false, explain: "Sai. Các lượt trước và tài liệu bạn đưa vào cũng nằm trong context window." }
    - { text: "Mọi cuộc trò chuyện bạn từng có với Claude.", correct: false, explain: "Sai. Các cuộc trò chuyện khác nằm ngoài context window, trừ khi tính năng như Memory đưa phần liên quan vào." }
- id: q2
  prompt: "Theo tài liệu Anthropic (tra ngày 13/12/2026), bốn model Claude hiện hành có context window cỡ nào?"
  options:
    - { text: "Khoảng 1 triệu token.", correct: true, explain: "Đúng. Con số này áp dụng cho Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5. Con số có thể thay đổi, nên hãy xem lại tài liệu." }
    - { text: "Khoảng 4 nghìn token.", correct: false, explain: "Sai. Đó là mức nhỏ hơn rất nhiều so với tài liệu hiện hành." }
    - { text: "Không có giới hạn.", correct: false, explain: "Sai. Context window luôn có giới hạn; vượt giới hạn thì tùy sản phẩm mà báo lỗi hoặc tự tóm tắt phần cũ." }
- id: q3
  prompt: "Một chat đã rất dài và Claude bắt đầu lơ là các yêu cầu từ đầu. Cách xử lý hợp lý nhất?"
  options:
    - { text: "Nhờ Claude viết bản bàn giao tóm tắt, rồi mở chat mới, dán bản bàn giao và làm tiếp.", correct: true, explain: "Đúng. Đây là thói quen đề xuất dựa trên việc ngữ cảnh dài có thể làm giảm độ chính xác khi nhớ lại; hiệu quả cụ thể bạn tự kiểm tra bằng bài tập." }
    - { text: "Nhắn thêm thật nhiều lần \"nhớ yêu cầu ban đầu nhé\" trong cùng chat.", correct: false, explain: "Sai. Nhắc thêm làm ngữ cảnh dài thêm mà không giải quyết gốc vấn đề." }
    - { text: "Kết luận model đã hỏng vĩnh viễn và đổi sang công cụ khác.", correct: false, explain: "Sai. Đó là hiệu ứng của ngữ cảnh dài, không phải model hỏng; chat mới sẽ bắt đầu lại sạch sẽ." }
- id: q4
  prompt: "Bạn tải lên một tài liệu 30 trang và hỏi một câu. Cách sắp xếp nào đúng theo khuyến nghị của Anthropic?"
  options:
    - { text: "Tài liệu ở trước, câu hỏi ở sau.", correct: true, explain: "Đúng. Anthropic khuyên đặt dữ liệu dài ở đầu và câu hỏi ở cuối, và ghi nhận cải thiện tới 30% trong các thử nghiệm của họ." }
    - { text: "Câu hỏi ở trước, rồi dán tài liệu sau cùng.", correct: false, explain: "Sai. Khuyến nghị ngược lại: câu hỏi đặt cuối." }
    - { text: "Chia tài liệu thành nhiều mảnh nhỏ xen giữa các ghi chú vụn của bạn.", correct: false, explain: "Sai. Không có khuyến nghị nào cho cách làm này, và nó làm ngữ cảnh lộn xộn hơn." }
- id: q5
  prompt: "Hôm qua bạn kể với Claude một thông tin riêng. Hôm nay bạn mở chat mới (không Memory, không Projects) và hỏi lại. Điều gì xảy ra?"
  options:
    - { text: "Claude không có thông tin đó; nếu bạn không dán lại, nó phải hỏi hoặc đoán.", correct: true, explain: "Đúng. Ví dụ chạy thật trong bài cho thấy Claude nói thẳng là không nhớ và không đoán bừa." }
    - { text: "Claude nhớ mọi chat cũ của bạn một cách tự động.", correct: false, explain: "Sai. Mỗi cuộc trò chuyện bắt đầu độc lập, trừ khi có tính năng như Memory hay Projects." }
    - { text: "Claude chỉ quên khi chat đạt đủ 1 triệu token.", correct: false, explain: "Sai. Việc quên giữa các chat không liên quan đến độ dài; nó do thông tin nằm ngoài context window." }
- id: q6
  prompt: "Nghiên cứu \"Lost in the Middle\" (2023) cho biết điều gì?"
  options:
    - { text: "Các model thời đó thường dùng tốt thông tin ở đầu và cuối ngữ cảnh dài, và kém hơn đáng kể với thông tin ở giữa; model hiện hành có thể khác, nên hãy tự thử trên tài liệu của bạn.", correct: true, explain: "Đúng. Đó là kết quả được nêu trong bài nghiên cứu; bài không đưa ra một con số phần trăm chung cho mọi model." }
    - { text: "Mọi model luôn mất đúng 30% độ chính xác ở giữa tài liệu.", correct: false, explain: "Sai. Không có con số chung như vậy trong nguồn đã kiểm tra." }
    - { text: "Hiện tượng này chỉ xảy ra với con người, không liên quan đến AI.", correct: false, explain: "Sai. Hiệu ứng vị trí ở người là chuyện khác; nghiên cứu này đo trực tiếp trên các model ngôn ngữ." }
:::
<!-- /BLOCK -->
