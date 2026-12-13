<!-- BLOCK:note-thuat-ngu -->
::: callout note Vì sao dùng tên tiếng Anh, kèm nghĩa tiếng Việt
Khung gốc dùng bốn từ tiếng Anh, và khóa này cũng dùng chính các từ đó làm tên chính để bạn đọc được tài liệu gốc mà không phải nối lại: Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm). Phần tiếng Việt trong ngoặc là cách dịch nghĩa của khóa, không phải tên chính thức của Anthropic; từ lần sau, khóa chỉ dùng tên tiếng Anh. Khung 4D do Rick Dakan và Joseph Feller xây dựng, tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0. Phần nội dung phóng tác khung 4D trong khóa này (bản tiếng Việt, ví dụ, bài tập) cũng được chia sẻ theo CC BY-NC-SA 4.0.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-khung-4d -->
::: figure diagrams/khung-4d.svg
Khung 4D trong khóa này: Delegation, Description và Discernment nối thành một vòng lặp. Khi kết quả chưa đạt, bạn quay lại sửa phần mô tả; khi nhận ra việc không hợp để giao, bạn đổi cách giao hoặc tự làm. Diligence bao quanh cả ba: bạn đứng tên kết quả cuối. Bản gốc mô tả bốn năng lực liên kết với nhau; cách xếp thành vòng như hình là cách vẽ của khóa.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-4d -->
| Chữ D | Câu hỏi nó trả lời | Ba kỹ năng con (theo khung gốc) | Với Pocket Ledger |
| --- | --- | --- | --- |
| Delegation (giao việc) | Việc nào giao cho AI, việc nào mình giữ, và giao theo kiểu nào? | Hiểu bài toán (problem awareness); hiểu công cụ AI đang dùng (platform awareness); chia việc cho người và AI (task delegation) | Bạn giữ quyết định tính năng nào vào bản đầu; nhờ Claude nháp phương án và danh sách câu hỏi |
| Description (mô tả) | Mình đã nói đủ rõ cái cần làm, cách làm và cách AI nên cư xử chưa? | Mô tả sản phẩm cần có (product); mô tả quy trình làm (process); mô tả cách AI nên cư xử trong lúc làm (performance) | Bản brief của app: tính năng, ca biên, thế nào là xong |
| Discernment (thẩm định) | Kết quả, và cách AI làm ra nó, có đáng tin chưa? | Đánh giá kết quả đầu ra; đánh giá quá trình AI làm; đánh giá hành vi của AI | Tự tính tay vài ví dụ ngân sách rồi đối chiếu với kết quả của Claude |
| Diligence (chịu trách nhiệm) | Mình có dám đứng tên kết quả này không, và đã nói rõ AI tham gia đến đâu chưa? | Cẩn trọng khi tạo ra (creation); minh bạch về vai trò của AI (transparency); cẩn trọng khi đưa ra cho người khác dùng (deployment) | Bạn là người chịu trách nhiệm cho tiền của người dùng hiển thị đúng hay sai |
<!-- /BLOCK -->

<!-- BLOCK:table-vi-du-4d -->
| Bước | Ai làm gì với việc "thêm ngân sách tháng cho Pocket Ledger" |
| --- | --- |
| Delegation | Bạn quyết quy tắc: ngân sách theo tháng tổng hay theo danh mục, bao nhiêu phần trăm thì cảnh báo. Giao cho Claude việc nháp các phương án và liệt kê ca biên. |
| Description | Bạn viết rõ: "tháng" tính từ ngày nào, "sắp hết" là bao nhiêu phần trăm, vượt ngân sách thì app làm gì, ví dụ cụ thể có số. |
| Discernment | Bạn tự tính tay vài trường hợp (ví dụ ngân sách 5.000.000 đ, đã chi 4.000.000 đ) rồi so với kết quả; hỏi Claude đã giả định điều gì. |
| Diligence | Bạn đứng tên bản mô tả cuối, ghi rõ phần nào do Claude nháp, và chỉ đưa ra khi đã kiểm tra những ca có tiền. |
<!-- /BLOCK -->

<!-- BLOCK:predict-reveal-chi-so -->
::: widget predict-reveal
Câu hỏi dự đoán về hành vi phổ biến nhất và hiếm nhất trong 9.830 cuộc trò chuyện Claude.ai mà Anthropic phân tích, kèm đáp án và lời giải thích.
{"question": "Anthropic phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai (tuần 20 đến 26/1/2026) và đếm 11 hành vi quan sát được. Theo bạn, hành vi nào phổ biến nhất và hành vi nào hiếm nhất?", "choices": ["Phổ biến nhất: nêu định dạng và cấu trúc cần có. Hiếm nhất: nêu giọng điệu và văn phong.", "Phổ biến nhất: lặp lại và tinh chỉnh câu trả lời. Hiếm nhất: kiểm chứng các sự kiện và nhận định quan trọng.", "Phổ biến nhất: kiểm chứng sự kiện quan trọng. Hiếm nhất: lặp lại và tinh chỉnh câu trả lời.", "Phổ biến nhất: nêu đối tượng người đọc. Hiếm nhất: hỏi Claude về cách tiếp cận trước khi làm."], "answerIndex": 1, "explain": "Lặp lại và tinh chỉnh xuất hiện trong 85,7% cuộc trò chuyện, còn kiểm chứng sự kiện và nhận định quan trọng chỉ 8,7%. Một số con số khác trong cùng báo cáo: làm rõ mục tiêu trước khi nhờ giúp 51,1%, đưa ví dụ về kết quả tốt 41,1%, chất vấn khi lập luận của AI không thuyết phục 15,8%. Nhắc giới hạn: mẫu chỉ một tuần, chỉ Claude.ai, nghiêng về người dùng sớm, và mới quan sát được 11 trên 24 hành vi trong khung; số liệu này mô tả một nhóm người dùng chứ không chứng minh nguyên nhân."}
:::
<!-- /BLOCK -->

<!-- BLOCK:note-gioi-han-mau -->
::: callout verify Đọc con số cho đúng
Trong cùng báo cáo, ở những cuộc trò chuyện tạo ra sản phẩm cụ thể (code, tài liệu, công cụ; 12,3% số cuộc), người dùng làm rõ mục tiêu nhiều hơn 14,7 điểm phần trăm, nhưng nhận ra Claude thiếu ngữ cảnh ít hơn 5,2 điểm, kiểm chứng sự kiện ít hơn 3,7 điểm và chất vấn lập luận ít hơn 3,1 điểm. Các tác giả đoán rằng sản phẩm trông bóng bẩy khiến người ta tưởng đã xong, hoặc người ta kiểm tra bên ngoài khung chat. Đây là quan sát tương quan, trên một nhóm có thể nghiêng về người dùng sớm. Dùng nó để nhắc mình kiểm lại, không phải để kết luận về mọi người.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-4d -->
Điền bốn dòng cho một việc có thật (bỏ dòng nào bạn chưa làm thì ghi "chưa làm"), rồi dán nguyên cả khối vào claude.ai:

```text
Mình đã nhờ AI giúp việc này: [tên việc, một câu].

Cách mình đã làm theo từng chữ D:
1. Delegation: [mình đã quyết giao gì cho AI, giữ gì cho mình, vì sao]
2. Description: [mình đã nói gì với AI: mục tiêu, cách làm, cách mình muốn AI cư xử]
3. Discernment: [mình đã kiểm kết quả bằng cách nào]
4. Diligence: [mình đã làm gì để đứng tên kết quả, có nói với ai là có dùng AI không]

Hãy nhận xét thẳng: chữ D nào mình làm yếu nhất, bằng chứng nằm ở đâu trong những gì mình viết. Sau đó hỏi lại mình đúng 3 câu để làm rõ trước khi khuyên.
```
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn nhờ Claude viết phần cảnh báo ngân sách và nhận về một đoạn mô tả nhìn rất chỉn chu. Bạn sao chép dùng luôn mà chưa kiểm lại. Theo 4D, bạn đã bỏ qua chữ D nào?"
  options:
    - { text: "Discernment (thẩm định): bạn chưa đánh giá kết quả và cách Claude làm ra nó trước khi dùng.", correct: true, explain: "Đây cũng là bước ít xuất hiện nhất trong dữ liệu của Anthropic: kiểm chứng sự kiện quan trọng chỉ có ở 8,7% cuộc trò chuyện được phân tích." }
    - { text: "Description (mô tả): vì Claude luôn cần prompt dài hơn.", correct: false, explain: "Vấn đề ở đây không phải độ dài prompt mà là việc dùng kết quả mà chưa đánh giá." }
    - { text: "Delegation (giao việc): vì không nên nhờ AI viết mô tả.", correct: false, explain: "Nhờ AI nháp là việc giao được; vấn đề là bạn không kiểm lại phần nó viết." }
- id: q2
  prompt: "Kết quả của Claude chưa đúng ý vì bạn quên nói \"tháng\" tính từ ngày nào. Theo vòng lặp 4D, bạn nên làm gì?"
  options:
    - { text: "Quay lại sửa phần Description: nêu rõ \"tháng\" bắt đầu từ ngày nào, thêm ví dụ có số, rồi nhờ làm lại.", correct: true, explain: "Discernment cho thấy chưa đạt thì lỗi thường nằm ở Description; mũi tên quay lại trong hình chính là việc này." }
    - { text: "Kết luận AI không dùng được cho việc này.", correct: false, explain: "Chưa đủ cơ sở: bạn chưa thử mô tả lại. Chỉ khi việc thật sự không hợp để giao mới đổi cách giao hoặc tự làm." }
    - { text: "Chấp nhận kết quả và sửa sau khi người dùng phàn nàn.", correct: false, explain: "Diligence nghĩa là bạn kiểm trước khi đưa ra, nhất là với số tiền." }
- id: q3
  prompt: "Trong khung 4D, Diligence (chịu trách nhiệm) gần nhất với điều nào?"
  options:
    - { text: "Bạn đứng tên kết quả cuối và nói rõ AI đã tham gia ở đâu, bất kể AI làm bao nhiêu phần.", correct: true, explain: "Định nghĩa gốc: dùng AI có đạo đức, minh bạch về vai trò của AI và chịu trách nhiệm về sản phẩm cuối." }
    - { text: "Bạn làm việc thật chăm chỉ và không nhờ AI những việc nhỏ.", correct: false, explain: "Diligence ở đây không phải sự chăm chỉ mà là trách nhiệm với cách dùng AI và kết quả." }
    - { text: "AI tự chịu trách nhiệm nếu bạn đã mô tả đủ rõ.", correct: false, explain: "Trách nhiệm cuối vẫn là của bạn, dù mô tả tốt đến đâu." }
- id: q4
  prompt: "Báo cáo của Anthropic ghi lặp lại và tinh chỉnh có ở 85,7% cuộc trò chuyện còn kiểm chứng sự kiện ở 8,7%. Cách đọc nào thận trọng và đúng?"
  options:
    - { text: "Đây là mô tả một nhóm người dùng Claude.ai trong một tuần; nó nhắc mình kiểm lại, chưa chứng minh nguyên nhân hay áp dụng cho mọi người.", correct: true, explain: "Các tác giả nêu mẫu nghiêng về người dùng sớm, chỉ một tuần và chỉ Claude.ai, và dữ liệu mang tính tương quan." }
    - { text: "Chứng tỏ mọi người dùng AI đều không bao giờ kiểm chứng.", correct: false, explain: "8,7% là tỷ lệ trong mẫu, và kiểm chứng có thể diễn ra bên ngoài khung chat." }
    - { text: "Chứng tỏ lặp lại làm giảm khả năng kiểm chứng.", correct: false, explain: "Dữ liệu là tương quan; báo cáo thậm chí ghi cuộc trò chuyện có lặp lại có nhiều hành vi đánh giá hơn." }
:::
<!-- /BLOCK -->
