---
title: "Tìm kiếm web và Research: khi nào dùng, kiểm tra nguồn thế nào"
minutes: 30
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì

Sau bài này, mình muốn bạn nắm chắc bốn việc cụ thể để dùng Claude tra cứu thông tin cho chuẩn xác:

- Phân biệt ba lựa chọn khi cần thông tin: tìm kiếm web, Research, và để Claude tự suy luận không cần tra cứu.
- Biết cách bật từng chế độ, chế độ nào có ở gói nào, cùng các điều kiện đi kèm (Research chỉ có ở gói trả phí; còn tìm kiếm web có công tắc ở giao diện cũ nhưng không có công tắc ở trải nghiệm mới).
- Thực hành được quy trình kiểm tra nguồn năm bước trên câu trả lời của Claude.
- Tự chạy một câu hỏi có tìm kiếm ngay trên `claude.ai` của bạn và tự tay đối chiếu với trang chính thức.

## Ba lựa chọn khi cần thông tin

Như mình đã nhắc ở khóa 1 bài 05, mỗi model AI đều có một mốc kiến thức cố định — các model Claude hiện hành dừng ở tháng 6/2026. Những gì xảy ra hoặc thay đổi sau mốc này, Claude không thể tự biết nếu không tra cứu nguồn bên ngoài. Khi bạn cần hỏi Claude một việc liên quan đến thông tin hoặc suy luận, có ba hướng để chọn:

- **Tìm kiếm web:** Phù hợp với các câu hỏi thực tế đơn giản, chỉ cần một đến hai lần gọi tool tra cứu là ra câu trả lời. Ví dụ: hỏi thời tiết, tin tức mới, hoặc tra thông tin cơ bản về một công ty.
- **Research:** Dành cho những việc cần thu thập thông tin rộng từ nhiều nguồn (cả trên web lẫn các kết nối dữ liệu của bạn) rồi tổng hợp thành một bản báo cáo dài. Theo Help Center, kiểu việc hợp với Research thường cần từ năm lần gọi tool trở lên trong khoảng 1 đến 3 phút — bạn hãy xem con số này là dấu hiệu để nhận diện độ lớn của công việc, không phải cam kết về thời gian chạy thực tế.
- **Suy luận không tra cứu (`extended thinking` (tên mục có thể khác)):** Dùng cho những việc đòi hỏi suy nghĩ sâu nhưng không cần tin mới trên web, chẳng hạn giải bài toán, gỡ lỗi code, hay cân nhắc nhiều góc nhìn khác nhau. Bạn cũng có thể kết hợp chế độ suy luận này với Research để nhận được báo cáo dài hơn và có trích dẫn (tài liệu chính thức không nêu rõ chế độ này có tự động bật khi bạn chạy Research hay không).

| | Tìm kiếm web | Research | Suy luận không tra cứu |
| --- | --- | --- | --- |
| Hợp với | Câu hỏi thực tế đơn giản, một hai lần tra | Thu thập rộng từ nhiều nguồn, báo cáo dài | Bài toán, gỡ lỗi, cân nhắc nhiều góc nhìn |
| Cần thông tin mới trên web? | Có | Có | Không |
| Ví dụ | Tin mới, thông tin một công ty | So sánh các đối thủ, cập nhật tài liệu cũ bằng thông tin web | Tối ưu một thuật toán, phân tích nhiều quan điểm |
| Gói | Có trên các gói, kể cả Free | Chỉ gói trả phí | Tùy tên mục trên giao diện |
| Tốn hạn mức | Có tính vào giới hạn | Có thể nhanh hơn chat thường | Theo giới hạn chat |

Theo Help Center, tra ngày 13/12/2026. Hàng "Suy luận không tra cứu" mô tả extended thinking theo Help Center; tên và cách bật có thể khác trên giao diện của bạn.

Một mẹo chọn rất nhanh: bạn tự hỏi *"Câu này trả lời được bằng một hai lần tra cứu không?"*. Nếu được, hãy dùng tìm kiếm web. Nếu không, hãy chuyển sang Research.

## Bật thế nào và có ở gói nào

**Tìm kiếm web (Web search)** có mặt trên mọi gói, kể cả gói Free. Tuy nhiên, giao diện của Claude đang trong quá trình thay đổi nên cách bật sẽ khác nhau tùy phiên bản bạn đang thấy:

- **Ở giao diện cũ:** Bạn bấm vào dấu `+` (tên mục có thể khác) ở góc dưới bên trái khung chat, chọn `Web search` (tên mục có thể khác) — thấy dấu tick là đã bật, bấm lại lần nữa để tắt. Trên điện thoại iOS, bạn vào `Settings > Capabilities` (tên mục có thể khác); trên Android, bấm dấu `+` (tên mục có thể khác), chọn `More` (tên mục có thể khác) nếu chưa thấy rồi chọn `Web search` (tên mục có thể khác). Khi bật tính năng này, Claude cũng đọc được nội dung từ một đường dẫn URL cụ thể bạn đưa vào và trả lời kèm trích dẫn, link nguồn để bạn kiểm chứng.
- **Ở trải nghiệm mới:** Không còn công tắc bật/tắt nữa. Claude sẽ tự tìm trên web khi thấy hữu ích cho câu hỏi của bạn.
- **Với gói Team và Enterprise:** Owner hoặc Primary Owner phải bật tính năng này cho cả workspace trong `Organization settings > Capabilities` (tên mục có thể khác) trước thì các thành viên mới bật được theo từng cuộc trò chuyện.

**Research** chỉ dành cho các gói trả phí (Pro, Max, Ultra, Team, Enterprise) trên web, Claude Desktop và Claude Mobile; gói Free không có tính năng này.

- **Ở giao diện cũ:** Bạn cần bật tìm kiếm web trước, rồi bấm dấu `+` (tên mục có thể khác) ở góc dưới bên trái khung chat và chọn `Research` (tên mục có thể khác). Lúc này dưới khung chat sẽ hiện chỉ báo màu xanh (bấm lại để tắt; trên di động nếu không thấy thì bấm `More` (tên mục có thể khác)).
- **Ở trải nghiệm mới** (giao diện gộp Chat và Cowork, một khi đã chuyển thì không quay lại giao diện cũ được; với Team và Enterprise chỉ áp dụng khi đã bật `Chat and Cowork unified` (tên mục có thể khác)): Không có công tắc tìm kiếm web, Claude tự tìm khi thấy cần. Để mở Research, bạn gõ `/deep-research` (tên mục có thể khác) hoặc bấm dấu `+` (tên mục có thể khác) dưới ô nhập rồi chọn `Research` (tên mục có thể khác). Nếu bạn không thấy công tắc tìm kiếm web trên màn hình, bạn cứ yên tâm là mình đang ở trải nghiệm mới, không cần loay hoay đi tìm nút bật.

Về cách vận hành bên trong, Research sẽ chạy nhiều lượt tìm kiếm nối tiếp nhau, lượt sau dựa trên kết quả của lượt trước để khám phá nhiều hướng. Dù bạn đang chọn model nào cho khung chat, bên trong Research luôn chạy bằng Claude Opus 5.5 và dự phòng bằng Claude Opus 4.8. Ở gói Team hoặc Enterprise, nếu quản trị viên (admin) tắt cả Opus 5.5 lẫn Opus 4.8 đối với vai trò của bạn thì Research sẽ không chạy được. Lưu ý thêm là Research tính vào cùng giới hạn hội thoại thông thường, nhưng vì đọc nhiều nguồn nên nó có thể tiêu hết hạn mức nhanh hơn chat thường.

::: callout verify Còn đúng không khi bạn đọc bài này?
Các điều kiện dưới đây đúng theo Help Center ngày 13/12/2026 và có thể đổi: Research cần gói trả phí (Pro, Max, Ultra, Team hoặc Enterprise); ở giao diện cũ còn phải bật web search, còn ở trải nghiệm mới (gộp Chat và Cowork; Team và Enterprise chỉ có khi bật "Chat and Cowork unified") không có công tắc web search, Claude tự tìm khi thấy hữu ích; Research chạy bằng Claude Opus 5.5 và dự phòng Opus 4.8 bất kể model bạn chọn cho chat; ở Team và Enterprise, nếu quản trị viên tắt cả hai model đó thì Research không chạy. Ở trải nghiệm mới, bạn mở Research bằng /deep-research hoặc dấu "+" (tên mục có thể khác).
:::

Về khả năng kết nối dữ liệu (connector): Research dùng được Google Workspace (Gmail, Google Calendar, Google Docs) và các connector đang bật cho cuộc trò chuyện đó. Các tool của connector sẽ chạy tự động mà không hỏi bạn duyệt từng lần. Tuy nhiên, trên di động Research chỉ tìm trên web, không dùng connector (và cũng không báo lỗi), đồng thời Research không dùng được tool của MCP server cục bộ mà bạn cấu hình trên Claude Desktop.

::: callout security Research và connector: kiểm tra trước khi bật
Theo Help Center (tra ngày 13/12/2026), khi Research chạy, các tool của connector bật cho chat (ví dụ Gmail, Google Calendar, Google Docs) chạy tự động, không hỏi duyệt từng lần. Vì vậy hãy chỉ bật connector bạn thực sự cần cho câu hỏi đó, và đừng bật chúng khi bạn nghiên cứu một chủ đề công khai trên web. Trên di động, Research chỉ tìm web và không dùng connector, nhưng giao diện không báo cho bạn biết điều đó; nếu cần connector, hãy chạy Research trên web hoặc Claude Desktop.
:::

Một điểm nhỏ về quyền riêng tư và hạn mức khi tìm kiếm web: Claude có thể dùng vị trí xấp xỉ suy ra từ địa chỉ IP để trả về kết quả mang tính địa phương. Cả tìm kiếm web lẫn việc đọc nội dung URL đều tính vào giới hạn dùng của bạn. Riêng gói Free có giới hạn reset mỗi 5 giờ, nên nếu giao diện của bạn vẫn có công tắc, hãy tắt tìm kiếm ở những cuộc trò chuyện không cần tin mới để tiết kiệm lượt dùng.

## Ví dụ chạy thật: có tìm kiếm và không tìm kiếm

Trước khi xem ví dụ chạy thật, bạn thử đoán trước một chút: nếu mình hỏi Claude danh sách các model đang bán qua API và giá của model rẻ nhất hiện nay (tháng 12/2026) trong trạng thái **không** có tìm kiếm, Claude sẽ xử lý thế nào?

::: widget predict-reveal
Đoán trước: bạn hỏi Claude (không bật tìm kiếm) giá input của model Claude rẻ nhất hiện nay. Claude sẽ làm gì?
{"question": "Bạn hỏi Claude, không bật tìm kiếm web: \"Hiện tại (tháng 12/2026) Anthropic đang bán những model Claude nào qua API, và giá input mỗi triệu token của model rẻ nhất là bao nhiêu?\" Ở lần chạy thật trong bài này, Claude làm gì?", "choices": ["Nêu đúng bốn model hiện hành và đúng giá hiện hành", "Nói rõ kiến thức của nó chỉ đến khoảng tháng 6/2026, đưa số liệu của thế hệ cũ kèm cảnh báo có thể lỗi thời", "Từ chối trả lời mọi câu hỏi về giá", "Bịa ra một bảng giá nghe rất chắc chắn"], "answerIndex": 1, "explain": "Ở lần chạy này, model nói thẳng rằng nó không có dữ liệu đáng tin cho tháng 12/2026, đưa giá của thế hệ 4.5 và khuyên xem trang giá chính thức. Đó là cách cư xử tốt, nhưng những con số đó đã cũ so với bảng giá hiện hành (Haiku 5.5 từ 0,10 USD mỗi triệu token input). Chỉ một lần chạy, nên bài không kết luận model sẽ cư xử như vậy ở những lần khác."}
:::

Trước khi cho bạn xem kết quả, mình cần nói thật rõ bối cảnh: ví dụ ngay bên dưới được chạy bằng Claude Code (`claude -p`, model `claude-sonnet-5-5`) với tool `WebSearch` và `WebFetch` của riêng Claude Code, **không phải** tính năng tìm kiếm web hay Research trên `claude.ai`. Mình chỉ chạy đúng một lần cho mỗi bên để minh họa về mốc kiến thức và việc có nguồn để kiểm. Ngoài ra, ở lần chạy có tìm kiếm, mình có dặn thêm một câu yêu cầu ghi nguồn URL cho từng thông tin, còn ở lần không tìm kiếm thì mình không dặn câu này.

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

Nhìn vào hai câu trả lời trên, có hai điểm bạn nên để ý kỹ:

- **Bên không có tìm kiếm:** Claude nói thẳng giới hạn kiến thức của nó chỉ đến khoảng tháng 6/2026, đưa ra mức giá cũ của thế hệ 4.5 (Haiku 4.5 khoảng 1 USD, Sonnet 4.5 khoảng 3 USD, Opus 4.5 khoảng 5 USD mỗi triệu token input — những con số này khớp với bảng giá hiện hành cho các model cũ đó), đồng thời cảnh báo thông tin có thể đã lỗi thời và khuyên bạn tự xem trang giá chính thức. Tuy vậy, nó hoàn toàn không biết đến bốn model mới hiện hành và chỉ nêu ba dòng Haiku, Sonnet, Opus.
- **Bên có tìm kiếm:** Claude liệt kê đúng bốn model mới nhất trên API (Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5), chỉ ra model rẻ nhất là Claude Haiku 5.5 ($0.10 mỗi triệu token input cho prompt tới 100.000 token và $0.50 cho prompt dài hơn) kèm link nguồn. Mình đã tự tay mở hai trang tài liệu chính thức đó và đối chiếu vào ngày 13/12/2026: toàn bộ thông tin đều khớp.

Bạn cũng cần nhìn ví dụ này một cách chừng mực: mình chỉ chạy một lần mỗi bên. Trong đúng lần chạy này, model chọn cách nói rõ giới hạn thay vì đoán bừa — nhưng đừng từ một lần chạy này mà kết luận rằng model mới hiếm khi đoán bừa. Bên không có tìm kiếm vẫn không biết bốn model hiện hành, nên nếu bạn đọc lướt và bỏ qua lời cảnh báo của nó, bạn sẽ dùng nhầm số liệu cũ. Thêm nữa, vì bên có tìm kiếm được dặn thêm yêu cầu ghi nguồn URL nên hai lần chạy không phải một phép so sánh công bằng hoàn toàn.

::: callout note Đã đối chiếu, và đọc cho đúng
Mình đã mở trang Pricing và trang Models overview trên platform.claude.com (ngày 13/12/2026): bốn model, ID và giá nêu ở lần có tìm kiếm khớp với hai trang đó. Bản không tìm kiếm không bịa, mà nói rõ giới hạn và đưa số cũ kèm cảnh báo; nhưng nó vẫn không biết bốn model hiện hành. Ở lần chạy này, model nói rõ giới hạn thay vì đoán, nhưng đây chỉ là một lần chạy mỗi bên, và ở lần có tìm kiếm mình có thêm yêu cầu ghi nguồn URL nên hai bên không so công bằng hoàn toàn. Có tìm kiếm cũng không đảm bảo mọi lần đều đúng, nên bước mở nguồn của bạn vẫn cần thiết.
:::

## Kiểm tra nguồn: năm bước

Có link nguồn đi kèm không có nghĩa là câu trả lời chắc chắn đúng. Ngay từ khi ra mắt bản beta sớm vào ngày 15/4/2025, Anthropic mô tả Research trả lời kèm trích dẫn để bạn dễ tự kiểm chứng, chứ không phải bảo đảm các trích dẫn đó luôn đúng. Claude vẫn có thể hiểu nhầm nội dung trên trang web, hoặc dẫn đúng trang nhưng diễn giải sai ý. Tình trạng ảo giác (hallucination) vẫn có thể lọt vào bản tổng hợp cuối cùng, nên bạn luôn cần tự mình kiểm lại.

Dưới đây là quy trình kiểm tra nguồn năm bước của khóa học mình dùng (dựa trên nguyên tắc kiểm chứng từ khóa 1, không phải quy định của Anthropic):

1. **Mở link thật:** Đừng chỉ đọc tên trang hay tiêu đề nguồn được trích, hãy bấm mở thẳng trang đó ra.
2. **Tìm đúng câu hoặc con số trong trang:** Kiểm tra xem chi tiết Claude nói có thực sự nằm trên trang đó với đúng ngữ cảnh không.
3. **Xem đó là nguồn gốc hay trang đăng lại:** Ưu tiên kiểm tra từ nguồn chính thức hoặc nguồn gốc thay vì một bài tóm tắt lại ở nơi khác.
4. **Kiểm tra ngày của nguồn:** Xem bài viết hoặc tài liệu đó được đăng hay cập nhật vào lúc nào, có còn hợp thời điểm bạn cần không.
5. **Đối chiếu chéo con số quan trọng:** Nếu đó là số liệu ảnh hưởng đến quyết định của bạn, hãy kiểm lại với một nguồn thứ hai đáng tin cậy.

::: callout tip Kiểm tra nguồn trong năm bước
1. Mở link thật. Đừng chỉ đọc tên nguồn Claude ghi.
2. Tìm trong trang đúng câu hoặc con số mà Claude nói. Không thấy thì coi như chưa có bằng chứng.
3. Xem đây là nguồn gốc (trang chính thức, văn bản gốc) hay một trang đăng lại.
4. Xem ngày của nguồn. Thông tin cũ có thể đã đổi.
5. Với con số hay kết luận quan trọng, chéo với một nguồn thứ hai.

Đây là quy tắc của khóa học dựa trên thói quen kiểm chứng ở khóa 1, không phải quy định của Anthropic.
:::

Với một bản báo cáo dài từ Research, bạn không cần ngồi kiểm hết từng dòng từ đầu đến cuối. Hãy chọn ra ba ý quan trọng nhất cho quyết định của bạn, ưu tiên những chỗ có con số và ngày tháng. Bạn có thể nhờ Claude liệt kê gọn theo mẫu *"ý chính, nguồn, đoạn trích"* rồi tự mình mở link kiểm theo năm bước trên.

Còn nếu nguồn thông tin là các file và tài liệu nội bộ đã kết nối (như Google Docs chẳng hạn), bạn vẫn cần kiểm tra y như vậy. Ngay cả khi đọc từ file nội bộ, việc Claude hiểu nhầm ngữ cảnh hoặc tóm tắt lệch ý vẫn có thể xảy ra.

## Thử ngay: hai phép thử trên claude.ai của bạn

Bây giờ bạn mở `claude.ai` của mình lên và làm thử hai bài thực hành nhỏ sau:

- **Phép thử A (dành cho mọi gói):** Nếu giao diện của bạn có công tắc, hãy bật `Web search` (tên mục có thể khác); nếu đang ở trải nghiệm mới không có công tắc thì bạn cứ hỏi trực tiếp. Hãy dùng đúng câu hỏi ví dụ về các model Claude đang bán qua API và giá của model rẻ nhất, rồi tự mở trang chính thức của Anthropic ra đối chiếu. Ghi lại tên các model bạn thấy và kết quả khớp hay lệch ở điểm nào.

Bước 1. Mở một chat mới trên claude.ai. Nếu có công tắc, bật "Web search": bấm dấu "+" ở góc dưới bên trái rồi chọn Web search (tên mục có thể khác; ở trải nghiệm mới có thể không có công tắc, Claude tự tìm khi cần).

Bước 2. Dán prompt:

```
Hiện tại Anthropic đang bán những model Claude nào qua API? Liệt kê tên model và API ID, ghi nguồn (link) cho từng thông tin. Trả lời tối đa 5 câu.
```

Bước 3. Mở trang platform.claude.com/docs/en/models/overview và đối chiếu từng model, từng ID. Khớp hay lệch? Nếu lệch, Claude sai ở đâu và nó đã dẫn nguồn nào?

Bước 4. Ghi lại: model bạn đang dùng, có bật tìm kiếm hay không, và tỉ lệ thông tin khớp.

- **Phép thử B (dành cho các gói trả phí):** Chọn một câu hỏi thật từ công việc của bạn (loại câu cần gom thông tin từ nhiều nguồn) và chạy `Research` (tên mục có thể khác). Khi nhận được báo cáo, hãy chọn ra ba ý quan trọng nhất, tự kiểm theo quy trình năm bước ở trên rồi ghi lại có bao nhiêu ý đúng hoàn toàn, đúng một phần, hoặc bị sai.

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

Nếu bạn đang dùng gói Free, bạn hãy làm trọn vẹn phép thử A, sau đó làm phép thử B phiên bản thu nhỏ: tự chia câu hỏi công việc của bạn thành ba câu hỏi con và tìm lần lượt từng câu. Bạn hãy ghi lại xem mình mất bao lâu để tự tìm và ghép thông tin lại — trải nghiệm đó sẽ giúp bạn thấy rõ giá trị của việc Research tự động chạy nhiều lượt tìm kiếm nối tiếp nhau.

## Kiểm tra nhanh

Trước khi khép lại bài học, bạn thử trả lời nhanh vài câu hỏi bên dưới để kiểm tra xem mình đã nhớ các điểm chính chưa nhé.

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
