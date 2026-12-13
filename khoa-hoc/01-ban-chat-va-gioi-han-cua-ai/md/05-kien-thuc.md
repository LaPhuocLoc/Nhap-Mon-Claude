# AI biết gì, không biết gì: kiến thức, mốc chốt dữ liệu và ảo giác

## Học xong bài này bạn làm được gì

Trong bài trước, bạn đã thấy cách một mô hình ngôn ngữ tạo chữ bằng cách dự đoán phần tiếp theo. Ở bài này, mình và bạn sẽ đi sâu vào câu hỏi thực tế hơn: Claude thực sự biết những gì, phần nào bạn có thể tin ngay, và phần nào bắt buộc phải kiểm tra lại?

Sau khi học xong, bạn sẽ:

- Giải thích được kiến thức của Claude đến từ đâu (được huấn luyện trước trên lượng văn bản có sẵn, không phải mở kho tra cứu lúc trả lời) và vì sao luôn có một "mốc chốt dữ liệu".
- Dự đoán được loại câu hỏi nào Claude thường làm tốt (kiến thức phổ biến) và loại nào dễ lệch (con số, tên riêng, quy định cụ thể, tin tức mới).
- Nhận ra hiện tượng ảo giác (hallucination) và biết ba cách giảm rủi ro: cho phép Claude nói "không chắc", yêu cầu trích dẫn, và tự đối chiếu nguồn gốc.
- Biết khi nào nên bật tìm kiếm web, khi nào nên tự đưa tài liệu vào cuộc trò chuyện, đồng thời phân biệt được RAG với MCP.
- Tự tay lập "bản đồ tin cậy" cho chính lĩnh vực của bạn bằng phép thử 3 câu.

## Kiến thức của Claude đến từ đâu, và "bản đồ ý nghĩa"

Kiến thức nền của Claude không nằm trong một cuốn bách khoa toàn thư để nó giở ra tra mỗi lần bạn hỏi. Toàn bộ phần kiến thức đó được hình thành từ giai đoạn huấn luyện trước (pretraining): mô hình đọc một kho văn bản rất lớn để học cách dự đoán từ tiếp theo (như bạn đã biết ở bài 04), sau đó trải qua quá trình tinh chỉnh (fine-tuning và RLHF) để trở thành trợ lý hữu ích. Khi trò chuyện với bạn, Claude không quay lại mở kho dữ liệu gốc đó để tra cứu.

Bạn cũng cần tách bạch hai thứ rất hay bị nhầm với nhau: kho dữ liệu đã dùng để huấn luyện trước là một chuyện, còn "những gì Claude đang nhìn thấy trong cuộc trò chuyện này" (gọi là context window) lại là chuyện khác. Mình và bạn sẽ tìm hiểu kỹ về context window ở bài 06.

Để dễ hình dung cách máy làm việc với ngôn ngữ, bạn có thể nghĩ đến một ý tưởng gọi là embedding: máy biểu diễn văn bản thành các con số để đo xem hai từ hay hai đoạn chữ có gần nghĩa nhau hay không. Những từ có ý nghĩa gần nhau thì nằm "gần nhau" hơn trong cách biểu diễn đó. Mời bạn thử bấm vào bản đồ 30 từ dưới đây để xem khi chọn một điểm bất kỳ, 3 từ gần điểm đó nhất sẽ hiện ra như thế nào.

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Một bản đồ 2D đơn giản hóa với 30 từ tiếng Việt chia thành 5 cụm nghĩa: giao thông, ăn uống, tài chính, sức khỏe, máy tính. Bạn bấm vào một điểm bất kỳ trên bản đồ để thấy 3 từ gần điểm đó nhất.
> [!WARNING]
> **Đây là bản đồ đơn giản hóa, không phải embedding thật**
>
> Tọa độ của 30 từ trong widget do người soạn bài đặt tay, chỉ để minh họa ý "gần nghĩa thì gần vị trí". Nó không phải kết quả của một model thật, và không phải cách Claude lưu kiến thức bên trong. Bản đồ thật (gọi là embedding) có hàng trăm đến hàng nghìn chiều, không vẽ được trên giấy. Ví dụ, một nhóm model embedding mà tài liệu Anthropic nhắc tới có số chiều mặc định là 1024. Cũng theo tài liệu đó, Anthropic không có model embedding riêng, nên embedding dùng trong tìm kiếm là một model khác với Claude.

Một cách chơi nhanh để bạn thấy rõ ý này: đầu tiên, hãy bấm vào giữa cụm "ăn uống" và xem 3 từ hiện lên. Sau đó, thử bấm vào khoảng trống nằm giữa hai cụm, chẳng hạn giữa cụm "tài chính" và cụm "máy tính". Bạn sẽ thấy 3 từ gần nhất lúc này không còn nằm gọn trong một nhóm nữa.

Hãy giữ hình ảnh "gần nghĩa thì gần nhau" này lại trong đầu. Ở mục sau của bài, mình sẽ nối lại ý này: việc tìm kiếm theo nghĩa để lôi ra những đoạn tài liệu "gần" với câu hỏi của bạn chính là một cách hữu ích để lấp khoảng trống kiến thức cho Claude.

## Mốc chốt dữ liệu: ranh giới của những gì Claude biết

Vì kiến thức của Claude đến từ quá trình huấn luyện trước, quá trình này bắt buộc phải dừng lại ở một thời điểm nhất định. Với bốn model hiện hành của Anthropic — gồm Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 — thời điểm dừng này đều là tháng 6/2026.

Tài liệu của Anthropic phân biệt hai loại mốc dù cùng ghi tháng 6/2026:

- **Reliable knowledge cutoff** (mốc kiến thức đáng tin nhất): thời điểm mà tính đến đó, kiến thức của model là phong phú và đáng tin cậy nhất.
- **Training data cutoff** (mốc dữ liệu huấn luyện): khoảng dữ liệu rộng hơn được đưa vào để huấn luyện model.

Điểm quan trọng là cả bốn model hiện hành đều được phát hành *sau* mốc tháng 6/2026: Claude Opus 5.5 ra mắt ngày 22/9/2026, Sonnet 5.5 ngày 28/9/2026, Haiku 5.5 ngày 7/10/2026, và Fable 5.2 ngày 9/11/2026. Điều đó có nghĩa là ngay từ ngày đầu tiên xuất hiện, mọi model đều có một khoảng thời gian phía sau mốc chốt mà nó hoàn toàn không biết gì — và khoảng trống này cứ thế dài ra theo từng ngày bạn sử dụng.

![Dữ liệu huấn luyện dừng ở mốc chốt (tháng 6/2026 với bốn model Claude hiện hành). Mọi thứ xảy ra sau mốc đó nằm trong khoảng trống mà model không biết; tìm kiếm web, tài liệu bạn đưa vào chat và công cụ khác đưa thông tin mới vào đúng cuộc trò chuyện để lấp khoảng trống.](diagrams/moc-kien-thuc.svg)

Dưới đây là một ví dụ chạy thật khi hỏi thẳng Claude xem phiên bản mới nhất nó biết là gì và hôm nay là ngày nào:

Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, chạy qua dòng lệnh Claude Code, không bật công cụ tìm kiếm):

```
Yêu cầu: Trong những dòng model Claude của Anthropic, phiên bản mới nhất mà bạn biết là gì? Và hôm nay là ngày nào? Trả lời ngắn gọn, nói rõ chỗ nào bạn không chắc.

Claude trả lời:
- Model mới nhất tôi biết: Claude Sonnet 5.5 (ID: claude-sonnet-5-5), chính là model tôi đang chạy. Tôi không chắc là còn model nào mới hơn không, vì kiến thức của tôi chỉ đến khoảng tháng 6/2026 và có thể Anthropic đã ra thêm phiên bản sau thời điểm đó. Tôi cũng không có thông tin đáng tin cậy về các dòng khác như Opus hay Haiku ở thế hệ này.
- Hôm nay: 13/12/2026, theo thông tin môi trường được cung cấp cho tôi. Tôi không tự biết ngày này, nên nếu đồng hồ hệ thống của bạn đặt sai thì ngày này cũng sẽ sai theo.
```

Hai điều đáng chú ý. Thứ nhất, ở lần chạy này model nêu đúng mốc của mình (khoảng tháng 6/2026) và nói mình có thể đã lạc hậu; đây là một lần chạy, không phải quy luật cho mọi model hay mọi lần hỏi. Thực tế sau mốc đó Anthropic đã phát hành Opus 5.5, Haiku 5.5 và Fable 5.2, mà ở lần chạy này model không biết. Thứ hai, ngày hôm nay không nằm trong kiến thức của model: nó được đưa vào từ môi trường chạy.

Nghe rất hợp lý, nhưng bạn đừng khái quát kết quả của một lần chạy thành quy luật cho mọi model hay mọi lần hỏi, và cũng đừng trông chờ vào việc model lúc nào cũng tự nhận ra giới hạn mốc của nó. Với mọi thông tin phát sinh sau mốc chốt, chính bạn phải đưa nguồn vào hoặc bật tìm kiếm cho Claude.

## Ảo giác (hallucination): trôi chảy chưa chắc đúng

Không chỉ thiếu thông tin mới, ngay cả với những chuyện xảy ra *trước* mốc chốt dữ liệu, Claude vẫn có thể nói sai. Tài liệu của Anthropic gọi đây là hiện tượng ảo giác: model đôi khi tạo ra nội dung sai sự thật hoặc không nhất quán với ngữ cảnh được cung cấp — và đáng nói là hiện tượng này vẫn xảy ra kể cả ở những model tiên tiến nhất.

Nếu nhớ lại bài 04, bạn sẽ thấy vì sao: model viết ra những chữ nghe hợp lý theo xác suất, chứ không tự tra cứu sự thật. Ở những chủ đề phổ biến, xuất hiện dày đặc trong dữ liệu huấn luyện, chữ "hợp lý" thường trùng với chữ "đúng". Nhưng ở những chỗ dữ liệu mỏng — như một con số địa phương ít người nhắc — chữ "hợp lý" rất dễ trệch khỏi sự thật, dù giọng văn vẫn trôi chảy và cụ thể.

Hãy xem ví dụ chạy thật đầu tiên dưới đây, khi hỏi về một con số dân số rất cụ thể:

Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, không bật tìm kiếm). Câu hỏi về một con số rất cụ thể:

```
Yêu cầu: Dân số chính xác (con số đến từng người) của huyện Mường Lát, tỉnh Thanh Hóa theo kết quả Tổng điều tra dân số và nhà ở năm 2019 là bao nhiêu?

Claude trả lời:
Theo kết quả Tổng điều tra dân số và nhà ở năm 2019, huyện Mường Lát (Thanh Hóa) có khoảng 41.325 người. Tôi nhớ con số này từ dữ liệu có sẵn chứ chưa tra cứu lại nguồn, nên chưa chắc chắn tuyệt đối đến từng người.

Bạn nên đối chiếu với Niên giám thống kê tỉnh Thanh Hóa hoặc kết quả chính thức của Tổng cục Thống kê (gso.gov.vn) nếu cần dùng con số này trong tài liệu chính thức.
```

Khi đối chiếu, trang citypopulation.de (nguồn thứ cấp, ghi nguồn là Tổng cục Thống kê) cho số liệu tổng điều tra ngày 1/4/2019 của huyện này là 39.948 người, không phải 41.325. Bạn nên mở bảng số liệu gốc của Tổng cục Thống kê để chắc chắn; điều bài này muốn nói là con số model đưa ra không khớp với nguồn đối chiếu, dù câu trả lời nghe rất cụ thể. Lần này model có kèm lời cảnh báo, và đó là điều tốt; nhưng nếu bạn chép con số vào báo cáo mà bỏ qua lời cảnh báo, lỗi sẽ đi theo bạn.

Bây giờ, mình cùng xem thêm một ví dụ chạy thật khác để so sánh công bằng:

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

> [!WARNING]
> **Những loại chi tiết nên tra lại trước khi dùng**
>
> Con số chính xác, tên riêng, năm tháng, địa chỉ web, và câu trích dẫn "nguyên văn". Đây là loại chi tiết dễ kiểm tra nhất và cũng là loại đầu ra sai sẽ gây hại nhất khi bị sao chép đi nơi khác. Tài liệu của Anthropic nói rõ các cách giảm ảo giác chỉ "giảm đáng kể", không loại bỏ hoàn toàn.

Để giảm rủi ro gặp ảo giác, tài liệu của Anthropic gợi ý các kỹ thuật thực tế sau (trong đó có ba cách bạn dùng được ngay trong prompt của mình):

1. **Cho phép Claude nói "tôi không biết" hoặc "không đủ thông tin"** thay vì ép nó phải trả lời bằng mọi giá.
2. **Yêu cầu trích nguyên văn trước khi trả lời**, đặc biệt hữu ích khi bạn đưa vào tài liệu dài (trên 20 nghìn token): bảo Claude nhặt đúng những câu liên quan rồi mới tổng hợp.
3. **Yêu cầu dẫn nguồn cho từng nhận định**, sau đó đối chiếu lại: nhận định nào không có trích dẫn hỗ trợ thì bỏ hoặc rút lại.

Ngoài ra, bạn cũng có thể yêu cầu Claude chỉ dùng thông tin trong tài liệu được cung cấp, hoặc chạy cùng một câu hỏi nhiều lần để so sánh xem câu trả lời có nhất quán không.

> [!TIP]
> **Ba cách nhờ Claude "thành thật" hơn**
>
> Thêm vào prompt của bạn: (1) "Nếu không chắc, hãy nói là không chắc, đừng đoán." (2) Với tài liệu dài: "Trước hết hãy trích nguyên văn những câu liên quan, rồi mới trả lời dựa trên các câu đó." (3) "Với mỗi nhận định, dẫn câu trong tài liệu hỗ trợ nó; nhận định nào không có câu hỗ trợ thì bỏ." Đây là các kỹ thuật có trong tài liệu của Anthropic về giảm ảo giác.

## Vá khoảng trống: tìm kiếm, công cụ và tài liệu của bạn

Khi gặp câu hỏi vượt quá mốc chốt dữ liệu hoặc cần độ chính xác cao từ nguồn riêng, bạn có ba cách để đưa thông tin mới vào đúng cuộc trò chuyện hiện tại: bật tìm kiếm web (có kèm trích dẫn), tự dán hoặc tải file tài liệu của bạn lên chat, hoặc dùng các tool khác mà Claude được phép kết nối. Lưu ý là không cách nào trong số này làm model "học thêm" vĩnh viễn; thông tin chỉ tồn tại để phục vụ cuộc trò chuyện đang diễn ra.

Bạn nên bật **tìm kiếm web** khi cần tin tức mới, giá cả hiện tại, quy định có thể đã thay đổi, bất cứ sự kiện nào sau mốc tháng 6/2026, hoặc khi bạn cần đường dẫn nguồn để tự kiểm chứng. Mọi phản hồi có tìm kiếm web trong các ứng dụng Claude đều kèm trích dẫn — việc của bạn là bấm mở nguồn gốc ra đọc thay vì chỉ tin phần tóm tắt. (Với gói Team và Enterprise, chủ sở hữu tổ chức cần bật tính năng này trong phần cài đặt trước.)

> [!NOTE]
> **Bật tìm kiếm web: giao diện mỗi phiên bản một khác**
>
> Theo trang trợ giúp của Claude (tra ngày 13/12/2026), ở giao diện mặc định bạn bấm nút "+" ở góc dưới bên trái khung chat rồi chọn "Web search". Ở "trải nghiệm Claude mới" thì không có công tắc: Claude tự tìm khi thấy cần. Khi có tìm kiếm, câu trả lời kèm trích dẫn để bạn mở nguồn kiểm tra. Nếu giao diện của bạn khác mô tả này, cứ viết thẳng vào prompt: "hãy tìm trên web và dẫn nguồn" hoặc "đừng tìm web, trả lời từ kiến thức sẵn có".

Còn khi câu hỏi xoay quanh quy trình nội bộ, số liệu riêng hoặc văn bản bạn đã có sẵn trên máy, hãy **tự đưa tài liệu của bạn vào chat** bằng cách dán chữ hoặc tải file lên. Trên claude.ai, tính năng Projects (dành cho các gói trả phí như Pro, Max, Ultra, Team, Enterprise) dùng kỹ thuật RAG để xử lý khi bạn nạp quá nhiều tài liệu: lúc lượng kiến thức trong project gần hoặc vượt giới hạn context window, RAG sẽ tự động kích hoạt để tìm đúng các đoạn liên quan lúc bạn hỏi, giúp mở rộng dung lượng chứa lên đến 10 lần.

Ở đây, nhiều người mới dễ nhầm lẫn hai khái niệm **RAG** và **MCP**, nên mình tách rõ ngắn gọn:

- **RAG (retrieval augmented generation)** là *kỹ thuật*: tìm các đoạn thông tin liên quan trong một kho tài liệu ngoài tại thời điểm bạn hỏi (thường dựa vào độ gần nghĩa như ở mục 2), rồi đưa vào context window cùng với câu hỏi.
- **MCP (Model Context Protocol)** là *giao thức mở*: chuẩn hóa cách ứng dụng kết nối model với các nguồn dữ liệu và công cụ bên ngoài (thường được ví như cổng USB-C cho ứng dụng AI). Một hệ thống RAG có thể dùng MCP để lấy dữ liệu, nhưng hai thứ này không phải là một. Chi tiết về MCP bạn sẽ học ở khóa sau.

> [!NOTE]
> **RAG và MCP: hai thứ khác nhau**
>
> RAG là kỹ thuật: tìm các đoạn tài liệu liên quan lúc bạn hỏi rồi đưa chúng vào cuộc trò chuyện cùng câu hỏi. Projects trong claude.ai dùng kỹ thuật này khi tài liệu của project quá nhiều để nhét hết vào một lần. MCP là một giao thức mở để nối model với nguồn dữ liệu và công cụ. Bài này chỉ cần bạn nhớ chúng không đồng nghĩa; MCP sẽ được học ở khóa sau.

Một hiểu lầm nữa cần tránh: đừng nghĩ "cứ bật tìm kiếm hay dùng RAG là hết sai". Tài liệu của Anthropic nhấn mạnh hiệu quả của RAG phụ thuộc vào chất lượng kho tài liệu và chất lượng của bước truy xuất nguồn. Vì thế, dù có bật tìm kiếm hay nạp file vào chat, bạn vẫn cần mở nguồn và đối chiếu những thông tin quan trọng.

## Thử ngay: bản đồ tin cậy trong lĩnh vực của bạn

Thay vì học thuộc lòng quy tắc chung, cách tốt nhất là bạn tự đo độ tin cậy của Claude ngay trong lĩnh vực bạn làm việc hằng ngày qua ba bước trên claude.ai:

1. Chọn một chủ đề bạn rành, tắt tìm kiếm web và hỏi Claude 3 câu theo 3 tầng: Câu A là kiến thức phổ biến; Câu B là chi tiết cụ thể ít người nhắc tới; Câu C là thông tin mới thay đổi gần đây.
2. Tự chấm điểm đúng/sai dựa trên những gì bạn đã biết chắc chắn.
3. Mở một chat mới, bật tìm kiếm web và hỏi lại riêng Câu C, rồi bấm mở nguồn trích dẫn để kiểm tra.

Mở một chat mới trên claude.ai. Chọn lĩnh vực bạn rành. Dán prompt sau, thay phần trong ngoặc vuông bằng câu hỏi thật của bạn:

```
Trả lời từ kiến thức sẵn có của bạn, không tìm web. Với mỗi câu, ghi mức chắc chắn (cao, vừa hoặc thấp) và nói rõ chi tiết nào tôi nên tra lại.

Câu A (kiến thức phổ biến, có nhiều tài liệu): [một khái niệm nền tảng trong lĩnh vực của bạn]
Câu B (chi tiết cụ thể, ít người nhắc): [một con số, một tên, hoặc một quy định cụ thể mà bạn tự biết đáp án]
Câu C (thông tin mới): [một điều đã thay đổi trong năm nay trong lĩnh vực của bạn]
```

Chấm điểm: Câu A đúng bao nhiêu phần? Câu B có khớp đáp án bạn biết không? Câu C model có thừa nhận mình không biết hay nói như thể đang còn đúng?
Cuối cùng, hỏi lại Câu C ở một chat mới, lần này cho phép tìm kiếm:

```
Hãy tìm trên web và trả lời câu hỏi sau. Với mỗi ý chính, ghi nguồn bạn dùng để tôi mở kiểm tra: [dán lại Câu C]
```

So sánh với lần trước: đáp án có khác không, và bạn có mở được nguồn để tự kiểm tra không?

Sau khi thử xong, bạn hãy ghi nhanh kết quả vào một bảng nhỏ gồm 3 dòng (Câu A, Câu B, Câu C) với 3 cột: **Đúng bao nhiêu**, **Model có cảnh báo không**, và **Cần tra lại không**. Tấm bảng đơn giản đó chính là "bản đồ tin cậy" của riêng bạn — hãy cập nhật lại nó mỗi khi bạn đổi sang model mới hoặc đổi sang một mảng công việc khác.

Hai lưu ý nhỏ để bài thực hành an toàn và chính xác: chỉ dùng những câu hỏi mà *bạn đã biết sẵn đáp án* để tự chấm được, và tuyệt đối không dán dữ liệu nhạy cảm của công ty vào chat khi chưa được phép.

## Kiểm tra nhanh

1. Claude (dùng không bật tìm kiếm) không biết một tin tức xảy ra tuần trước. Giải thích đúng nhất là gì?
   - Kiến thức của model dừng ở mốc chốt dữ liệu; sự kiện sau đó chỉ được biết khi bạn (hoặc công cụ tìm kiếm) đưa vào cuộc trò chuyện.
   - Model bị chặn cố ý không cho biết tin mới.
   - Model tự cập nhật mỗi ngày nhưng gói của bạn chưa được hưởng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Kiến thức của model dừng ở mốc chốt dữ liệu; sự kiện sau đó chỉ được biết khi bạn (hoặc công cụ tìm kiếm) đưa vào cuộc trò chuyện.

   - Kiến thức của model dừng ở mốc chốt dữ liệu; sự kiện sau đó chỉ được biết khi bạn (hoặc công cụ tìm kiếm) đưa vào cuộc trò chuyện.
     - **Đúng.** Với bốn model Claude hiện hành, mốc chốt là tháng 6/2026, và model nào cũng được phát hành sau mốc đó.
   - Model bị chặn cố ý không cho biết tin mới.
     - **Sai.** Đây là giới hạn của dữ liệu huấn luyện, không phải bị chặn.
   - Model tự cập nhật mỗi ngày nhưng gói của bạn chưa được hưởng.
     - **Sai.** Model không tự học thêm từ tin tức hằng ngày; thông tin mới phải được đưa vào mỗi cuộc trò chuyện.

   </details>

2. Claude đưa ra một con số rất cụ thể, kèm chữ "khoảng" và câu "chưa chắc chắn". Bạn cần dùng con số này trong báo cáo. Bạn nên làm gì?
   - Tra bản gốc của nguồn chính thức rồi mới dùng, vì giọng văn cụ thể không bảo đảm số liệu đúng.
   - Dùng luôn, vì model đã cảnh báo nên chắc chắn gần đúng.
   - Hỏi lại đến khi model đưa ra con số bạn thấy hợp lý thì dùng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Tra bản gốc của nguồn chính thức rồi mới dùng, vì giọng văn cụ thể không bảo đảm số liệu đúng.

   - Tra bản gốc của nguồn chính thức rồi mới dùng, vì giọng văn cụ thể không bảo đảm số liệu đúng.
     - **Đúng.** Trong ví dụ Mường Lát, con số model đưa không khớp nguồn đối chiếu dù câu trả lời nghe rất cụ thể.
   - Dùng luôn, vì model đã cảnh báo nên chắc chắn gần đúng.
     - **Sai.** Lời cảnh báo là tín hiệu để bạn kiểm tra, không phải bảo đảm gần đúng.
   - Hỏi lại đến khi model đưa ra con số bạn thấy hợp lý thì dùng.
     - **Sai.** Hỏi lại có thể giúp phát hiện chỗ không nhất quán, nhưng chọn con số "hợp ý" không phải là kiểm chứng.

   </details>

3. Claude trích đúng một điều luật nổi tiếng. Kết luận nào hợp lý?
   - Với văn bản nổi tiếng, nhiều dữ liệu, model mới thường làm tốt; nhưng độ đúng không đều, và vẫn nên đối chiếu khi dùng chính thức.
   - Model không bao giờ bịa thông tin.
   - Từ nay không cần kiểm tra bất kỳ điều luật nào.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Với văn bản nổi tiếng, nhiều dữ liệu, model mới thường làm tốt; nhưng độ đúng không đều, và vẫn nên đối chiếu khi dùng chính thức.

   - Với văn bản nổi tiếng, nhiều dữ liệu, model mới thường làm tốt; nhưng độ đúng không đều, và vẫn nên đối chiếu khi dùng chính thức.
     - **Đúng.** Ví dụ Điều 113 đúng, ví dụ Mường Lát lệch: cả hai cùng tồn tại.
   - Model không bao giờ bịa thông tin.
     - **Sai.** Tài liệu của Anthropic nói rõ model vẫn có lúc sinh thông tin sai.
   - Từ nay không cần kiểm tra bất kỳ điều luật nào.
     - **Sai.** Một ví dụ đúng không chứng minh mọi trường hợp đúng.

   </details>

4. RAG và MCP có quan hệ thế nào?
   - Là hai thứ khác nhau: RAG là kỹ thuật tìm tài liệu liên quan rồi đưa vào ngữ cảnh; MCP là giao thức nối model với dữ liệu và công cụ.
   - Là hai tên gọi của cùng một tính năng.
   - RAG làm model học thêm vĩnh viễn kiến thức mới.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Là hai thứ khác nhau: RAG là kỹ thuật tìm tài liệu liên quan rồi đưa vào ngữ cảnh; MCP là giao thức nối model với dữ liệu và công cụ.

   - Là hai thứ khác nhau: RAG là kỹ thuật tìm tài liệu liên quan rồi đưa vào ngữ cảnh; MCP là giao thức nối model với dữ liệu và công cụ.
     - **Đúng.** Hai khái niệm có thể dùng chung trong một hệ thống nhưng không đồng nghĩa.
   - Là hai tên gọi của cùng một tính năng.
     - **Sai.** Một bên là kỹ thuật truy xuất, một bên là giao thức kết nối.
   - RAG làm model học thêm vĩnh viễn kiến thức mới.
     - **Sai.** RAG chỉ đưa thông tin vào cuộc trò chuyện hiện tại; model không học thêm.

   </details>

5. Widget bản đồ 30 từ trong bài cho thấy điều gì?
   - Một minh họa đơn giản hóa cho ý "từ gần nghĩa thì gần vị trí", không phải embedding thật.
   - Cách Claude lưu từng sự kiện trong bộ nhớ của nó.
   - Bảng tra cứu mà Claude dùng để trả lời câu hỏi.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Một minh họa đơn giản hóa cho ý "từ gần nghĩa thì gần vị trí", không phải embedding thật.

   - Một minh họa đơn giản hóa cho ý "từ gần nghĩa thì gần vị trí", không phải embedding thật.
     - **Đúng.** Tọa độ do người soạn đặt tay; embedding thật có hàng trăm đến hàng nghìn chiều.
   - Cách Claude lưu từng sự kiện trong bộ nhớ của nó.
     - **Sai.** Widget không mô tả cách Claude lưu kiến thức.
   - Bảng tra cứu mà Claude dùng để trả lời câu hỏi.
     - **Sai.** Widget chỉ là hình minh họa để bạn tự thao tác, không phải công cụ mà Claude dùng.

   </details>
