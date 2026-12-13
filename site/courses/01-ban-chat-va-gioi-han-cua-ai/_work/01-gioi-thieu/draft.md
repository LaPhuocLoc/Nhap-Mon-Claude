## Học xong bài này bạn làm được gì

Chào bạn, mừng bạn đến với bài mở đầu của khóa học về Claude. Nếu bạn chưa từng viết một dòng code nào, yên tâm nhé: khóa này không yêu cầu biết lập trình.

Điều khóa học này muốn trao cho bạn là cái nhìn thực tế: **AI hoạt động ra sao, nên mạnh ở đâu và yếu ở đâu**. Mình sẽ không dạy bạn mấy mẹo viết prompt để "ép" một model cụ thể phải nghe lời, vì những mẹo đó rất nhanh lỗi thời.

Đây là **khóa 1 trong lộ trình 9 khóa**. Khóa kế tiếp (khóa 2) có tên là *"Tư duy làm chủ AI khi xây sản phẩm"*, nhưng bạn không cần học trước khóa 2 mới hiểu được bài này.

Để học và thực hành ngay, bạn chỉ cần:
- Một tài khoản **claude.ai** (gói Free là đủ, dù các tính năng có khác nhau đôi chút tùy gói).
- Khoảng **10 phút** đọc và thử trực tiếp trên claude.ai.

Lưu ý nhỏ về tài khoản: từ khóa 1 đến khóa 3, bạn chỉ cần tài khoản claude.ai thông thường. Từ khóa 4 (làm việc với Claude Code) mới cần gói trả phí Pro trở lên.

Học xong bài hôm nay, bạn sẽ gọi tên được **bốn đặc tính** của một model ngôn ngữ và biết rõ mỗi đặc tính giúp trả lời câu hỏi nào trước khi giao việc cho AI.

{{BLOCK:callout-khoa-1-9}}

## Một cơ chế, bốn đặc tính

Nhiều người mới dùng AI thường thấy khó hiểu: sao lúc thì nó viết hay và thông minh bất ngờ, lúc lại bịa ra câu trả lời sai rành rành mà giọng vẫn tỉnh bơ?

Thực ra, phần lớn điểm mạnh và điểm yếu của AI tạo sinh đều mọc ra từ **cùng một cơ chế gốc**, nên bạn hoàn toàn có thể đoán trước được. Claude vốn không phải một model thô, mà đã được tinh chỉnh (fine-tune) để trở thành trợ lý hữu ích; tuy vậy, ở bước huấn luyện nền tảng ban đầu, nó được luyện trên kho văn bản khổng lồ để làm một việc cốt lõi: **dự đoán từ tiếp theo** dựa trên phần văn bản đứng trước. Chính vì được rèn để viết tiếp sao cho hợp mạch, nó viết cực kỳ trôi chảy — và cũng chính vì ưu tiên sự trôi chảy đó, nó có thể viết mượt mà cả những thông tin sai.

Để dễ hình dung và dễ áp dụng khi dùng Claude hằng ngày, khóa học này chia cơ chế đó thành **bốn đặc tính**. Đây là khung khái niệm của riêng khóa học (không phải thuật ngữ chuẩn của ngành), mỗi đặc tính gắn với một câu hỏi thực tế:

- **Dự đoán token tiếp theo (next-token prediction)** — *Câu trả lời này đến từ đâu?*  
  Khi sinh chữ, model đoán từng mẩu văn bản nhỏ nối tiếp nhau, gọi là **token**. Một token là đơn vị nhỏ nhất mà model xử lý: nó có thể là một từ trọn vẹn, một phần của từ, một ký tự hoặc dấu câu (số ký tự trong mỗi token còn tùy vào từng model và từng ngôn ngữ).
- **Kiến thức (knowledge)** — *Model biết gì, và biết đến lúc nào?*  
  Những gì model "thuộc" từ quá trình huấn luyện đều dừng lại ở một mốc cắt dữ liệu nhất định (cutoff). Chuyện xảy ra sau mốc này không nằm trong trí nhớ gốc của nó.
- **Bộ nhớ làm việc (working memory)** — *Model đang "nhìn thấy" gì ngay lúc này?*  
  Đó chính là **context window**: phần văn bản mà model có thể nhìn lại và tham chiếu trong lúc tạo câu trả lời cho bạn. Nó khác hoàn toàn với kho dữ liệu huấn luyện khổng lồ trước kia — giống như trang giấy đặt ngay trên bàn làm việc vậy.
- **Khả năng điều hướng (steerability)** — *Bạn lái được model đi đúng ý đến mức nào bằng chỉ dẫn?*  
  Cách bạn đặt yêu cầu, nêu bối cảnh hay đặt quy tắc sẽ kéo câu trả lời đi theo hướng bạn muốn, trong một giới hạn nhất định.

Một điểm rất quan trọng: mỗi đặc tính không phải câu chuyện trắng đen "làm được" hay "không làm được", mà là một **dải phổ** trải dài từ vùng làm tốt sang vùng dễ sai. Các bài sau chúng ta sẽ mổ xẻ từng đặc tính một; bài này chỉ mở ra tấm bản đồ để bạn nhìn thấy toàn cảnh trước.

{{BLOCK:fig-bon-dac-tinh}}

## Vì sao học bản chất mà không học mẹo

Thế giới AI thay đổi nhanh hơn bất kỳ mẹo vặt nào. Chỉ riêng dòng Claude 5 hiện hành đã có bốn model khác nhau là **Fable 5.2**, **Opus 5.5**, **Sonnet 5.5** và **Haiku 5.5**. Một câu thần chú hay mẹo viết prompt từng hiệu quả ở model này hoàn toàn có thể mất tác dụng ở phiên bản kế tiếp. Ngược lại, cơ chế vận hành cốt lõi của model ngôn ngữ đổi chậm hơn rất nhiều. Hiểu bản chất giúp bạn dùng bền qua nhiều đời model.

Mục tiêu của khóa học này là giúp bạn xây dựng **"niềm tin có cân chỉnh"**: không tin mù quáng mọi chữ AI viết ra, nhưng cũng không cực đoan bác bỏ hết mọi thứ nó làm. Trước khi giao một việc cho Claude, bạn chỉ cần tự hỏi hai câu ngắn gọn: *Việc này đang nằm ở đâu trên bốn dải phổ?* và *Nếu AI làm sai ở đây, mình mất gì?*

Mình không hứa là học xong bạn sẽ hết bị AI nói sai — vì bản thân cơ chế của nó không cho phép điều đó. Điều mình dám hứa là học xong, bạn sẽ **biết chính xác khi nào cần kiểm tra lại**.

Cũng vì giao diện thay đổi liên tục, trong khóa này mình sẽ tránh chỉ từng nút bấm hay menu chi tiết trên `claude.ai`. Bạn chỉ cần biết Claude hiện dùng được qua trình duyệt web (`claude.ai`), ứng dụng trên máy tính (Mac, Windows) và ứng dụng di động (iOS, Android).

## Thử ngay: hỏi Claude về chính nó

Đọc lý thuyết xong, bạn hãy thử ngay một bài thực hành nhỏ trên `claude.ai`. Hãy mở một cuộc trò chuyện mới, dán câu hỏi mẫu chạm vào cả đặc tính **kiến thức** lẫn **dự đoán token** dưới đây và gửi đi:

> Dữ liệu bạn học được cập nhật đến khoảng thời điểm nào? Khi trả lời mình, bạn có đang tra Internet không? Trả lời trong 3 câu.

Để bạn dễ đối chiếu, đây là kết quả chạy thật khi hỏi cùng câu trên bằng công cụ dòng lệnh Claude Code (dùng model Sonnet 5.5) với chế độ **tắt toàn bộ tool**, tức là không có tìm kiếm web:

> Dữ liệu huấn luyện của mình được cập nhật đến khoảng tháng 6/2026. Trong cuộc trò chuyện này mình không tra Internet; mình chỉ trả lời dựa trên kiến thức đã học (và ngữ cảnh môi trường bạn cung cấp). Vì vậy, những sự kiện sau thời điểm đó mình có thể không biết hoặc không chính xác.

Rất có thể câu trả lời bạn nhận được trên `claude.ai` sẽ khác với đoạn trên, vì trên `claude.ai` gói Free cũng đã có sẵn khả năng tìm kiếm web, nên cách Claude phản hồi về việc tra Internet có thể khác đi. Chính sự khác biệt đó là thứ đáng để bạn quan sát!

Khi đọc câu trả lời của Claude, bạn hãy để ý ba điểm sau:
1. Model có nêu **mốc cutoff** dữ liệu của mình hay không (với dòng Claude 5 hiện tại là khoảng tháng 6/2026).
2. Model nói rõ nó **có hay không** đang tra Internet để trả lời bạn.
3. Model tự nhắc rằng với những sự kiện sau mốc đó, nó **có thể không biết hoặc trả lời không chính xác**.

Sau đó, bạn thử mở thêm **một cuộc trò chuyện mới tinh** và dán lại y nguyên câu hỏi vừa rồi. Bạn sẽ thấy ý chính vẫn gần giống nhau, nhưng câu chữ lại khác đi ít nhiều. Đó chính là dấu vết của việc sinh văn bản **có yếu tố ngẫu nhiên (sampling)** — lý do vì sao cùng một câu hỏi lại hiếm khi cho ra hai câu trả lời giống hệt từng chữ. Phần này mình sẽ giải thích cặn kẽ ở bài sau.

{{BLOCK:prompt-thu-ngay}}
{{BLOCK:run-thu-ngay}}

## Lộ trình và bước tiếp theo

Toàn bộ khóa 1 sẽ đi theo một mạch rõ ràng: đầu tiên mình làm rõ **AI là gì**, tiếp theo tìm hiểu **tính cách của AI hình thành thế nào**, rồi lần lượt đi sâu vào **từng đặc tính trong bốn đặc tính** bạn vừa làm quen.

Ở bài kế tiếp — **"AI là gì"** — chúng ta sẽ phân biệt rõ hai khái niệm hay bị đánh đồng: AI tạo sinh khác gì với AI phân loại truyền thống, và "model" khác gì với "sản phẩm" mà bạn đang bấm dùng hằng ngày.

Trước khi chuyển sang kiểm tra nhanh, cùng ôn lại bốn đặc tính và bốn câu hỏi đi kèm nhé:
- **Dự đoán token tiếp theo**: Câu trả lời đến từ đâu?
- **Kiến thức**: Model biết gì, biết đến lúc nào?
- **Bộ nhớ làm việc**: Model đang "nhìn thấy" gì lúc này?
- **Khả năng điều hướng**: Bạn lái được model đến mức nào bằng chỉ dẫn?

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
