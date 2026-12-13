<!-- BLOCK:w-predict -->
::: widget predict-reveal
Câu hỏi đoán từ: "Trời mưa to quá, mình quên mang ___". Bạn chọn một trong bốn từ rồi xem đáp án và lời giải thích.
{"question": "Trời mưa to quá, mình quên mang ___", "choices": ["ô (dù)", "điện thoại", "bánh mì", "giày"], "answerIndex": 0, "explain": "Nhiều người sẽ chọn \"ô\" (hay \"dù\" ở miền Nam) vì \"trời mưa\" đi rất hay đi cùng nó. Nhưng \"điện thoại\" hay \"giày\" cũng nói được. Câu này không có đáp án duy nhất: chỉ có từ nghe hợp lý hơn và từ nghe kém hợp lý hơn. Claude làm đúng việc đó ở mỗi bước: chấm điểm mọi từ có thể đứng tiếp theo, rồi chọn một từ."}
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-token -->
::: figure diagrams/token-hoa.svg
Một câu tiếng Việt được tokenizer cắt thành các mảnh nhỏ gọi là token. Hai cách chia trong hình chỉ để minh họa khái niệm; ranh giới token thật do tokenizer của từng model quyết định và Claude không công bố bảng chia.
:::
<!-- /BLOCK -->

<!-- BLOCK:warn-token -->
::: callout warning Đừng tin bất kỳ hình nào "cho biết" Claude cắt câu thế nào
Hình trên cố ý ghi là "giả định". Muốn biết chính xác một đoạn văn tốn bao nhiêu token, nhà phát triển dùng công cụ đếm token của Anthropic với đúng model sẽ chạy. Con số đếm trước cũng chỉ là ước lượng, có thể lệch nhẹ. Người dùng claude.ai thường không cần đếm; chỉ cần nhớ "chữ càng dài, token càng nhiều".
:::
<!-- /BLOCK -->

<!-- BLOCK:run-tokens -->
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
<!-- /BLOCK -->

<!-- BLOCK:w-markov -->
::: widget markov
Một cỗ máy đoán chữ nhỏ "huấn luyện" trên 13 tin nhắn ngắn: bạn xem bảng đếm từ nào đứng sau từ nào, rồi bấm để nó viết tiếp từng từ, và thử chỉnh thanh temperature.
{"messages": ["mình nghĩ mai họp lúc chín giờ", "mình nghĩ nên dời họp sang chiều", "chắc là mai trời mưa", "chắc là mình sẽ đến muộn", "mình nghĩ chắc là ổn", "mai mình đến sớm", "mình sẽ gửi file trước giờ họp", "chắc là họp lúc chín giờ", "mai họp lúc chiều nhé", "mình nghĩ mai mình đến sớm", "chắc là mình sẽ gửi file sớm", "nhớ gửi file trước giờ họp nhé", "mình sẽ đến sớm nhé"], "start": "mình", "maxWords": 8}
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-markov-limit -->
::: callout note Cỗ máy này khác Claude ở đâu
Cỗ máy trong widget chỉ nhìn đúng một từ cuối cùng để quyết định từ kế tiếp, nên nó dễ viết ra những câu cụt hoặc lạc ý. Claude dùng toàn bộ phần văn bản trước đó (gọi là context window, sẽ học ở bài 06) để chấm điểm token kế tiếp, nên mạch lạc hơn rất nhiều. Điểm giống nhau là bước cuối: cả hai đều có một bảng điểm cho các ứng viên rồi chọn một.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-sampling -->
Ví dụ chạy thật (Claude Sonnet 5.5, ngày 13/12/2026, cùng một yêu cầu gửi 3 lần liên tiếp, mỗi lần là một cuộc trò chuyện mới):

```
Yêu cầu: Hoàn thành câu sau bằng đúng một câu ngắn, không giải thích:
"Sáng nay trời mưa nên mình quyết định"

Lần 1: ở nhà pha một ly cà phê nóng và đọc sách cả buổi.
Lần 2: ở nhà ngồi uống cà phê và đọc sách thay vì ra ngoài.
Lần 3: ở nhà pha một tách cà phê nóng và đọc sách cả buổi.
```

Cả ba lần đều mở đầu "ở nhà", đều có "cà phê" và "đọc sách"; chỗ khác nhau là "ly" hay "tách", "pha" hay "ngồi uống". Một cách diễn giải hợp lý: phần lặp lại là những lựa chọn rất nổi trội, còn chỗ khác nhau là nơi nhiều ứng viên có điểm gần nhau nên lấy mẫu cho kết quả khác. Đây chỉ là cách diễn giải từ ba lần chạy; chúng ta không nhìn thấy bảng điểm thật của Claude, và ba lần chưa đủ để kết luận gì chắc chắn.
<!-- /BLOCK -->

<!-- BLOCK:callout-temperature-api -->
::: callout note Temperature và top-p trên Claude 5: Anthropic khuyên bỏ hẳn
Theo tài liệu của Anthropic (tra ngày 13/12/2026), Anthropic khuyên bỏ hẳn các tham số temperature, top-p và top-k. Với các model Claude 5 (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5), đặt temperature, top-p hoặc top-k khác mặc định sẽ bị API báo lỗi 400; từ phiên bản API 2026-10-21 trở đi, gửi các tham số này ở bất kỳ giá trị nào cũng bị báo lỗi. Anthropic không nêu lý do trong các trang đã đọc, và khóa này cũng không suy đoán. Bài này vẫn dạy các khái niệm đó vì ba lý do: chúng giải thích vì sao đầu ra thay đổi, bạn sẽ gặp chúng ở các công cụ AI khác và tài liệu cũ, và hiểu chúng giúp bạn đọc đúng ý "model đang chọn ngẫu nhiên trong những lựa chọn hợp lý".
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-verify-n -->
::: callout tip Mẹo kiểm tra: hỏi lại vài lần
Vì mỗi lần chạy lấy mẫu khác nhau, bạn có thể tận dụng: hỏi cùng một câu 2 đến 3 lần trong các chat mới. Phần nào lần nào cũng giống nhau thì ít đáng ngờ hơn (nhưng vẫn chưa chắc đúng). Chi tiết nào đổi khác giữa các lần (tên, con số, năm) có thể là dấu hiệu model đang đoán, nên cần tra lại. Anthropic cũng gợi ý kỹ thuật này trong tài liệu giảm ảo giác, và nói rõ nó giảm rủi ro chứ không loại bỏ hoàn toàn.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-prompt -->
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
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Ở mỗi bước viết câu trả lời, Claude làm việc nào sau đây?"
  options:
    - { text: "Chấm điểm các token có thể đứng kế tiếp, rồi chọn một token (có yếu tố ngẫu nhiên), và lặp lại.", correct: true, explain: "Đúng. Đây là cơ chế dự đoán token tiếp theo: một bảng điểm cho các ứng viên, sau đó lấy mẫu một ứng viên." }
    - { text: "Tìm trong kho dữ liệu một câu trả lời hoàn chỉnh có sẵn rồi chép ra.", correct: false, explain: "Sai. Claude không chép câu trả lời có sẵn; nó viết từng mảnh một. Chính vì vậy câu nghe hợp lý chưa chắc đã đúng sự thật." }
    - { text: "Viết xong cả bài một lần rồi quay lại sửa từng từ cho đúng.", correct: false, explain: "Sai. Việc sinh chữ diễn ra tuần tự, mảnh này nối sau mảnh trước." }
- id: q2
  prompt: "Bạn gửi cùng một câu hỏi hai lần và nhận hai câu trả lời có chữ nghĩa khác nhau. Cách hiểu nào đúng nhất?"
  options:
    - { text: "Bình thường: mỗi lần model lấy mẫu một lựa chọn khác trong những lựa chọn hợp lý.", correct: true, explain: "Đúng. Ngay cả khi đặt temperature bằng 0, tài liệu của Anthropic nói kết quả vẫn không hoàn toàn xác định." }
    - { text: "Model bị lỗi và cần báo cho nhà cung cấp.", correct: false, explain: "Sai. Sự khác nhau giữa các lần chạy là đặc điểm của cơ chế lấy mẫu, không phải lỗi." }
    - { text: "Câu trả lời lần sau luôn đúng hơn lần trước.", correct: false, explain: "Sai. Không có lý do để lần sau tốt hơn; mỗi lần là một lần lấy mẫu mới." }
- id: q3
  prompt: "Temperature cao hơn thường dẫn tới điều nào?"
  options:
    - { text: "Model dễ chọn những token ít khả dĩ hơn, nên đầu ra đa dạng hơn nhưng cũng dễ lạc hơn.", correct: true, explain: "Đúng. Temperature càng cao, các lựa chọn càng ngang điểm nhau, đầu ra càng đa dạng; temperature thấp thì bám vào lựa chọn có xác suất cao nhất." }
    - { text: "Model luôn chọn token có xác suất cao nhất, nên câu trả lời giống hệt nhau mỗi lần.", correct: false, explain: "Sai. Đó là hành vi của temperature thấp (gần 0), không phải cao." }
    - { text: "Model trả lời nhanh hơn và chính xác hơn.", correct: false, explain: "Sai. Temperature chỉ điều chỉnh mức ngẫu nhiên khi chọn token; nó không bảo đảm nhanh hơn hay đúng hơn." }
- id: q4
  prompt: "Token là gì?"
  options:
    - { text: "Một mảnh văn bản mà model xử lý: có thể là một từ, một phần của từ, hoặc một ký tự.", correct: true, explain: "Đúng. Ranh giới token do tokenizer của từng model quyết định, nên không thể mặc định một từ là một token." }
    - { text: "Đúng một từ trong câu.", correct: false, explain: "Sai. Từ dài, từ hiếm hoặc từ có dấu tiếng Việt có thể bị cắt thành nhiều mảnh." }
    - { text: "Đúng một ký tự.", correct: false, explain: "Sai. Nhiều token gồm vài ký tự hoặc cả một từ." }
:::
<!-- /BLOCK -->
