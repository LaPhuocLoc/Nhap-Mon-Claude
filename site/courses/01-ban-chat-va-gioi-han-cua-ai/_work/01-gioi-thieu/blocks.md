<!-- BLOCK:callout-khoa-1-9 -->
::: callout note Bạn đang ở đâu trong lộ trình
Đây là khóa 1 trong 9 khóa. Khóa này không cần kiến thức lập trình. Bạn chỉ cần một tài khoản claude.ai để làm các bài "thử ngay"; gói Free dùng được, tính năng có thể khác nhau tùy gói. Từ khóa 4 (Claude Code) bạn mới cần gói trả phí Pro trở lên.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-bon-dac-tinh -->
::: figure diagrams/bon-dac-tinh.svg
Bốn đặc tính cùng quyết định câu trả lời của Claude. Mỗi đặc tính trả lời một câu hỏi và là một dải phổ từ vùng làm tốt đến vùng dễ sai.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-thu-ngay -->
Dán prompt này vào một cuộc trò chuyện mới trên claude.ai:

```
Dữ liệu bạn học được cập nhật đến khoảng thời điểm nào? Khi trả lời mình, bạn có đang tra Internet không? Trả lời trong 3 câu.
```
<!-- /BLOCK -->

<!-- BLOCK:run-thu-ngay -->
Một lần chạy thật (Claude Sonnet 5.5, chạy bằng Claude Code, tắt mọi tool, ngày 13/12/2026). Câu trả lời của bạn trên claude.ai có thể khác, vì claude.ai có thể có tìm kiếm web và vì model sinh văn bản có yếu tố ngẫu nhiên:

```
Dữ liệu huấn luyện của mình được cập nhật đến khoảng tháng 6/2026. Trong cuộc trò chuyện này mình không tra Internet; mình chỉ trả lời dựa trên kiến thức đã học (và ngữ cảnh môi trường bạn cung cấp). Vì vậy, những sự kiện sau thời điểm đó mình có thể không biết hoặc không chính xác.
```
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Đặc tính nào trong bốn đặc tính trả lời câu hỏi 'Model đang nhìn thấy những gì ngay lúc này?'"
  options:
    - { text: "Bộ nhớ làm việc (working memory), tức context window", correct: true, explain: "Đúng. Context window là phần văn bản model đọc được khi sinh câu trả lời." }
    - { text: "Kiến thức (knowledge)", correct: false, explain: "Kiến thức nói về những gì model đã học khi huấn luyện, và nó có mốc cắt dữ liệu; không phải thứ model đang 'nhìn' lúc này." }
    - { text: "Khả năng điều hướng (steerability)", correct: false, explain: "Steerability nói về mức độ bạn lái được model bằng chỉ dẫn, không phải về lượng thông tin model đọc được." }
- id: q2
  prompt: "Vì sao khóa học tập trung vào cách AI hoạt động thay vì các mẹo viết prompt cho một model cụ thể?"
  options:
    - { text: "Vì model đổi liên tục, còn cơ chế nền tảng thì đổi chậm hơn nhiều nên hiểu cơ chế dùng được lâu", correct: true, explain: "Đúng. Mẹo gắn với một model có thể hết tác dụng, còn hiểu cơ chế giúp bạn đoán được khi nào AI dễ sai ở bất kỳ model nào." }
    - { text: "Vì prompt không còn ảnh hưởng gì đến câu trả lời", correct: false, explain: "Sai. Prompt vẫn ảnh hưởng mạnh; chỉ là khóa này dạy nền tảng trước." }
    - { text: "Vì các model Claude đã chính xác tuyệt đối nên không cần mẹo", correct: false, explain: "Sai. Không model nào chính xác tuyệt đối; mục tiêu của khóa là biết khi nào cần kiểm lại." }
- id: q3
  prompt: "Khi bạn hỏi lại đúng cùng một câu trong cuộc trò chuyện mới và nhận câu chữ khác đi, điều này cho thấy gì?"
  options:
    - { text: "Model sinh văn bản có yếu tố ngẫu nhiên nên cùng đầu vào vẫn có thể ra đầu ra khác nhau", correct: true, explain: "Đúng. Đây là hệ quả của cách model sinh từng token, và ngay cả khi đặt temperature bằng 0 qua API kết quả cũng không hoàn toàn xác định." }
    - { text: "Claude đã bị lỗi", correct: false, explain: "Không phải lỗi. Đây là hành vi bình thường của model ngôn ngữ." }
    - { text: "Claude nhớ cuộc trò chuyện trước và cố tình đổi cách trả lời", correct: false, explain: "Không cần giả định này. Cách giải thích đơn giản hơn là yếu tố ngẫu nhiên khi model sinh từng token." }
:::
<!-- /BLOCK -->
