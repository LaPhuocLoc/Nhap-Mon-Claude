<!-- BLOCK:fig-tong-ket-4d -->
::: figure diagrams/tong-ket-4d.svg
Bốn năng lực của khung AI Fluency: Delegation, Description, Discernment, Diligence. Giữa Description và Discernment có một vòng lặp: bạn thấy chỗ lệch, nói lại cho rõ, rồi kiểm lại.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-nguon-4d -->
::: callout note Khung này từ đâu ra
Khung AI Fluency (4D) do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển trong giai đoạn 2023–2024; Anthropic hợp tác làm khóa học bằng tiếng Anh “AI Fluency: Framework & Foundations” trên Anthropic Academy (14 bài, khoảng 4 giờ theo trang khóa học). Phần nghĩa tiếng Việt trong ngoặc ở lần đầu mỗi bài (giao việc, mô tả, thẩm định, chịu trách nhiệm) là cách dịch của khóa, không phải tên chính thức của Anthropic. Tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-nhin-lai-lan-chay -->
::: callout verify Những gì các lần chạy thật của khóa này cho thấy
Trong vài lần thử của mình ngày 13/12/2026 với Claude Sonnet 5.5 (mỗi tình huống 1 đến 3 lần, không phải tỷ lệ chung): hàm chia hóa đơn VND chia dư đúng ở 3/3 lần nhưng im lặng sai khi chia cho 0 người; server lưu file chạy 50 request cùng lúc đủ bản ghi nhưng id trùng, và ở 2/3 lần xóa mất dữ liệu cũ khi file hỏng; hàm cộng cả lương vào “chi tiêu” và lệch tháng theo múi giờ; ô nhập tiền chấp nhận “1,5” như 15 đồng ở 2/3 lần; log che email nhưng in nguyên ghi chú ở 3/3 lần; giao diện có đủ ba trạng thái tải, rỗng, lỗi ở 3/3 lần nhưng hiện tổng “0 ₫” khi lỗi, và form có nhãn không gắn với ô ở 3/3 lần. Ở các bản sửa của bài (mỗi bản một lần chạy), trong một lần chạy mỗi bản, các điểm đã nêu đều được xử lý. Bài học không phải “model hay sai” hay “model hay đúng”, mà là: lỗi nằm ở chỗ bạn chưa kiểm.
:::
<!-- /BLOCK -->
<!-- BLOCK:checklist-mot-trang -->
::: callout tip Checklist một trang theo 4D trước khi bạn tin hoặc tung ra một thứ AI giúp làm
Delegation
- Mình đã tách việc ra chưa? Phần nào giao cho AI (viết nháp, code lặp), phần nào mình giữ (quyết định gì thì đúng với người dùng, có nên phát hành không)?

Description
- Prompt có nói rõ sản phẩm là gì, làm cho ai, “xong” trông thế nào, và những giá trị rìa phải xử lý (số tiền VND, tiếng Việt có dấu, danh sách rỗng) không?
- “Làm cho đẹp” đã đổi thành yêu cầu kiểm được chưa?

Discernment
- Mình đã chạy thật, thử giá trị rìa, hỏi “ngầm giả định gì?” chưa?
- Mình đã soi đủ năm lăng kính (tính đúng, chịu được đời thực, đúng bài toán, trải nghiệm, trách nhiệm) chưa?
- Mình đã đi qua các trạng thái tải, rỗng, lỗi và đọc câu chữ tiếng Việt bằng giọng người dùng chưa?

Diligence
- Mình biết dữ liệu của người dùng đi đâu, đã xin đồng ý, và khóa không nằm trong code chưa?
- Mình có nói rõ phần nào do AI làm (với người review, với người dùng) chưa?
- Mình có cách dừng hoặc gỡ nhanh nếu có sự cố chưa?
:::
<!-- /BLOCK -->
<!-- BLOCK:run-ke-hoach-4d -->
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
<!-- /BLOCK -->
<!-- BLOCK:prompt-thu-ngay -->
```text
Mình muốn [mô tả một đầu việc thật trong tuần này, ví dụ: thêm tính năng X vào app, viết báo cáo Y, tổng hợp phản hồi Z] và mình sẽ nhờ AI giúp. Hãy lập cho mình kế hoạch ngắn theo bốn câu hỏi:
1. Delegation: phần nào giao cho AI, phần nào mình tự quyết?
2. Description: mình cần nói rõ những gì trong prompt để AI làm đúng?
3. Discernment: mình sẽ kiểm kết quả bằng cách nào (nêu ít nhất ba ca thử cụ thể, gồm một ca ở rìa)?
4. Diligence: trước khi cho người khác dùng, mình cần xem lại điều gì?
Nếu thông tin mình đưa chưa đủ để lập kế hoạch, hãy hỏi lại mình thay vì đoán.
```
<!-- /BLOCK -->
<!-- BLOCK:callout-khoa-3 -->
::: callout note Bước tiếp theo: khóa 3
Khóa kế tiếp trong lộ trình 9 khóa là Khóa 3: Hệ sinh thái Claude và chọn model. Khóa này vẫn chỉ cần tài khoản claude.ai (gói Free học được; một số tính năng chỉ có ở gói trả phí, bài nào cần sẽ ghi rõ). Từ khóa 4 (Claude Code nhập môn), với tài khoản cá nhân, bạn mới cần gói trả phí Pro trở lên (Claude Code cũng dùng được với tài khoản Team, Enterprise hoặc Console/API). Khóa 2 này không có chứng chỉ: phần kiểm tra cuối khóa chỉ để bạn tự đánh giá.
:::
<!-- /BLOCK -->
<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn thấy Claude viết ra một trang chạy được nhưng hiện “Tổng chi 0 ₫” khi tải lỗi. Năng lực nào trong khung 4D gắn trực tiếp nhất với việc phát hiện ra điều này?"
  options:
    - { text: "Discernment: đi qua các trạng thái và đọc kết quả bằng mắt người dùng.", correct: true, explain: "Con số này không làm trang vỡ nên chỉ lộ khi bạn tự đi qua trạng thái lỗi." }
    - { text: "Delegation: vì đáng lẽ không nên nhờ AI viết giao diện.", correct: false, explain: "Delegation là quyết định giao phần nào; lỗi này không nói là không nên giao." }
    - { text: "Diligence: vì đây là vấn đề pháp lý.", correct: false, explain: "Đây là chất lượng trải nghiệm; chịu trách nhiệm bắt đầu khi bạn đưa ra dùng." }
- id: q2
  prompt: "Vòng lặp giữa Description và Discernment hoạt động thế nào?"
  options:
    - { text: "Bạn thấy chỗ lệch khi thẩm định, nói lại đúng điều đã thấy trong lần mô tả tiếp theo, rồi kiểm lại.", correct: true, explain: "Các bản sửa trong bài 05 và 06 đều làm theo cách này." }
    - { text: "Bạn chỉ nói “sửa cho tốt hơn” cho đến khi ổn.", correct: false, explain: "Câu chung chung không chỉ ra ca nào lệch." }
    - { text: "Bạn thẩm định xong thì không quay lại mô tả nữa.", correct: false, explain: "Bốn năng lực không đi theo đường thẳng; bạn quay lại khi cần." }
- id: q3
  prompt: "Trước khi cho bạn bè dùng app chi tiêu có gọi Claude API, việc nào thuộc Diligence?"
  options:
    - { text: "Biết dữ liệu nào được gửi lên, xin đồng ý, giữ khóa ngoài code, và nói rõ phần AI.", correct: true, explain: "Đây là các mục chính của checklist bài 07." }
    - { text: "Chạy lại prompt đến khi output đẹp.", correct: false, explain: "Đó là vòng Description và Discernment." }
    - { text: "Chọn model rẻ nhất.", correct: false, explain: "Chọn model là chủ đề của khóa 3, không phải việc chịu trách nhiệm ở đây." }
- id: q4
  prompt: "Câu nào đúng về khóa kế tiếp?"
  options:
    - { text: "Khóa 3 là Hệ sinh thái Claude và chọn model, vẫn chỉ cần claude.ai; từ khóa 4 mới cần gói trả phí.", correct: true, explain: "Theo lộ trình 9 khóa." }
    - { text: "Khóa 3 cấp chứng chỉ sau khi làm xong khóa 2.", correct: false, explain: "Khóa này không hứa chứng chỉ." }
    - { text: "Khóa 3 yêu cầu gói Pro trở lên ngay từ bài đầu.", correct: false, explain: "Theo lộ trình, khóa 1 đến 3 chỉ cần claude.ai; gói Pro bắt đầu từ khóa 4 với tài khoản cá nhân." }
:::
<!-- /BLOCK -->
