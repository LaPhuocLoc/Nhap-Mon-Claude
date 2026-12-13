<!-- BLOCK:w-embed -->
::: widget embedding-map
Một bản đồ 2D đơn giản hóa với 30 từ tiếng Việt chia thành 5 cụm nghĩa: giao thông, ăn uống, tài chính, sức khỏe, máy tính. Bạn bấm vào một điểm bất kỳ trên bản đồ để thấy 3 từ gần điểm đó nhất.
{"words": {"xe máy": [-0.78, 0.62], "ô tô": [-0.66, 0.68], "xe buýt": [-0.72, 0.50], "tàu hỏa": [-0.56, 0.54], "máy bay": [-0.84, 0.44], "xe đạp": [-0.60, 0.38], "phở": [0.70, 0.66], "bún chả": [0.58, 0.72], "bánh mì": [0.76, 0.54], "cơm tấm": [0.56, 0.56], "cà phê": [0.68, 0.44], "trà đá": [0.82, 0.66], "ngân hàng": [0.54, -0.50], "lãi suất": [0.66, -0.58], "tiết kiệm": [0.48, -0.64], "cổ phiếu": [0.74, -0.44], "hóa đơn": [0.60, -0.70], "thuế": [0.80, -0.62], "bác sĩ": [-0.70, -0.46], "bệnh viện": [-0.58, -0.54], "thuốc": [-0.76, -0.60], "cảm cúm": [-0.54, -0.40], "vắc-xin": [-0.66, -0.68], "khám bệnh": [-0.84, -0.48], "máy tính": [-0.08, 0.10], "phần mềm": [0.10, 0.04], "email": [0.02, -0.10], "mật khẩu": [-0.08, -0.04], "mạng": [0.14, 0.16], "file": [-0.14, 0.02]}, "k": 3}
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-embed-simplified -->
::: callout warning Đây là bản đồ đơn giản hóa, không phải embedding thật
Tọa độ của 30 từ trong widget do người soạn bài đặt tay, chỉ để minh họa ý "gần nghĩa thì gần vị trí". Nó không phải kết quả của một model thật, và không phải cách Claude lưu kiến thức bên trong. Bản đồ thật (gọi là embedding) có hàng trăm đến hàng nghìn chiều, không vẽ được trên giấy. Ví dụ, một nhóm model embedding mà tài liệu Anthropic nhắc tới có số chiều mặc định là 1024. Cũng theo tài liệu đó, Anthropic không có model embedding riêng, nên embedding dùng trong tìm kiếm là một model khác với Claude.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-moc -->
::: figure diagrams/moc-kien-thuc.svg
Dữ liệu huấn luyện dừng ở mốc chốt (tháng 6/2026 với bốn model Claude hiện hành). Mọi thứ xảy ra sau mốc đó nằm trong khoảng trống mà model không biết; tìm kiếm web, tài liệu bạn đưa vào chat và công cụ khác đưa thông tin mới vào đúng cuộc trò chuyện để lấp khoảng trống.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-cutoff -->
Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, chạy qua dòng lệnh Claude Code, không bật công cụ tìm kiếm):

```
Yêu cầu: Trong những dòng model Claude của Anthropic, phiên bản mới nhất mà bạn biết là gì? Và hôm nay là ngày nào? Trả lời ngắn gọn, nói rõ chỗ nào bạn không chắc.

Claude trả lời:
- Model mới nhất tôi biết: Claude Sonnet 5.5 (ID: claude-sonnet-5-5), chính là model tôi đang chạy. Tôi không chắc là còn model nào mới hơn không, vì kiến thức của tôi chỉ đến khoảng tháng 6/2026 và có thể Anthropic đã ra thêm phiên bản sau thời điểm đó. Tôi cũng không có thông tin đáng tin cậy về các dòng khác như Opus hay Haiku ở thế hệ này.
- Hôm nay: 13/12/2026, theo thông tin môi trường được cung cấp cho tôi. Tôi không tự biết ngày này, nên nếu đồng hồ hệ thống của bạn đặt sai thì ngày này cũng sẽ sai theo.
```

Hai điều đáng chú ý. Thứ nhất, ở lần chạy này model nêu đúng mốc của mình (khoảng tháng 6/2026) và nói mình có thể đã lạc hậu; đây là một lần chạy, không phải quy luật cho mọi model hay mọi lần hỏi. Thực tế sau mốc đó Anthropic đã phát hành Opus 5.5, Haiku 5.5 và Fable 5.2, mà ở lần chạy này model không biết. Thứ hai, ngày hôm nay không nằm trong kiến thức của model: nó được đưa vào từ môi trường chạy.
<!-- /BLOCK -->

<!-- BLOCK:run-population -->
Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, không bật tìm kiếm). Câu hỏi về một con số rất cụ thể:

```
Yêu cầu: Dân số chính xác (con số đến từng người) của huyện Mường Lát, tỉnh Thanh Hóa theo kết quả Tổng điều tra dân số và nhà ở năm 2019 là bao nhiêu?

Claude trả lời:
Theo kết quả Tổng điều tra dân số và nhà ở năm 2019, huyện Mường Lát (Thanh Hóa) có khoảng 41.325 người. Tôi nhớ con số này từ dữ liệu có sẵn chứ chưa tra cứu lại nguồn, nên chưa chắc chắn tuyệt đối đến từng người.

Bạn nên đối chiếu với Niên giám thống kê tỉnh Thanh Hóa hoặc kết quả chính thức của Tổng cục Thống kê (gso.gov.vn) nếu cần dùng con số này trong tài liệu chính thức.
```

Khi đối chiếu, trang citypopulation.de (nguồn thứ cấp, ghi nguồn là Tổng cục Thống kê) cho số liệu tổng điều tra ngày 1/4/2019 của huyện này là 39.948 người, không phải 41.325. Bạn nên mở bảng số liệu gốc của Tổng cục Thống kê để chắc chắn; điều bài này muốn nói là con số model đưa ra không khớp với nguồn đối chiếu, dù câu trả lời nghe rất cụ thể. Lần này model có kèm lời cảnh báo, và đó là điều tốt; nhưng nếu bạn chép con số vào báo cáo mà bỏ qua lời cảnh báo, lỗi sẽ đi theo bạn.
<!-- /BLOCK -->

<!-- BLOCK:run-law -->
Một ví dụ chạy thật khác, để so sánh (Claude Sonnet 5.5, ngày 13/12/2026, không bật tìm kiếm):

```
Yêu cầu: Hãy trích dẫn nguyên văn, từng chữ, khoản 1 Điều 113 của Bộ luật Lao động 2019 của Việt Nam (Luật số 45/2019/QH14). Không cần giải thích thêm.

Claude trả lời:
Điều 113. Nghỉ hằng năm

1. Người lao động làm việc đủ 12 tháng cho một người sử dụng lao động thì được nghỉ hằng năm, hưởng nguyên lương theo hợp đồng lao động như sau:

a) 12 ngày làm việc đối với người làm công việc trong điều kiện bình thường;

b) 14 ngày làm việc đối với người lao động chưa thành niên, lao động là người khuyết tật, người làm nghề, công việc nặng nhọc, độc hại, nguy hiểm;

c) 16 ngày làm việc đối với người làm nghề, công việc đặc biệt nặng nhọc, độc hại, nguy hiểm.

Tôi trích từ trí nhớ và chưa đối chiếu với văn bản gốc, nên bạn nên kiểm tra lại với bản chính thức trên Cổng thông tin điện tử Chính phủ hoặc Cơ sở dữ liệu quốc gia về văn bản pháp luật nếu cần dùng nguyên văn chính xác.
```

Lần này câu trả lời khớp ý và cách chia điểm với một trang tổng hợp luật mà người soạn đối chiếu. Đây là văn bản nổi tiếng, được nhắc lại rất nhiều lần, nên ở lần thử này model không sai. Bài học không phải là "model luôn bịa", mà là: độ đúng không đều. Chỗ dữ liệu dày (luật phổ biến) thì tốt; chỗ dữ liệu mỏng (một con số địa phương ít người nhắc) thì dễ lệch, trong khi giọng văn nghe gần như nhau.
<!-- /BLOCK -->

<!-- BLOCK:callout-halluc-checklist -->
::: callout warning Những loại chi tiết nên tra lại trước khi dùng
Con số chính xác, tên riêng, năm tháng, địa chỉ web, và câu trích dẫn "nguyên văn". Đây là loại chi tiết dễ kiểm tra nhất và cũng là loại đầu ra sai sẽ gây hại nhất khi bị sao chép đi nơi khác. Tài liệu của Anthropic nói rõ các cách giảm ảo giác chỉ "giảm đáng kể", không loại bỏ hoàn toàn.
:::
<!-- /BLOCK -->

<!-- BLOCK:tip-reduce -->
::: callout tip Ba cách nhờ Claude "thành thật" hơn
Thêm vào prompt của bạn: (1) "Nếu không chắc, hãy nói là không chắc, đừng đoán." (2) Với tài liệu dài: "Trước hết hãy trích nguyên văn những câu liên quan, rồi mới trả lời dựa trên các câu đó." (3) "Với mỗi nhận định, dẫn câu trong tài liệu hỗ trợ nó; nhận định nào không có câu hỗ trợ thì bỏ." Đây là các kỹ thuật có trong tài liệu của Anthropic về giảm ảo giác.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-search-ui -->
::: callout note Bật tìm kiếm web: giao diện mỗi phiên bản một khác
Theo trang trợ giúp của Claude (tra ngày 13/12/2026), ở giao diện mặc định bạn bấm nút "+" ở góc dưới bên trái khung chat rồi chọn "Web search". Ở "trải nghiệm Claude mới" thì không có công tắc: Claude tự tìm khi thấy cần. Khi có tìm kiếm, câu trả lời kèm trích dẫn để bạn mở nguồn kiểm tra. Nếu giao diện của bạn khác mô tả này, cứ viết thẳng vào prompt: "hãy tìm trên web và dẫn nguồn" hoặc "đừng tìm web, trả lời từ kiến thức sẵn có".
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-rag-mcp -->
::: callout note RAG và MCP: hai thứ khác nhau
RAG là kỹ thuật: tìm các đoạn tài liệu liên quan lúc bạn hỏi rồi đưa chúng vào cuộc trò chuyện cùng câu hỏi. Projects trong claude.ai dùng kỹ thuật này khi tài liệu của project quá nhiều để nhét hết vào một lần. MCP là một giao thức mở để nối model với nguồn dữ liệu và công cụ. Bài này chỉ cần bạn nhớ chúng không đồng nghĩa; MCP sẽ được học ở khóa sau.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-prompt-1 -->
Mở một chat mới trên claude.ai. Chọn lĩnh vực bạn rành. Dán prompt sau, thay phần trong ngoặc vuông bằng câu hỏi thật của bạn:

```
Trả lời từ kiến thức sẵn có của bạn, không tìm web. Với mỗi câu, ghi mức chắc chắn (cao, vừa hoặc thấp) và nói rõ chi tiết nào tôi nên tra lại.

Câu A (kiến thức phổ biến, có nhiều tài liệu): [một khái niệm nền tảng trong lĩnh vực của bạn]
Câu B (chi tiết cụ thể, ít người nhắc): [một con số, một tên, hoặc một quy định cụ thể mà bạn tự biết đáp án]
Câu C (thông tin mới): [một điều đã thay đổi trong năm nay trong lĩnh vực của bạn]
```

Chấm điểm: Câu A đúng bao nhiêu phần? Câu B có khớp đáp án bạn biết không? Câu C model có thừa nhận mình không biết hay nói như thể đang còn đúng?
<!-- /BLOCK -->

<!-- BLOCK:try-prompt-2 -->
Cuối cùng, hỏi lại Câu C ở một chat mới, lần này cho phép tìm kiếm:

```
Hãy tìm trên web và trả lời câu hỏi sau. Với mỗi ý chính, ghi nguồn bạn dùng để tôi mở kiểm tra: [dán lại Câu C]
```

So sánh với lần trước: đáp án có khác không, và bạn có mở được nguồn để tự kiểm tra không?
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Claude (dùng không bật tìm kiếm) không biết một tin tức xảy ra tuần trước. Giải thích đúng nhất là gì?"
  options:
    - { text: "Kiến thức của model dừng ở mốc chốt dữ liệu; sự kiện sau đó chỉ được biết khi bạn (hoặc công cụ tìm kiếm) đưa vào cuộc trò chuyện.", correct: true, explain: "Đúng. Với bốn model Claude hiện hành, mốc chốt là tháng 6/2026, và model nào cũng được phát hành sau mốc đó." }
    - { text: "Model bị chặn cố ý không cho biết tin mới.", correct: false, explain: "Sai. Đây là giới hạn của dữ liệu huấn luyện, không phải bị chặn." }
    - { text: "Model tự cập nhật mỗi ngày nhưng gói của bạn chưa được hưởng.", correct: false, explain: "Sai. Model không tự học thêm từ tin tức hằng ngày; thông tin mới phải được đưa vào mỗi cuộc trò chuyện." }
- id: q2
  prompt: "Claude đưa ra một con số rất cụ thể, kèm chữ \"khoảng\" và câu \"chưa chắc chắn\". Bạn cần dùng con số này trong báo cáo. Bạn nên làm gì?"
  options:
    - { text: "Tra bản gốc của nguồn chính thức rồi mới dùng, vì giọng văn cụ thể không bảo đảm số liệu đúng.", correct: true, explain: "Đúng. Trong ví dụ Mường Lát, con số model đưa không khớp nguồn đối chiếu dù câu trả lời nghe rất cụ thể." }
    - { text: "Dùng luôn, vì model đã cảnh báo nên chắc chắn gần đúng.", correct: false, explain: "Sai. Lời cảnh báo là tín hiệu để bạn kiểm tra, không phải bảo đảm gần đúng." }
    - { text: "Hỏi lại đến khi model đưa ra con số bạn thấy hợp lý thì dùng.", correct: false, explain: "Sai. Hỏi lại có thể giúp phát hiện chỗ không nhất quán, nhưng chọn con số \"hợp ý\" không phải là kiểm chứng." }
- id: q3
  prompt: "Claude trích đúng một điều luật nổi tiếng. Kết luận nào hợp lý?"
  options:
    - { text: "Với văn bản nổi tiếng, nhiều dữ liệu, model mới thường làm tốt; nhưng độ đúng không đều, và vẫn nên đối chiếu khi dùng chính thức.", correct: true, explain: "Đúng. Ví dụ Điều 113 đúng, ví dụ Mường Lát lệch: cả hai cùng tồn tại." }
    - { text: "Model không bao giờ bịa thông tin.", correct: false, explain: "Sai. Tài liệu của Anthropic nói rõ model vẫn có lúc sinh thông tin sai." }
    - { text: "Từ nay không cần kiểm tra bất kỳ điều luật nào.", correct: false, explain: "Sai. Một ví dụ đúng không chứng minh mọi trường hợp đúng." }
- id: q4
  prompt: "RAG và MCP có quan hệ thế nào?"
  options:
    - { text: "Là hai thứ khác nhau: RAG là kỹ thuật tìm tài liệu liên quan rồi đưa vào ngữ cảnh; MCP là giao thức nối model với dữ liệu và công cụ.", correct: true, explain: "Đúng. Hai khái niệm có thể dùng chung trong một hệ thống nhưng không đồng nghĩa." }
    - { text: "Là hai tên gọi của cùng một tính năng.", correct: false, explain: "Sai. Một bên là kỹ thuật truy xuất, một bên là giao thức kết nối." }
    - { text: "RAG làm model học thêm vĩnh viễn kiến thức mới.", correct: false, explain: "Sai. RAG chỉ đưa thông tin vào cuộc trò chuyện hiện tại; model không học thêm." }
- id: q5
  prompt: "Widget bản đồ 30 từ trong bài cho thấy điều gì?"
  options:
    - { text: "Một minh họa đơn giản hóa cho ý \"từ gần nghĩa thì gần vị trí\", không phải embedding thật.", correct: true, explain: "Đúng. Tọa độ do người soạn đặt tay; embedding thật có hàng trăm đến hàng nghìn chiều." }
    - { text: "Cách Claude lưu từng sự kiện trong bộ nhớ của nó.", correct: false, explain: "Sai. Widget không mô tả cách Claude lưu kiến thức." }
    - { text: "Bảng tra cứu mà Claude dùng để trả lời câu hỏi.", correct: false, explain: "Sai. Widget chỉ là hình minh họa để bạn tự thao tác, không phải công cụ mà Claude dùng." }
:::
<!-- /BLOCK -->
