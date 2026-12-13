## Học xong bài này bạn làm được gì

Sau khi học xong bài này, bạn sẽ:

- Giải thích được **context window** là gì (cửa sổ ngữ cảnh: mọi thứ Claude nhìn thấy khi viết câu trả lời) và liệt kê được những gì nằm bên trong, những gì nằm bên ngoài nó.
- Nắm được con số hiện hành theo tài liệu Anthropic tại 12/2026 — 1 triệu token với bốn model hiện hành (Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5) — đồng thời hiểu rằng dung lượng lớn không bảo đảm Claude nhớ tốt từng chi tiết bên trong.
- Nhận ra các dấu hiệu cho thấy một cuộc trò chuyện dài đang làm chất lượng trả lời đi xuống, và biết cách áp dụng bốn thói quen xử lý: một việc một chat, tài liệu dài ở trên và câu hỏi ở dưới, làm bản bàn giao sang chat mới, giữ hướng dẫn Project ngắn gọn và tắt bớt connector không dùng.
- Biết cách sắp xếp prompt khi làm việc với tài liệu dài: đặt tài liệu ở trên và câu hỏi ở dưới khi bạn tự dán tài liệu vào prompt (bài không khẳng định `claude.ai` tự động xếp theo thứ tự này cho bạn).
- Tự tay thực hành qua ba hoạt động: chơi trò nhớ 15 từ, tự viết bản bàn giao từ một chat dài và tự kiểm chứng cơ chế "trang giấy trắng".

## Thử ngay trước: trò nhớ 15 từ

Trước khi đọc phần lý thuyết, bạn hãy chơi thử trò chơi nhỏ dưới đây trước nhé. Đừng đọc lướt xuống dưới vội — cứ chơi xong lượt của mình rồi hẳn đọc tiếp. Sau khi kết thúc, bạn ghi nhanh lại hai thứ: mình nhớ được bao nhiêu từ, và những từ đó nằm ở vị trí nào trong danh sách (đầu, giữa hay cuối).

{{BLOCK:w-memory}}

Xong rồi đúng không? Bạn thử nhìn lại kết quả vừa ghi: những từ nào dễ nhớ nhất, và những từ nào bị rơi mất?

Phần đông người chơi thường nhớ rõ mấy từ ở đầu danh sách và mấy từ cuối cùng, còn khúc giữa thì hay bị lẫn hoặc quên hẳn. Trong tâm lý học, đây là **hiệu ứng vị trí chuỗi** (serial-position effect), được ghi nhận từ lâu qua nghiên cứu kinh điển của Murdock (1962): các mục ở đầu thường được bạn nhẩm lại nhiều hơn nên dễ vào trí nhớ, các mục ở cuối thì vẫn còn nằm ngay trong bộ nhớ làm việc tại thời điểm bạn gõ lại, còn phần giữa lại thiệt thòi hơn cả.

Mình mượn trò chơi này hoàn toàn để làm quen với khái niệm trên trí nhớ của chính con người chúng ta, chứ không hề suy ra rằng Claude nhớ theo cách y hệt con người.

{{BLOCK:callout-memory-result}}

Điểm chung duy nhất đáng nhớ giữa trí nhớ ngắn hạn của bạn vừa rồi và cách Claude làm việc nằm ở hai ý này: cả hai đều có giới hạn về lượng thông tin có thể giữ cùng một lúc, và khi lượng thông tin kéo dài ra, chất lượng nhớ lại không đồng đều ở mọi vị trí. Còn cơ chế bên trong của Claude thì khác hẳn — mình và bạn sẽ bóc tách ngay ở phần dưới.

## Context window: mọi thứ Claude nhìn thấy cùng lúc

Trong tài liệu của mình, Anthropic gọi **context window** là "bộ nhớ làm việc" (working memory) của model. Về bản chất, đó là toàn bộ văn bản mà model có thể tham chiếu tại thời điểm sinh câu trả lời, bao gồm cả chính câu trả lời Claude đang viết ra (và cả phần "suy nghĩ" nếu tính năng đó được bật). Bộ nhớ làm việc này khác hoàn toàn với kho dữ liệu khổng lồ đã dùng để huấn luyện model từ trước: dữ liệu huấn luyện là kiến thức nền cố định, còn context window là phần nội dung đang nằm ngay trên bàn làm việc trong cuộc trò chuyện hiện tại.

Cụ thể hơn, mọi thứ đi vào một yêu cầu đều chiếm chỗ trong context window: hướng dẫn hệ thống (system prompt), định nghĩa các công cụ, tài liệu và file bạn đưa vào, ảnh hoặc kết quả từ công cụ, toàn bộ các lượt hỏi và đáp trước đó, tin nhắn mới bạn vừa gửi, và phần câu trả lời Claude đang tạo. Ngược lại, mọi thứ nằm ngoài cuộc trò chuyện này — chẳng hạn cuộc nói chuyện hôm qua, các file trên máy bạn chưa tải lên, hay một cửa sổ chat khác bạn đang mở song song — Claude đều không nhìn thấy, trừ khi có tính năng khác chủ động đưa phần thông tin liên quan vào.

{{BLOCK:fig-context}}

Một chi tiết rất quan trọng trong cách vận hành là: mỗi khi bạn gửi thêm một tin nhắn mới, Claude đọc lại toàn bộ lịch sử đang nằm trong context window. Phần trả lời của lượt này sẽ tự động trở thành một phần đầu vào cho lượt tiếp theo. Nhờ vậy cuộc trò chuyện giữ được mạch liên tục, nhưng đồng thời lượng văn bản đi qua mỗi lượt cũng ngày càng phình to hơn.

Về kích thước hiện hành, theo tài liệu Anthropic tại 12/2026:

- **Qua API**: bốn model hiện hành là Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 đều có context window 1 triệu token, với tối đa 128 nghìn token đầu ra cho mỗi yêu cầu. Một số model khác (ví dụ Haiku 4.5, Opus 4.5) có mức 200 nghìn token.
- **Trong ứng dụng `claude.ai` trên gói trả phí**: bốn model hiện hành kể trên cũng có mức 1 triệu token. Một số model cũ hơn có mức 500 nghìn token (ví dụ Opus 4.8, 4.7, 4.6; hay Sonnet 4.6 dành riêng cho gói Team và Enterprise), còn các model không nằm trong danh sách đó là 200 nghìn token. Lưu ý là một phần context window luôn được dành riêng cho câu trả lời của Claude, nên chat dài tối đa thực tế sẽ hơi ngắn hơn dung lượng đầy đủ một chút. (Tài liệu mình tra không nêu thông số cho gói miễn phí nên mình không suy đoán cho gói này.)
- **Cách quy đổi ước lượng**: cũng theo tài liệu Anthropic tại 12/2026, trên tokenizer hiện tại, 1 triệu token xấp xỉ 555 nghìn từ hoặc 2,5 triệu ký tự Unicode; còn 200 nghìn token xấp xỉ 150 nghìn từ. Vì tài liệu không nêu ngôn ngữ cụ thể và tiếng Việt thường tốn nhiều token hơn cho cùng một ý, nên các con số quy đổi theo "từ" này là ước lượng khá lạc quan với tiếng Việt.

{{BLOCK:callout-sizes}}

Con số 1 triệu token nghe rất rộng, nhưng bạn đừng đánh đồng giữa "chứa được nhiều" và "nhớ chính xác từng chi tiết". Khi ngữ cảnh kéo dài, mọi thứ không đơn giản như vậy.

## Chat càng dài, càng cần cẩn thận

Tài liệu Anthropic nói rất rõ: nhiều ngữ cảnh hơn không tự động làm câu trả lời tốt hơn. Khi số lượng token tăng lên, độ chính xác và khả năng nhớ lại thông tin có thể giảm xuống — hiện tượng này được gọi là **context rot**. Vì vậy, việc chọn lọc cẩn thận cái gì nên đưa vào context window quan trọng ngang với việc còn bao nhiêu chỗ trống.

Từ góc độ nghiên cứu, bài báo *"Lost in the Middle: How Language Models Use Long Contexts"* (2023) của nhóm tác giả Liu, Lin, Hewitt, Paranjape, Bevilacqua, Petroni và Liang (công bố trên arXiv và chấp nhận tại TACL) cũng ghi nhận một xu hướng đáng chú ý: hiệu năng thường cao nhất khi thông tin liên quan nằm ở phần đầu hoặc phần cuối ngữ cảnh đầu vào, và suy giảm đáng kể khi model phải truy cập thông tin nằm ở giữa ngữ cảnh dài — kể cả với những model được thiết kế riêng cho ngữ cảnh dài. Tuy nhiên, nghiên cứu này thực hiện trên các model năm 2023; bạn không nên suy ra rằng các model Claude hiện hành bị y hệt như vậy, và bài cũng không đưa ra một con số phần trăm cố định chung cho mọi model.

{{BLOCK:callout-lost-middle}}

Để bạn có cái nhìn trung thực về model mới, mình đã chạy thử một ví dụ thực tế với Claude Sonnet 5.5 vào ngày 13/12/2026: đưa vào một file nhật ký 1000 dòng (khoảng 10.900 chữ đếm theo khoảng trắng, nặng 61 KB) gồm toàn các câu lặp lại, và cài một thông tin cần tìm ở đúng dòng 500 giữa file. Trong lần thử này, Claude tìm ra đúng dòng và đúng mã ở giữa.

Nhưng kết quả đó chỉ là một lần thử ở tình huống dễ: 61 KB còn rất xa giới hạn 1 triệu token, và dòng thông tin cần tìm lại nổi bật hẳn lên giữa phần nội dung lặp đi lặp lại. Nó hoàn toàn không chứng minh rằng chuyện "lạc ở giữa" không tồn tại, bởi tình huống thực tế của bạn thường có nhiều tài liệu gây nhiễu hơn nhiều. Tốt nhất, bạn hãy tự kiểm tra trực tiếp trên chính các tài liệu dài của mình.

{{BLOCK:run-needle}}

Còn khi cuộc trò chuyện thực sự chạm hoặc vượt giới hạn, cách hệ thống xử lý sẽ **tùy thuộc vào sản phẩm bạn đang dùng**:

- **Trong `claude.ai` (với người dùng gói trả phí đã bật *code execution*)**: khi cuộc trò chuyện gần chạm giới hạn, Claude sẽ tự tóm tắt các tin nhắn cũ để chừa chỗ cho nội dung mới (có thể bạn sẽ thấy thông báo Claude đang "organizing its thoughts" — đang sắp xếp suy nghĩ). Toàn bộ lịch sử chat vẫn được giữ lại để Claude tham chiếu, giúp cuộc trò chuyện có thể tiếp tục vô thời hạn trong hầu hết trường hợp, trừ vài tình huống hiếm như tin nhắn đầu tiên đã quá lớn. Các cuộc trò chuyện dài kích hoạt cơ chế này cũng sẽ tiêu tốn nhiều giới hạn sử dụng hơn. (Điều kiện này áp dụng cho gói trả phí đã bật code execution; tài liệu không nêu cho gói Free.)
- **Cách quản lý cuốn chiếu trên giao diện chat**: tài liệu Anthropic cũng chú thích rằng các giao diện chat như `claude.ai` có thể quản lý context window theo kiểu cuốn chiếu vào-trước-ra-trước (first in, first out).
- **Qua API**: nếu riêng phần đầu vào đã vượt quá context window thì API trả về lỗi `400` ("prompt is too long") trên mọi model (tuy vậy, không phải mọi tình huống vượt hay chạm ngưỡng ở mọi sản phẩm đều báo lỗi giống nhau; ngoài ra nhà phát triển còn có tùy chọn tính năng nén *compaction* phía máy chủ ở bản beta để tự tóm tắt phần hội thoại trước).

Trong lúc dùng hằng ngày, nếu bạn thấy Claude bắt đầu quên các quy ước mình đặt ra từ đầu chat, lặp lại những ý đã nói trước đó, hoặc trả lời lạc hướng khỏi yêu cầu ban đầu, hãy dừng lại một nhịp. Đừng vội kết luận là "model bị hỏng" — rất có thể bạn đang gặp đúng hiệu ứng của một ngữ cảnh đã quá dài và lộn xộn.

## Mỗi chat là một trang giấy trắng: Memory và Projects

Nếu kéo dài mãi một chat dễ làm giảm chất lượng, vậy khi mở một chat mới thì sao? Về mặc định, mỗi cuộc trò chuyện mới bắt đầu như một "trang giấy trắng".

Trong một lần chạy thử thật với Claude Sonnet 5.5 (không bật Memory), mình thử mở một chat mới và hỏi Claude nhắc lại tên con mèo "hôm qua mình có kể". Claude không hề đoán bừa một cái tên nào mà nói thẳng rằng mỗi cuộc trò chuyện bắt đầu độc lập, nó không xem được nội dung các cuộc trò chuyện hôm qua nên không có thông tin đó.

{{BLOCK:run-blank}}

Để mang thông tin sang một cuộc trò chuyện mới một cách có chủ đích, trong ứng dụng Claude có hai tính năng chính (theo trang trợ giúp của Claude tại 12/2026):

- **Memory**: trong lúc bạn trò chuyện, Claude tự lưu lại những chi tiết quan trọng dưới dạng các chủ đề riêng lẻ (không phải chờ hết chat mới tóm tắt cả cuộc trò chuyện) và dùng lại khi trả lời ở những chat sau. Memory mặc định bật cho các gói Free, Pro, Max và Ultra trên web, Claude Desktop và di động; với gói Team và Enterprise thì do chủ sở hữu tổ chức quyết định. Bạn có thể xem và chỉnh sửa những gì đã lưu bằng cách vào `Settings > Your Claude`, bấm `Manage` cạnh `Your memory` (theo đường dẫn giao diện tại thời điểm 12/2026), hoặc nhắn trực tiếp ngay trong chat để dặn Claude nhớ, sửa hoặc quên đi một thông tin nào đó. Nếu muốn một cuộc trò chuyện không dùng đến Memory, bạn tạo chat mới, bấm dấu `+` và tắt `Memory` trước khi gửi tin nhắn đầu tiên (chat đó vẫn nằm trong lịch sử, khác với chat ẩn danh không lưu vào cả bộ nhớ lẫn lịch sử).
- **Projects**: là không gian làm việc riêng có lịch sử chat, kho tài liệu (project knowledge), hướng dẫn và bộ nhớ riêng cho từng project. Bên trong một project, Claude dùng bộ nhớ của project đó cùng với bộ nhớ tài khoản từ các chat ngoài project (nhưng không dùng bộ nhớ của project khác); bạn cũng có thể tắt `Use account memory` ở trang project để tách biệt hẳn. Khi tài liệu trong project nhiều tới mức gần hoặc vượt giới hạn context window, tính năng RAG (truy xuất tăng cường) sẽ tự động bật mà không cần cài đặt gì, nâng sức chứa của project lên khoảng 10 lần bằng cách chỉ nạp những phần liên quan vào context window (RAG cho Projects áp dụng cho các gói trả phí Pro, Max, Ultra, Team, Enterprise).

{{BLOCK:callout-memory-feature}}

Để chọn đúng công cụ cho từng việc, bạn có thể chia rất đơn giản như sau:

- Thông tin gắn với bản thân bạn và dùng lặp đi lặp lại ở nhiều việc (như vai trò công việc, phong cách viết bạn thích): hợp với **Memory**.
- Bộ tài liệu nền và quy ước riêng cho **một dự án cụ thể**: hợp với **Projects**.
- Thông tin chỉ dùng đúng một lần cho tác vụ trước mắt: dán thẳng vào chat hiện tại, xong việc là xong.

{{BLOCK:callout-memory-security}}

## Thói quen làm việc với chat dài, và thử ngay

Bốn thói quen dưới đây là đề xuất thực hành của khóa học, được xây dựng có nền tảng từ các tài liệu và khuyến nghị của Anthropic. Còn mức độ hiệu quả thực tế trong công việc của bạn tới đâu, chính bạn hãy tự thử nghiệm và đánh giá nhé:

1. **Một việc một chat**: mỗi đầu việc độc lập nên mở một cuộc trò chuyện riêng. Khi một chat dài đang đẩy bạn chạm tới giới hạn sử dụng, trang trợ giúp của Claude cũng khuyên bạn nên bắt đầu một cuộc trò chuyện mới (hoặc chuyển sang dùng Projects).
2. **Tài liệu dài đặt ở trên, câu hỏi đặt ở dưới**: khi bạn tự dán một tài liệu lớn (từ 20 nghìn token trở lên) vào prompt, hãy đặt phần dữ liệu dài ở đầu prompt, còn câu hỏi, chỉ dẫn và ví dụ đặt ở phía dưới. Theo tài liệu Anthropic, câu hỏi đặt ở cuối có thể cải thiện chất lượng phản hồi tới 30% trong các thử nghiệm của họ, nhất là với đầu vào phức tạp có nhiều tài liệu. (Lưu ý là mình đang nói tới cách bạn tự xếp thứ tự trong prompt; khóa học không khẳng định `claude.ai` tự động sắp xếp lại theo thứ tự này cho bạn.)
3. **Khi chat dài lộn xộn, nhờ Claude viết "bản bàn giao" rồi sang chat mới**: thay vì cố giải thích lại từ đầu ở một chat đã quá tải, hãy nhờ Claude tóm tắt lại mục tiêu, các quyết định đã chốt, phần còn dang dở và bước tiếp theo, rồi dán bản bàn giao đó vào một chat mới sạch sẽ.
4. **Giữ hướng dẫn của Project ngắn gọn và tắt bớt connector không dùng**: phần hướng dẫn của Project chỉ nên ghi bối cảnh chung, nguyên tắc chính và vai trò của Claude. Đồng thời, bạn nên hạn chế bật thừa các công cụ và connector không cần thiết, vì chúng tiêu tốn nhiều token; ít công cụ dư thừa thì còn nhiều chỗ trống cho cuộc trò chuyện của bạn hơn.

{{BLOCK:callout-layout}}

Bây giờ tới phần thực hành của chính bạn. Ở bài tập đầu tiên, bạn hãy lấy một cuộc trò chuyện dài thật của mình, nhờ Claude viết một bản bàn giao theo khung mẫu dưới đây, rồi dán sang một chat mới. Làm xong, bạn tự chấm xem: Claude có làm tiếp đúng mạch công việc không, và bản bàn giao đó đã bỏ sót chi tiết quan trọng nào?

{{BLOCK:try-handoff}}

Ở bài tập thứ hai, bạn hãy tự chạy thí nghiệm "trang giấy trắng" rồi so sánh kết quả khi đưa quy ước vào trong một Project. Nhớ lưu ý rằng kết quả bạn nhận được hôm nay có thể khác ví dụ trong bài tùy vào việc tài khoản của bạn có đang bật Memory hay không, nên bạn hãy ghi lại trạng thái cài đặt của mình lúc thử nhé.

{{BLOCK:try-blank}}

Sau mỗi lần thử, bạn chỉ cần ghi kết quả gói gọn trong một dòng theo công thức: **"mình làm gì, Claude làm gì, mình rút ra gì"**. Không có một đáp án đúng duy nhất nào ở đây cả — điều giá trị nhất là bạn trực tiếp nhìn thấy cách Claude phản ứng trên chính dữ liệu và cài đặt của bạn.

## Kiểm tra nhanh

Trước khi khép lại bài học, bạn làm nhanh vài câu hỏi ngắn dưới đây để tự kiểm tra xem mình đã nắm chắc các ý chính chưa nhé.

{{BLOCK:quickcheck}}
