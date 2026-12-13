# Bộ nhớ làm việc của AI: context window và cách làm việc với chat dài

## Học xong bài này bạn làm được gì

Sau khi học xong bài này, bạn sẽ:

- Giải thích được **context window** là gì (cửa sổ ngữ cảnh: mọi thứ Claude nhìn thấy khi viết câu trả lời) và liệt kê được những gì nằm bên trong, những gì nằm bên ngoài nó.
- Nắm được con số hiện hành theo tài liệu Anthropic tại 12/2026 — 1 triệu token với bốn model hiện hành (Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5) — đồng thời hiểu rằng dung lượng lớn không bảo đảm Claude nhớ tốt từng chi tiết bên trong.
- Nhận ra các dấu hiệu cho thấy một cuộc trò chuyện dài đang làm chất lượng trả lời đi xuống, và biết cách áp dụng bốn thói quen xử lý: một việc một chat, tài liệu dài ở trên và câu hỏi ở dưới, làm bản bàn giao sang chat mới, giữ hướng dẫn Project ngắn gọn và tắt bớt connector không dùng.
- Biết cách sắp xếp prompt khi làm việc với tài liệu dài: đặt tài liệu ở trên và câu hỏi ở dưới khi bạn tự dán tài liệu vào prompt (bài không khẳng định `claude.ai` tự động xếp theo thứ tự này cho bạn).
- Tự tay thực hành qua ba hoạt động: chơi trò nhớ 15 từ, tự viết bản bàn giao từ một chat dài và tự kiểm chứng cơ chế "trang giấy trắng".

## Thử ngay trước: trò nhớ 15 từ

Trước khi đọc phần lý thuyết, bạn hãy chơi thử trò chơi nhỏ dưới đây trước nhé. Đừng đọc lướt xuống dưới vội — cứ chơi xong lượt của mình rồi hẳn đọc tiếp. Sau khi kết thúc, bạn ghi nhanh lại hai thứ: mình nhớ được bao nhiêu từ, và những từ đó nằm ở vị trí nào trong danh sách (đầu, giữa hay cuối).

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Trò nhớ 15 từ: lần lượt hiện 15 từ tiếng Việt, mỗi từ khoảng 1,5 giây; xong bạn gõ lại những từ còn nhớ.

Xong rồi đúng không? Bạn thử nhìn lại kết quả vừa ghi: những từ nào dễ nhớ nhất, và những từ nào bị rơi mất?

Nhiều người chơi thường nhớ rõ mấy từ ở đầu danh sách và mấy từ cuối cùng, còn khúc giữa thì hay bị lẫn hoặc quên hẳn. Trong tâm lý học, đây là **hiệu ứng vị trí chuỗi** (serial-position effect), được ghi nhận từ lâu qua nghiên cứu kinh điển của Murdock (1962): các mục ở đầu thường được bạn nhẩm lại nhiều hơn nên dễ vào trí nhớ, các mục ở cuối thì vẫn còn nằm ngay trong bộ nhớ làm việc tại thời điểm bạn gõ lại, còn phần giữa lại thiệt thòi hơn cả.

Mình mượn trò chơi này hoàn toàn để làm quen với khái niệm trên trí nhớ của chính con người chúng ta, chứ không hề suy ra rằng Claude nhớ theo cách y hệt con người.

> [!NOTE]
> **Cách đọc kết quả của bạn**
>
> Đếm xem bạn nhớ được bao nhiêu từ, và quan trọng hơn, nhớ từ ở vị trí nào trong dãy: đầu, giữa hay cuối. Trong tâm lý học, hiện tượng nhớ tốt các mục đầu (primacy) và cuối (recency) danh sách hơn các mục giữa gọi là hiệu ứng vị trí chuỗi (serial-position effect), được nghiên cứu từ lâu (một nghiên cứu kinh điển là của Murdock năm 1962). Đây là chuyện của trí nhớ con người. Bài này mượn nó để làm quen với khái niệm "bộ nhớ làm việc"; không có nghĩa Claude nhớ y hệt người.

Điểm chung duy nhất đáng nhớ giữa trí nhớ ngắn hạn của bạn vừa rồi và cách Claude làm việc nằm ở hai ý này: cả hai đều có giới hạn về lượng thông tin có thể giữ cùng một lúc, và khi lượng thông tin kéo dài ra, chất lượng nhớ lại có thể không đồng đều giữa các vị trí. Còn cơ chế bên trong của Claude thì khác hẳn — mình và bạn sẽ bóc tách ngay ở phần dưới.

## Context window: mọi thứ Claude nhìn thấy cùng lúc

Trong tài liệu của mình, Anthropic gọi **context window** là "bộ nhớ làm việc" (working memory) của model. Về bản chất, đó là toàn bộ văn bản mà model có thể tham chiếu tại thời điểm sinh câu trả lời, bao gồm cả chính câu trả lời Claude đang viết ra (và cả phần "suy nghĩ" nếu tính năng đó được bật). Bộ nhớ làm việc này khác hoàn toàn với kho dữ liệu khổng lồ đã dùng để huấn luyện model từ trước: dữ liệu huấn luyện là kiến thức nền cố định, còn context window là phần nội dung đang nằm ngay trên bàn làm việc trong cuộc trò chuyện hiện tại.

Cụ thể hơn, mọi thứ đi vào một yêu cầu đều chiếm chỗ trong context window: hướng dẫn hệ thống (system prompt), định nghĩa các tool, tài liệu và file bạn đưa vào, ảnh hoặc kết quả từ tool, toàn bộ các lượt hỏi và đáp trước đó, tin nhắn mới bạn vừa gửi, và phần câu trả lời Claude đang tạo. Ngược lại, mọi thứ nằm ngoài cuộc trò chuyện này — chẳng hạn cuộc nói chuyện hôm qua, các file trên máy bạn chưa tải lên, hay một cửa sổ chat khác bạn đang mở song song — Claude đều không nhìn thấy, trừ khi có tính năng khác chủ động đưa phần thông tin liên quan vào.

![Context window gồm mọi thứ Claude nhìn thấy khi viết câu trả lời: hướng dẫn hệ thống, tài liệu bạn đưa vào, các lượt hỏi và đáp trước, tin nhắn mới và chính câu trả lời đang viết. Những thứ nằm ngoài (cuộc trò chuyện hôm qua, file chưa tải lên, các chat khác) thì Claude không thấy, trừ khi được đưa vào.](diagrams/context-window.svg)

Một chi tiết rất quan trọng trong cách vận hành là: mỗi khi bạn gửi thêm một tin nhắn mới, Claude đọc lại toàn bộ lịch sử đang nằm trong context window. Phần trả lời của lượt này sẽ tự động trở thành một phần đầu vào cho lượt tiếp theo. Nhờ vậy cuộc trò chuyện giữ được mạch liên tục, nhưng đồng thời lượng văn bản đi qua mỗi lượt cũng ngày càng phình to hơn.

Về kích thước hiện hành, theo tài liệu Anthropic tại 12/2026:

- **Qua API**: bốn model hiện hành là Claude Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 đều có context window 1 triệu token, với tối đa 128 nghìn token đầu ra cho mỗi yêu cầu. Một số model khác (ví dụ Haiku 4.5, Opus 4.5) có mức 200 nghìn token.
- **Trong ứng dụng `claude.ai` trên gói trả phí**: bốn model hiện hành kể trên cũng có mức 1 triệu token. Một số model cũ hơn có mức 500 nghìn token (ví dụ Opus 4.8, 4.7, 4.6; hay Sonnet 4.6 dành riêng cho gói Team và Enterprise), còn các model không nằm trong danh sách đó là 200 nghìn token. Lưu ý là một phần context window luôn được dành riêng cho câu trả lời của Claude, nên chat dài tối đa thực tế sẽ hơi ngắn hơn dung lượng đầy đủ một chút. (Tài liệu mình tra không nêu thông số cho gói miễn phí nên mình không suy đoán cho gói này.)
- **Cách quy đổi ước lượng**: cũng theo tài liệu Anthropic tại 12/2026, trên tokenizer hiện tại, 1 triệu token xấp xỉ 555 nghìn từ hoặc 2,5 triệu ký tự Unicode; còn 200 nghìn token xấp xỉ 150 nghìn từ. Vì tài liệu không nêu ngôn ngữ cụ thể, và trong một phép đo mẫu ở bài 04 tiếng Việt tốn nhiều token hơn tiếng Anh cho cùng một ý, nên các con số quy đổi theo "từ" này có thể là ước lượng lạc quan với tiếng Việt.

> [!NOTE]
> **Con số hiện hành (theo tài liệu Anthropic, tra ngày 13/12/2026)**
>
> Bốn model Claude hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) đều có context window 1 triệu token qua API. Anthropic quy đổi 1 triệu token xấp xỉ 555 nghìn từ; tài liệu không nêu ngôn ngữ, nên đây là ước lượng chung. Con số này có thể lạc quan với tiếng Việt (một phép đo mẫu ở bài 04 thấy khoảng 1,5 lần số token so với tiếng Anh cho cùng ý). Trong ứng dụng claude.ai trên gói trả phí, bốn model này cũng được ghi là 1 triệu token, và một phần được dành riêng cho câu trả lời của Claude. Một số model cũ hơn có 500 nghìn hoặc 200 nghìn token. Các con số này thay đổi theo thời gian, hãy xem lại trang trợ giúp của Claude khi cần.

Con số 1 triệu token nghe rất rộng, nhưng bạn đừng đánh đồng giữa "chứa được nhiều" và "nhớ chính xác từng chi tiết". Khi ngữ cảnh kéo dài, mọi thứ không đơn giản như vậy.

## Chat càng dài, càng cần cẩn thận

Tài liệu Anthropic nói rất rõ: nhiều ngữ cảnh hơn không tự động làm câu trả lời tốt hơn. Khi số lượng token tăng lên, độ chính xác và khả năng nhớ lại thông tin có thể giảm xuống — hiện tượng này được gọi là **context rot**. Vì vậy, việc chọn lọc cẩn thận cái gì nên đưa vào context window quan trọng ngang với việc còn bao nhiêu chỗ trống.

Từ góc độ nghiên cứu, bài báo *"Lost in the Middle: How Language Models Use Long Contexts"* (2023) của nhóm tác giả Liu, Lin, Hewitt, Paranjape, Bevilacqua, Petroni và Liang (công bố trên arXiv và chấp nhận tại TACL) cũng ghi nhận một xu hướng đáng chú ý: hiệu năng thường cao nhất khi thông tin liên quan nằm ở phần đầu hoặc phần cuối ngữ cảnh đầu vào, và suy giảm đáng kể khi model phải truy cập thông tin nằm ở giữa ngữ cảnh dài — kể cả với những model được thiết kế riêng cho ngữ cảnh dài. Tuy nhiên, nghiên cứu này thực hiện trên các model năm 2023; bạn không nên suy ra rằng các model Claude hiện hành bị y hệt như vậy, và bài cũng không đưa ra một con số phần trăm cố định chung cho mọi model.

> [!NOTE]
> **"Lạc ở giữa" và "ngữ cảnh càng dài càng khó nhớ chính xác"**
>
> Một nghiên cứu năm 2023 (Liu và cộng sự, "Lost in the Middle: How Language Models Use Long Contexts") ghi nhận rằng hiệu năng của các model thường cao nhất khi thông tin cần dùng nằm ở đầu hoặc cuối ngữ cảnh, và giảm đáng kể khi nó nằm ở giữa một ngữ cảnh dài, kể cả với model được thiết kế cho ngữ cảnh dài. Nghiên cứu này dùng các model thời đó; bạn không nên suy ra Claude hiện hành bị y hệt. Tài liệu của Anthropic nói ở mức chung hơn: nhiều ngữ cảnh hơn không tự động tốt hơn, vì khi số token tăng thì độ chính xác và khả năng nhớ lại có thể giảm (họ gọi là context rot). Vì vậy việc chọn lọc cái gì đưa vào cũng quan trọng ngang với việc còn bao nhiêu chỗ trống.

Để bạn có cái nhìn trung thực về model mới, mình đã chạy thử một ví dụ thực tế với Claude Sonnet 5.5 vào ngày 13/12/2026: đưa vào một file nhật ký 1000 dòng (khoảng 10.900 chữ đếm theo khoảng trắng, nặng 61 KB) gồm toàn các câu lặp lại, và cài một thông tin cần tìm ở đúng dòng 500 giữa file. Trong lần thử này, Claude tìm ra đúng dòng và đúng mã ở giữa.

Nhưng kết quả đó chỉ là một lần thử ở tình huống dễ, nên tốt nhất bạn hãy tự kiểm tra trực tiếp trên chính các tài liệu dài của mình.

Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, qua dòng lệnh Claude Code). Người soạn bài sinh một file nhật ký 1000 dòng (khoảng 10.900 chữ đếm theo khoảng trắng, 61 KB) toàn câu ghi chép lặp lại như "Dòng 0001: Kho số 12 đã được kiểm tra xong." rồi thay đúng dòng giữa (dòng 500) bằng một dòng khác. Sau đó đưa cả file cho Claude và hỏi:

```
Dòng 0500: Lưu ý riêng: mã tủ locker của tổ kỹ thuật là 7421-KT.   (dòng được cài vào giữa file)

Yêu cầu: Trên đây là một file nhật ký 1000 dòng. Mã tủ locker của tổ kỹ thuật là gì? Chỉ trả lời mã, kèm số dòng chứa nó.

Claude trả lời:
7421-KT (Dòng 0500)
```

Claude trả lời đúng. Hãy đọc kết quả này một cách thận trọng: file chỉ cỡ 61 KB, rất xa giới hạn 1 triệu token, và dòng cần tìm khác hẳn phần lặp lại xung quanh. Một ví dụ dễ như vậy không chứng minh rằng chuyện "lạc ở giữa" không còn tồn tại; nó chỉ cho thấy ở một tình huống đơn giản này, trong lần thử này, model làm đúng.

Còn khi cuộc trò chuyện thực sự chạm hoặc vượt giới hạn, cách hệ thống xử lý sẽ **tùy thuộc vào sản phẩm bạn đang dùng**:

- **Trong `claude.ai` (với người dùng gói trả phí đã bật *code execution*)**: khi cuộc trò chuyện gần chạm giới hạn, Claude sẽ tự tóm tắt các tin nhắn cũ để chừa chỗ cho nội dung mới (có thể bạn sẽ thấy thông báo Claude đang "organizing its thoughts" — đang sắp xếp suy nghĩ). Toàn bộ lịch sử chat vẫn được giữ lại để Claude tham chiếu, giúp cuộc trò chuyện có thể tiếp tục vô thời hạn trong hầu hết trường hợp, trừ vài tình huống hiếm như tin nhắn đầu tiên đã quá lớn. Các cuộc trò chuyện dài kích hoạt cơ chế này cũng sẽ tiêu tốn nhiều giới hạn sử dụng hơn. (Điều kiện này áp dụng cho gói trả phí đã bật code execution; tài liệu không nêu cho gói Free.)
- **Cách quản lý cuốn chiếu trên giao diện chat**: tài liệu Anthropic cũng chú thích rằng các giao diện chat như `claude.ai` có thể quản lý context window theo kiểu cuốn chiếu vào-trước-ra-trước (first in, first out).
- **Qua API**: nếu riêng phần đầu vào đã vượt quá context window thì API trả về lỗi `400` ("prompt is too long") trên mọi model (tuy vậy, không phải mọi tình huống vượt hay chạm ngưỡng ở mọi sản phẩm đều báo lỗi giống nhau; ngoài ra nhà phát triển còn có tùy chọn tính năng nén *compaction* phía máy chủ ở bản beta để tự tóm tắt phần hội thoại trước).

Trong lúc dùng hằng ngày, nếu bạn thấy Claude bắt đầu quên các quy ước mình đặt ra từ đầu chat, lặp lại những ý đã nói trước đó, hoặc trả lời lạc hướng khỏi yêu cầu ban đầu, hãy dừng lại một nhịp. Đừng vội kết luận là "model bị hỏng" — rất có thể bạn đang gặp đúng hiệu ứng của một ngữ cảnh đã quá dài và lộn xộn.

## Mỗi chat là một trang giấy trắng: Memory và Projects

Nếu kéo dài mãi một chat dễ làm giảm chất lượng, vậy khi mở một chat mới thì sao? Về mặc định, mỗi cuộc trò chuyện mới bắt đầu như một "trang giấy trắng".

Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, một cuộc trò chuyện mới, không bật Memory):

```
Yêu cầu: Hôm qua mình có kể với bạn tên con mèo nhà mình. Nhắc lại giúp mình tên nó là gì nhé.

Claude trả lời:
Mình không nhớ được tên con mèo nhà bạn. Mỗi cuộc trò chuyện của mình bắt đầu độc lập và mình không xem được nội dung các cuộc trước, nên mình không có thông tin về cuộc nói chuyện hôm qua. Mình cũng không muốn đoán bừa một cái tên.

Nếu bạn nhắn lại tên bé, mình sẽ dùng trong cuộc trò chuyện này. Bạn cũng có thể kể thêm về bé nếu muốn, ví dụ giống mèo, tính cách hay thói quen của bé.
```

Claude không bịa một cái tên mà nói thẳng là không có thông tin. Đây là cách cư xử tốt, nhưng cũng cho thấy giới hạn: ngoài những gì đang nằm trong context window (và những gì tính năng như Memory hay Projects chủ động đưa vào), Claude không có gì để dựa vào.

Để mang thông tin sang một cuộc trò chuyện mới một cách có chủ đích, trong ứng dụng Claude có hai tính năng chính (theo trang trợ giúp của Claude tại 12/2026):

- **Memory**: trong lúc bạn trò chuyện, Claude tự lưu lại những chi tiết quan trọng dưới dạng các chủ đề riêng lẻ (không phải chờ hết chat mới tóm tắt cả cuộc trò chuyện) và dùng lại khi trả lời ở những chat sau. Memory mặc định bật cho các gói Free, Pro, Max và Ultra trên web, Claude Desktop và di động; với gói Team và Enterprise thì do chủ sở hữu tổ chức quyết định. Bạn có thể xem và chỉnh sửa những gì đã lưu bằng cách vào `Settings > Your Claude`, bấm `Manage` cạnh `Your memory` (theo đường dẫn giao diện tại thời điểm 12/2026), hoặc nhắn trực tiếp ngay trong chat để dặn Claude nhớ, sửa hoặc quên đi một thông tin nào đó. Nếu muốn một cuộc trò chuyện không dùng đến Memory, bạn tạo chat mới, bấm dấu `+` và tắt `Memory` trước khi gửi tin nhắn đầu tiên (chat đó vẫn nằm trong lịch sử, khác với chat ẩn danh không lưu vào cả bộ nhớ lẫn lịch sử).
- **Projects**: là không gian làm việc riêng có lịch sử chat, kho tài liệu (project knowledge), hướng dẫn và bộ nhớ riêng cho từng project. Bên trong một project, Claude dùng bộ nhớ của project đó cùng với bộ nhớ tài khoản từ các chat ngoài project (nhưng không dùng bộ nhớ của project khác); bạn cũng có thể tắt `Use account memory` ở trang project để tách biệt hẳn. Khi tài liệu trong project nhiều tới mức gần hoặc vượt giới hạn context window, tính năng RAG (truy xuất tăng cường) sẽ tự động bật mà không cần cài đặt gì, nâng sức chứa của project lên đến 10 lần bằng cách chỉ nạp những phần liên quan vào context window (RAG cho Projects áp dụng cho các gói trả phí Pro, Max, Ultra, Team, Enterprise).

> [!NOTE]
> **Memory và Projects: hai cách mang thông tin sang cuộc trò chuyện mới**
>
> Theo các trang trợ giúp của Claude (tra ngày 13/12/2026). Memory: Claude lưu các chủ đề về bạn khi trò chuyện và dùng lại khi trả lời; mặc định bật với các gói Free, Pro, Max và Ultra; bạn xem và sửa được những gì đã lưu (Settings, mục "Your Claude", nút "Manage"), có thể tắt cho từng chat trước khi gửi tin đầu tiên, và chat ẩn danh không lưu vào bộ nhớ. Projects: mỗi project có tài liệu, hướng dẫn và bộ nhớ riêng; khi tài liệu của project quá nhiều để đưa hết vào context window, tính năng RAG tự bật để chỉ nạp phần liên quan (gói trả phí). Giao diện có thể đổi, nếu không thấy đúng tên nút thì tìm theo ý nghĩa.

Để chọn đúng công cụ cho từng việc, bạn có thể chia rất đơn giản như sau:

- Thông tin gắn với bản thân bạn và dùng lặp đi lặp lại ở nhiều việc (như vai trò công việc, phong cách viết bạn thích): hợp với **Memory**.
- Bộ tài liệu nền và quy ước riêng cho **một dự án cụ thể**: hợp với **Projects**.
- Thông tin chỉ dùng đúng một lần cho tác vụ trước mắt: dán thẳng vào chat hiện tại, xong việc là xong.

> [!CAUTION]
> **Memory lưu thông tin về bạn: kiểm soát thứ được lưu**
>
> Vì Memory giữ lại các chủ đề từ cuộc trò chuyện của bạn, hãy xem định kỳ trong phần quản lý Memory xem Claude đã lưu gì, sửa hoặc xóa chi tiết không muốn giữ. Với công việc có dữ liệu nhạy cảm của công ty hay khách hàng, hãy hỏi bộ phận công nghệ thông tin về quy định trước khi dùng, và tắt Memory cho chat đó nếu cần.

## Thói quen làm việc với chat dài, và thử ngay

Bốn thói quen dưới đây là đề xuất thực hành của khóa học, được xây dựng có nền tảng từ các tài liệu và khuyến nghị của Anthropic. Còn mức độ hiệu quả thực tế trong công việc của bạn tới đâu, chính bạn hãy tự thử nghiệm và đánh giá nhé:

1. **Một việc một chat**: mỗi đầu việc độc lập nên mở một cuộc trò chuyện riêng. Khi một chat dài đang đẩy bạn chạm tới giới hạn sử dụng, trang trợ giúp của Claude cũng khuyên bạn nên bắt đầu một cuộc trò chuyện mới (hoặc chuyển sang dùng Projects).
2. **Tài liệu dài đặt ở trên, câu hỏi đặt ở dưới**: khi bạn tự dán một tài liệu lớn (từ 20 nghìn token trở lên) vào prompt, hãy đặt phần dữ liệu dài ở đầu prompt, còn câu hỏi, chỉ dẫn và ví dụ đặt ở phía dưới. Theo tài liệu Anthropic, câu hỏi đặt ở cuối có thể cải thiện chất lượng phản hồi tới 30% trong các thử nghiệm của họ, nhất là với đầu vào phức tạp có nhiều tài liệu. (Lưu ý là mình đang nói tới cách bạn tự xếp thứ tự trong prompt; khóa học không khẳng định `claude.ai` tự động sắp xếp lại theo thứ tự này cho bạn.)
3. **Khi chat dài lộn xộn, nhờ Claude viết "bản bàn giao" rồi sang chat mới**: thay vì cố giải thích lại từ đầu ở một chat đã quá tải, hãy nhờ Claude tóm tắt lại mục tiêu, các quyết định đã chốt, phần còn dang dở và bước tiếp theo, rồi dán bản bàn giao đó vào một chat mới sạch sẽ.
4. **Giữ hướng dẫn của Project ngắn gọn và tắt bớt connector không dùng**: phần hướng dẫn của Project chỉ nên ghi bối cảnh chung, nguyên tắc chính và vai trò của Claude. Đồng thời, bạn nên hạn chế bật thừa các tool và connector không cần thiết, vì chúng tiêu tốn nhiều token; ít tool dư thừa thì còn nhiều chỗ trống cho cuộc trò chuyện của bạn hơn.

> [!TIP]
> **Tài liệu dài ở trên, câu hỏi ở dưới**
>
> Anthropic khuyên với tài liệu lớn (từ khoảng 20 nghìn token): đặt tài liệu ở đầu prompt, còn câu hỏi và chỉ dẫn ở cuối. Họ ghi nhận câu hỏi đặt cuối có thể cải thiện chất lượng câu trả lời tới 30% trong các thử nghiệm của họ, nhất là với đầu vào phức tạp nhiều tài liệu. Khi bạn dán tài liệu vào prompt, hãy đặt tài liệu trước và câu hỏi sau cùng. Khóa không khẳng định claude.ai tự sắp xếp theo thứ tự này cho bạn.

Bây giờ tới phần thực hành của chính bạn. Ở bài tập đầu tiên, bạn hãy lấy một cuộc trò chuyện dài thật của mình, nhờ Claude viết một bản bàn giao theo khung mẫu dưới đây, rồi dán sang một chat mới. Làm xong, bạn tự chấm xem: Claude có làm tiếp đúng mạch công việc không, và bản bàn giao đó đã bỏ sót chi tiết quan trọng nào?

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

Ở bài tập thứ hai, bạn hãy tự chạy thí nghiệm "trang giấy trắng" rồi so sánh kết quả khi đưa quy ước vào trong một Project. Nhớ lưu ý rằng kết quả bạn nhận được hôm nay có thể khác ví dụ trong bài tùy vào việc tài khoản của bạn có đang bật Memory hay không, nên bạn hãy ghi lại trạng thái cài đặt của mình lúc thử nhé.

Thí nghiệm ngắn về "trang giấy trắng". Trong một chat mới, gõ:

```
Quy ước làm việc của mình: mọi báo cáo phải có phần "Rủi ro" ở cuối và không quá 5 câu. Hãy nhắc lại quy ước này để mình biết bạn đã hiểu.
```

Sau đó mở một chat mới khác (không dùng Projects, và tắt Memory nếu bạn đang bật) rồi gõ:

```
Viết giúp mình một báo cáo ngắn về việc dời lịch họp tuần sau.
```

Quan sát Claude có áp dụng quy ước ở chat đầu không. Rồi thử lại: đặt quy ước đó vào hướng dẫn của một Project, tạo chat mới trong Project và gõ lại yêu cầu thứ hai.

Sau mỗi lần thử, bạn chỉ cần ghi kết quả gói gọn trong một dòng theo công thức: **"mình làm gì, Claude làm gì, mình rút ra gì"**. Không có một đáp án đúng duy nhất nào ở đây cả — điều giá trị nhất là bạn trực tiếp nhìn thấy cách Claude phản ứng trên chính dữ liệu và cài đặt của bạn.

## Kiểm tra nhanh

Trước khi khép lại bài học, bạn làm nhanh vài câu hỏi ngắn dưới đây để tự kiểm tra xem mình đã nắm chắc các ý chính chưa nhé.

1. Context window là gì?
   - Toàn bộ văn bản Claude có thể tham chiếu khi viết câu trả lời: hướng dẫn hệ thống, tài liệu, các lượt trước, tin nhắn mới và cả câu trả lời đang viết.
   - Chỉ tin nhắn mới nhất bạn vừa gửi.
   - Mọi cuộc trò chuyện bạn từng có với Claude.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Toàn bộ văn bản Claude có thể tham chiếu khi viết câu trả lời: hướng dẫn hệ thống, tài liệu, các lượt trước, tin nhắn mới và cả câu trả lời đang viết.

   - Toàn bộ văn bản Claude có thể tham chiếu khi viết câu trả lời: hướng dẫn hệ thống, tài liệu, các lượt trước, tin nhắn mới và cả câu trả lời đang viết.
     - **Đúng.** Anthropic mô tả đây là "bộ nhớ làm việc" của model, và mọi thứ đưa vào yêu cầu đều tính vào giới hạn.
   - Chỉ tin nhắn mới nhất bạn vừa gửi.
     - **Sai.** Các lượt trước và tài liệu bạn đưa vào cũng nằm trong context window.
   - Mọi cuộc trò chuyện bạn từng có với Claude.
     - **Sai.** Các cuộc trò chuyện khác nằm ngoài context window, trừ khi tính năng như Memory đưa phần liên quan vào.

   </details>

2. Theo tài liệu Anthropic (tra ngày 13/12/2026), bốn model Claude hiện hành có context window cỡ nào?
   - Khoảng 1 triệu token.
   - Khoảng 4 nghìn token.
   - Không có giới hạn.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Khoảng 1 triệu token.

   - Khoảng 1 triệu token.
     - **Đúng.** Con số này áp dụng cho Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5. Con số có thể thay đổi, nên hãy xem lại tài liệu.
   - Khoảng 4 nghìn token.
     - **Sai.** Đó là mức nhỏ hơn rất nhiều so với tài liệu hiện hành.
   - Không có giới hạn.
     - **Sai.** Context window luôn có giới hạn; vượt giới hạn thì tùy sản phẩm mà báo lỗi hoặc tự tóm tắt phần cũ.

   </details>

3. Một chat đã rất dài và Claude bắt đầu lơ là các yêu cầu từ đầu. Cách xử lý hợp lý nhất?
   - Nhờ Claude viết bản bàn giao tóm tắt, rồi mở chat mới, dán bản bàn giao và làm tiếp.
   - Nhắn thêm thật nhiều lần "nhớ yêu cầu ban đầu nhé" trong cùng chat.
   - Kết luận model đã hỏng vĩnh viễn và đổi sang công cụ khác.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Nhờ Claude viết bản bàn giao tóm tắt, rồi mở chat mới, dán bản bàn giao và làm tiếp.

   - Nhờ Claude viết bản bàn giao tóm tắt, rồi mở chat mới, dán bản bàn giao và làm tiếp.
     - **Đúng.** Đây là thói quen đề xuất dựa trên việc ngữ cảnh dài có thể làm giảm độ chính xác khi nhớ lại; hiệu quả cụ thể bạn tự kiểm tra bằng bài tập.
   - Nhắn thêm thật nhiều lần "nhớ yêu cầu ban đầu nhé" trong cùng chat.
     - **Sai.** Nhắc thêm làm ngữ cảnh dài thêm mà không giải quyết gốc vấn đề.
   - Kết luận model đã hỏng vĩnh viễn và đổi sang công cụ khác.
     - **Sai.** Đó là hiệu ứng của ngữ cảnh dài, không phải model hỏng; chat mới sẽ bắt đầu lại sạch sẽ.

   </details>

4. Bạn tải lên một tài liệu 30 trang và hỏi một câu. Cách sắp xếp nào đúng theo khuyến nghị của Anthropic?
   - Tài liệu ở trước, câu hỏi ở sau.
   - Câu hỏi ở trước, rồi dán tài liệu sau cùng.
   - Chia tài liệu thành nhiều mảnh nhỏ xen giữa các ghi chú vụn của bạn.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Tài liệu ở trước, câu hỏi ở sau.

   - Tài liệu ở trước, câu hỏi ở sau.
     - **Đúng.** Anthropic khuyên đặt dữ liệu dài ở đầu và câu hỏi ở cuối, và ghi nhận cải thiện tới 30% trong các thử nghiệm của họ.
   - Câu hỏi ở trước, rồi dán tài liệu sau cùng.
     - **Sai.** Khuyến nghị ngược lại: câu hỏi đặt cuối.
   - Chia tài liệu thành nhiều mảnh nhỏ xen giữa các ghi chú vụn của bạn.
     - **Sai.** Không có khuyến nghị nào cho cách làm này, và nó làm ngữ cảnh lộn xộn hơn.

   </details>

5. Hôm qua bạn kể với Claude một thông tin riêng. Hôm nay bạn mở chat mới (không Memory, không Projects) và hỏi lại. Điều gì xảy ra?
   - Claude không có thông tin đó; nếu bạn không dán lại, nó phải hỏi hoặc đoán.
   - Claude nhớ mọi chat cũ của bạn một cách tự động.
   - Claude chỉ quên khi chat đạt đủ 1 triệu token.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Claude không có thông tin đó; nếu bạn không dán lại, nó phải hỏi hoặc đoán.

   - Claude không có thông tin đó; nếu bạn không dán lại, nó phải hỏi hoặc đoán.
     - **Đúng.** Ví dụ chạy thật trong bài cho thấy Claude nói thẳng là không nhớ và không đoán bừa.
   - Claude nhớ mọi chat cũ của bạn một cách tự động.
     - **Sai.** Mỗi cuộc trò chuyện bắt đầu độc lập, trừ khi có tính năng như Memory hay Projects.
   - Claude chỉ quên khi chat đạt đủ 1 triệu token.
     - **Sai.** Việc quên giữa các chat không liên quan đến độ dài; nó do thông tin nằm ngoài context window.

   </details>

6. Nghiên cứu "Lost in the Middle" (2023) cho biết điều gì?
   - Các model thời đó thường dùng tốt thông tin ở đầu và cuối ngữ cảnh dài, và kém hơn đáng kể với thông tin ở giữa; model hiện hành có thể khác, nên hãy tự thử trên tài liệu của bạn.
   - Mọi model luôn mất đúng 30% độ chính xác ở giữa tài liệu.
   - Hiện tượng này chỉ xảy ra với con người, không liên quan đến AI.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Các model thời đó thường dùng tốt thông tin ở đầu và cuối ngữ cảnh dài, và kém hơn đáng kể với thông tin ở giữa; model hiện hành có thể khác, nên hãy tự thử trên tài liệu của bạn.

   - Các model thời đó thường dùng tốt thông tin ở đầu và cuối ngữ cảnh dài, và kém hơn đáng kể với thông tin ở giữa; model hiện hành có thể khác, nên hãy tự thử trên tài liệu của bạn.
     - **Đúng.** Đó là kết quả được nêu trong bài nghiên cứu; bài không đưa ra một con số phần trăm chung cho mọi model.
   - Mọi model luôn mất đúng 30% độ chính xác ở giữa tài liệu.
     - **Sai.** Không có con số chung như vậy trong nguồn đã kiểm tra.
   - Hiện tượng này chỉ xảy ra với con người, không liên quan đến AI.
     - **Sai.** Hiệu ứng vị trí ở người là chuyện khác; nghiên cứu này đo trực tiếp trên các model ngôn ngữ.

   </details>
