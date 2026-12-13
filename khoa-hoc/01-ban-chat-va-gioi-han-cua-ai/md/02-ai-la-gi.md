# AI là gì? Model, sản phẩm và AI tạo sinh

## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ nắm được ba điểm nền tảng để dùng Claude chủ động hơn:

- Phân biệt được AI tạo sinh (tạo ra nội dung mới) với các loại AI phân loại, xếp hạng hoặc dự đoán mà bạn vẫn gặp hằng ngày mà không để ý.
- Phân biệt rõ "model" (bộ não xử lý, ví dụ Claude Sonnet 5.5) với "sản phẩm" (nơi bạn mở ra để dùng model, như `claude.ai`, Claude Code hay Claude API).
- Hiểu một ý tưởng xuyên suốt cả khóa học: điểm mạnh lẫn điểm yếu của AI tạo sinh phần lớn đều bắt nguồn từ cùng một cơ chế hoạt động.

## AI tạo sinh khác gì AI phân loại

Khi nghe hai chữ "AI", nhiều người nghĩ ngay đến một khung chat biết trả lời câu hỏi. Thực ra, "AI" là cái tên rất rộng. Rất nhiều tính năng bạn dùng mỗi ngày đều là AI, nhưng chúng không hề viết ra câu chữ mới:

- **Bộ lọc thư rác** trong hộp thư: nhìn một email đến rồi phân loại xem đó là thư bình thường hay thư rác.
- **Gợi ý video tiếp theo** trên nền tảng xem video: xếp hạng các video có sẵn và dự đoán video nào bạn có khả năng bấm xem nhất.
- **Tự động gắn thẻ khuôn mặt** trong ảnh: nhận diện khuôn mặt có sẵn trong bức ảnh thuộc về ai.

Điểm chung của nhóm này là chúng **phân loại, xếp hạng hoặc dự đoán dựa trên những thứ đã có sẵn**.

**AI tạo sinh (generative AI)** đi theo hướng khác: nó **tạo ra nội dung mới** — có thể là văn bản, hình ảnh, mã nguồn hoặc âm thanh. Trong khóa học này, mình và bạn sẽ tập trung vào **model ngôn ngữ lớn (LLM)**, tức là các model được huấn luyện trên lượng văn bản rất lớn để sinh câu chữ mới, trả lời câu hỏi và tóm tắt thông tin. Cách chúng tạo văn bản là sinh nối tiếp từng mẩu nhỏ gọi là **token** (ở mục sau bạn sẽ thấy hai model tự giải thích token là gì).

Tuy nhiên, đường ranh giữa hai nhóm không phải lúc nào cũng sắc nét. Ví dụ, việc dịch một đoạn văn ngày nay có thể làm bằng model tạo sinh để viết lại câu hoàn chỉnh bằng ngôn ngữ đích.

Vì vậy, khi gặp một tính năng gắn mác AI, bạn đừng cố tìm một đáp án tuyệt đối kiểu "chắc chắn 100% là loại A hay loại B". Thay vào đó, hãy tự hỏi: **nó đang gán nhãn hoặc sắp xếp thứ có sẵn, hay đang viết ra thứ mới?**

> [!NOTE]
> **Đường ranh không phải lúc nào cũng sắc nét**
>
> Cùng một việc (ví dụ dịch thuật) có thể làm bằng hệ thống phân loại hoặc bằng model tạo sinh. Câu hỏi hữu ích hơn "nó là loại nào?" là: nó đang gán nhãn cho thứ có sẵn, hay đang viết ra thứ mới?

## Model và sản phẩm: "Claude" là cái nào?

Trong đời sống hằng ngày, mọi người hay gọi chung tất cả là "Claude". Nhưng thực chất, cái tên này đang chỉ hai thứ khác nhau: **model** và **sản phẩm**.

**Model** là "bộ não" đã được huấn luyện của Anthropic, có tên và phiên bản rõ ràng. Dòng Claude hiện hành gồm bốn model chính, mỗi model có một mã ID riêng để dùng trong API:

- **Fable 5.2** (`claude-fable-5-2`): độ trễ ở mức vừa, dành cho suy luận khó và các công việc agentic dài hơi.
- **Opus 5.5** (`claude-opus-5-5`): độ trễ ở mức vừa, dành cho lập trình agentic dài và các công việc tri thức.
- **Sonnet 5.5** (`claude-sonnet-5-5`): độ trễ nhanh, là tổ hợp tốt nhất giữa tốc độ và trí thông minh.
- **Haiku 5.5** (`claude-haiku-5-5`): nhanh nhất trong bốn model, phù hợp cho các việc khối lượng lớn, cần độ trễ thấp như phân loại, trích xuất hay định tuyến.

Cả bốn model này đều nhận được đầu vào là văn bản lẫn hình ảnh, xuất ra văn bản và có khả năng dùng tool.

**Sản phẩm** là "cánh cửa" nơi bạn gặp và tương tác với model. Hiện có ba cửa chính:

1. **Ứng dụng claude.ai**: Đây là nơi quen thuộc nhất với người mới, dùng được trực tiếp trên web (`claude.ai`), qua ứng dụng Claude Desktop (trên Mac và Windows) hoặc ứng dụng di động (trên iOS và Android). Trên web và desktop, tên model đang dùng nằm ngay dưới ô nhập liệu; trên di động thì nằm trong ô nhập. Bạn có thể bấm vào đó để mở bộ chọn model (danh sách model hiển thị sẽ tùy thuộc vào tài khoản của bạn).
2. **Claude Code**: Đây là công cụ lập trình agentic, có thể đọc cả thư mục mã nguồn (codebase), chỉnh sửa file, chạy lệnh và tích hợp với công cụ phát triển. Claude Code dùng chung một engine ở nhiều bề mặt khác nhau: terminal, IDE, ứng dụng desktop và trình duyệt web (lưu ý là tab Code trong ứng dụng desktop cần gói trả phí nếu bạn đăng nhập bằng tài khoản `claude.ai`).
3. **Claude API (Messages API)**: Đây là cổng dành cho lập trình viên muốn gọi model từ bên trong phần mềm của họ. Thay vì gõ vào khung chat, code của lập trình viên sẽ gửi yêu cầu POST tới Messages API, ghi rõ muốn dùng `model` nào (chẳng hạn `claude-opus-5-5`), giới hạn `max_tokens` và danh sách tin nhắn `messages`, xác thực bằng API key hoặc đăng nhập CLI trên tài khoản Claude Console.

Cách tách bạch dễ nhớ nhất là: **sản phẩm quyết định bạn có tool gì trong tay** (ví dụ Claude Code có tool để đọc codebase, sửa file và chạy lệnh), còn **model quyết định chất lượng "suy nghĩ" nền** đằng sau câu trả lời. Một model có thể xuất hiện ở nhiều sản phẩm khác nhau, và trong cùng một sản phẩm bạn cũng có thể đổi qua lại giữa các model.

Chính vì vậy, mỗi khi nghe ai đó nói "Claude làm sai rồi", câu hỏi đầu tiên bạn nên đặt ra là: **dùng model nào, trong sản phẩm nào, và với chỉ dẫn gì?**

![Model (bộ não) và sản phẩm (nơi bạn gặp model) là hai thứ khác nhau. Bốn model Claude hiện hành có thể xuất hiện trong ba cửa chính: ứng dụng claude.ai, Claude Code và Claude API.](diagrams/mo-hinh-va-san-pham.svg)

## Nhìn tận mắt: cùng prompt, hai model

Để bạn thấy rõ "model" là một biến số có thể thay đổi được, mình đã chạy thử đúng một prompt trong cùng một sản phẩm là Claude Code (tắt toàn bộ tool), chỉ đổi từ model **Sonnet 5.5** sang **Haiku 5.5**, mỗi model chạy đúng một lần.

Prompt mình dùng là:

> Giải thích 'token' trong AI cho người mới, tối đa 3 câu.

Mình chọn giới hạn "tối đa 3 câu" để bạn kiểm tra dễ dàng bằng mắt thường, thay vì giới hạn theo số từ. Dưới đây là câu trả lời nguyên văn của từng model:

**Với `claude-sonnet-5-5`:**

> **Token** là đơn vị nhỏ nhất mà mô hình AI chia văn bản ra để xử lý — có thể là một từ, một phần của từ, hoặc một ký tự (ví dụ "xin chào" có thể được tách thành vài token). AI đọc, hiểu và tạo ra câu trả lời bằng cách xử lý từng token một, giống như ghép từng mảnh Lego. Số token cũng quyết định giới hạn độ dài hội thoại và chi phí khi dùng dịch vụ AI.

**Với `claude-haiku-5-5`:**

> **Token** là đơn vị nhỏ nhất mà AI dùng để đọc và xử lý văn bản, thường là một từ, một phần của từ hoặc một dấu câu. Ví dụ, câu "Tôi yêu AI" có thể được tách thành khoảng 4 token. AI tính độ dài đầu vào, đầu ra và chi phí sử dụng dựa trên số lượng token.

Nhìn bằng mắt, bạn có thể thấy cả hai câu trả lời đều gói gọn trong 3 câu và truyền đạt cùng một ý chính: token là đơn vị nhỏ nhất để AI xử lý văn bản, liên quan đến độ dài và chi phí. Nhưng cách diễn đạt lại khác nhau: Sonnet 5.5 mượn hình ảnh ghép từng mảnh Lego và nhắc thêm về giới hạn độ dài hội thoại; còn Haiku 5.5 lại đưa ví dụ câu "Tôi yêu AI" (con số "khoảng 4 token" ở đây là ước lượng minh họa của chính model trong câu trả lời, không phải phép đo cố định).

Điều rút ra từ thử nghiệm nhỏ này không phải là model nào "tốt hơn" hay "kém hơn" — chỉ qua một lần chạy, mình không thể và cũng không nên kết luận như vậy. Điều quan trọng bạn cần nhớ là: **model là một biến số bạn tự chọn được**. Bạn có thể chọn Haiku khi muốn phản hồi nhanh hơn và rẻ hơn cho các tác vụ khối lượng lớn, hoặc chọn Sonnet khi muốn cân bằng giữa tốc độ và trí thông minh.

Một lần chạy thật, cùng prompt, cùng sản phẩm (Claude Code, tắt mọi tool, ngày 13/12/2026), chỉ đổi model. Prompt:

```
Giải thích 'token' trong AI cho người mới, tối đa 3 câu.
```

Claude Sonnet 5.5 (`claude-sonnet-5-5`) trả lời:

```
**Token** là đơn vị nhỏ nhất mà mô hình AI chia văn bản ra để xử lý — có thể là một từ, một phần của từ, hoặc một ký tự (ví dụ "xin chào" có thể được tách thành vài token). AI đọc, hiểu và tạo ra câu trả lời bằng cách xử lý từng token một, giống như ghép từng mảnh Lego. Số token cũng quyết định giới hạn độ dài hội thoại và chi phí khi dùng dịch vụ AI.
```

Claude Haiku 5.5 (`claude-haiku-5-5`) trả lời:

```
**Token** là đơn vị nhỏ nhất mà AI dùng để đọc và xử lý văn bản, thường là một từ, một phần của từ hoặc một dấu câu. Ví dụ, câu "Tôi yêu AI" có thể được tách thành khoảng 4 token. AI tính độ dài đầu vào, đầu ra và chi phí sử dụng dựa trên số lượng token.
```

Đây là một lần chạy cho mỗi model: hai đoạn có cùng ý chính nhưng diễn đạt khác (Sonnet dùng hình ảnh ghép Lego, Haiku đưa một ví dụ câu ngắn). Cả hai đều đúng ba câu. Chỉ từ một lần chạy, bạn không thể kết luận model nào tốt hơn.

## Một cơ chế, hai mặt: năng lực và giới hạn

Tại sao cùng một AI có lúc giúp bạn tóm tắt tài liệu rất mượt, nhưng có lúc lại bịa ra một chi tiết nghe rất xuôi tai? Câu trả lời nằm ở cách nó được tạo ra.

Trước hết, một LLM trải qua giai đoạn học dự đoán từ tiếp theo dựa trên các đoạn văn bản đứng trước, trên một kho văn bản lớn không gán nhãn. Tuy nhiên, một model chỉ dừng ở bước này thì chưa tự nhiên giỏi việc trả lời câu hỏi hay làm theo chỉ dẫn. Vì vậy, Anthropic tiếp tục tinh chỉnh nó (qua các bước như fine-tuning và RLHF) để trở thành một trợ lý biết đối thoại và hỗ trợ bạn. Ở bài sau, mình sẽ kể kỹ hơn về quá trình này.

Chính cơ chế nền tảng đó tạo ra hai mặt đi liền nhau:

- **Điểm mạnh**: AI viết rất trôi chảy, tóm tắt gọn gàng, và dễ dàng đổi giọng văn theo yêu cầu vì nó đã học rất sâu các mẫu ngôn ngữ tự nhiên.
- **Điểm yếu**: Vì mục tiêu gốc là viết ra phần tiếp theo hợp lý về mặt ngôn ngữ, nó có thể viết trôi chảy cả những điều sai sự thật — hiện tượng này gọi là *ảo giác (hallucination)*, hay nói nôm na là "bịa".

Chúng ta không cần coi AI "thông minh như con người", cũng không nên xem nhẹ nó như "một cái máy đoán chữ vô tri". Hãy nhìn nó một cách trung tính như một công cụ có quy luật hoạt động riêng. Xuyên suốt khóa học này, mình và bạn sẽ dùng **bốn đặc tính** làm bốn "trục" định vị: **dự đoán token**, **kiến thức**, **bộ nhớ làm việc**, và **điều hướng**. Nhờ bốn trục này, bạn sẽ biết việc mình định làm đang nằm ở vùng AI làm tốt hay vùng dễ sai.

Trước khi giao một việc quan trọng cho AI, bạn hãy tập thói quen giữ **"niềm tin có cân chỉnh"** bằng cách tự hỏi ba câu:

1. Việc này nằm ở đâu trên dải phổ năng lực của AI?
2. Nó có nằm sát vùng hạn chế nào của model không?
3. Nếu AI làm sai trong việc này, cái giá mình phải trả là gì?

## Thử ngay: phân loại năm tính năng AI bạn dùng

Bây giờ đến lượt bạn tự kiểm tra lại những tính năng AI quanh mình. Hãy lấy giấy hoặc mở một ghi chú, làm theo 4 bước ngắn sau:

1. **Tự liệt kê và tự đoán**: Ghi ra 5 tính năng có AI mà bạn đã dùng trong tuần này. Tự đoán trước xem mỗi tính năng thuộc nhóm **AI tạo sinh** hay **AI phân loại/xếp hạng/dự đoán**.
2. **Nhờ Claude kiểm tra**: Mở `claude.ai` và dán danh sách của bạn vào kèm yêu cầu phân loại. Nếu chưa kịp nghĩ ra đủ 5 tính năng, bạn có thể dùng thử prompt mẫu dưới đây:

```text
Với mỗi tính năng dưới đây, cho mình biết nó là AI tạo sinh (tạo nội dung mới) hay AI phân loại/xếp hạng/dự đoán. Mỗi tính năng trả lời đúng một dòng, dạng: tên tính năng: loại, vì sao (tối đa 12 từ).
1. Bộ lọc thư rác trong hộp thư
2. Gợi ý video tiếp theo trên nền tảng xem video
3. Chatbot viết giúp mình email xin nghỉ phép
4. Tự động gắn thẻ khuôn mặt trong ảnh
5. Dịch một đoạn văn từ tiếng Anh sang tiếng Việt
```

3. **Đối chiếu với một lượt chạy thật**: Dưới đây là câu trả lời nguyên văn mình đã chạy thử bằng `claude-sonnet-5-5` cho chính 5 mục mẫu ở trên để bạn so sánh:

```text
1. Bộ lọc thư rác: AI phân loại, vì gán nhãn thư là rác hay không.
2. Gợi ý video tiếp theo: AI xếp hạng/dự đoán, vì dự đoán video bạn sẽ thích.
3. Chatbot viết email xin nghỉ phép: AI tạo sinh, vì tạo văn bản mới.
4. Tự động gắn thẻ khuôn mặt: AI phân loại, vì nhận diện khuôn mặt thuộc ai.
5. Dịch đoạn văn Anh sang Việt: AI tạo sinh, vì sinh văn bản mới bằng tiếng Việt.
```

Hãy quan sát lại danh sách của bạn: có mục nào bạn đoán khác với Claude không? Có mục nào khiến bạn thấy lưỡng lự (ví dụ như mục dịch thuật — nơi đường ranh không hề sắc nét)? Và trong 5 mục đó, mục nào dễ gặp kiểu lỗi như viết trôi chảy nhưng sai sự thật mà khóa học này sẽ giúp bạn nhận diện?

4. **Chọn một việc cho riêng bạn**: Trước khi sang bài tiếp theo, bạn hãy ghi lại **một việc cụ thể mà bạn dự định giao cho Claude trong thời gian tới**. Ở các bài sau, mình và bạn sẽ quay lại chính công việc này để áp dụng từng bước.

Dán prompt này vào claude.ai. Bạn có thể thay năm mục mẫu bằng năm tính năng AI bạn thật sự đã dùng tuần này:

```
Với mỗi tính năng dưới đây, cho mình biết nó là AI tạo sinh (tạo nội dung mới) hay AI phân loại/xếp hạng/dự đoán. Mỗi tính năng trả lời đúng một dòng, dạng: tên tính năng: loại, vì sao (tối đa 12 từ).
1. Bộ lọc thư rác trong hộp thư
2. Gợi ý video tiếp theo trên nền tảng xem video
3. Chatbot viết giúp mình email xin nghỉ phép
4. Tự động gắn thẻ khuôn mặt trong ảnh
5. Dịch một đoạn văn từ tiếng Anh sang tiếng Việt
```

Trước khi gửi, tự ghi đáp án của bạn ra giấy. Sau khi nhận câu trả lời, hỏi tiếp: "Trong năm tính năng này, cái nào dễ gặp kiểu lỗi bịa thông tin nhất? Trả lời trong 2 câu."

Một lần chạy thật (Claude Sonnet 5.5, chạy bằng Claude Code, tắt mọi tool, ngày 13/12/2026) với đúng prompt trên. Câu trả lời của bạn có thể khác về chữ, và có thể khác ở mục mơ hồ như dịch thuật:

```
1. Bộ lọc thư rác: AI phân loại, vì gán nhãn thư là rác hay không.
2. Gợi ý video tiếp theo: AI xếp hạng/dự đoán, vì dự đoán video bạn sẽ thích.
3. Chatbot viết email xin nghỉ phép: AI tạo sinh, vì tạo văn bản mới.
4. Tự động gắn thẻ khuôn mặt: AI phân loại, vì nhận diện khuôn mặt thuộc ai.
5. Dịch đoạn văn Anh sang Việt: AI tạo sinh, vì sinh văn bản mới bằng tiếng Việt.
```

## Kiểm tra nhanh

Trước khi khép lại bài học này, bạn thử làm nhanh vài câu kiểm tra bên dưới để rà lại những điểm quan trọng vừa xem nhé.

1. Tính năng nào dưới đây là AI tạo sinh?
   - Chatbot viết giúp bạn một email xin nghỉ phép
   - Bộ lọc thư rác quyết định thư nào là rác
   - Hệ thống sắp xếp thứ tự các video gợi ý

   <details><summary>Đáp án</summary>

   Đáp án đúng: Chatbot viết giúp bạn một email xin nghỉ phép

   - Chatbot viết giúp bạn một email xin nghỉ phép
     - **Đúng.** Nó tạo ra văn bản mới thay vì chỉ gán nhãn cho thứ có sẵn.
   - Bộ lọc thư rác quyết định thư nào là rác
     - **Sai.** Đây là bài toán phân loại: gán nhãn 'rác' hoặc 'không rác' cho thư có sẵn.
   - Hệ thống sắp xếp thứ tự các video gợi ý
     - **Sai.** Đây là xếp hạng và dự đoán trên nội dung có sẵn, không tạo nội dung mới.

   </details>

2. Câu nào mô tả đúng quan hệ giữa model và sản phẩm?
   - Model là bộ não (ví dụ Claude Sonnet 5.5); sản phẩm là nơi bạn dùng model đó (claude.ai, Claude Code, API)
   - Claude Code và Claude Sonnet 5.5 là hai tên gọi của cùng một thứ
   - Mỗi sản phẩm chỉ chạy được đúng một model cố định

   <details><summary>Đáp án</summary>

   Đáp án đúng: Model là bộ não (ví dụ Claude Sonnet 5.5); sản phẩm là nơi bạn dùng model đó (claude.ai, Claude Code, API)

   - Model là bộ não (ví dụ Claude Sonnet 5.5); sản phẩm là nơi bạn dùng model đó (claude.ai, Claude Code, API)
     - **Đúng.** Cùng một model có thể có mặt ở nhiều sản phẩm, và một sản phẩm có thể cho bạn đổi model.
   - Claude Code và Claude Sonnet 5.5 là hai tên gọi của cùng một thứ
     - **Sai.** Claude Code là sản phẩm (công cụ lập trình agentic), Sonnet 5.5 là model chạy bên dưới hoặc được chọn trong đó.
   - Mỗi sản phẩm chỉ chạy được đúng một model cố định
     - **Sai.** Ví dụ claude.ai có bộ chọn model, và API cho bạn chỉ định model trong từng yêu cầu.

   </details>

3. Vì sao điểm mạnh và điểm yếu của AI tạo sinh thường được nói là 'hai mặt của cùng một cơ chế'?
   - Vì cùng khả năng viết tiếp văn bản trôi chảy vừa giúp nó viết hay, vừa khiến nó có thể viết trôi chảy cả điều sai
   - Vì điểm mạnh do con người viết sẵn, còn điểm yếu do lỗi phần mềm
   - Vì AI tạo sinh lúc đúng lúc sai một cách hoàn toàn ngẫu nhiên

   <details><summary>Đáp án</summary>

   Đáp án đúng: Vì cùng khả năng viết tiếp văn bản trôi chảy vừa giúp nó viết hay, vừa khiến nó có thể viết trôi chảy cả điều sai

   - Vì cùng khả năng viết tiếp văn bản trôi chảy vừa giúp nó viết hay, vừa khiến nó có thể viết trôi chảy cả điều sai
     - **Đúng.** Đó là lý do bạn cần định vị việc của mình trên dải phổ năng lực - giới hạn thay vì tin hoặc nghi toàn bộ.
   - Vì điểm mạnh do con người viết sẵn, còn điểm yếu do lỗi phần mềm
     - **Sai.** Cả hai đều xuất phát từ cách model được huấn luyện và cách nó sinh văn bản.
   - Vì AI tạo sinh lúc đúng lúc sai một cách hoàn toàn ngẫu nhiên
     - **Sai.** Điểm mạnh và yếu phân bố theo những trục có thể đoán trước, đó là nội dung của cả khóa.

   </details>
