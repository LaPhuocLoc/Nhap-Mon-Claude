<!-- BLOCK:fig-tong-ket -->
::: figure diagrams/tong-ket.svg
Bốn đặc tính của model và bốn thói quen tương ứng: dự đoán token tiếp theo nên kiểm chứng tên, con số, trích dẫn; kiến thức không đều nên đưa tài liệu thật vào hoặc bật tìm kiếm khi việc hiếm hoặc mới; bộ nhớ làm việc hữu hạn nên nhắc lại quy tắc hoặc mở chat mới kèm bản bàn giao; khả năng điều hướng bám chữ nên nêu mục tiêu, ranh giới và giao việc tính toán cho công cụ.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-recap -->
| Đặc tính | Câu hỏi nó trả lời | Điều cần nhớ |
| --- | --- | --- |
| Dự đoán token tiếp theo | Câu trả lời đến từ đâu? | Model viết ra chữ nghe hợp lý; trôi chảy không bảo đảm đúng |
| Kiến thức | Model biết gì, biết đến lúc nào? | Không đều theo chủ đề, có mốc dừng dữ liệu; chi tiết hiếm dễ lệch |
| Bộ nhớ làm việc | Model đang nhìn thấy gì? | Cửa sổ ngữ cảnh hữu hạn; chat dài thì cần canh chừng |
| Khả năng điều hướng | Bạn lái được đến đâu? | Model bám chữ chặt, không đọc được ý; mục tiêu và ranh giới là việc của bạn |
<!-- /BLOCK -->

<!-- BLOCK:callout-collide -->
::: callout note Các lỗi thật là chỗ hai đặc tính gặp nhau
Bịa DOI khi hỏi nguồn hiếm là dự đoán token gặp kiến thức. Quên quy tắc trong chat dài là bộ nhớ làm việc gặp điều hướng. Số sai mà chắc nịch là dự đoán token gặp điều hướng. Hùa theo tiền đề sai là xu hướng chiều lòng gặp điều hướng. Trong các lần chạy của khóa này, ở một số tình huống (quên chỉ dẫn, tính sai) lỗi không tái hiện, nhưng ba lần chạy Haiku 5.5 về nguồn học thuật đều có DOI sai. Đó là lý do khóa dạy bạn cân chỉnh niềm tin chứ không dạy bạn nhớ danh sách lỗi.
:::
<!-- /BLOCK -->

<!-- BLOCK:checklist -->
::: callout tip Bốn câu hỏi trước khi giao việc cho AI
1. Việc này nằm ở vùng kiến thức quen thuộc hay hiếm, hoặc mới sau mốc dữ liệu? Nếu hiếm hay mới: đưa tài liệu thật vào hoặc bật tìm kiếm.
2. Phần ngữ cảnh mình đưa vào có gọn trong một cuộc trò chuyện không? Nếu chat đã dài hoặc quy tắc quan trọng nằm xa: nhắc lại hoặc mở chat mới kèm bản bàn giao.
3. Chỉ dẫn của mình đã nêu mục tiêu và ranh giới chưa, hay mới nêu hình thức? Nếu mới nêu hình thức: thêm một câu mục tiêu và một câu “đừng ...”.
4. Nếu kết quả sai thì mất gì? Tên, con số, trích dẫn, điều luật đưa cho người khác: kiểm từng cái; tính toán: dùng công cụ chạy code hoặc bảng tính.

Cả bốn câu cộng lại mất chừng một phút trước mỗi việc quan trọng.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-commit -->
**Thử ngay: lập bản “bốn câu hỏi” của riêng bạn.** Mở một cuộc trò chuyện mới trên claude.ai và dán, thay phần trong ngoặc vuông:

```text
Mình sẽ liệt kê 3 đến 5 việc mình hay nhờ AI: [liệt kê việc của bạn, ví dụ viết email, tóm tắt tài liệu, tra cứu quy định, lập bảng tính].

Mô hình ngôn ngữ có bốn đặc tính: dự đoán token tiếp theo (viết chữ nghe hợp lý), kiến thức (không đều, có mốc dừng), bộ nhớ làm việc (cửa sổ ngữ cảnh hữu hạn), khả năng điều hướng (bám chữ, không đọc được ý).

Với từng việc, hãy cho mình biết: đặc tính nào dễ gây rắc rối nhất, mình nên kiểm tra điều gì trước khi dùng kết quả, và một thói quen cụ thể mình có thể làm trong tuần này. Cuối cùng gộp lại thành một danh sách kiểm tra không quá 5 dòng. Nếu việc nào mình mô tả quá ít để bạn đánh giá, hãy hỏi lại mình thay vì đoán.
```

Đọc kết quả và phản biện: có chỗ nào Claude chỉ gật đầu chiều lòng mà không nêu rủi ro thật không? Rồi chọn một việc và một thay đổi để làm ngay tuần này (ví dụ: nêu mục tiêu trước khi nhờ, kiểm từng DOI, tính bằng bảng tính, mở chat mới khi chat dài) và viết cam kết đó ra giấy hoặc ghi chú. Kết quả của bạn sẽ khác kết quả của người khác; điều quan trọng là bạn chọn đúng thứ hợp với công việc của mình.
<!-- /BLOCK -->

<!-- BLOCK:callout-next -->
::: callout note Bước tiếp theo: khóa 2
Khóa này là khóa đầu tiên của lộ trình 9 khóa và không cần kiến thức nào từ khóa 2. Khóa kế tiếp là **[Khóa 2: Tư duy làm chủ AI khi xây sản phẩm](../../02-tu-duy-lam-chu-ai/lessons/01-gioi-thieu.md)**. Nếu khóa này cho bạn phía máy (bốn đặc tính của model), thì khóa 2 cho bạn phía người: cách quyết định giao việc nào cho AI, mô tả yêu cầu, thẩm định kết quả và chịu trách nhiệm với thứ mình làm ra, dưới tên khung AI Fluency (4D), do Rick Dakan và Joseph Feller phát triển và được Anthropic đưa vào khóa học trên Claude Academy (Delegation, Description, Discernment, Diligence). Khóa 2 dùng bốn đặc tính vừa học làm nền, nên bạn học nối tiếp là hợp lý nhất.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-changing -->
::: callout verify Model sẽ còn đổi, khung này thì bền hơn con số
Dòng Claude 5 hiện gồm Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5; context window đều là 1 triệu token (tra 12/2026). Anthropic nhắc rằng một kỹ thuật đo trên model nào thì nên thử lại trước khi áp sang model khác. Trong khóa này có ví dụ lỗi không tái hiện trong thử nghiệm của bài, và có ví dụ vẫn thấy lỗi (DOI sai). Cách giữ khung bền là tự thử ở rìa công việc của bạn, ghi lại chỗ dự đoán đúng và chỗ lệch, rồi chỉnh thói quen.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn nhờ Claude trích điều luật để đưa vào báo cáo gửi khách hàng. Thói quen nào nên ưu tiên?"
  options:
    - { text: "Đối chiếu từng điều, từng số hiệu với văn bản gốc trước khi dùng.", correct: true, explain: "Đúng. Dự đoán token cho ra chữ nghe hợp lý, và chi tiết hiếm như số điều là chỗ dễ lệch; ở bài trước, tiêu đề của Điều 12 Nghị định 13/2023/NĐ-CP đã bị gán nhầm." }
    - { text: "Thêm vào prompt câu “hãy thật chính xác”.", correct: false, explain: "Prompt chung chung không biến chỗ trống kiến thức thành kiến thức; cần nguồn thật hoặc kiểm chứng." }
    - { text: "Bỏ qua nếu câu trả lời viết rất tự tin.", correct: false, explain: "Giọng tự tin không phải bằng chứng đúng; model viết chắc cả khi sai." }
- id: q2
  prompt: "Bạn làm một dự án trong cùng một chat suốt hai tuần và Claude bắt đầu không theo quy ước đặt ra từ đầu. Cách xử lý hợp lý nhất?"
  options:
    - { text: "Nhờ Claude viết bản bàn giao, mở chat mới và đặt quy ước ngay đầu; quy ước dùng lâu thì đưa vào Project instructions.", correct: true, explain: "Đúng. Đây là thói quen cho đặc tính bộ nhớ làm việc: đặt quy tắc ở nơi bền thay vì mong nó nằm mãi ở đầu chat dài." }
    - { text: "Gõ lại quy ước bằng chữ in hoa.", correct: false, explain: "Nhắc lớn hơn không đổi việc quy ước nằm xa; nhắc lại đúng chỗ hoặc dùng chat mới mới có tác dụng." }
    - { text: "Cho rằng model đã hỏng.", correct: false, explain: "Chat rất dài dễ làm chất lượng giảm; đây là chuyện của ngữ cảnh, không nhất thiết model hỏng." }
- id: q3
  prompt: "Một số ví dụ lỗi của bản cũ không tái hiện được trong thử nghiệm của khóa này. Cách nhìn nào đúng nhất?"
  options:
    - { text: "Cơ chế bên dưới vẫn còn nên khung bốn đặc tính vẫn hữu ích; hãy tự thử ở rìa công việc của bạn để biết ranh giới mới nằm đâu.", correct: true, explain: "Đúng. Ví dụ cụ thể thay đổi theo model; thói quen kiểm chứng theo mức rủi ro vẫn giữ giá trị." }
    - { text: "Lỗi đã hết, không cần kiểm chứng nữa.", correct: false, explain: "Quá xa: ngay trong khóa này, ba lần chạy Haiku 5.5 về nguồn học thuật đều có DOI sai." }
    - { text: "Khung đã lỗi thời nên bỏ.", correct: false, explain: "Một vài ví dụ đổi không làm khung lỗi thời; khung giúp bạn đoán chỗ cần kiểm tra." }
- id: q4
  prompt: "Câu nào đúng về thứ tự học của khóa này và khóa 2?"
  options:
    - { text: "Khóa này đứng trước và không cần khóa 2; khóa 2 là bước tiếp theo, dùng bốn đặc tính ở đây làm nền.", correct: true, explain: "Đúng. Bộ khóa chọn một chiều học, nối tiếp theo lộ trình." }
    - { text: "Phải học xong khóa 2 mới hiểu được khóa này.", correct: false, explain: "Ngược lại: khóa này không đòi kiến thức nào từ khóa 2." }
    - { text: "Khóa 2 thay thế khóa này nên có thể bỏ qua khóa này.", correct: false, explain: "Hai khóa bổ sung cho nhau: một khóa nói về phía máy, một khóa nói về phía người." }
:::
<!-- /BLOCK -->
