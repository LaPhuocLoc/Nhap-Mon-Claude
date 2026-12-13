# Tổng kết khóa 2: bốn năng lực thành một checklist

## Học xong bài này bạn làm được gì

Đi hết những bài vừa rồi, bạn đã đi qua một vòng khá đầy đủ cách làm việc cùng Claude qua các tình huống thực tế. Bài tổng kết này không nhồi thêm khái niệm mới, mà giúp bạn gom mọi thứ lại cho gọn trước khi bước sang chặng tiếp theo:

- Nhắc lại trọn vẹn bốn năng lực của khung AI Fluency (4D): **Delegation** (giao việc), **Description** (mô tả), **Discernment** (thẩm định) và **Diligence** (chịu trách nhiệm).
- Cầm trong tay một **checklist một trang** để dùng ngay cho công việc thật của bạn, dù là viết báo cáo, làm bảng tính hay nhờ AI dựng giao diện.
- Nắm rõ khóa kế tiếp trong lộ trình 9 khóa và hiểu vì sao thứ tự học được sắp xếp như vậy.

![Bốn năng lực của khung AI Fluency: Delegation, Description, Discernment, Diligence. Giữa Description và Discernment có một vòng lặp: bạn thấy chỗ lệch, nói lại cho rõ, rồi kiểm lại.](diagrams/tong-ket-4d.svg)

> [!NOTE]
> **Khung này từ đâu ra**
>
> Khung AI Fluency (4D) do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển trong giai đoạn 2023–2024; Anthropic hợp tác làm khóa học bằng tiếng Anh “AI Fluency: Framework & Foundations” trên Anthropic Academy (14 bài, khoảng 4 giờ theo trang khóa học). Phần nghĩa tiếng Việt trong ngoặc ở lần đầu mỗi bài (giao việc, mô tả, thẩm định, chịu trách nhiệm) là cách dịch của khóa, không phải tên chính thức của Anthropic. Tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0.

## Bốn năng lực nhìn lại

Khung AI Fluency (4D) do Dakan (Ringling College of Art and Design) và Feller (University College Cork) phát triển trong giai đoạn 2023–2024, sau đó hợp tác cùng Anthropic xây dựng thành khóa học *AI Fluency: Framework & Foundations*. Trong khóa học này, mình giữ tên tiếng Anh của bốn năng lực đó, kèm cách gọi tiếng Việt gần gũi với thao tác hằng ngày của bạn:

- **Delegation (giao việc):** Bạn quyết định chiến lược xem phần nào nên giao cho AI và phần nào mình phải giữ lại. Ví dụ với app chi tiêu bằng VND xuyên suốt khóa, bạn có thể giao Claude phác thảo giao diện hay viết phần tính toán, nhưng chính bạn quyết định app cần tính năng gì và cách tính nào mới hợp thói quen tiêu dùng của mình.
- **Description (mô tả):** Bạn nói rõ với AI về sản phẩm muốn tạo, cách làm và kết quả mong đợi. Thay vì bảo chung chung "làm giúp mình chỗ nhập chi tiêu", bạn mô tả rõ số tiền dùng VND nguyên, hiển thị theo kiểu Việt Nam và nói rõ phần nào không được tự ý sửa.
- **Discernment (thẩm định):** Bạn đánh giá một cách có phê phán cả kết quả Claude trả ra, cách Claude làm lẫn hành vi của nó, rồi tinh chỉnh lại. Với app chi tiêu, đây là lúc bạn thử những con số bình thường lẫn những ca dễ sai, đọc lại xem kết quả có khớp không rồi mới yêu cầu sửa.
- **Diligence (chịu trách nhiệm):** Bạn chịu trách nhiệm về công việc có AI hỗ trợ qua việc cùng tạo ra, minh bạch khi cần và chỉ đưa ra dùng khi đã kiểm tra kỹ. Nói đơn giản, Claude là người phụ, còn bạn mới là người quyết định có đưa sản phẩm đó ra sử dụng hay không.

Một điểm rất quan trọng cần nhớ: bốn năng lực này không đi theo một đường thẳng từ bước 1 tới bước 4 rồi xong. Trong lúc làm việc thật, bạn sẽ quay lại bất kỳ năng lực nào khi thấy cần. Có khi đang thẩm định kết quả, bạn chợt nhận ra phần này vốn không nên giao cho AI tự quyết, thế là bạn quay lại bước Delegation. Và phần lớn thời gian bạn làm việc với Claude sẽ nằm ở **vòng lặp giữa Description và Discernment**: bạn mô tả yêu cầu, Claude trả kết quả, bạn soi chỗ lệch rồi mô tả lại cho rõ hơn.

## Những gì các lần chạy thật của khóa cho thấy

Từ bài 05 đến bài 07, mình đã cho chạy thử thật với Claude trên chính bài toán app chi tiêu bằng VND. Mỗi tình huống chỉ chạy từ 1 đến 3 lần, nên đây không phải một tỷ lệ chung để kết luận Claude giỏi hay dở ở mức bao nhiêu phần trăm, mà là những gì hiện ra ngay trước mắt khi làm việc thật:

- **Claude làm rất tốt ở những phần quen thuộc:** Các phép chia hóa đơn VND chia dư đúng ở 3/3 lần. Ở phần giao diện, Claude tạo đủ ba trạng thái hiển thị ở 3/3 lần, xử lý định dạng tiền `vi-VN` quen thuộc và biết che email trong nhật ký hoạt động (log) ở 3/3 lần.
- **Claude hay lệch ở vùng rìa, môi trường, dữ liệu cá nhân và câu chữ:** Với ca chia hóa đơn cho 0 người, hàm im lặng trả về danh sách rỗng thay vì báo lỗi. Hàm tính theo tháng cộng cả khoản lương vào chi tiêu ở 3/3 lần. Khi gặp file dữ liệu bị hỏng, 2/3 lần chạy làm xóa mất dữ liệu cũ. Ô nhập tiền chấp nhận `"1,5"` và `"1.5"` (hiểu thành 15 đồng) ở 2/3 lần. Ở phần server, khi gửi 50 request tạo bản ghi thì đủ cả 50 bản ghi, nhưng trong 3 lần chạy số lượng `id` khác nhau chỉ là 11, 11 và 14 (tức có bị trùng). Hàm lọc theo tháng bị lệch do múi giờ. Trên giao diện, dù có báo lỗi, tổng tiền vẫn hiện `"0 ₫"` ở 3/3 lần khi đọc code, và cả 4 nhãn (`label`) trên biểu mẫu đều thiếu gắn kết `for` với ô nhập ở 3/3 lần. Còn trong log, email được che kỹ nhưng phần ghi chú (`note`) cá nhân của người dùng lại bị in nguyên văn ra ở 3/3 lần.

Điều đáng chú ý là ở bước tiếp theo: khi mình chỉ ra đúng điểm lệch vừa quan sát được, các bản sửa sau đó (mỗi bản chỉ chạy kiểm tra lại một lần) đều xử lý được các điểm đã nêu. Nói cách khác, Claude không hoàn hảo ngay từ lượt đầu, nhưng trong những lần thử này, khi mình thẩm định kỹ và mô tả trúng chỗ cần sửa thì bản sửa xử lý được.

> [!IMPORTANT]
> **Những gì các lần chạy thật của khóa này cho thấy**
>
> Trong vài lần thử của mình ngày 13/12/2026 với Claude Sonnet 5.5 (mỗi tình huống 1 đến 3 lần, không phải tỷ lệ chung): hàm chia hóa đơn VND chia dư đúng ở 3/3 lần nhưng im lặng sai khi chia cho 0 người; server lưu file chạy 50 request cùng lúc đủ bản ghi nhưng id trùng, và ở 2/3 lần xóa mất dữ liệu cũ khi file hỏng; hàm cộng cả lương vào “chi tiêu” và lệch tháng theo múi giờ; ô nhập tiền chấp nhận “1,5” như 15 đồng ở 2/3 lần; log che email nhưng in nguyên ghi chú ở 3/3 lần; giao diện có đủ ba trạng thái tải, rỗng, lỗi ở 3/3 lần nhưng hiện tổng “0 ₫” khi lỗi, và form có nhãn không gắn với ô ở 3/3 lần. Ở các bản sửa của bài (mỗi bản một lần chạy), trong một lần chạy mỗi bản, các điểm đã nêu đều được xử lý. Bài học không phải “model hay sai” hay “model hay đúng”, mà là: lỗi nằm ở chỗ bạn chưa kiểm.

## Checklist một trang

Thay vì phải nhớ lý thuyết dài dòng, bạn có thể gói toàn bộ khung 4D lại thành một checklist ngắn gọn trên một trang. Với mỗi năng lực, chỉ có từ 1 đến 3 câu hỏi ngắn, nhưng đủ dùng cho nhiều đầu việc mà AI tham gia hỗ trợ: từ viết một đoạn code nhỏ, dựng giao diện, tổng hợp số liệu cho đến soạn một bản báo cáo ở công ty.

Cách dùng đơn giản nhất là in tờ checklist này ra bàn làm việc hoặc lưu sẵn vào ứng dụng ghi chú trên máy của bạn. Trước khi bạn tin vào một câu trả lời của Claude hay gửi kết quả đó cho người khác dùng, hãy dành một hai phút lướt qua từng câu hỏi trong khung bên dưới.

> [!TIP]
> **Checklist một trang theo 4D trước khi bạn tin hoặc tung ra một thứ AI giúp làm**
>
> Delegation
> - Mình đã tách việc ra chưa? Phần nào giao cho AI (viết nháp, code lặp), phần nào mình giữ (quyết định gì thì đúng với người dùng, có nên phát hành không)?
>
> Description
> - Prompt có nói rõ sản phẩm là gì, làm cho ai, “xong” trông thế nào, và những giá trị rìa phải xử lý (số tiền VND, tiếng Việt có dấu, danh sách rỗng) không?
> - “Làm cho đẹp” đã đổi thành yêu cầu kiểm được chưa?
>
> Discernment
> - Mình đã chạy thật, thử giá trị rìa, hỏi “ngầm giả định gì?” chưa?
> - Mình đã soi đủ năm lăng kính (tính đúng, chịu được đời thực, đúng bài toán, trải nghiệm, trách nhiệm) chưa?
> - Mình đã đi qua các trạng thái tải, rỗng, lỗi và đọc câu chữ tiếng Việt bằng giọng người dùng chưa?
>
> Diligence
> - Mình biết dữ liệu của người dùng đi đâu, đã xin đồng ý, và khóa không nằm trong code chưa?
> - Mình có nói rõ phần nào do AI làm (với người review, với người dùng) chưa?
> - Mình có cách dừng hoặc gỡ nhanh nếu có sự cố chưa?

## Thử ngay: một đầu việc thật qua bốn câu hỏi

Lý thuyết chỉ thực sự có ích khi bạn đặt nó lên một việc thật của chính mình. Trong tuần này, bạn hãy chọn một đầu việc bạn đang cần làm, mở `claude.ai`, dán prompt mẫu ở dưới vào rồi thay phần mô tả bằng việc của bạn.

Trước khi tự chạy, bạn hãy xem qua một lần chạy thật của mình cho app chi tiêu bằng VND: nhờ Claude lập kế hoạch 4D ngắn gọn cho tính năng "xuất báo cáo chi tiêu tháng ra file CSV". Khi đọc câu trả lời của Claude bên dưới, bạn đừng vội gật đầu ngay mà hãy thử đặt mình vào vai người thẩm định (**Discernment**):

- Có câu nào Claude trả lời còn chung chung, hoặc đưa ra những gợi ý kỹ thuật nghe có vẻ chuyên nghiệp nhưng bạn chưa kiểm chứng lại không?
- Trong các ca thử Claude gợi ý, ca nào thực sự là "ca ở rìa" dễ gây lỗi khi gặp tiếng Việt có dấu, số tiền VND hay dữ liệu đặc biệt?
- Nếu đây là app của bạn, bạn sẽ giữ lại ý nào và yêu cầu Claude làm rõ thêm ý nào trước khi bắt tay vào làm?

Xem xong ví dụ này, bạn hãy điền đầu việc thật của mình vào prompt mẫu và chạy thử ngay nhé.

Prompt mình chạy (Claude Sonnet 5.5, 13/12/2026):

```text
Mình muốn thêm tính năng "xuất báo cáo chi tiêu tháng ra file CSV" cho app chi tiêu cá nhân bằng VND mà mình đang làm với sự giúp đỡ của AI. Hãy lập cho mình một kế hoạch ngắn (tối đa 14 dòng) theo bốn câu hỏi:
1. Giao việc: phần nào mình có thể giao cho AI, phần nào mình nên tự quyết?
2. Mô tả: mình cần nói rõ những gì trong prompt để AI làm đúng?
3. Thẩm định: mình sẽ kiểm kết quả bằng cách nào (nêu ít nhất ba ca thử cụ thể, kể cả ca tiếng Việt có dấu và số tiền VND)?
4. Chịu trách nhiệm: trước khi cho người khác dùng, mình cần xem lại điều gì?
```

Output thật, nguyên văn:

```text
**Kế hoạch xuất CSV chi tiêu tháng (≤14 dòng)**

**1. Giao việc**
- Giao AI: viết hàm xuất CSV, gom nhóm theo danh mục, định dạng ngày, viết test, làm nút/menu xuất.
- Mình tự quyết: cột nào có trong file, dùng mã hóa nào (UTF-8 có BOM để Excel đọc đúng tiếng Việt), dấu phân cách (`,` hay `;`), số tiền ghi thô (`45000`) hay có dấu chấm, lưu file ở đâu.

**2. Mô tả (nội dung prompt)**
- Bối cảnh: ngôn ngữ/framework, cấu trúc dữ liệu giao dịch hiện có (ngày, danh mục, ghi chú, số tiền VND là số nguyên).
- Yêu cầu: các cột và thứ tự, định dạng ngày `dd/MM/yyyy`, UTF-8 BOM, escape dấu phẩy/ngoặc kép/xuống dòng trong ghi chú, dòng tổng cuối file.
- Ràng buộc: không dùng số thực cho tiền, không sửa code khác, tháng không có giao dịch thì vẫn xuất file có tiêu đề.

**3. Thẩm định (ca thử)**
- Ca tiếng Việt: ghi chú "Cà phê sữa đá – quán Bà Năm" → mở bằng Excel/Google Sheets, không lỗi font.
- Ca tiền: 1.250.000 ₫ và 500 ₫ → file ghi đúng `1250000`, `500`; tổng khớp với màn hình app.
- Ca đặc biệt: ghi chú có dấu phẩy và ngoặc kép (`Mua "sách", bút`) → không vỡ cột; tháng trống → chỉ có dòng tiêu đề; giao dịch ngày 01 và 31 → vào đúng tháng.

**4. Chịu trách nhiệm**
- Tự đọc lại code AI viết, chạy test, đối chiếu tổng với dữ liệu thật.
- Kiểm tra quyền riêng tư (file chứa dữ liệu tài chính, nơi lưu/chia sẻ), chống CSV injection (ghi chú bắt đầu bằng `=`, `+`, `-`, `@`), và thử trên cả Excel lẫn điện thoại trước khi đưa người khác dùng.
```

Đây là output thật, chỉ để minh họa cách hỏi. Các khẳng định kỹ thuật trong đó (như UTF-8 có BOM cho Excel, CSV injection) là output minh họa của model, mình chưa kiểm bằng nguồn ngoài; hãy tự kiểm trước khi tin. Prompt và output giữ nguyên văn như đã chạy nên dùng cách gọi tên tiếng Việt của bốn câu hỏi.

```text
Mình muốn [mô tả một đầu việc thật trong tuần này, ví dụ: thêm tính năng X vào app, viết báo cáo Y, tổng hợp phản hồi Z] và mình sẽ nhờ AI giúp. Hãy lập cho mình kế hoạch ngắn theo bốn câu hỏi:
1. Delegation: phần nào giao cho AI, phần nào mình tự quyết?
2. Description: mình cần nói rõ những gì trong prompt để AI làm đúng?
3. Discernment: mình sẽ kiểm kết quả bằng cách nào (nêu ít nhất ba ca thử cụ thể, gồm một ca ở rìa)?
4. Diligence: trước khi cho người khác dùng, mình cần xem lại điều gì?
Nếu thông tin mình đưa chưa đủ để lập kế hoạch, hãy hỏi lại mình thay vì đoán.
```

## Tiếp theo: khóa 3

Sau khi hoàn thành khóa 2, chặng kế tiếp trong lộ trình 9 khóa sẽ là **Khóa 3: Hệ sinh thái Claude và chọn model** ([vào xem khóa 3](../../03-he-sinh-thai-va-chon-model/index.html)).

Sở dĩ lộ trình sắp xếp theo thứ tự này là để bạn vững Delegation, Description, Discernment và Diligence ngay trên giao diện quen thuộc trước, rồi mới mở rộng sang việc hiểu toàn bộ hệ sinh thái Claude và cách chọn đúng model cho từng loại việc. Chuyện gói tài khoản cho từng khóa mình ghi trong khung ngay bên dưới.

Từ hôm nay, bất cứ khi nào bạn giao một việc cho Claude, hãy tập thói quen ghi chú nhanh lại hai dòng: *chỗ Claude làm đúng như bạn đoán* và *chỗ Claude đi lệch khỏi ý bạn*. Giữ thói quen đó một thời gian, bạn sẽ dần thấy rõ hơn Claude hay đúng ở đâu và hay lệch ở đâu.

> [!NOTE]
> **Bước tiếp theo: khóa 3**
>
> Khóa kế tiếp trong lộ trình 9 khóa là Khóa 3: Hệ sinh thái Claude và chọn model. Khóa này vẫn chỉ cần tài khoản claude.ai (gói Free học được; một số tính năng chỉ có ở gói trả phí, bài nào cần sẽ ghi rõ). Từ khóa 4 (Claude Code nhập môn), với tài khoản cá nhân, bạn mới cần gói trả phí Pro trở lên (Claude Code cũng dùng được với tài khoản Team, Enterprise hoặc Console/API). Khóa 2 này không có chứng chỉ: phần kiểm tra cuối khóa chỉ để bạn tự đánh giá.

## Kiểm tra nhanh

Dưới đây là bốn câu hỏi tình huống ngắn xoay quanh bốn năng lực 4D và lộ trình khóa tiếp theo. Bạn làm thử để tự kiểm tra lại những gì mình vừa đi qua nhé.

1. Bạn thấy Claude viết ra một trang chạy được nhưng hiện “Tổng chi 0 ₫” khi tải lỗi. Năng lực nào trong khung 4D gắn trực tiếp nhất với việc phát hiện ra điều này?
   - Discernment: đi qua các trạng thái và đọc kết quả bằng mắt người dùng.
   - Delegation: vì đáng lẽ không nên nhờ AI viết giao diện.
   - Diligence: vì đây là vấn đề pháp lý.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Discernment: đi qua các trạng thái và đọc kết quả bằng mắt người dùng.

   - Discernment: đi qua các trạng thái và đọc kết quả bằng mắt người dùng.
     - **Đúng.** Con số này không làm trang vỡ nên chỉ lộ khi bạn tự đi qua trạng thái lỗi.
   - Delegation: vì đáng lẽ không nên nhờ AI viết giao diện.
     - **Sai.** Delegation là quyết định giao phần nào; lỗi này không nói là không nên giao.
   - Diligence: vì đây là vấn đề pháp lý.
     - **Sai.** Đây là chất lượng trải nghiệm; chịu trách nhiệm bắt đầu khi bạn đưa ra dùng.

   </details>

2. Vòng lặp giữa Description và Discernment hoạt động thế nào?
   - Bạn thấy chỗ lệch khi thẩm định, nói lại đúng điều đã thấy trong lần mô tả tiếp theo, rồi kiểm lại.
   - Bạn chỉ nói “sửa cho tốt hơn” cho đến khi ổn.
   - Bạn thẩm định xong thì không quay lại mô tả nữa.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Bạn thấy chỗ lệch khi thẩm định, nói lại đúng điều đã thấy trong lần mô tả tiếp theo, rồi kiểm lại.

   - Bạn thấy chỗ lệch khi thẩm định, nói lại đúng điều đã thấy trong lần mô tả tiếp theo, rồi kiểm lại.
     - **Đúng.** Các bản sửa trong bài 05 và 06 đều làm theo cách này.
   - Bạn chỉ nói “sửa cho tốt hơn” cho đến khi ổn.
     - **Sai.** Câu chung chung không chỉ ra ca nào lệch.
   - Bạn thẩm định xong thì không quay lại mô tả nữa.
     - **Sai.** Bốn năng lực không đi theo đường thẳng; bạn quay lại khi cần.

   </details>

3. Trước khi cho bạn bè dùng app chi tiêu có gọi Claude API, việc nào thuộc Diligence?
   - Biết dữ liệu nào được gửi lên, xin đồng ý, giữ khóa ngoài code, và nói rõ phần AI.
   - Chạy lại prompt đến khi output đẹp.
   - Chọn model rẻ nhất.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Biết dữ liệu nào được gửi lên, xin đồng ý, giữ khóa ngoài code, và nói rõ phần AI.

   - Biết dữ liệu nào được gửi lên, xin đồng ý, giữ khóa ngoài code, và nói rõ phần AI.
     - **Đúng.** Đây là các mục chính của checklist bài 07.
   - Chạy lại prompt đến khi output đẹp.
     - **Sai.** Đó là vòng Description và Discernment.
   - Chọn model rẻ nhất.
     - **Sai.** Chọn model là chủ đề của khóa 3, không phải việc chịu trách nhiệm ở đây.

   </details>

4. Câu nào đúng về khóa kế tiếp?
   - Khóa 3 là Hệ sinh thái Claude và chọn model, vẫn chỉ cần claude.ai; từ khóa 4 mới cần gói trả phí.
   - Khóa 3 cấp chứng chỉ sau khi làm xong khóa 2.
   - Khóa 3 yêu cầu gói Pro trở lên ngay từ bài đầu.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Khóa 3 là Hệ sinh thái Claude và chọn model, vẫn chỉ cần claude.ai; từ khóa 4 mới cần gói trả phí.

   - Khóa 3 là Hệ sinh thái Claude và chọn model, vẫn chỉ cần claude.ai; từ khóa 4 mới cần gói trả phí.
     - **Đúng.** Theo lộ trình 9 khóa.
   - Khóa 3 cấp chứng chỉ sau khi làm xong khóa 2.
     - **Sai.** Khóa này không hứa chứng chỉ.
   - Khóa 3 yêu cầu gói Pro trở lên ngay từ bài đầu.
     - **Sai.** Theo lộ trình, khóa 1 đến 3 chỉ cần claude.ai; gói Pro bắt đầu từ khóa 4 với tài khoản cá nhân.

   </details>
