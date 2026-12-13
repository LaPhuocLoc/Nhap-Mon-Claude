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

{{BLOCK:w-embed}}
{{BLOCK:callout-embed-simplified}}

Một cách chơi nhanh để bạn thấy rõ quy luật này: đầu tiên, hãy bấm vào giữa cụm "ăn uống" và xem 3 từ hiện lên. Sau đó, thử bấm vào khoảng trống nằm giữa hai cụm, chẳng hạn giữa cụm "tài chính" và cụm "máy tính". Bạn sẽ thấy 3 từ gần nhất lúc này không còn nằm gọn trong một nhóm nữa.

Hãy giữ hình ảnh "gần nghĩa thì gần nhau" này lại trong đầu. Ở mục sau của bài, mình sẽ nối lại ý này: việc tìm kiếm theo nghĩa để lôi ra những đoạn tài liệu "gần" với câu hỏi của bạn chính là một cách rất hiệu quả để lấp khoảng trống kiến thức cho Claude.

## Mốc chốt dữ liệu: ranh giới của những gì Claude biết

Vì kiến thức của Claude đến từ quá trình huấn luyện trước, quá trình này bắt buộc phải dừng lại ở một thời điểm nhất định. Với bốn model hiện hành của Anthropic — gồm Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 — thời điểm dừng này đều là tháng 6/2026.

Tài liệu của Anthropic phân biệt hai loại mốc dù cùng ghi tháng 6/2026:

- **Reliable knowledge cutoff** (mốc kiến thức đáng tin nhất): thời điểm mà tính đến đó, kiến thức của model là phong phú và đáng tin cậy nhất.
- **Training data cutoff** (mốc dữ liệu huấn luyện): khoảng dữ liệu rộng hơn được đưa vào để huấn luyện model.

Điểm quan trọng là cả bốn model hiện hành đều được phát hành *sau* mốc tháng 6/2026: Claude Opus 5.5 ra mắt ngày 22/9/2026, Sonnet 5.5 ngày 28/9/2026, Haiku 5.5 ngày 7/10/2026, và Fable 5.2 ngày 9/11/2026. Điều đó có nghĩa là ngay từ ngày đầu tiên xuất hiện, mọi model đều có một khoảng thời gian phía sau mốc chốt mà nó hoàn toàn không biết gì — và khoảng trống này cứ thế dài ra theo từng ngày bạn sử dụng.

{{BLOCK:fig-moc}}

Dưới đây là một ví dụ chạy thật khi hỏi thẳng Claude xem phiên bản mới nhất nó biết là gì và hôm nay là ngày nào:

{{BLOCK:run-cutoff}}

Ở lần chạy này, model nêu đúng mốc khoảng tháng 6/2026 và tự cảnh báo rằng mình có thể đã lạc hậu. Nghe rất hợp lý, nhưng bạn đừng khái quát kết quả của một lần chạy thành quy luật cho mọi model hay mọi lần hỏi, và cũng đừng trông chờ vào việc model lúc nào cũng tự nhận ra giới hạn mốc của nó. Cũng cần để ý thêm: ngày "13/12/2026" trong câu trả lời không đến từ trí nhớ của model, mà được gắn vào từ thông tin môi trường của phần mềm chạy lệnh. Với mọi thông tin phát sinh sau mốc chốt, chính bạn phải đưa nguồn vào hoặc bật tìm kiếm cho Claude.

## Ảo giác: trôi chảy chưa chắc đúng

Không chỉ thiếu thông tin mới, ngay cả với những chuyện xảy ra *trước* mốc chốt dữ liệu, Claude vẫn có thể nói sai. Tài liệu của Anthropic gọi đây là hiện tượng ảo giác: model đôi khi tạo ra nội dung sai sự thật hoặc không nhất quán với ngữ cảnh được cung cấp — và đáng nói là hiện tượng này vẫn xảy ra kể cả ở những model tiên tiến nhất.

Nếu nhớ lại bài 04, bạn sẽ thấy vì sao: model viết ra những chữ nghe hợp lý theo xác suất, chứ không tự tra cứu sự thật. Ở những chủ đề phổ biến, xuất hiện dày đặc trong dữ liệu huấn luyện, chữ "hợp lý" thường trùng với chữ "đúng". Nhưng ở những chỗ dữ liệu mỏng — như một con số địa phương ít người nhắc — chữ "hợp lý" rất dễ trệch khỏi sự thật, dù giọng văn vẫn trôi chảy và cụ thể.

Hãy xem ví dụ chạy thật đầu tiên dưới đây, khi hỏi về một con số dân số rất cụ thể:

{{BLOCK:run-population}}

Ở ví dụ này, model có kèm lời cảnh báo chưa chắc chắn, nhưng con số "41.325 người" mà nó đưa ra không khớp với nguồn đối chiếu thứ cấp (theo trang citypopulation.de trích nguồn Tổng cục Thống kê Việt Nam, số liệu tổng điều tra ngày 1/4/2019 của huyện Mường Lát là 39.948 người — và dĩ nhiên, nếu dùng cho công việc chính thức, bạn vẫn nên tự mở bảng số liệu gốc của Tổng cục Thống kê để đối chiếu).

Bây giờ, mình cùng xem thêm một ví dụ chạy thật khác để so sánh công bằng:

{{BLOCK:run-law}}

Trong thử nghiệm thứ hai này, câu trả lời về khoản 1 Điều 113 Bộ luật Lao động 2019 khớp ý và cách chia điểm với nguồn đối chiếu. Hai ví dụ đặt cạnh nhau cho thấy một sự thật cân bằng: Claude không phải lúc nào cũng bịa, nhưng độ chính xác của nó *không đồng đều*. Chỗ dữ liệu dày thì nó làm rất tốt; chỗ dữ liệu mỏng thì dễ lệch, trong khi giọng điệu ở cả hai nơi gần như giống hệt nhau.

{{BLOCK:callout-halluc-checklist}}

Để giảm rủi ro gặp ảo giác, tài liệu của Anthropic gợi ý các kỹ thuật thực tế sau (trong đó có ba cách bạn dùng được ngay trong câu lệnh của mình):

1. **Cho phép Claude nói "tôi không biết" hoặc "không đủ thông tin"** thay vì ép nó phải trả lời bằng mọi giá.
2. **Yêu cầu trích nguyên văn trước khi trả lời**, đặc biệt hữu ích khi bạn đưa vào tài liệu dài (trên 20 nghìn token): bảo Claude nhặt đúng những câu liên quan rồi mới tổng hợp.
3. **Yêu cầu dẫn nguồn cho từng nhận định**, sau đó đối chiếu lại: nhận định nào không có trích dẫn hỗ trợ thì bỏ hoặc rút lại.

Ngoài ra, bạn cũng có thể yêu cầu Claude chỉ dùng thông tin trong tài liệu được cung cấp, hoặc chạy cùng một câu hỏi nhiều lần để so sánh xem câu trả lời có nhất quán không.

{{BLOCK:tip-reduce}}

## Vá khoảng trống: tìm kiếm, công cụ và tài liệu của bạn

Khi gặp câu hỏi vượt quá mốc chốt dữ liệu hoặc cần độ chính xác cao từ nguồn riêng, bạn có ba cách để đưa thông tin mới vào đúng cuộc trò chuyện hiện tại: bật tìm kiếm web (có kèm trích dẫn), tự dán hoặc tải file tài liệu của bạn lên chat, hoặc dùng các công cụ khác mà Claude được phép kết nối. Lưu ý là không cách nào trong số này làm model "học thêm" vĩnh viễn; thông tin chỉ tồn tại để phục vụ cuộc trò chuyện đang diễn ra.

Bạn nên bật **tìm kiếm web** khi cần tin tức mới, giá cả hiện tại, quy định có thể đã thay đổi, bất cứ sự kiện nào sau mốc tháng 6/2026, hoặc khi bạn cần đường dẫn nguồn để tự kiểm chứng. Mọi phản hồi có tìm kiếm web trong các ứng dụng Claude đều kèm trích dẫn — việc của bạn là bấm mở nguồn gốc ra đọc thay vì chỉ tin phần tóm tắt. (Với gói Team và Enterprise, chủ sở hữu tổ chức cần bật tính năng này trong phần cài đặt trước.)

{{BLOCK:callout-search-ui}}

Còn khi câu hỏi xoay quanh quy trình nội bộ, số liệu riêng hoặc văn bản bạn đã có sẵn trên máy, hãy **tự đưa tài liệu của bạn vào chat** bằng cách dán chữ hoặc tải file lên. Trên claude.ai, tính năng Projects (dành cho các gói trả phí như Pro, Max, Ultra, Team, Enterprise) dùng kỹ thuật RAG để xử lý khi bạn nạp quá nhiều tài liệu: lúc lượng kiến thức trong project gần hoặc vượt giới hạn context window, RAG sẽ tự động kích hoạt để tìm đúng các đoạn liên quan lúc bạn hỏi, giúp mở rộng dung lượng chứa lên khoảng 10 lần.

Ở đây, nhiều người mới dễ nhầm lẫn hai khái niệm **RAG** và **MCP**, nên mình tách rõ ngắn gọn:

- **RAG (retrieval augmented generation)** là *kỹ thuật*: tìm các đoạn thông tin liên quan trong một kho tài liệu ngoài tại thời điểm bạn hỏi (thường dựa vào độ gần nghĩa như ở mục 2), rồi đưa vào context window cùng với câu hỏi.
- **MCP (Model Context Protocol)** là *giao thức mở*: chuẩn hóa cách ứng dụng kết nối model với các nguồn dữ liệu và công cụ bên ngoài (thường được ví như cổng USB-C cho ứng dụng AI). Một hệ thống RAG có thể dùng MCP để lấy dữ liệu, nhưng hai thứ này không phải là một. Chi tiết về MCP bạn sẽ học ở khóa sau.

{{BLOCK:callout-rag-mcp}}

Một hiểu lầm nữa cần tránh: đừng nghĩ "cứ bật tìm kiếm hay dùng RAG là hết sai". Tài liệu của Anthropic nhấn mạnh hiệu quả của RAG phụ thuộc rất lớn vào chất lượng kho tài liệu và chất lượng của bước truy xuất nguồn. Vì thế, dù có bật tìm kiếm hay nạp file vào chat, bạn vẫn cần mở nguồn và đối chiếu những thông tin quan trọng.

## Thử ngay: bản đồ tin cậy trong lĩnh vực của bạn

Thay vì học thuộc lòng quy tắc chung, cách tốt nhất là bạn tự đo độ tin cậy của Claude ngay trong lĩnh vực bạn làm việc hằng ngày qua ba bước trên claude.ai:

1. Chọn một chủ đề bạn rành, tắt tìm kiếm web và hỏi Claude 3 câu theo 3 tầng: Câu A là kiến thức phổ biến; Câu B là chi tiết cụ thể ít người nhắc tới; Câu C là thông tin mới thay đổi gần đây.
2. Tự chấm điểm đúng/sai dựa trên những gì bạn đã biết chắc chắn.
3. Mở một chat mới, bật tìm kiếm web và hỏi lại riêng Câu C, rồi bấm mở nguồn trích dẫn để kiểm tra.

{{BLOCK:try-prompt-1}}
{{BLOCK:try-prompt-2}}

Sau khi thử xong, bạn hãy ghi nhanh kết quả vào một bảng nhỏ gồm 3 dòng (Câu A, Câu B, Câu C) với 3 cột: **Đúng bao nhiêu**, **Model có cảnh báo không**, và **Cần tra lại không**. Tấm bảng đơn giản đó chính là "bản đồ tin cậy" của riêng bạn — hãy cập nhật lại nó mỗi khi bạn đổi sang model mới hoặc đổi sang một mảng công việc khác.

Hai lưu ý nhỏ để bài thực hành an toàn và chính xác: chỉ dùng những câu hỏi mà *bạn đã biết sẵn đáp án* để tự chấm được, và tuyệt đối không dán dữ liệu nhạy cảm của công ty vào chat khi chưa được phép.

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
