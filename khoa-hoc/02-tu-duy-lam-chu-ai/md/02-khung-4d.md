# Khung 4D: bốn việc để làm chủ AI

## Học xong bài này bạn làm được gì

Nếu bạn từng nhờ AI làm một việc mà thấy lúc thì kết quả rất ưng, lúc lại sai ý hoàn toàn, vấn đề có thể không nằm ở câu lệnh dài hay ngắn, mà ở cách bạn phối hợp với AI. Trong bài này, mình sẽ giới thiệu với bạn khung 4D để việc làm với AI bớt cảm tính hơn.

Học xong bài này, bạn sẽ:

- Gọi tên và giải thích được bốn chữ D: Delegation (giao việc), Description (mô tả), Discernment (thẩm định) và Diligence (chịu trách nhiệm).
- Vẽ lại được vòng lặp 4D từ trí nhớ và biết khi kết quả chưa đạt thì cần quay về bước nào.
- Đặt một việc có thật bạn từng nhờ AI vào khung 4D để nhìn ra chữ D bạn làm yếu nhất.
- Hiểu vì sao Discernment là bước dễ bị bỏ qua khi AI trả về một sản phẩm trông đã hoàn chỉnh.

## Khung 4D từ đâu ra

Khung 4D xuất phát từ AI Fluency Framework do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) xây dựng. Anthropic hợp tác để giảng dạy khung này trên Anthropic Academy, như mình đã nhắc qua phần ghi nguồn ở bài giới thiệu. Tài liệu và video của khóa AI Fluency được phát hành theo giấy phép CC BY-NC-SA 4.0, và phần phóng tác trong khóa học này cũng được chia sẻ theo giấy phép CC BY-NC-SA 4.0.

Trong khung này, AI fluency được hiểu là khả năng làm việc với AI một cách hiệu quả, hiệu suất, có đạo đức và an toàn. Bốn chữ D không phải bốn bước đứng rời rạc làm xong một lần là hết, mà là bốn năng lực liên kết chặt chẽ với nhau, trong đó mỗi chữ D lại gồm ba kỹ năng con.

Điều quan trọng nhất mình muốn bạn nhớ là: đây không phải một bộ mẹo viết prompt. Khung 4D vẫn giữ nguyên giá trị kể cả khi bạn đổi sang model AI khác, bởi vì nó nói về phần việc và quyết định của con người chứ không phụ thuộc vào câu chữ chiều lòng máy.

## Bốn chữ D: tên tiếng Anh, nghĩa tiếng Việt

Để giữ thống nhất xuyên suốt khóa học, mình sẽ dùng tên tiếng Anh (`Delegation`, `Description`, `Discernment`, `Diligence`) làm tên chính. Nghĩa tiếng Việt tương ứng (`giao việc`, `mô tả`, `thẩm định`, `chịu trách nhiệm`) sẽ được đặt trong ngoặc ở lần xuất hiện đầu tiên trong mỗi bài và trong bảng thuật ngữ; từ các lần sau trong bài, mình sẽ chỉ gọi tên tiếng Anh. Các tên tiếng Việt này được chọn để bám sát nghĩa gốc — chẳng hạn `Diligence` ở đây là chịu trách nhiệm về sản phẩm cuối cùng và cách bạn dùng AI, chứ không phải "sự chăm chỉ".

> [!NOTE]
> **Vì sao dùng tên tiếng Anh, kèm nghĩa tiếng Việt**
>
> Khung gốc dùng bốn từ tiếng Anh, và khóa này cũng dùng chính các từ đó làm tên chính để bạn đọc được tài liệu gốc mà không phải nối lại: Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm). Phần tiếng Việt trong ngoặc là cách dịch nghĩa của khóa, không phải tên chính thức của Anthropic; từ lần sau, khóa chỉ dùng tên tiếng Anh. Khung 4D do Rick Dakan và Joseph Feller xây dựng, tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0. Phần nội dung phóng tác khung 4D trong khóa này (bản tiếng Việt, ví dụ, bài tập) cũng được chia sẻ theo CC BY-NC-SA 4.0.

Để dễ nhớ, bạn có thể hình dung ba bước `Delegation` → `Description` → `Discernment` nối tiếp nhau thành một vòng lặp, còn `Diligence` bao quanh cả ba bước đó, nhắc bạn luôn giữ vai trò chịu trách nhiệm từ đầu đến cuối. Hình dưới đây vẽ vòng lặp ấy.

![Khung 4D trong khóa này: Delegation, Description và Discernment nối thành một vòng lặp. Khi kết quả chưa đạt, bạn quay lại sửa phần mô tả; khi nhận ra việc không hợp để giao, bạn đổi cách giao hoặc tự làm. Diligence bao quanh cả ba: bạn đứng tên kết quả cuối. Bản gốc mô tả bốn năng lực liên kết với nhau; cách xếp thành vòng như hình là cách vẽ của khóa.](diagrams/khung-4d.svg)

Bảng dưới đây tóm tắt câu hỏi cốt lõi mà từng chữ D giải quyết, ba kỹ năng hoặc khía cạnh con đi kèm, cùng ví dụ minh họa với sản phẩm Pocket Ledger của khóa học:

| Chữ D | Câu hỏi nó trả lời | Ba kỹ năng con (theo khung gốc) | Với Pocket Ledger |
| --- | --- | --- | --- |
| Delegation (giao việc) | Việc nào giao cho AI, việc nào mình giữ, và giao theo kiểu nào? | Hiểu bài toán (problem awareness); hiểu công cụ AI đang dùng (platform awareness); chia việc cho người và AI (task delegation) | Bạn giữ quyết định tính năng nào vào bản đầu; nhờ Claude nháp phương án và danh sách câu hỏi |
| Description (mô tả) | Mình đã nói đủ rõ cái cần làm, cách làm và cách AI nên cư xử chưa? | Mô tả sản phẩm cần có (product); mô tả quy trình làm (process); mô tả cách AI nên cư xử trong lúc làm (performance) | Bản brief của app: tính năng, ca biên, thế nào là xong |
| Discernment (thẩm định) | Kết quả, và cách AI làm ra nó, có đáng tin chưa? | Đánh giá kết quả đầu ra; đánh giá quá trình AI làm; đánh giá hành vi của AI | Tự tính tay vài ví dụ ngân sách rồi đối chiếu với kết quả của Claude |
| Diligence (chịu trách nhiệm) | Mình có dám đứng tên kết quả này không, và đã nói rõ AI tham gia đến đâu chưa? | Cẩn trọng khi tạo ra (creation); minh bạch về vai trò của AI (transparency); cẩn trọng khi đưa ra cho người khác dùng (deployment) | Bạn là người chịu trách nhiệm cho tiền của người dùng hiển thị đúng hay sai |

Trong lộ trình sắp tới, bài 3 sẽ đi sâu vào `Delegation` và bài 4 sẽ đi sâu vào `Description`. Hai chữ D còn lại là `Discernment` và `Diligence` sẽ xuất hiện xuyên suốt các bài và bạn sẽ dùng nhiều hơn nữa ở khóa 4.

## Một việc đi qua cả bốn chữ D

Để bạn dễ hình dung bốn chữ D phối hợp với nhau thế nào trong thực tế, chúng ta cùng thử đặt một việc mẫu vào khung: thêm tính năng ngân sách tháng cho Pocket Ledger. Lưu ý là ví dụ dưới đây được minh họa bằng sản phẩm của khóa học để bạn dễ theo dõi, không phải kết quả chạy thật trên hệ thống.

| Bước | Ai làm gì với việc "thêm ngân sách tháng cho Pocket Ledger" |
| --- | --- |
| Delegation | Bạn quyết quy tắc: ngân sách theo tháng tổng hay theo danh mục, bao nhiêu phần trăm thì cảnh báo. Giao cho Claude việc nháp các phương án và liệt kê ca biên. |
| Description | Bạn viết rõ: "tháng" tính từ ngày nào, "sắp hết" là bao nhiêu phần trăm, vượt ngân sách thì app làm gì, ví dụ cụ thể có số. |
| Discernment | Bạn tự tính tay vài trường hợp (ví dụ ngân sách 5.000.000 đ, đã chi 4.000.000 đ) rồi so với kết quả; hỏi Claude đã giả định điều gì. |
| Diligence | Bạn đứng tên bản mô tả cuối, ghi rõ phần nào do Claude nháp, và chỉ đưa ra khi đã kiểm tra những ca có tiền. |

Điểm hay nhất của vòng lặp này nằm ở lúc kết quả chưa ưng ý. Nếu ở bước `Discernment` bạn phát hiện lỗi, bạn có hai đường quay lui rõ ràng: quay về `Description` nếu nhận ra mình mô tả chưa đủ chi tiết, hoặc quay về `Delegation` nếu thấy việc này ngay từ đầu không nên giao cho AI làm thay. Bạn không đẩy lỗi cho "AI dở", mà biết mình cần chỉnh lại ở bước nào.

## Dữ liệu cho thấy bước nào hay bị bỏ qua

Trong báo cáo *The AI Fluency Index* công bố ngày 23/2/2026, Anthropic đã phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai diễn ra trong một tuần (từ ngày 20 đến 26/1/2026) và đếm xem người dùng làm những hành vi nào. Trước khi xem kết quả, bạn thử đoán ở phần tương tác bên dưới.

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Câu hỏi dự đoán về hành vi phổ biến nhất và hiếm nhất trong 9.830 cuộc trò chuyện Claude.ai mà Anthropic phân tích, kèm đáp án và lời giải thích.

Thú vị hơn nữa là khi nhìn riêng vào nhóm những cuộc trò chuyện tạo ra một sản phẩm cụ thể như code, tài liệu hay công cụ (chiếm 12,3%, tương đương 1.209 cuộc trò chuyện). So với các cuộc trò chuyện không tạo ra sản phẩm như vậy, nhóm này chỉ dẫn cho AI nhiều hơn: họ làm rõ mục tiêu cao hơn 14,7 điểm phần trăm, nêu định dạng mong muốn cao hơn 14,5 điểm phần trăm và đưa ví dụ cao hơn 13,4 điểm phần trăm. Thế nhưng, họ lại kiểm tra ít hơn: khả năng nhận ra AI thiếu ngữ cảnh thấp hơn 5,2 điểm phần trăm, kiểm chứng sự kiện thấp hơn 3,7 điểm phần trăm và chất vấn lập luận của AI thấp hơn 3,1 điểm phần trăm. Tác giả báo cáo gợi ý rằng có thể khi nhìn thấy một sản phẩm trông bóng bẩy, người dùng dễ tưởng mọi thứ đã xong, hoặc họ tự kiểm tra ở bên ngoài khung chat.

Tuy vậy, khi đọc các con số này, bạn cần nhớ rõ giới hạn của dữ liệu để không vội kết luận quan hệ nhân quả. Mẫu chỉ thu thập trong một tuần trên Claude.ai và nghiêng về nhóm người dùng sớm; nghiên cứu chỉ quan sát được 11 trên 24 hành vi của khung 4D (những hành vi liên quan đến sử dụng có trách nhiệm thường diễn ra ngoài khung chat nên không đo được). Ngoài ra, cách chấm có/không có thể bỏ sót các biểu hiện một phần, và cũng không ghi nhận được lúc người dùng tự kiểm tra trong đầu hay mang kết quả ra chạy thử bên ngoài.

> [!IMPORTANT]
> **Đọc con số cho đúng**
>
> Trong cùng báo cáo, ở những cuộc trò chuyện tạo ra sản phẩm cụ thể (code, tài liệu, công cụ; 12,3% số cuộc), người dùng làm rõ mục tiêu nhiều hơn 14,7 điểm phần trăm, nhưng nhận ra Claude thiếu ngữ cảnh ít hơn 5,2 điểm, kiểm chứng sự kiện ít hơn 3,7 điểm và chất vấn lập luận ít hơn 3,1 điểm. Các tác giả đoán rằng sản phẩm trông bóng bẩy khiến người ta tưởng đã xong, hoặc người ta kiểm tra bên ngoài khung chat. Đây là quan sát tương quan, trên một nhóm có thể nghiêng về người dùng sớm. Dùng nó để nhắc mình kiểm lại, không phải để kết luận về mọi người.

Cách đọc đúng nhất là xem đây như bức tranh của một nhóm người dùng tại một thời điểm, chứ không phải bộ mặt của "người dùng AI nói chung". Với riêng bạn, điều đáng rút ra là: hãy thử để ý xem bước `Discernment` của bạn có vô tình bị bỏ qua mỗi khi AI trả về một kết quả trông đã hoàn chỉnh và mượt mà hay không.

## Thử ngay: gắn 4D vào một việc có thật của bạn

Bây giờ bạn thử áp dụng ngay khung 4D vào chính trải nghiệm của bạn. Hãy chọn một việc gần đây bạn từng nhờ AI làm, hoặc một việc bạn sắp định nhờ. Viết nhanh mỗi chữ D một dòng ngắn: ở bước đó bạn đã làm gì, hoặc bước nào bạn chưa hề làm.

Nếu chưa nghĩ ra việc nào ngay lúc này, bạn có thể dùng luôn tình huống gợi ý: "nhờ Claude viết một email xin dời hạn nộp báo cáo".

Sau khi viết xong bốn dòng, bạn mở `claude.ai`, dán phần ghi chú của bạn kèm prompt gợi ý dưới đây để Claude chỉ ra chữ D bạn làm yếu nhất và hỏi lại bạn đúng 3 câu.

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

Khi Claude đặt 3 câu hỏi, bạn hãy trả lời thẳng thắn rồi tự chọn ra một điều cụ thể bạn sẽ làm khác đi ở lần nhờ AI tiếp theo. Bài thực hành này không có "đáp án đúng" hay điểm số; mục tiêu duy nhất là giúp bạn tự nhìn thấy chữ D bạn hay bỏ qua nhất.

## Kiểm tra nhanh

1. Bạn nhờ Claude viết phần cảnh báo ngân sách và nhận về một đoạn mô tả nhìn rất chỉn chu. Bạn sao chép dùng luôn mà chưa kiểm lại. Theo 4D, bạn đã bỏ qua chữ D nào?
   - Discernment (thẩm định): bạn chưa đánh giá kết quả và cách Claude làm ra nó trước khi dùng.
   - Description (mô tả): vì Claude luôn cần prompt dài hơn.
   - Delegation (giao việc): vì không nên nhờ AI viết mô tả.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Discernment (thẩm định): bạn chưa đánh giá kết quả và cách Claude làm ra nó trước khi dùng.

   - Discernment (thẩm định): bạn chưa đánh giá kết quả và cách Claude làm ra nó trước khi dùng.
     - **Đúng.** Việc kiểm chứng cũng hiếm trong dữ liệu của Anthropic: kiểm chứng sự kiện quan trọng chỉ có ở 8,7% cuộc trò chuyện được phân tích.
   - Description (mô tả): vì Claude luôn cần prompt dài hơn.
     - **Sai.** Vấn đề ở đây không phải độ dài prompt mà là việc dùng kết quả mà chưa đánh giá.
   - Delegation (giao việc): vì không nên nhờ AI viết mô tả.
     - **Sai.** Nhờ AI nháp là việc giao được; vấn đề là bạn không kiểm lại phần nó viết.

   </details>

2. Kết quả của Claude chưa đúng ý vì bạn quên nói "tháng" tính từ ngày nào. Theo vòng lặp 4D, bạn nên làm gì?
   - Quay lại sửa phần Description: nêu rõ "tháng" bắt đầu từ ngày nào, thêm ví dụ có số, rồi nhờ làm lại.
   - Kết luận AI không dùng được cho việc này.
   - Chấp nhận kết quả và sửa sau khi người dùng phàn nàn.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Quay lại sửa phần Description: nêu rõ "tháng" bắt đầu từ ngày nào, thêm ví dụ có số, rồi nhờ làm lại.

   - Quay lại sửa phần Description: nêu rõ "tháng" bắt đầu từ ngày nào, thêm ví dụ có số, rồi nhờ làm lại.
     - **Đúng.** Discernment cho thấy chưa đạt thì lỗi thường nằm ở Description; mũi tên quay lại trong hình chính là việc này.
   - Kết luận AI không dùng được cho việc này.
     - **Sai.** Chưa đủ cơ sở: bạn chưa thử mô tả lại. Chỉ khi việc thật sự không hợp để giao mới đổi cách giao hoặc tự làm.
   - Chấp nhận kết quả và sửa sau khi người dùng phàn nàn.
     - **Sai.** Diligence nghĩa là bạn kiểm trước khi đưa ra, nhất là với số tiền.

   </details>

3. Trong khung 4D, Diligence (chịu trách nhiệm) gần nhất với điều nào?
   - Bạn đứng tên kết quả cuối và nói rõ AI đã tham gia ở đâu, bất kể AI làm bao nhiêu phần.
   - Bạn làm việc thật chăm chỉ và không nhờ AI những việc nhỏ.
   - AI tự chịu trách nhiệm nếu bạn đã mô tả đủ rõ.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Bạn đứng tên kết quả cuối và nói rõ AI đã tham gia ở đâu, bất kể AI làm bao nhiêu phần.

   - Bạn đứng tên kết quả cuối và nói rõ AI đã tham gia ở đâu, bất kể AI làm bao nhiêu phần.
     - **Đúng.** Định nghĩa gốc: dùng AI có đạo đức, minh bạch về vai trò của AI và chịu trách nhiệm về sản phẩm cuối.
   - Bạn làm việc thật chăm chỉ và không nhờ AI những việc nhỏ.
     - **Sai.** Diligence ở đây không phải sự chăm chỉ mà là trách nhiệm với cách dùng AI và kết quả.
   - AI tự chịu trách nhiệm nếu bạn đã mô tả đủ rõ.
     - **Sai.** Trách nhiệm cuối vẫn là của bạn, dù mô tả tốt đến đâu.

   </details>

4. Báo cáo của Anthropic ghi lặp lại và tinh chỉnh có ở 85,7% cuộc trò chuyện còn kiểm chứng sự kiện ở 8,7%. Cách đọc nào thận trọng và đúng?
   - Đây là mô tả một nhóm người dùng Claude.ai trong một tuần; nó nhắc mình kiểm lại, chưa chứng minh nguyên nhân hay áp dụng cho mọi người.
   - Chứng tỏ mọi người dùng AI đều không bao giờ kiểm chứng.
   - Chứng tỏ lặp lại làm giảm khả năng kiểm chứng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Đây là mô tả một nhóm người dùng Claude.ai trong một tuần; nó nhắc mình kiểm lại, chưa chứng minh nguyên nhân hay áp dụng cho mọi người.

   - Đây là mô tả một nhóm người dùng Claude.ai trong một tuần; nó nhắc mình kiểm lại, chưa chứng minh nguyên nhân hay áp dụng cho mọi người.
     - **Đúng.** Các tác giả nêu mẫu nghiêng về người dùng sớm, chỉ một tuần và chỉ Claude.ai, và dữ liệu mang tính tương quan.
   - Chứng tỏ mọi người dùng AI đều không bao giờ kiểm chứng.
     - **Sai.** 8,7% là tỷ lệ trong mẫu, và kiểm chứng có thể diễn ra bên ngoài khung chat.
   - Chứng tỏ lặp lại làm giảm khả năng kiểm chứng.
     - **Sai.** Dữ liệu là tương quan; báo cáo thậm chí ghi cuộc trò chuyện có lặp lại có nhiều hành vi đánh giá hơn.

   </details>
