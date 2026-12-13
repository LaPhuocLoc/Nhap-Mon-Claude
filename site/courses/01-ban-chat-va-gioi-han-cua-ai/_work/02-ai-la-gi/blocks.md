<!-- BLOCK:callout-ranh-gioi -->
::: callout note Đường ranh không phải lúc nào cũng sắc nét
Cùng một việc (ví dụ dịch thuật) có thể làm bằng hệ thống phân loại hoặc bằng model tạo sinh. Câu hỏi hữu ích hơn "nó là loại nào?" là: nó đang gán nhãn cho thứ có sẵn, hay đang viết ra thứ mới?
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-mo-hinh-va-san-pham -->
::: figure diagrams/mo-hinh-va-san-pham.svg
Model (bộ não) và sản phẩm (nơi bạn gặp model) là hai thứ khác nhau. Bốn model Claude hiện hành có thể xuất hiện trong ba cửa chính: ứng dụng claude.ai, Claude Code và Claude API.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-hai-model -->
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
<!-- /BLOCK -->

<!-- BLOCK:prompt-thu-ngay -->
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
<!-- /BLOCK -->

<!-- BLOCK:run-phan-loai -->
Một lần chạy thật (Claude Sonnet 5.5, chạy bằng Claude Code, tắt mọi tool, ngày 13/12/2026) với đúng prompt trên. Câu trả lời của bạn có thể khác về chữ, và có thể khác ở mục mơ hồ như dịch thuật:

```
1. Bộ lọc thư rác: AI phân loại, vì gán nhãn thư là rác hay không.
2. Gợi ý video tiếp theo: AI xếp hạng/dự đoán, vì dự đoán video bạn sẽ thích.
3. Chatbot viết email xin nghỉ phép: AI tạo sinh, vì tạo văn bản mới.
4. Tự động gắn thẻ khuôn mặt: AI phân loại, vì nhận diện khuôn mặt thuộc ai.
5. Dịch đoạn văn Anh sang Việt: AI tạo sinh, vì sinh văn bản mới bằng tiếng Việt.
```
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Tính năng nào dưới đây là AI tạo sinh?"
  options:
    - { text: "Chatbot viết giúp bạn một email xin nghỉ phép", correct: true, explain: "Đúng. Nó tạo ra văn bản mới thay vì chỉ gán nhãn cho thứ có sẵn." }
    - { text: "Bộ lọc thư rác quyết định thư nào là rác", correct: false, explain: "Đây là bài toán phân loại: gán nhãn 'rác' hoặc 'không rác' cho thư có sẵn." }
    - { text: "Hệ thống sắp xếp thứ tự các video gợi ý", correct: false, explain: "Đây là xếp hạng và dự đoán trên nội dung có sẵn, không tạo nội dung mới." }
- id: q2
  prompt: "Câu nào mô tả đúng quan hệ giữa model và sản phẩm?"
  options:
    - { text: "Model là bộ não (ví dụ Claude Sonnet 5.5); sản phẩm là nơi bạn dùng model đó (claude.ai, Claude Code, API)", correct: true, explain: "Đúng. Cùng một model có thể có mặt ở nhiều sản phẩm, và một sản phẩm có thể cho bạn đổi model." }
    - { text: "Claude Code và Claude Sonnet 5.5 là hai tên gọi của cùng một thứ", correct: false, explain: "Sai. Claude Code là sản phẩm (công cụ lập trình agentic), Sonnet 5.5 là model chạy bên dưới hoặc được chọn trong đó." }
    - { text: "Mỗi sản phẩm chỉ chạy được đúng một model cố định", correct: false, explain: "Sai. Ví dụ claude.ai có bộ chọn model, và API cho bạn chỉ định model trong từng yêu cầu." }
- id: q3
  prompt: "Vì sao điểm mạnh và điểm yếu của AI tạo sinh thường được nói là 'hai mặt của cùng một cơ chế'?"
  options:
    - { text: "Vì cùng khả năng viết tiếp văn bản trôi chảy vừa giúp nó viết hay, vừa khiến nó có thể viết trôi chảy cả điều sai", correct: true, explain: "Đúng. Đó là lý do bạn cần định vị việc của mình trên dải phổ năng lực - giới hạn thay vì tin hoặc nghi toàn bộ." }
    - { text: "Vì điểm mạnh do con người viết sẵn, còn điểm yếu do lỗi phần mềm", correct: false, explain: "Sai. Cả hai đều xuất phát từ cách model được huấn luyện và cách nó sinh văn bản." }
    - { text: "Vì AI tạo sinh lúc đúng lúc sai một cách hoàn toàn ngẫu nhiên", correct: false, explain: "Sai. Điểm mạnh và yếu phân bố theo những trục có thể đoán trước, đó là nội dung của cả khóa." }
:::
<!-- /BLOCK -->
