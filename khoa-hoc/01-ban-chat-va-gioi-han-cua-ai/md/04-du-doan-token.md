# AI viết từng mảnh một: token, xác suất và độ ngẫu nhiên

## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ có thể:

- Giải thích bằng lời của mình vì sao Claude trả lời nghe rất trôi chảy mà vẫn có thể sai: nó viết từng mảnh một, mỗi mảnh là kết quả của việc chấm điểm và chọn, không phải tra cứu sự thật.
- Nói được token là gì, và thấy qua một phép đo thật rằng cùng một ý tiếng Việt có thể tốn nhiều token hơn tiếng Anh.
- Hiểu vì sao hỏi cùng một câu hai lần lại ra hai câu trả lời khác nhau, và nắm được khái niệm `temperature`, `top-p`, `top-k`.
- Biết một sự thật hiện hành: Anthropic khuyên bỏ hẳn ba tham số này; với các model Claude 5, đặt giá trị khác mặc định sẽ bị API báo lỗi, nhưng bạn vẫn sẽ gặp chúng ở nhiều công cụ AI và tài liệu khác.
- Tự tay nghịch một cỗ máy đoán chữ nhỏ ngay trong bài, rồi tự kiểm chứng sự biến thiên câu trả lời trên `claude.ai`.

## Đoán trước, rồi xem AI làm gì mỗi lần "nói"

Trước khi nghe bất kỳ định nghĩa nào, bạn hãy thử chơi một trò nhỏ: đọc một câu còn bỏ lửng và đoán xem chữ tiếp theo là gì.

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Câu hỏi đoán từ: "Trời mưa to quá, mình quên mang ___". Bạn chọn một trong bốn từ rồi xem đáp án và lời giải thích.

Việc bạn vừa làm trong đầu chính là việc Claude làm ở mỗi bước khi trả lời: nhìn toàn bộ phần văn bản đã có phía trước, chấm điểm các mảnh chữ có thể đứng kế tiếp, rồi chọn ra một mảnh. Viết xong mảnh đó, nó lại gộp vào đoạn văn bản đã có và lặp lại quy trình cho mảnh tiếp theo.

Claude được huấn luyện trước (pretraining) bằng đúng nhiệm vụ này: dự đoán từ tiếp theo dựa vào đoạn văn đứng trước. Tuy nhiên, một model mới xong bước pretraining chưa tự nhiên biết trả lời câu hỏi hay làm theo chỉ dẫn của bạn. Vì vậy, sau đó nó được tinh chỉnh (qua fine-tuning và RLHF — học tăng cường từ phản hồi của con người) để trở thành một trợ lý hữu ích, biết lắng nghe yêu cầu và hồi đáp tự nhiên hơn.

Không cần coi nhẹ AI kiểu "nó chỉ là máy gợi ý từ" — cơ chế nền của nó đúng là dự đoán, còn các bước tinh chỉnh phía sau giúp khả năng đó phục vụ công việc thực tế rất tốt. Chỉ có một hệ quả mấu chốt bạn cần nhớ kỹ: viết ra chữ nghe hợp lý hoàn toàn khác với việc tra cứu sự thật. Vì viết từng mảnh theo xác suất nghe hợp lý, model đôi khi có thể sinh ra thông tin sai sự thật hoặc không nhất quán với ngữ cảnh — hiện tượng mà tài liệu gọi là ảo giác (hallucination). Bài 05 sẽ cho bạn xem một ví dụ chạy thật về chuyện này.

## Token: mảnh chữ mà AI đọc và viết

Nãy giờ mình tạm gọi đơn vị mà Claude xử lý là "mảnh chữ". Tên gọi chính thức của mảnh chữ đó là **token**.

Token là đơn vị nhỏ nhất mà model ngôn ngữ xử lý. Một token có thể tương ứng với một từ, một phần của từ, một ký tự, thậm chí là đơn vị byte. Ranh giới cắt chữ thành token không cố định cho mọi thứ mà do bộ tách từ (tokenizer) của từng model và từng ngôn ngữ quyết định. Nếu token lớn, model xử lý văn bản hiệu quả hơn; còn token nhỏ lại giúp model xoay xở được với những từ lạ hoặc từ hiếm chưa từng gặp. Cách chia token vì thế ảnh hưởng trực tiếp đến hiệu năng lẫn kích thước từ vựng của model.

Vì sao người không viết code vẫn cần biết đến token? Bởi vì token quyết định mức tiêu hao "bộ nhớ làm việc" của Claude (bài 06 mình sẽ tìm hiểu kỹ phần này) và chi phí sử dụng. Theo quy đổi từ tài liệu hiện hành của Anthropic, 1 triệu (1M) token xấp xỉ 555 nghìn từ hoặc 2,5 triệu ký tự Unicode trên tokenizer hiện tại, còn 200K token xấp xỉ 150 nghìn từ. Tài liệu không nêu rõ "từ" ở đây tính theo ngôn ngữ nào (nhiều khả năng là tiếng Anh).

Từ bản 4.7 trở đi — gồm bốn model hiện hành là Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 — Claude dùng một tokenizer mới. Trên cùng một văn bản, tokenizer mới này cho ra nhiều hơn khoảng 30% token so với các model trước 4.7 (ở các model cũ hơn đó, một token tương đương khoảng 3,5 ký tự tiếng Anh). Con số 30% này chỉ là mức ước lượng tùy nội dung, không phải tỷ lệ cứng; cả bốn model 5.x đều dùng chung tokenizer mới nên 30% không phải là chênh lệch giữa chúng với nhau. Ngoài ra, chưa có nguồn nào khẳng định tỷ lệ 30% này áp dụng cho tiếng Việt nên mình cũng không suy đoán.

Một lưu ý quan trọng: Anthropic không công bố quy tắc hay bảng chia token cụ thể của Claude, nên bạn không thể tự nhìn một câu tiếng Việt rồi đoán chắc nó bị cắt thành những mảnh nào. Muốn biết chính xác số token của một đoạn văn, bạn phải dùng công cụ đếm token với đúng model mình dự định chạy — mà số đếm trước vẫn là ước lượng, có thể lệch nhẹ.

![Một câu tiếng Việt được tokenizer cắt thành các mảnh nhỏ gọi là token. Hai cách chia trong hình chỉ để minh họa khái niệm; ranh giới token thật do tokenizer của từng model quyết định và Claude không công bố bảng chia.](diagrams/token-hoa.svg)

> [!WARNING]
> **Đừng tin bất kỳ hình nào "cho biết" Claude cắt câu thế nào**
>
> Hình trên cố ý ghi là "giả định". Muốn biết chính xác một đoạn văn tốn bao nhiêu token, nhà phát triển dùng công cụ đếm token của Anthropic với đúng model sẽ chạy. Con số đếm trước cũng chỉ là ước lượng, có thể lệch nhẹ. Người dùng claude.ai thường không cần đếm; chỉ cần nhớ "chữ càng dài, token càng nhiều".

Để thấy rõ sự khác biệt giữa tiếng Việt và tiếng Anh, mình đã chạy thử một phép đo thật trên model **Claude Sonnet 5.5 (`claude-sonnet-5-5`)** với hai câu mang cùng một ý:

- **Câu tiếng Việt có dấu** (122 ký tự, 27 chữ đếm theo khoảng trắng): *"Hôm nay mình đi làm sớm hơn thường lệ vì muốn hoàn thành báo cáo trước giờ họp. Buổi sáng trời mưa nhẹ nên đường khá vắng."* → tốn khoảng **71–73 token** (quanh mức 72 token; khi thử bỏ dấu tiếng Việt ở một lần đo, câu này tốn khoảng 60 token).
- **Câu tiếng Anh cùng ý** (161 ký tự, 29 từ): *"I went to work earlier than usual today because I wanted to finish the report before the meeting. It rained lightly this morning, so the roads were fairly empty."* → tốn khoảng **45–47 token** (quanh mức 46 token).

Ví dụ đo thật (chạy bằng Claude Sonnet 5.5, ngày 13/12/2026). Hai câu cùng ý, một tiếng Việt, một tiếng Anh. Cách đo: lấy số token đầu vào của yêu cầu, trừ đi số token của một yêu cầu nền chỉ gồm dấu chấm.

```
Câu tiếng Việt (27 chữ đếm theo khoảng trắng, 122 ký tự):
Hôm nay mình đi làm sớm hơn thường lệ vì muốn hoàn thành báo cáo trước giờ họp. Buổi sáng trời mưa nhẹ nên đường khá vắng.
=> khoảng 71 đến 73 token

Câu tiếng Anh cùng ý (29 từ, 161 ký tự):
I went to work earlier than usual today because I wanted to finish the report before the meeting. It rained lightly this morning, so the roads were fairly empty.
=> khoảng 45 đến 47 token
```

Với đúng một cặp câu này, bản tiếng Việt tốn khoảng 1,5 lần token. Đây chỉ là một mẫu nhỏ, không phải quy luật cho mọi văn bản.

Trong phép đo mẫu này trên Claude Sonnet 5.5, bản tiếng Việt tốn khoảng 1,5 lần số token so với bản tiếng Anh cùng ý (khoảng 72 so với 46). Dĩ nhiên từ một câu mẫu mình không thể khái quát thành quy luật cho mọi văn bản, nhưng nó gợi ý một kinh nghiệm thực tế khá hữu ích cho bạn: khi trò chuyện bằng tiếng Việt, cuộc hội thoại có thể "đầy" nhanh hơn so với một cuộc trò chuyện cùng nội dung bằng tiếng Anh.

## Tự làm một cỗ máy đoán chữ nhỏ

Ý tưởng "đếm xem cái gì hay đứng sau cái gì" thật ra đã có từ rất lâu trước khi có AI hiện đại. Ngày 23 tháng 1 năm 1913, nhà toán học Andrey Markov trình bày một phân tích thú vị: ông đếm 20.000 chữ cái đầu tiên trong tiểu thuyết thơ *Eugene Onegin* (đã bỏ dấu câu và khoảng trắng), phân loại từng chữ là nguyên âm hay phụ âm, rồi cho thấy chữ cái đứng sau phụ thuộc vào chữ cái đứng ngay trước nó. Kỹ thuật đếm xác suất chuyển tiếp đó sau này mang tên **chuỗi Markov** — với đặc điểm cốt lõi là xác suất bước tiếp theo chỉ phụ thuộc vào trạng thái hiện tại, không nhìn lại lịch sử xa hơn.

Dưới đây là một cỗ máy đoán chữ nhỏ chạy theo đúng nguyên lý đó. Bạn hãy thử qua 3 bước:

1. Xem bảng tần suất mà cỗ máy vừa học được từ 13 tin nhắn mẫu (gồm 25 từ riêng biệt và 64 lượt chuyển tiếp).
2. Bấm nút để nó tự viết tiếp từng từ một, bắt đầu từ chữ `"mình"`.
3. Kéo thanh `temperature` xuống thấp rồi lên cao để so sánh kết quả giữa các lần chạy.

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Một cỗ máy đoán chữ nhỏ "huấn luyện" trên 13 tin nhắn ngắn: bạn xem bảng đếm từ nào đứng sau từ nào, rồi bấm để nó viết tiếp từng từ, và thử chỉnh thanh temperature.

Khi nhìn vào bảng tần suất của cỗ máy này, bạn sẽ thấy ngay hai tình huống rất khác nhau. Sau từ `"mình"` (xuất hiện 10 lần), có ba ứng viên ngang ngửa hoặc bám sát nhau: `"nghĩ"` (4/10), `"sẽ"` (4/10) và `"đến"` (2/10). Ngược lại, sau từ `"chắc"` (5 lần) thì 5/5 lần đều là `"là"`, nên tới chỗ đó cỗ máy gần như chẳng còn gì để phân vân. Nếu bấm đi tiếp, bạn có thể gặp những chuỗi như `"mình"` → `"nghĩ"` → `"mai"` → `"họp"` → `"lúc"`, mỗi bước đều có khả năng nhưng không chắc chắn (sau `"nghĩ"` có `"mai"` 2/4 lần, sau `"họp"` có `"lúc"` 3/5 lần).

Rút ra bài học từ đây rất dễ: chỗ nào trong bảng có một lựa chọn áp đảo, kết quả gần như cố định; chỗ nào có nhiều lựa chọn điểm sát nhau, mỗi lần chạy câu chữ sẽ rẽ sang một hướng khác.

Điểm khác biệt then chốt giữa cỗ máy nhỏ này và Claude nằm ở tầm nhìn. Chuỗi Markov trong widget chỉ nhìn đúng **một từ cuối cùng** để đoán tiếp. Còn Claude dùng toàn bộ **context window** — tức là toàn bộ đoạn văn bản nó có thể tham chiếu khi viết, bao gồm cả phần câu trả lời nó vừa viết ra — để chấm điểm cho token kế tiếp.

> [!NOTE]
> **Cỗ máy này khác Claude ở đâu**
>
> Cỗ máy trong widget chỉ nhìn đúng một từ cuối cùng để quyết định từ kế tiếp, nên nó dễ viết ra những câu cụt hoặc lạc ý. Claude dùng toàn bộ phần văn bản trước đó (gọi là context window, sẽ học ở bài 06) để chấm điểm token kế tiếp, nên mạch lạc hơn rất nhiều. Điểm giống nhau là bước cuối: cả hai đều có một bảng điểm cho các ứng viên rồi chọn một.

## Chọn mảnh nào? Sampling, temperature, top-p, top-k

Sau khi chấm điểm tất cả các token ứng viên, model không phải lúc nào cũng máy móc lấy đúng ứng viên đứng hạng nhất. Thay vào đó, nó dùng cơ chế **sampling (lấy mẫu)**: chọn ngẫu nhiên có trọng số dựa trên bảng xác suất. Nhờ vậy câu trả lời của AI mới tự nhiên và đa dạng, nhưng cũng chính vì chọn theo xác suất nên thi thoảng nó có thể rẽ sang một chi tiết lệch hướng.

Để hình dung cách lấy mẫu này, người ta hay nhắc đến ba "núm xoay":

- **Temperature**: núm xoay độ ngẫu nhiên. Đặt `temperature` cao, model có xu hướng chọn rộng tay hơn, câu trả lời đa dạng và sáng tạo hơn nhưng cũng dễ lạc hơn. Đặt `temperature` thấp, model trở nên bảo thủ, bám sát những lựa chọn có xác suất cao nhất. Nhưng ngay cả khi đặt `temperature = 0`, kết quả vẫn không được đảm bảo giống hệt nhau giữa các lần chạy cùng đầu vào.
- **Top-k**: kiểu "cắt đuôi" cố định — trước khi bốc thăm, chỉ giữ lại đúng **K** ứng viên đứng đầu bảng điểm và bỏ hết phần còn lại.
- **Top-p** (còn gọi là *nucleus sampling*, do Holtzman, Choi và cộng sự đề xuất năm 2019): sắp xếp các ứng viên theo xác suất giảm dần, cộng dồn lại và cắt ngay khi tổng đạt ngưỡng **p**, rồi chọn trong nhóm vừa giữ. Vì dựa trên tổng xác suất nên nhóm này tự co lại rất hẹp khi model tự tin, và nở rộng ra khi model đang phân vân giữa nhiều lựa chọn ngang nhau.

Bạn có thể xem hiện tượng biến thiên này qua một lần chạy thật trên **Claude Sonnet 5.5 (`claude-sonnet-5-5`)**. Cùng một yêu cầu hoàn thành đúng một câu ngắn cho đoạn `"Sáng nay trời mưa nên mình quyết định"`, chạy liên tiếp 3 lần cho ra 3 câu:

- Lần 1: `ở nhà pha một ly cà phê nóng và đọc sách cả buổi.`
- Lần 2: `ở nhà ngồi uống cà phê và đọc sách thay vì ra ngoài.`
- Lần 3: `ở nhà pha một tách cà phê nóng và đọc sách cả buổi.`

Quan sát trực tiếp vào kết quả, cả 3 lần đều mở đầu bằng `"ở nhà"`, đều nhắc tới `"cà phê"` và `"đọc sách"`. Chỗ khác nhau chỉ nằm ở những mảnh diễn đạt tương đương nhau như `"ly"` hay `"tách"`, `"pha"` hay `"ngồi uống"`, `"cả buổi"` hay `"thay vì ra ngoài"`. Hình dung bảng điểm là cách mình diễn giải để hiểu cơ chế hoạt động, chứ không ai nhìn thấy bảng điểm thật bên trong Claude. (Cũng lưu ý thêm: ví dụ trên chạy qua công cụ dòng lệnh Claude Code. Claude Code có system prompt riêng; khi chạy thử, mình thay nó bằng một system prompt ngắn qua `--system-prompt` để kết quả gần với chat thường. Khi bạn thử trên `claude.ai`, câu chữ cụ thể có thể khác, nhưng hiện tượng cùng câu hỏi ra câu trả lời khác nhau thì tương tự.)

Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, cùng một yêu cầu gửi 3 lần liên tiếp, mỗi lần là một cuộc trò chuyện mới):

```
Yêu cầu: Hoàn thành câu sau bằng đúng một câu ngắn, không giải thích:
"Sáng nay trời mưa nên mình quyết định"

Lần 1: ở nhà pha một ly cà phê nóng và đọc sách cả buổi.
Lần 2: ở nhà ngồi uống cà phê và đọc sách thay vì ra ngoài.
Lần 3: ở nhà pha một tách cà phê nóng và đọc sách cả buổi.
```

Cả ba lần đều mở đầu "ở nhà", đều có "cà phê" và "đọc sách"; chỗ khác nhau là "ly" hay "tách", "pha" hay "ngồi uống". Một cách diễn giải hợp lý: phần lặp lại là những lựa chọn rất nổi trội, còn chỗ khác nhau là nơi nhiều ứng viên có điểm gần nhau nên lấy mẫu cho kết quả khác. Đây chỉ là cách diễn giải từ ba lần chạy; chúng ta không nhìn thấy bảng điểm thật của Claude, và ba lần chưa đủ để kết luận gì chắc chắn.

> [!NOTE]
> **Temperature và top-p trên Claude 5: Anthropic khuyên bỏ hẳn**
>
> Theo tài liệu của Anthropic (tra ngày 13/12/2026), Anthropic khuyên bỏ hẳn các tham số temperature, top-p và top-k. Với các model Claude 5 (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5), đặt temperature, top-p hoặc top-k khác mặc định sẽ bị API báo lỗi 400; từ phiên bản API 2026-10-21 trở đi, gửi các tham số này ở bất kỳ giá trị nào cũng bị báo lỗi. Anthropic không nêu lý do trong các trang đã đọc, và khóa này cũng không suy đoán. Bài này vẫn dạy các khái niệm đó vì ba lý do: chúng giải thích vì sao đầu ra thay đổi, bạn sẽ gặp chúng ở các công cụ AI khác và tài liệu cũ, và hiểu chúng giúp bạn đọc đúng ý "model đang chọn ngẫu nhiên trong những lựa chọn hợp lý".

Có một thực tế hiện hành bạn cần biết rõ: trên các model Claude 5 (Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5), Anthropic hướng dẫn **bỏ hẳn** `temperature`, `top_p` và `top_k` khi gọi API. Nếu đặt giá trị khác mặc định (chẳng hạn mặc định của `top_p` là 0,99 nên đặt `top_p = 1` cũng bị tính là khác mặc định) hoặc gửi đồng thời cả `temperature` lẫn `top_p`, API sẽ trả lỗi 400. Hơn nữa, từ phiên bản API `2026-10-21`, gửi bất kỳ tham số nào trong ba tham số này ở mọi giá trị đều trả lỗi 400 trên mọi model. Tài liệu của Anthropic không giải thích lý do cho thay đổi này, nên mình không suy đoán. Mình vẫn giới thiệu ba khái niệm này vì chúng giúp bạn hiểu vì sao đầu ra của AI thay đổi, và nhiều khả năng bạn sẽ còn gặp lại chúng trong các công cụ AI khác, tài liệu cũ hoặc mã nguồn cũ.

## Thử ngay trên claude.ai và cách dùng điều này

Bây giờ tới lượt bạn tự kiểm chứng trên `claude.ai`. Hãy mở 3 cuộc trò chuyện (chat) mới tinh, dán cùng một prompt vào cả 3 chỗ rồi đặt kết quả cạnh nhau. Sau đó, bạn thử thêm một bài kiểm tra vui: ở mỗi chat mới, bảo Claude cho 3 con số bất kỳ và xem 3 lần có trùng nhau không. Nhiều khả năng bạn sẽ thấy câu trả lời giống nhau ở phần khung ý, còn các chi tiết thì biến đổi.

Mở claude.ai, tạo 3 chat mới. Dán cùng một prompt sau vào mỗi chat:

```
Hoàn thành đoạn sau bằng 2 câu, không giải thích:
"Cuối tuần này mình định"
```

Sau khi nhận câu trả lời, gửi tiếp prompt thứ hai này trong chính 3 chat đó:

```
Cho mình 3 con số bất kỳ từ 1 đến 100.
```

Ghi lại kết quả theo mẫu bảng sau:

```
| Lần | Câu hoàn thành | 3 con số |
|-----|----------------|----------|
| 1   |                |          |
| 2   |                |          |
| 3   |                |          |
```

Cách đọc kết quả sau khi chạy nhiều lần rất đơn giản: phần nào lặp đi lặp lại ở cả 3 lần có thể xem là "lối mòn" xác suất cao của model; phần nào thay đổi qua từng lần có thể là chỗ model đang cân nhắc giữa các phương án có điểm sát nhau (đây là cách diễn giải, không phải điều ta nhìn thấy trực tiếp).

Hiểu điều này, bạn có thể tận dụng nó ngay trong công việc hằng ngày:

- **Khi cần sáng tạo** (đặt tên sản phẩm, tìm ý tưởng viết bài, thử nhiều góc nhìn): hãy chạy lại cùng yêu cầu vài lần để thu về nhiều phương án khác nhau.
- **Khi cần độ chính xác** (con số, tên người, mốc năm): đừng tin ngay ở lần đầu tiên. Hãy hỏi lại ở 2 đến 3 cuộc trò chuyện mới rồi đối chiếu xem chi tiết nào bị thay đổi. Trong tài liệu kỹ thuật, cách chạy nhiều lần để so sánh này gọi là kỹ thuật **Best-of-N**: nếu các lần trả lời mâu thuẫn với nhau, đó có thể là dấu hiệu model đang bịa. Cách này giúp giảm rủi ro chứ không loại bỏ hoàn toàn sai sót.

> [!TIP]
> **Mẹo kiểm tra: hỏi lại vài lần**
>
> Vì mỗi lần chạy lấy mẫu khác nhau, bạn có thể tận dụng: hỏi cùng một câu 2 đến 3 lần trong các chat mới. Phần nào lần nào cũng giống nhau thì ít đáng ngờ hơn (nhưng vẫn chưa chắc đúng). Chi tiết nào đổi khác giữa các lần (tên, con số, năm) có thể là dấu hiệu model đang đoán, nên cần tra lại. Anthropic cũng gợi ý kỹ thuật này trong tài liệu giảm ảo giác, và nói rõ nó giảm rủi ro chứ không loại bỏ hoàn toàn.

Những chi tiết cụ thể như tên riêng, con số hay năm tháng chính là nơi câu trả lời "nghe hợp lý nhưng sai" dễ xuất hiện nhất. Ở bài 05 tiếp theo, mình và bạn sẽ xem trực tiếp các ví dụ chạy thật về hiện tượng này.

## Kiểm tra nhanh

1. Ở mỗi bước viết câu trả lời, Claude làm việc nào sau đây?
   - Chấm điểm các token có thể đứng kế tiếp, rồi chọn một token (có yếu tố ngẫu nhiên), và lặp lại.
   - Tìm trong kho dữ liệu một câu trả lời hoàn chỉnh có sẵn rồi chép ra.
   - Viết xong cả bài một lần rồi quay lại sửa từng từ cho đúng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Chấm điểm các token có thể đứng kế tiếp, rồi chọn một token (có yếu tố ngẫu nhiên), và lặp lại.

   - Đúng: Chấm điểm các token có thể đứng kế tiếp, rồi chọn một token (có yếu tố ngẫu nhiên), và lặp lại.. Đúng. Đây là cơ chế dự đoán token tiếp theo: một bảng điểm cho các ứng viên, sau đó lấy mẫu một ứng viên.
   - Chưa đúng: Tìm trong kho dữ liệu một câu trả lời hoàn chỉnh có sẵn rồi chép ra.. Sai. Claude không chép câu trả lời có sẵn; nó viết từng mảnh một. Chính vì vậy câu nghe hợp lý chưa chắc đã đúng sự thật.
   - Chưa đúng: Viết xong cả bài một lần rồi quay lại sửa từng từ cho đúng.. Sai. Việc sinh chữ diễn ra tuần tự, mảnh này nối sau mảnh trước.

   </details>

2. Bạn gửi cùng một câu hỏi hai lần và nhận hai câu trả lời có chữ nghĩa khác nhau. Cách hiểu nào đúng nhất?
   - Bình thường: mỗi lần model lấy mẫu một lựa chọn khác trong những lựa chọn hợp lý.
   - Model bị lỗi và cần báo cho nhà cung cấp.
   - Câu trả lời lần sau luôn đúng hơn lần trước.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Bình thường: mỗi lần model lấy mẫu một lựa chọn khác trong những lựa chọn hợp lý.

   - Đúng: Bình thường: mỗi lần model lấy mẫu một lựa chọn khác trong những lựa chọn hợp lý.. Đúng. Ngay cả khi đặt temperature bằng 0, tài liệu của Anthropic nói kết quả vẫn không hoàn toàn xác định.
   - Chưa đúng: Model bị lỗi và cần báo cho nhà cung cấp.. Sai. Sự khác nhau giữa các lần chạy là đặc điểm của cơ chế lấy mẫu, không phải lỗi.
   - Chưa đúng: Câu trả lời lần sau luôn đúng hơn lần trước.. Sai. Không có lý do để lần sau tốt hơn; mỗi lần là một lần lấy mẫu mới.

   </details>

3. Temperature cao hơn thường dẫn tới điều nào?
   - Model dễ chọn những token ít khả dĩ hơn, nên đầu ra đa dạng hơn nhưng cũng dễ lạc hơn.
   - Model luôn chọn token có xác suất cao nhất, nên câu trả lời giống hệt nhau mỗi lần.
   - Model trả lời nhanh hơn và chính xác hơn.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Model dễ chọn những token ít khả dĩ hơn, nên đầu ra đa dạng hơn nhưng cũng dễ lạc hơn.

   - Đúng: Model dễ chọn những token ít khả dĩ hơn, nên đầu ra đa dạng hơn nhưng cũng dễ lạc hơn.. Đúng. Temperature càng cao, các lựa chọn càng ngang điểm nhau, đầu ra càng đa dạng; temperature thấp thì bám vào lựa chọn có xác suất cao nhất.
   - Chưa đúng: Model luôn chọn token có xác suất cao nhất, nên câu trả lời giống hệt nhau mỗi lần.. Sai. Đó là hành vi của temperature thấp (gần 0), không phải cao.
   - Chưa đúng: Model trả lời nhanh hơn và chính xác hơn.. Sai. Temperature chỉ điều chỉnh mức ngẫu nhiên khi chọn token; nó không bảo đảm nhanh hơn hay đúng hơn.

   </details>

4. Token là gì?
   - Một mảnh văn bản mà model xử lý: có thể là một từ, một phần của từ, hoặc một ký tự.
   - Đúng một từ trong câu.
   - Đúng một ký tự.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Một mảnh văn bản mà model xử lý: có thể là một từ, một phần của từ, hoặc một ký tự.

   - Đúng: Một mảnh văn bản mà model xử lý: có thể là một từ, một phần của từ, hoặc một ký tự.. Đúng. Ranh giới token do tokenizer của từng model quyết định, nên không thể mặc định một từ là một token.
   - Chưa đúng: Đúng một từ trong câu.. Sai. Từ dài, từ hiếm hoặc từ có dấu tiếng Việt có thể bị cắt thành nhiều mảnh.
   - Chưa đúng: Đúng một ký tự.. Sai. Nhiều token gồm vài ký tự hoặc cả một từ.

   </details>
