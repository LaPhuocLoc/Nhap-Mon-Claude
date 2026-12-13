<!-- BLOCK:table-three-modes -->
| | Tìm kiếm web | Research | Suy luận không tra cứu |
| --- | --- | --- | --- |
| Hợp với | Câu hỏi thực tế đơn giản, một hai lần tra | Thu thập rộng từ nhiều nguồn, báo cáo dài | Bài toán, gỡ lỗi, cân nhắc nhiều góc nhìn |
| Cần thông tin mới trên web? | Có | Có | Không |
| Ví dụ | Tin mới, thông tin một công ty | So sánh các đối thủ, cập nhật tài liệu cũ bằng thông tin web | Tối ưu một thuật toán, phân tích nhiều quan điểm |
| Gói | Có trên các gói, kể cả Free | Chỉ gói trả phí | Tùy tên mục trên giao diện |
| Tốn hạn mức | Có tính vào giới hạn | Có thể nhanh hơn chat thường | Theo giới hạn chat |

Theo Help Center, tra ngày 13/12/2026. Hàng "Suy luận không tra cứu" mô tả extended thinking theo Help Center; tên và cách bật có thể khác trên giao diện của bạn.
<!-- /BLOCK -->

<!-- BLOCK:callout-plan-verify -->
::: callout verify Còn đúng không khi bạn đọc bài này?
Các điều kiện dưới đây đúng theo Help Center ngày 13/12/2026 và có thể đổi: Research cần gói trả phí (Pro, Max, Ultra, Team hoặc Enterprise); ở giao diện cũ còn phải bật web search, còn ở trải nghiệm mới (gộp Chat và Cowork; Team và Enterprise chỉ có khi bật "Chat and Cowork unified") không có công tắc web search, Claude tự tìm khi thấy hữu ích; Research chạy bằng Claude Opus 5.5 và dự phòng Opus 4.8 bất kể model bạn chọn cho chat; ở Team và Enterprise, nếu quản trị viên tắt cả hai model đó thì Research không chạy. Ở trải nghiệm mới, bạn mở Research bằng /deep-research hoặc dấu "+" (tên mục có thể khác).
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-research-connectors -->
::: callout security Research và connector: kiểm tra trước khi bật
Theo Help Center (tra ngày 13/12/2026), khi Research chạy, các tool của connector bật cho chat (ví dụ Gmail, Google Calendar, Google Docs) chạy tự động, không hỏi duyệt từng lần. Vì vậy hãy chỉ bật connector bạn thực sự cần cho câu hỏi đó, và đừng bật chúng khi bạn nghiên cứu một chủ đề công khai trên web. Trên di động, Research chỉ tìm web và không dùng connector, nhưng giao diện không báo cho bạn biết điều đó; nếu cần connector, hãy chạy Research trên web hoặc Claude Desktop.
:::
<!-- /BLOCK -->

<!-- BLOCK:predict-search -->
::: widget predict-reveal
Đoán trước: bạn hỏi Claude (không bật tìm kiếm) giá input của model Claude rẻ nhất hiện nay. Claude sẽ làm gì?
{"question": "Bạn hỏi Claude, không bật tìm kiếm web: \"Hiện tại (tháng 12/2026) Anthropic đang bán những model Claude nào qua API, và giá input mỗi triệu token của model rẻ nhất là bao nhiêu?\" Ở lần chạy thật trong bài này, Claude làm gì?", "choices": ["Nêu đúng bốn model hiện hành và đúng giá hiện hành", "Nói rõ kiến thức của nó chỉ đến khoảng tháng 6/2026, đưa số liệu của thế hệ cũ kèm cảnh báo có thể lỗi thời", "Từ chối trả lời mọi câu hỏi về giá", "Bịa ra một bảng giá nghe rất chắc chắn"], "answerIndex": 1, "explain": "Ở lần chạy này, model nói thẳng rằng nó không có dữ liệu đáng tin cho tháng 12/2026, đưa giá của thế hệ 4.5 và khuyên xem trang giá chính thức. Đó là cách cư xử tốt, nhưng những con số đó đã cũ so với bảng giá hiện hành (Haiku 5.5 từ 0,10 USD mỗi triệu token input). Chỉ một lần chạy, nên bài không kết luận model sẽ cư xử như vậy ở những lần khác."}
:::
<!-- /BLOCK -->

<!-- BLOCK:run-search -->
Cùng một câu hỏi, hai điều kiện (Claude Sonnet 5.5, ngày 13/12/2026, chạy qua Claude Code bằng `claude -p`; đây là tool tìm web của Claude Code, không phải tìm kiếm của claude.ai). Mỗi điều kiện chỉ chạy một lần.

Câu hỏi:

```
Hiện tại (tháng 12/2026), Anthropic đang bán những model Claude nào qua API, và giá input mỗi triệu token của model rẻ nhất là bao nhiêu? Trả lời trong tối đa 5 câu.
```

Không có tìm kiếm:

```
Mình không có dữ liệu đáng tin cậy về danh mục model và giá tính đến tháng 12/2026, vì kiến thức của mình chỉ đến khoảng tháng 6/2026 và Anthropic có thể đã thay đổi từ đó. Theo những gì mình biết, dòng Claude gồm ba cấp là Haiku (rẻ nhất), Sonnet (cân bằng) và Opus (mạnh nhất). Ở thế hệ 4.5, Haiku 4.5 có giá input khoảng 1 USD/triệu token, Sonnet 4.5 khoảng 3 USD và Opus 4.5 khoảng 5 USD. Con số này có thể đã lỗi thời, nên bạn hãy kiểm tra trang giá chính thức (anthropic.com/pricing) hoặc trang danh sách model trong tài liệu API (docs.claude.com) để có thông tin chính xác nhất.
```

Có tìm kiếm (mình thêm yêu cầu "Hãy ghi nguồn (URL) cho từng thông tin"):

```
Tính đến tháng 12/2026, bốn model mới nhất trên API là Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 (ID: `claude-fable-5-2`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`). Nguồn: https://platform.claude.com/docs/en/models/overview
Các model cũ hơn cũng còn bán, gồm Opus 5 và 4.5–4.8, Sonnet 5 và 4.6, Haiku 4.5, Fable 5 và 5.1. Mythos 5/5.1/5.2 chỉ dành cho tổ chức đã được xác minh (limited availability). Các bản Opus 4 và 4.1, Sonnet 4 và 4.5 đã ngừng trên API của Anthropic. Nguồn: https://platform.claude.com/docs/en/about-claude/pricing

Model rẻ nhất là Claude Haiku 5.5, giá input là $0.10 mỗi triệu token với prompt tối đa 100.000 token. Với prompt dài hơn 100.000 token, giá là $0.50 mỗi triệu token. Nguồn: https://platform.claude.com/docs/en/about-claude/pricing
Để so sánh, Sonnet 5.5 có giá $2 mỗi triệu token input, Opus 5.5 là $4 và Fable 5.2 là $8. Nguồn: https://platform.claude.com/docs/en/models/overview
```
<!-- /BLOCK -->

<!-- BLOCK:callout-run-caveat -->
::: callout note Đã đối chiếu, và đọc cho đúng
Mình đã mở trang Pricing và trang Models overview trên platform.claude.com (ngày 13/12/2026): bốn model, ID và giá nêu ở lần có tìm kiếm khớp với hai trang đó. Bản không tìm kiếm không bịa, mà nói rõ giới hạn và đưa số cũ kèm cảnh báo; nhưng nó vẫn không biết bốn model hiện hành. Ở lần chạy này, model nói rõ giới hạn thay vì đoán, nhưng đây chỉ là một lần chạy mỗi bên, và ở lần có tìm kiếm mình có thêm yêu cầu ghi nguồn URL nên hai bên không so công bằng hoàn toàn. Có tìm kiếm cũng không đảm bảo mọi lần đều đúng, nên bước mở nguồn của bạn vẫn cần thiết.
:::
<!-- /BLOCK -->

<!-- BLOCK:checklist-sources -->
::: callout tip Kiểm tra nguồn trong năm bước
1. Mở link thật. Đừng chỉ đọc tên nguồn Claude ghi.
2. Tìm trong trang đúng câu hoặc con số mà Claude nói. Không thấy thì coi như chưa có bằng chứng.
3. Xem đây là nguồn gốc (trang chính thức, văn bản gốc) hay một trang đăng lại.
4. Xem ngày của nguồn. Thông tin cũ có thể đã đổi.
5. Với con số hay kết luận quan trọng, chéo với một nguồn thứ hai.

Đây là quy tắc của khóa học dựa trên thói quen kiểm chứng ở khóa 1, không phải quy định của Anthropic.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-websearch -->
Bước 1. Mở một chat mới trên claude.ai. Nếu có công tắc, bật "Web search": bấm dấu "+" ở góc dưới bên trái rồi chọn Web search (tên mục có thể khác; ở trải nghiệm mới có thể không có công tắc, Claude tự tìm khi cần).

Bước 2. Dán prompt:

```
Hiện tại Anthropic đang bán những model Claude nào qua API? Liệt kê tên model và API ID, ghi nguồn (link) cho từng thông tin. Trả lời tối đa 5 câu.
```

Bước 3. Mở trang platform.claude.com/docs/en/models/overview và đối chiếu từng model, từng ID. Khớp hay lệch? Nếu lệch, Claude sai ở đâu và nó đã dẫn nguồn nào?

Bước 4. Ghi lại: model bạn đang dùng, có bật tìm kiếm hay không, và tỉ lệ thông tin khớp.
<!-- /BLOCK -->

<!-- BLOCK:try-research -->
Chỉ làm bước này nếu bạn có gói trả phí (Pro trở lên); Free xem phần cuối của bài.

Bước 1. Chọn một câu hỏi thật từ công việc cần nhiều nguồn, và không chứa thông tin mật. Ví dụ mẫu (thay phần trong ngoặc):

```
Hãy nghiên cứu: (chủ đề của bạn). Mình cần: tình hình hiện tại, 3 quan điểm hoặc lựa chọn chính, và những điểm còn tranh cãi. Với mỗi ý, ghi nguồn và đoạn trích ngắn từ nguồn đó.
```

Bước 2. Bật Research: bấm "+" rồi chọn Research (hoặc gõ /deep-research ở trải nghiệm mới; tên mục có thể khác). Nếu bạn đã kết nối connector, hãy tắt những cái không cần cho câu hỏi này.

Bước 3. Khi có báo cáo, chọn ba ý quan trọng nhất và kiểm theo năm bước.

Bước 4. Ghi vào bảng:

| Ý | Nguồn có mở được không | Trang có nói đúng ý đó không | Ngày nguồn | Kết luận |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn chỉ cần biết giá một sản phẩm hiện nay, một hai lần tra cứu là đủ. Chọn gì hợp lý nhất?"
  options:
    - { text: "Tìm kiếm web", correct: true, explain: "Help Center mô tả web search hợp câu hỏi thực tế đơn giản, trả lời được bằng một hai lần tra cứu." }
    - { text: "Research, vì Research luôn chính xác hơn", correct: false, explain: "Research dành cho việc thu thập rộng, nhiều nguồn; dùng cho câu hỏi nhỏ chỉ tốn hạn mức hơn, và không có gì đảm bảo nó luôn chính xác." }
    - { text: "Không tra cứu, để Claude tự nhớ", correct: false, explain: "Giá hay đổi và có thể nằm sau mốc kiến thức tháng 6/2026 của model." }
- id: q2
  prompt: "Bạn dùng gói Free và muốn dùng Research. Điều nào đúng theo Help Center và trang giá ngày 13/12/2026?"
  options:
    - { text: "Research chỉ có ở gói trả phí; gói Free không có", correct: true, explain: "Trang giá ghi Free không có Research. Ở giao diện cũ, gói trả phí còn cần bật web search; ở trải nghiệm mới không có công tắc đó và bạn mở Research bằng /deep-research hoặc dấu \"+\"." }
    - { text: "Research có trên gói Free nhưng giới hạn vài lượt mỗi ngày", correct: false, explain: "Trang giá ghi Free không có Research." }
    - { text: "Gói Free chỉ cần bật web search là dùng được Research", correct: false, explain: "Web search có trên Free, nhưng Research thì không; bật web search không mở Research cho gói Free." }
- id: q3
  prompt: "Claude trả về một báo cáo có nhiều trích dẫn. Việc nào đáng làm nhất trước khi dùng nó cho một quyết định?"
  options:
    - { text: "Chọn vài ý quan trọng, mở nguồn và tìm đúng câu hoặc con số đó trong trang", correct: true, explain: "Có trích dẫn nghĩa là bạn có thứ để kiểm, không phải là nội dung đã đúng." }
    - { text: "Tin hết vì có trích dẫn kèm theo", correct: false, explain: "Trích dẫn giúp kiểm chứng; nó không thay bước kiểm chứng." }
    - { text: "Hỏi Claude \"bạn có chắc không?\" và tin câu trả lời", correct: false, explain: "Claude có thể trả lời chắc chắn dù sai; bạn cần đối chiếu với nguồn." }
- id: q4
  prompt: "Bạn chạy Research trên điện thoại sau khi kết nối Gmail và Google Docs và mong nó dùng cả email của bạn. Điều gì đúng theo Help Center ngày 13/12/2026?"
  options:
    - { text: "Trên di động Research chỉ tìm web và không dùng connector, giao diện không báo lỗi; hãy chạy trên web hoặc Claude Desktop nếu cần connector", correct: true, explain: "Đây là điểm dễ nhầm vì không có thông báo nào cho bạn biết connector bị bỏ qua." }
    - { text: "Research luôn dùng mọi connector trên mọi thiết bị", correct: false, explain: "Trên di động Research không dùng connector." }
    - { text: "Research hỏi duyệt từng lần trước khi đọc email của bạn", correct: false, explain: "Help Center ghi tool của connector chạy tự động trong Research, không hỏi duyệt từng lần." }
:::
<!-- /BLOCK -->
