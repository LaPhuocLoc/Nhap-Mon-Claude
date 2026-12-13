# Tổng kết khóa: bốn đặc tính thành bốn thói quen

## Học xong bài này bạn làm được gì

Bài tổng kết này gói gọn toàn bộ khóa học trong khoảng 20 phút đọc và thực hành (riêng mục thử ngay cần tài khoản trên claude.ai). Sau khi đi hết bài, bạn sẽ có trong tay bốn thứ rõ ràng:

- Bản tóm tắt cả khóa trong một trang: một cơ chế gốc (model viết tiếp văn bản), bốn đặc tính và bốn thói quen đi kèm.
- Cách biến từng đặc tính thành một thao tác cụ thể để áp dụng ngay vào việc hằng ngày.
- Một danh sách kiểm tra riêng cho công việc của chính bạn và một cam kết thay đổi thực hiện ngay trong tuần này.
- Bức tranh rõ về khóa học kế tiếp trong lộ trình và lý do hai khóa nối tiếp nhau theo đúng thứ tự này.

## Bốn đặc tính nhìn lại và bốn thói quen

Cả điểm mạnh lẫn điểm yếu của AI tạo sinh đều bắt nguồn từ cùng một cơ chế: model được luyện để viết tiếp văn bản, rồi được huấn luyện thêm để làm theo chỉ dẫn. Chính vì vậy, câu trả lời của Claude nghe rất tự nhiên và trôi chảy — nhưng sự trôi chảy đó không bảo đảm thông tin là đúng.

Trong các bài *Dự đoán token*, *Kiến thức*, *Bộ nhớ làm việc* và *Điều hướng*, mình và bạn đã tách cơ chế này thành bốn đặc tính để dễ quan sát. Mỗi đặc tính trả lời một câu hỏi riêng khi bạn làm việc với AI:

| Đặc tính | Câu hỏi nó trả lời | Điều cần nhớ |
| --- | --- | --- |
| Dự đoán token tiếp theo | Câu trả lời đến từ đâu? | Model viết ra chữ nghe hợp lý; trôi chảy không bảo đảm đúng |
| Kiến thức | Model biết gì, biết đến lúc nào? | Không đều theo chủ đề, có mốc dừng dữ liệu; chi tiết hiếm dễ lệch |
| Bộ nhớ làm việc | Model đang nhìn thấy gì? | Cửa sổ ngữ cảnh hữu hạn; chat dài thì cần canh chừng |
| Khả năng điều hướng | Bạn lái được đến đâu? | Model bám chữ chặt, không đọc được ý; mục tiêu và ranh giới là việc của bạn |

Điều quan trọng nhất cần nhớ là mỗi đặc tính không hoạt động theo kiểu "làm được hay không làm được". Nó là một dải phổ trải dài từ vùng model xử lý rất mượt tới vùng rất dễ trượt. Việc của bạn không phải là thuộc lòng mẹo vặt, mà là nhận ra đầu việc mình đang giao nằm ở đâu trên dải phổ đó.

Từ bốn đặc tính này, khóa học tổng hợp thành bốn thói quen tương ứng để bạn phản xạ nhanh khi dùng AI. Lưu ý nhỏ: cách ghép cặp dưới đây là cách tổng hợp riêng của khóa học dựa trên tài liệu và thử nghiệm thực tế, không phải thuật ngữ hay khuyến nghị chính thức của Anthropic.

![Bốn đặc tính của model và bốn thói quen tương ứng: dự đoán token tiếp theo nên kiểm chứng tên, con số, trích dẫn; kiến thức không đều nên đưa tài liệu thật vào hoặc bật tìm kiếm khi việc hiếm hoặc mới; bộ nhớ làm việc hữu hạn nên nhắc lại quy tắc hoặc mở chat mới kèm bản bàn giao; khả năng điều hướng bám chữ nên nêu mục tiêu, ranh giới và giao việc tính toán cho công cụ.](diagrams/tong-ket.svg)

Nhìn cụ thể từng cặp để bạn dễ áp dụng ngay:

- **Dự đoán token** (bài *Dự đoán token*): hãy kiểm chứng lại tên riêng, con số và trích dẫn, nhất là khi bạn gửi kết quả cho người khác. Tài liệu *Reduce hallucinations* của Anthropic ghi rõ các kỹ thuật giảm ảo giác (hallucination) — như cho phép model nói "không biết", yêu cầu trích nguyên văn, dẫn nguồn hay chỉ dùng tài liệu đã đưa — giúp giảm đáng kể chứ không loại bỏ hoàn toàn; với các quyết định rủi ro cao, bạn vẫn cần tự đối chiếu.
- **Kiến thức** (bài *Kiến thức*): dữ liệu huấn luyện luôn kết thúc trước ngày hôm nay, nên những thông tin hiếm hoặc dễ đổi theo thời gian (như hồ sơ, người giữ chức vụ, giá cả, phiên bản, quy định) rất dễ lệch. Khi gặp nhóm việc này, bạn hãy đưa thẳng tài liệu thật vào hoặc dùng tìm kiếm web trên claude.ai — ở giao diện mới Claude tự quyết định lúc nào cần tìm, nhưng bạn có thể ghi thêm "tìm trên web" trong prompt để chắc chắn (và nhớ rằng tìm kiếm có tính vào giới hạn sử dụng). Với những việc không thể thay đổi, bạn không cần mất công tìm kiếm.
- **Bộ nhớ làm việc** (bài *Bộ nhớ làm việc*): Anthropic gọi context window là "bộ nhớ làm việc" của model. Dù bốn model Claude 5 hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) đều có context window tới 1 triệu token, cửa sổ lớn hơn không tự động tốt hơn: khi số token tăng lên, độ chính xác và khả năng nhớ lại suy giảm (hiện tượng context rot). Vì vậy, khi cuộc trò chuyện kéo dài, hãy nhắc lại quy tắc quan trọng, hoặc mở một chat mới kèm bản bàn giao ngắn. Những quy ước dùng lâu dài thì đặt vào Project instructions (cho từng project) hoặc Instructions cấp tài khoản trên claude.ai.
- **Điều hướng** (bài *Điều hướng*): model bám sát từng chữ bạn viết chứ không tự đọc được ý định ngầm. Ở bài *Điều hướng*, khi prompt chỉ nêu hình thức câu chữ, Sonnet 5.5 đã độn cho đủ số ý (3/3 lần), nhồi đủ bốn chuyện vào hai câu (3/3 lần) hoặc tự thêm tính năng không có vào mô tả sản phẩm (3/3 lần); còn khi prompt nêu rõ mục tiêu và ranh giới, kết quả ở lần chạy thử (mỗi tình huống một lần) sát ý hơn. Riêng với các việc tính toán, đừng bắt model đoán bằng chữ: hãy giao cho tính năng thực thi mã và tạo file trên claude.ai (thường nằm ở `Settings > Capabilities`, tên mục có thể đổi; Claude viết và chạy code trong môi trường sandbox) hoặc dùng bảng tính.

## Khi hai đặc tính gặp nhau

Trong bài *Khi các đặc tính va chạm*, mình đã gom các rắc rối hay gặp ngoài thực tế về bốn tình huống: bịa chi tiết, quên chỉ dẫn, tính sai và hùa theo tiền đề sai. Mỗi tình huống không xuất hiện ngẫu nhiên, mà là kết quả khi một cặp đặc tính va chạm với nhau.

Khi chạy thử lại các tình huống này trong khóa học vào ngày 13/12/2026 (đây là vài lần thử nghiệm riêng lẻ trong ngày hôm đó, không phải tỷ lệ chung), kết quả cho thấy hai mặt rất rõ ràng. Tình huống quên chỉ dẫn trong chat dài (Haiku 5.5 giữ được 22/22 lượt, Sonnet 5.5 giữ được 21/21 lượt) và tình huống tính sai (hơn 20 lần chạy đều đúng) đã không tái hiện. Ngược lại, Haiku 5.5 vẫn bịa ít nhất một mã DOI trong 3/3 lần chạy khi hỏi nguồn học thuật hiếm (đối chiếu với Crossref), còn Sonnet 5.5 khi gặp tiền đề sai tuy không hùa theo trọn vẹn nhưng lại đánh bóng câu sai rồi mới cảnh báo — đúng kiểu "đúng chữ, sai ý".

Kết quả đó không có nghĩa model hiện hành đã hết lỗi quên chỉ dẫn hay tính sai. Điều đáng giữ lại sau bài này không phải là học thuộc một danh sách lỗi cố định, mà là thói quen gọi đúng tên cặp đặc tính đang tác động để chọn cách xử lý phù hợp.

> [!NOTE]
> **Các lỗi thật là chỗ hai đặc tính gặp nhau**
>
> Bịa DOI khi hỏi nguồn hiếm là dự đoán token gặp kiến thức. Quên quy tắc trong chat dài là bộ nhớ làm việc gặp điều hướng. Số sai mà chắc nịch là dự đoán token gặp điều hướng. Hùa theo tiền đề sai là xu hướng chiều lòng gặp điều hướng. Trong các lần chạy của khóa này, ở một số tình huống (quên chỉ dẫn, tính sai) lỗi không tái hiện, nhưng ba lần chạy Haiku 5.5 về nguồn học thuật đều có DOI sai. Đó là lý do khóa dạy bạn cân chỉnh niềm tin chứ không dạy bạn nhớ danh sách lỗi.

## Niềm tin có cân chỉnh thành thao tác

"Niềm tin có cân chỉnh" nghe hơi trừu tượng, nhưng thực ra nó không phải thái độ mà là một thói quen thao tác. Trước mỗi việc quan trọng, bạn chỉ cần dừng lại khoảng một phút, tự hỏi bốn câu dưới đây rồi chỉnh cách làm tương xứng với câu trả lời.

> [!TIP]
> **Bốn câu hỏi trước khi giao việc cho AI**
>
> 1. Việc này nằm ở vùng kiến thức quen thuộc hay hiếm, hoặc mới sau mốc dữ liệu? Nếu hiếm hay mới: đưa tài liệu thật vào hoặc bật tìm kiếm.
> 2. Phần ngữ cảnh mình đưa vào có gọn trong một cuộc trò chuyện không? Nếu chat đã dài hoặc quy tắc quan trọng nằm xa: nhắc lại hoặc mở chat mới kèm bản bàn giao.
> 3. Chỉ dẫn của mình đã nêu mục tiêu và ranh giới chưa, hay mới nêu hình thức? Nếu mới nêu hình thức: thêm một câu mục tiêu và một câu “đừng ...”.
> 4. Nếu kết quả sai thì mất gì? Tên, con số, trích dẫn, điều luật đưa cho người khác: kiểm từng cái; tính toán: dùng công cụ chạy code hoặc bảng tính.
>
> Cả bốn câu cộng lại mất chừng một phút trước mỗi việc quan trọng.

Mục tiêu của bốn câu hỏi này là giúp bạn tránh cả hai thái cực: không tin mù quáng mọi câu chữ trôi chảy, nhưng cũng không bác bỏ hoàn toàn AI chỉ vì sợ sai. Hãy định vị đầu việc của mình trên từng dải phổ, rồi quyết định mức kiểm chứng dựa trên rủi ro thật: việc dùng nháp cho bản thân có thể kiểm nhanh, còn việc gửi cho người khác thì phải kiểm từng chi tiết.

Model sẽ còn tiếp tục thay đổi qua từng đợt cập nhật. Trên trang hướng dẫn prompt của Anthropic, bên cạnh nhiều bản cũ đã có dòng Claude 5 hiện hành gồm Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5, kèm lưu ý rằng kỹ thuật đo trên model nào thì nên thử lại trước khi áp sang model khác. Dù phiên bản model đổi thế nào, thói quen kiểm chứng theo rủi ro vẫn luôn dùng được.

> [!IMPORTANT]
> **Model sẽ còn đổi, khung này thì bền hơn con số**
>
> Dòng Claude 5 hiện gồm Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5; context window đều là 1 triệu token (tra 12/2026). Anthropic nhắc rằng một kỹ thuật đo trên model nào thì nên thử lại trước khi áp sang model khác. Trong khóa này có ví dụ lỗi không tái hiện trong thử nghiệm của bài, và có ví dụ vẫn thấy lỗi (DOI sai). Cách giữ khung bền là tự thử ở rìa công việc của bạn, ghi lại chỗ dự đoán đúng và chỗ lệch, rồi chỉnh thói quen.

## Thử ngay: danh sách kiểm tra của riêng bạn

Để bài học không nằm trên giấy, bạn hãy mở claude.ai và tự làm ngay một bản hướng dẫn gọn cho chính công việc của mình. Quy trình gồm ba bước ngắn:

- Liệt kê 3 đến 5 việc bạn hay nhờ AI nhất, rồi nhờ Claude gợi ý đặc tính nào dễ gây rủi ro nhất cho từng việc và gộp lại thành một danh sách kiểm tra không quá 5 dòng.
- Phản biện kết quả Claude vừa đưa ra: nhìn xem có chỗ nào Claude chỉ gật đầu chiều lòng, nói xuôi tai thay vì chỉ thẳng điểm dễ sai hay không.
- Chọn một thay đổi cụ thể nhất từ danh sách đó để làm cam kết thực hiện ngay trong tuần này, và viết cam kết đó ra giấy hoặc ghi chú cá nhân.

**Thử ngay: lập bản “bốn câu hỏi” của riêng bạn.** Mở một cuộc trò chuyện mới trên claude.ai và dán, thay phần trong ngoặc vuông:

```text
Mình sẽ liệt kê 3 đến 5 việc mình hay nhờ AI: [liệt kê việc của bạn, ví dụ viết email, tóm tắt tài liệu, tra cứu quy định, lập bảng tính].

Mô hình ngôn ngữ có bốn đặc tính: dự đoán token tiếp theo (viết chữ nghe hợp lý), kiến thức (không đều, có mốc dừng), bộ nhớ làm việc (cửa sổ ngữ cảnh hữu hạn), khả năng điều hướng (bám chữ, không đọc được ý).

Với từng việc, hãy cho mình biết: đặc tính nào dễ gây rắc rối nhất, mình nên kiểm tra điều gì trước khi dùng kết quả, và một thói quen cụ thể mình có thể làm trong tuần này. Cuối cùng gộp lại thành một danh sách kiểm tra không quá 5 dòng. Nếu việc nào mình mô tả quá ít để bạn đánh giá, hãy hỏi lại mình thay vì đoán.
```

Đọc kết quả và phản biện: có chỗ nào Claude chỉ gật đầu chiều lòng mà không nêu rủi ro thật không? Rồi chọn một việc và một thay đổi để làm ngay tuần này (ví dụ: nêu mục tiêu trước khi nhờ, kiểm từng DOI, tính bằng bảng tính, mở chat mới khi chat dài) và viết cam kết đó ra giấy hoặc ghi chú. Kết quả của bạn sẽ khác kết quả của người khác; điều quan trọng là bạn chọn đúng thứ hợp với công việc của mình.

## Bước tiếp theo

Khóa **Bản chất và giới hạn của AI** bạn vừa học là khóa mở đầu trong lộ trình 9 khóa. Khóa kế tiếp ngay sau đây là [Khóa 2: Tư duy làm chủ AI khi xây sản phẩm](../../02-tu-duy-lam-chu-ai/md/01-gioi-thieu.md).

Lộ trình này được thiết kế theo một chiều rõ ràng: khóa 1 đứng trước và không cần bất kỳ kiến thức nào từ khóa 2; ngược lại, khóa 2 là bước tiếp theo và lấy chính bốn đặc tính bạn vừa học làm nền. Nếu khóa 1 giúp bạn hiểu **phía máy** (cách model ngôn ngữ vận hành và giới hạn của nó), thì khóa 2 chuyển sang **phía người** — cách bạn làm chủ AI khi xây dựng sản phẩm dưới khung **AI Fluency (4D)**.

Khung AI Fluency (4D) do Rick Dakan (Ringling College) và Joseph Feller (University College Cork) phát triển trong giai đoạn 2023–2024, và được Anthropic đưa vào khóa học miễn phí *AI Fluency: Framework and foundations* trên Claude Academy. Ở khóa 2, bạn sẽ đi vào bốn năng lực của khung này gồm **Delegation**, **Description**, **Discernment** và **Diligence**.

> [!NOTE]
> **Bước tiếp theo: khóa 2**
>
> Khóa này là khóa đầu tiên của lộ trình 9 khóa và không cần kiến thức nào từ khóa 2. Khóa kế tiếp là **[Khóa 2: Tư duy làm chủ AI khi xây sản phẩm](../../02-tu-duy-lam-chu-ai/md/01-gioi-thieu.md)**. Nếu khóa này cho bạn phía máy (bốn đặc tính của model), thì khóa 2 cho bạn phía người: cách quyết định giao việc nào cho AI, mô tả yêu cầu, thẩm định kết quả và chịu trách nhiệm với thứ mình làm ra, dưới tên khung AI Fluency (4D), do Rick Dakan và Joseph Feller phát triển và được Anthropic đưa vào khóa học trên Claude Academy (Delegation, Description, Discernment, Diligence). Khóa 2 dùng bốn đặc tính vừa học làm nền, nên bạn học nối tiếp là hợp lý nhất.

Từ nay đến lúc bước sang khóa 2, cách tốt nhất để giữ kiến thức không bị nguội là tiếp tục thử ở ngay rìa công việc hằng ngày của bạn. Trước khi giao một việc hơi mới hoặc hơi khó cho Claude, bạn hãy thử đoán trước nó sẽ làm mượt hay dễ vấp ở đặc tính nào, rồi đối chiếu với kết quả thật, ghi lại chỗ đoán đúng và chỗ lệch để tự chỉnh thói quen cho mình.

## Kiểm tra nhanh

Trước khi khép lại khóa học, bạn hãy thử trả lời nhanh bốn câu hỏi dưới đây để rà lại những điểm cốt lõi vừa tổng kết.

1. Bạn nhờ Claude trích điều luật để đưa vào báo cáo gửi khách hàng. Thói quen nào nên ưu tiên?
   - Đối chiếu từng điều, từng số hiệu với văn bản gốc trước khi dùng.
   - Thêm vào prompt câu “hãy thật chính xác”.
   - Bỏ qua nếu câu trả lời viết rất tự tin.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Đối chiếu từng điều, từng số hiệu với văn bản gốc trước khi dùng.

   - Đối chiếu từng điều, từng số hiệu với văn bản gốc trước khi dùng.
     - **Đúng.** Dự đoán token cho ra chữ nghe hợp lý, và chi tiết hiếm như số điều là chỗ dễ lệch; ở bài trước, tiêu đề của Điều 12 Nghị định 13/2023/NĐ-CP đã bị gán nhầm.
   - Thêm vào prompt câu “hãy thật chính xác”.
     - **Sai.** Prompt chung chung không biến chỗ trống kiến thức thành kiến thức; cần nguồn thật hoặc kiểm chứng.
   - Bỏ qua nếu câu trả lời viết rất tự tin.
     - **Sai.** Giọng tự tin không phải bằng chứng đúng; model viết chắc cả khi sai.

   </details>

2. Bạn làm một dự án trong cùng một chat suốt hai tuần và Claude bắt đầu không theo quy ước đặt ra từ đầu. Cách xử lý hợp lý nhất?
   - Nhờ Claude viết bản bàn giao, mở chat mới và đặt quy ước ngay đầu; quy ước dùng lâu thì đưa vào Project instructions.
   - Gõ lại quy ước bằng chữ in hoa.
   - Cho rằng model đã hỏng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Nhờ Claude viết bản bàn giao, mở chat mới và đặt quy ước ngay đầu; quy ước dùng lâu thì đưa vào Project instructions.

   - Nhờ Claude viết bản bàn giao, mở chat mới và đặt quy ước ngay đầu; quy ước dùng lâu thì đưa vào Project instructions.
     - **Đúng.** Đây là thói quen cho đặc tính bộ nhớ làm việc: đặt quy tắc ở nơi bền thay vì mong nó nằm mãi ở đầu chat dài.
   - Gõ lại quy ước bằng chữ in hoa.
     - **Sai.** Nhắc lớn hơn không đổi việc quy ước nằm xa; nhắc lại đúng chỗ hoặc dùng chat mới mới có tác dụng.
   - Cho rằng model đã hỏng.
     - **Sai.** Chat rất dài dễ làm chất lượng giảm; đây là chuyện của ngữ cảnh, không nhất thiết model hỏng.

   </details>

3. Một số ví dụ lỗi của bản cũ không tái hiện được trong thử nghiệm của khóa này. Cách nhìn nào đúng nhất?
   - Cơ chế bên dưới vẫn còn nên khung bốn đặc tính vẫn hữu ích; hãy tự thử ở rìa công việc của bạn để biết ranh giới mới nằm đâu.
   - Lỗi đã hết, không cần kiểm chứng nữa.
   - Khung đã lỗi thời nên bỏ.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Cơ chế bên dưới vẫn còn nên khung bốn đặc tính vẫn hữu ích; hãy tự thử ở rìa công việc của bạn để biết ranh giới mới nằm đâu.

   - Cơ chế bên dưới vẫn còn nên khung bốn đặc tính vẫn hữu ích; hãy tự thử ở rìa công việc của bạn để biết ranh giới mới nằm đâu.
     - **Đúng.** Ví dụ cụ thể thay đổi theo model; thói quen kiểm chứng theo mức rủi ro vẫn giữ giá trị.
   - Lỗi đã hết, không cần kiểm chứng nữa.
     - **Sai.** Quá xa: ngay trong khóa này, ba lần chạy Haiku 5.5 về nguồn học thuật đều có DOI sai.
   - Khung đã lỗi thời nên bỏ.
     - **Sai.** Một vài ví dụ đổi không làm khung lỗi thời; khung giúp bạn đoán chỗ cần kiểm tra.

   </details>

4. Câu nào đúng về thứ tự học của khóa này và khóa 2?
   - Khóa này đứng trước và không cần khóa 2; khóa 2 là bước tiếp theo, dùng bốn đặc tính ở đây làm nền.
   - Phải học xong khóa 2 mới hiểu được khóa này.
   - Khóa 2 thay thế khóa này nên có thể bỏ qua khóa này.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Khóa này đứng trước và không cần khóa 2; khóa 2 là bước tiếp theo, dùng bốn đặc tính ở đây làm nền.

   - Khóa này đứng trước và không cần khóa 2; khóa 2 là bước tiếp theo, dùng bốn đặc tính ở đây làm nền.
     - **Đúng.** Bộ khóa chọn một chiều học, nối tiếp theo lộ trình.
   - Phải học xong khóa 2 mới hiểu được khóa này.
     - **Sai.** Ngược lại: khóa này không đòi kiến thức nào từ khóa 2.
   - Khóa 2 thay thế khóa này nên có thể bỏ qua khóa này.
     - **Sai.** Hai khóa bổ sung cho nhau: một khóa nói về phía máy, một khóa nói về phía người.

   </details>
