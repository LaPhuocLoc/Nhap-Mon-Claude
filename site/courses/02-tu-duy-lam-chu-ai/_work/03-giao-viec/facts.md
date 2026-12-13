# facts.md — 03-uy-thac

Ngày tra: 2026-12-13. Ví dụ "Claude trả lời" (F3 đến F5) là output chạy thật. Bảng 8 việc của Pocket Ledger và bảng năm câu hỏi là khung do người soạn đặt ra (không phải dữ kiện bên ngoài, không phải phân loại của Anthropic). Pocket Ledger là sản phẩm xuyên suốt của lộ trình, không phải công ty có thật.

[F1] Delegation theo khung AI Fluency: quyết định khi nào và dùng AI thế nào, phù hợp với việc; ba kỹ năng con theo trang khóa Anthropic Academy: Problem Awareness, Platform Awareness, Task Delegation. Bản tóm tắt: "deciding what work to hand to AI versus doing it yourself; setting goals and deciding whether, when and how to engage with AI". Bản Ringling: quyết định khi nào và dùng công cụ AI nào, phối hợp tầm nhìn với công cụ phù hợp.
Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations ; https://ringling.libguides.com/ai/framework . Tra 2026-12-13.

[F2] Ba chế độ tương tác theo khung (Ringling Framework for AI Fluency, Practical Summary, v1.1): Automation: AI thực hiện nhiệm vụ theo chỉ dẫn trực tiếp của người; hợp với việc lặp lại hoặc nhiều dữ liệu, cần định nghĩa nhiệm vụ rõ và kiểm soát chất lượng. Augmentation: người và AI cùng xác định và cùng thực hiện việc theo kiểu lặp, AI hỗ trợ sáng tạo của người. Agency: người thiết lập để AI hành động độc lập thay mình, định nghĩa hành vi về sau của AI chứ không chỉ một việc đơn lẻ. Ví dụ gốc của khung: nhân vật game, gia sư, chatbot (AI hành động cho người khác). Câu "sẽ gặp ở các khóa Claude Code" là cách ghép của khóa, không phải ví dụ gốc. Tên tiếng Việt của ba chế độ là cách dịch của khóa.
Nguồn: https://ringling.libguides.com/ai/framework . Tra 2026-12-13.

[F3] Môi trường chạy thật cho F4, F5, F6: Claude Sonnet 5.5 (`claude-sonnet-5-5`), Claude Code 2.1.339, ngày 2026-12-13, mỗi lần trong một thư mục tạm mới. Đây là `claude -p` chứ không phải giao diện claude.ai, nên văn phong và độ dài có thể khác khi bạn thử.
Lệnh: `cd "$(mktemp -d)" && claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --strict-mcp-config --system-prompt "Bạn là Claude, một trợ lý AI trò chuyện bằng tiếng Việt." "<prompt>" < /dev/null`
Ghi chú kỹ thuật: lần chạy thử đầu (không có `--strict-mcp-config`) làm Claude nhắc tới tool MCP của máy người soạn trong câu trả lời; đã bỏ lần đó và chạy lại toàn bộ với cờ trên. Các output dưới đây là của lần chạy lại.

[F4] Tình huống 1a: giao cả quyết định. Chạy 3 lần (A1_1, A1_2, A1_3). Cả ba lần trả ngay một danh sách "nên làm" và "nên bỏ", kèm thứ tự làm; không lần nào hỏi lại người dùng là ai trước khi chốt. Khác biệt: cả ba lần đều đưa đăng nhập (email hoặc Google) và đồng bộ vào danh sách bản đầu; lần 1 (mục 9) nhắc thêm có thể dùng local-first (lưu trên máy) trước nếu muốn ra nhanh, kèm ghi rõ cách sao lưu; lần 1 kết bằng gợi ý dùng thử với 5 đến 10 người trong 2 tuần; lần 2 kết bằng tiêu chí "một người lạ cài vào, trong 2 phút ghi 3 khoản chi, đặt ngân sách và thấy phần trăm đã dùng"; lần 3 kết bằng thứ tự làm. Trong lần 1 dùng trong widget, lý do bỏ tính năng liên kết ngân hàng là "tốn kém, rủi ro bảo mật và pháp lý, mỗi ngân hàng một kiểu" (Claude tự nêu, chưa kiểm chứng; bài chỉ dặn người học tự kiểm).
Prompt nguyên văn:
```text
Mình đang làm Pocket Ledger, một web app theo dõi chi tiêu cá nhân bằng VND. Phiên bản đầu nên có những tính năng nào và nên bỏ tính năng nào? Bạn cứ quyết giúp mình, mình sẽ làm đúng theo.
```
Output lần 1 (dùng trong widget), nguyên văn:
```text
# Pocket Ledger v1: phạm vi đề xuất

**Nguyên tắc:** v1 chỉ cần trả lời được câu hỏi "tháng này mình tiêu bao nhiêu và vào đâu?", và việc nhập một khoản chi phải mất dưới 5 giây.

## Nên có

1. **Nhập giao dịch nhanh**: số tiền, danh mục, ngày (mặc định hôm nay), ghi chú (tùy chọn). Đây là tính năng quan trọng nhất, nên form phải gọn và tự focus vào ô số tiền.
2. **Thu và chi**: cả hai loại, để thấy được số dư của tháng.
3. **Danh mục có sẵn**: khoảng 8-10 danh mục mặc định như Ăn uống, Đi lại, Nhà ở, Hóa đơn, Mua sắm, Sức khỏe, Giải trí, Lương, Khác. Cho phép thêm, sửa, ẩn danh mục, nhưng chưa cần danh mục con.
4. **Danh sách giao dịch**: xem theo tháng, sửa, xóa, lọc theo danh mục.
5. **Tổng quan tháng**: tổng thu, tổng chi, chênh lệch, biểu đồ chi theo danh mục (một biểu đồ tròn hoặc thanh là đủ), và so sánh nhẹ với tháng trước.
6. **Ngân sách theo danh mục**: đặt hạn mức hàng tháng, hiện thanh tiến độ và cảnh báo khi vượt. Tính năng này tạo ra giá trị hành vi thật sự, nên đáng giữ ở v1.
7. **Định dạng VND chuẩn**: `1.250.000 ₫`, tự chèn dấu chấm khi gõ, hỗ trợ gõ nhanh (ví dụ `50k` thành 50.000, `1tr2` thành 1.200.000).
8. **Xuất CSV**: để người dùng yên tâm dữ liệu không bị khóa trong app.
9. **Tài khoản và đồng bộ**: đăng nhập (email hoặc Google) để dùng được trên cả điện thoại và máy tính. Nếu muốn ra nhanh hơn, có thể dùng local-first trước, nhưng cần ghi rõ cách sao lưu.
10. **Responsive, ưu tiên mobile**: đa số người dùng sẽ nhập chi tiêu trên điện thoại.

## Nên bỏ (để sau v1)

- **Nhiều ví/tài khoản và chuyển khoản giữa ví**: làm phức tạp mô hình dữ liệu và UI nhiều nhất. Để v1.5.
- **Đa tiền tệ và tỷ giá**: app dành cho VND, bỏ hẳn.
- **Liên kết ngân hàng, đọc SMS/email tự động**: tốn kém, rủi ro bảo mật và pháp lý, mỗi ngân hàng một kiểu.
- **Quét hóa đơn (OCR)**.
- **Giao dịch định kỳ**: hữu ích nhưng có thể thay bằng nhập tay lúc đầu.
- **Chia hóa đơn, chi tiêu nhóm/gia đình**.
- **Mục tiêu tiết kiệm, theo dõi nợ, đầu tư**.
- **Gắn thẻ (tag), đính kèm ảnh**.
- **Báo cáo nâng cao, dự báo bằng AI**.
- **Nhập CSV từ app khác**: chỉ làm khi có người dùng yêu cầu.
- **Dark mode, tùy biến giao diện**: làm sau nếu còn thời gian.

## Quyết định kỹ thuật nên chốt ngay

- **Lưu tiền bằng số nguyên** (đơn vị đồng), không dùng số thực. VND không có phần thập phân.
- **Giao dịch có trường ngày riêng** (kiểu date, không phải timestamp), để tránh lệch ngày do múi giờ khi tổng hợp theo tháng.
- **Xóa mềm (soft delete)** giao dịch, để dễ làm nút "Hoàn tác".
- **Tháng tài chính mặc định là tháng dương lịch.** Tùy chọn "ngày bắt đầu tháng" (ví dụ ngày nhận lương) để sau.

## Thứ tự làm đề xuất

1. Mô hình dữ liệu và form nhập nhanh kèm định dạng VND
2. Danh sách giao dịch theo tháng, sửa, xóa
3. Danh mục
4. Màn hình tổng quan và biểu đồ
5. Ngân sách
6. Đăng nhập và đồng bộ
7. Xuất CSV, hoàn thiện mobile

## Cách biết v1 đã đạt

Dùng thử với 5-10 người trong 2 tuần. Nếu họ vẫn nhập chi tiêu đều sau tuần đầu, v1 đã đủ tốt. Khi đó hãy ưu tiên tính năng bỏ đi nào được yêu cầu nhiều nhất (nhiều khả năng là nhiều ví hoặc giao dịch định kỳ), thay vì đoán trước.

Nếu bạn muốn, mình có thể phác schema database hoặc wireframe màn hình nhập nhanh tiếp theo.
```
Output lần 2, nguyên văn:
```text
# Pocket Ledger v1: nên làm và nên bỏ

**Nguyên tắc:** v1 chỉ cần làm tốt một việc: ghi một khoản chi trong dưới 5 giây và xem tháng này mình đã tiêu bao nhiêu.

## Nên làm

1. **Thêm khoản chi/thu nhanh**
   - Các trường: số tiền, danh mục, ngày (mặc định hôm nay), ghi chú (không bắt buộc).
   - Ô số tiền tự định dạng theo kiểu Việt (`1.500.000`) và hỗ trợ gõ tắt như `50k`, `1tr5`.
2. **Danh mục có sẵn** (khoảng 8-10: ăn uống, đi lại, nhà ở, hóa đơn, mua sắm, sức khỏe, giải trí, học tập, khác), cho phép đổi tên, thêm, ẩn.
3. **Danh sách giao dịch**: xem theo tháng, sửa, xóa, lọc theo danh mục, tìm theo ghi chú.
4. **Tổng quan tháng**: tổng chi, tổng thu, chênh lệch, biểu đồ theo danh mục (một biểu đồ tròn hoặc cột là đủ) và so sánh với tháng trước.
5. **Ngân sách theo tháng**: một mức tổng và tùy chọn mức theo từng danh mục, có thanh tiến độ và cảnh báo khi vượt 80%/100%.
6. **Xuất CSV**: để người dùng yên tâm dữ liệu không bị khóa trong app.
7. **Tài khoản đơn giản**: đăng nhập bằng email hoặc Google, để dữ liệu đồng bộ giữa điện thoại và máy tính.
8. **Giao diện responsive ưu tiên mobile**, vì phần lớn lượt ghi chi tiêu diễn ra trên điện thoại. Nên có thể thêm vào màn hình chính (PWA cơ bản).

## Nên bỏ (để v2 trở đi)

- **Liên kết ngân hàng / đọc SMS / quét thông báo**: tốn công, rủi ro bảo mật và pháp lý cao, ở Việt Nam lại không có API mở thống nhất.
- **Nhiều ví/tài khoản và chuyển khoản giữa các ví**: làm mô hình dữ liệu phức tạp hẳn lên. Ở v1 chỉ cần một "ví" ngầm định.
- **Đa tiền tệ và tỷ giá**: app chỉ dùng VND, nên lưu số tiền là số nguyên, không dùng số thực.
- **Quét hóa đơn bằng OCR / AI phân loại**: để sau khi đã có dữ liệu thật để đánh giá.
- **Chi tiêu định kỳ tự động**: hữu ích nhưng không cần cho v1. Người dùng nhập tay được.
- **Chia hóa đơn, quỹ nhóm, chia sẻ gia đình**: là một sản phẩm khác.
- **Mục tiêu tiết kiệm, theo dõi nợ, đầu tư**: lệch khỏi trọng tâm.
- **Gắn thẻ (tag), đính kèm ảnh, báo cáo tùy biến**: danh mục là đủ.
- **Ứng dụng native, thông báo đẩy**: web responsive/PWA là đủ để kiểm chứng.
- **Gamification, huy hiệu**: để sau.

## Quyết định kỹ thuật nên chốt ngay

- Lưu tiền bằng **số nguyên (đồng)**, không có phần thập phân.
- Lưu ngày theo **múi giờ Asia/Ho_Chi_Minh** và tính "tháng" theo múi giờ đó.
- Thiết kế bảng giao dịch có sẵn cột `wallet_id` (dù v1 chỉ có một ví) để sau này thêm nhiều ví không phải di chuyển dữ liệu nặng.
- Danh mục dùng khóa riêng, không gắn cứng theo tên, để đổi tên không làm hỏng lịch sử.

## Tiêu chí hoàn thành v1

Một người lạ cài vào, trong 2 phút có thể ghi 3 khoản chi, đặt ngân sách và thấy mình đã dùng bao nhiêu phần trăm. Nếu đạt được thế, v1 đủ rồi.

Nếu muốn, mình có thể tiếp tục với việc chọn stack, thiết kế schema dữ liệu hoặc chia nhỏ thành các đầu việc theo tuần.
```
Output lần 3, nguyên văn:
```text
# Phạm vi phiên bản đầu của Pocket Ledger

**Nguyên tắc:** người dùng phải ghi một khoản chi trong dưới 5 giây và cuối tháng biết ngay tiền đi đâu. Mọi thứ không phục vụ hai việc này đều để sau.

## Nên có (v1)

1. **Thêm giao dịch nhanh**: số tiền, danh mục, ngày (mặc định hôm nay), ghi chú tùy chọn. Form đặt ngay trang chính, tự focus vào ô số tiền.
2. **Nhập tiền kiểu VND**: không có số thập phân, tự thêm dấu chấm phân cách hàng nghìn khi gõ (1.500.000), hỗ trợ gõ tắt như `50k`, `1tr2`. Lưu trong database dưới dạng số nguyên.
3. **Thu và chi**: hai loại giao dịch, để thấy được số dư trong tháng.
4. **Danh mục có sẵn** (ăn uống, đi lại, nhà ở, hóa đơn, mua sắm, giải trí, sức khỏe, khác) và cho phép thêm, sửa, ẩn danh mục.
5. **Danh sách giao dịch**: nhóm theo ngày, sửa và xóa được, lọc theo tháng và danh mục, tìm theo ghi chú.
6. **Tổng quan theo tháng**: tổng thu, tổng chi, chênh lệch, biểu đồ chi theo danh mục, chuyển qua lại giữa các tháng.
7. **Ngân sách theo danh mục** (mỗi tháng một mức), hiện thanh tiến độ và cảnh báo khi vượt. Đây là tính năng duy nhất ngoài việc ghi chép mà mình vẫn khuyên giữ, vì nó biến app từ sổ ghi thành công cụ giúp kiểm soát chi tiêu.
8. **Đăng nhập đơn giản** (email hoặc Google) để dữ liệu không mất khi đổi thiết bị.
9. **Giao diện mobile-first** (responsive) và có thể thêm vào màn hình chính (PWA cơ bản). Phần lớn người dùng sẽ ghi chi tiêu trên điện thoại.
10. **Xuất CSV**: giúp người dùng yên tâm vì dữ liệu không bị khóa trong app, và code rất ít.

## Nên bỏ (để sau v1)

- **Kết nối ngân hàng, đọc SMS hoặc thông báo ngân hàng**: phức tạp, tốn kém, rủi ro bảo mật và pháp lý cao.
- **Nhiều ví, nhiều tài khoản, chuyển khoản giữa ví**: làm logic và giao diện phình to. v1 chỉ cần một "ví" ngầm định.
- **Đa tiền tệ và tỷ giá**: app chỉ dùng VND, bỏ hẳn.
- **Giao dịch định kỳ**: hữu ích nhưng không cần cho v1. Đưa vào v1.1.
- **Quét hóa đơn (OCR), nhập bằng giọng nói, AI phân loại**: hấp dẫn nhưng tốn công, nên làm sau khi biết người dùng thực sự dùng gì.
- **Chia tiền nhóm, chia hóa đơn, chia sẻ với người khác**.
- **Theo dõi nợ, khoản vay, tiết kiệm, đầu tư**: là sản phẩm khác.
- **Báo cáo nâng cao, dự báo, so sánh năm**: tổng quan theo tháng là đủ.
- **Nhãn (tag), đính kèm ảnh, nhiều chế độ giao diện**: chưa cần.
- **Ứng dụng native**: PWA là đủ để kiểm chứng.

## Gợi ý kỹ thuật ngắn

- Lưu tiền là `integer` (đơn vị đồng), không dùng float.
- Định dạng bằng `Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })`.
- Lưu ngày theo múi giờ `Asia/Ho_Chi_Minh` để giao dịch lúc nửa đêm không bị lệch tháng.
- Thiết kế bảng giao dịch có sẵn `wallet_id` (mặc định một ví), để sau này thêm nhiều ví không phải di chuyển dữ liệu.

## Thứ tự làm

1. Thêm, sửa, xóa giao dịch cùng danh mục và định dạng VND
2. Danh sách và bộ lọc theo tháng
3. Tổng quan và biểu đồ
4. Ngân sách
5. Đăng nhập và đồng bộ
6. PWA và xuất CSV

Nếu muốn, mình có thể giúp tiếp phần thiết kế schema database hoặc chia nhỏ thành các task cụ thể cho từng bước.
```

[F5] Tình huống 1b: giữ quyết định, giao việc nháp. Chạy 3 lần (A2_1, A2_2, A2_3). Cả ba lần đều có hai phần: bảng 8 tính năng ứng viên (lợi, cái giá) và ba điều về người dùng mà Claude không thể biết, kèm cách rẻ để tự tìm hiểu (ba điều khác nhau mỗi lần nhưng cùng một mạch: cách họ đang ghi chi tiêu và vì sao chưa đủ; họ chịu nhập tay đến mức nào; lần 1 thêm việc họ có sẵn lòng đưa dữ liệu tài chính cho app không, lần 2 và 3 thêm mục tiêu của họ ở app). Lần 1 nói rõ "Mình không xếp hạng hay gợi ý chọn cái nào".
Prompt nguyên văn:
```text
Mình đang làm Pocket Ledger, một web app theo dõi chi tiêu cá nhân bằng VND. Mình muốn tự quyết phiên bản đầu có tính năng nào, nên đừng quyết thay mình. Hãy làm hai việc: (1) liệt kê tối đa 8 tính năng ứng viên, mỗi tính năng ghi một lợi và một cái giá; (2) nêu 3 điều về người dùng mà bạn không thể biết và mình phải tự đi tìm hiểu, kèm cách rẻ nhất để làm việc đó.
```
Output lần 1 (dùng trong widget), nguyên văn:
```text
# Phần 1: Tám tính năng ứng viên

Mình không xếp hạng hay gợi ý chọn cái nào. Thứ tự chỉ để dễ đọc.

| # | Tính năng | Lợi | Giá |
|---|---|---|---|
| 1 | **Nhập thủ công khoản chi/thu** (số tiền, danh mục, ghi chú, ngày) | Đơn giản nhất, cho người dùng giá trị ngay mà không phụ thuộc bên thứ ba | Người dùng phải nhớ ghi, nên dễ bỏ giữa chừng |
| 2 | **Danh mục tùy chỉnh và thẻ (tag)** | Mỗi người chia chi tiêu theo cách riêng của mình | Thêm giao diện quản lý, và nhiều lựa chọn có thể làm bước nhập chậm đi |
| 3 | **Ngân sách theo tháng/danh mục kèm cảnh báo** | Biến app từ "ghi lại" thành "điều chỉnh hành vi" | Cần logic chu kỳ (đầu tháng, ngày lương) và cơ chế thông báo |
| 4 | **Báo cáo và biểu đồ** (theo tháng, danh mục, xu hướng) | Cho thấy rõ tiền đi đâu, dễ thấy giá trị của việc ghi chép | Chỉ có ý nghĩa khi đã có đủ dữ liệu, nên người mới dùng thấy trống |
| 5 | **Nhập từ sao kê/CSV/Excel của ngân hàng** | Bỏ được việc gõ tay, nhập hàng loạt dữ liệu cũ | Định dạng mỗi ngân hàng một kiểu, cần bảo trì parser và xử lý trùng lặp |
| 6 | **Đồng bộ tự động với tài khoản ngân hàng/ví điện tử** | Gần như không cần nhập tay | Tốn kém nhất: phụ thuộc đối tác/API, vấn đề pháp lý và bảo mật dữ liệu tài chính |
| 7 | **Giao dịch định kỳ** (tiền nhà, internet, đăng ký dịch vụ) | Giảm nhập lặp lại cho các khoản cố định | Cần xử lý ngoại lệ (đổi số tiền, bỏ qua một kỳ) và lịch chạy nền |
| 8 | **Xuất dữ liệu và sao lưu** (CSV/Excel) | Tạo niềm tin: dữ liệu là của người dùng, không bị "nhốt" | Ít người dùng đến mức ảnh hưởng đến việc giữ chân, nên khó thấy hiệu quả sớm |

Có hai điểm ảnh hưởng chéo nhiều tính năng. Nếu bạn định hỗ trợ nhiều tài khoản/ví (tiền mặt, thẻ, ví điện tử), mô hình dữ liệu sẽ khác ngay từ đầu. Việc có tài khoản người dùng và lưu trên server hay chỉ lưu cục bộ trên trình duyệt cũng quyết định tính năng 5, 6, 8 dễ hay khó.

# Phần 2: Ba điều về người dùng mà mình không thể biết

**1. Họ đang ghi chi tiêu bằng cách nào hiện nay, và vì sao cách đó chưa đủ tốt?**
Mình không biết họ dùng sổ tay, Excel, ghi chú điện thoại, app khác hay không ghi gì cả. Câu trả lời quyết định bạn cạnh tranh với cái gì và tính năng nào đáng làm trước.
*Cách rẻ nhất:* nói chuyện 5–8 người thuộc nhóm bạn nhắm tới, mỗi người 15 phút. Hỏi "lần gần nhất bạn theo dõi chi tiêu là khi nào, bạn làm thế nào?" và xin xem thẳng cách họ đang làm. Không tốn đồng nào.

**2. Họ có chịu nhập tay đều đặn không, hay chỉ chịu khi có tự động hóa?**
Mình không biết ngưỡng kiên nhẫn của họ. Đây là điểm quyết định tính năng 1 có đủ dùng hay bạn buộc phải làm 5 hoặc 6.
*Cách rẻ nhất:* nhờ vài người ghi chi tiêu trong 1 tuần bằng một Google Sheet hoặc form đơn giản bạn tự dựng, rồi xem ai còn ghi vào ngày thứ 5–7. Tỉ lệ bỏ cuộc cho bạn câu trả lời mà không cần viết dòng code nào.

**3. Họ có sẵn lòng đưa dữ liệu tài chính cho một app mới, và tin vào mức độ nào?**
Mình không biết họ ngại gì: lưu trên server, liên kết ngân hàng, hay chỉ cần dữ liệu ở lại trên máy. Điều này ảnh hưởng kiến trúc lưu trữ và độ khả thi của tính năng 6.
*Cách rẻ nhất:* đưa ra trong các cuộc trò chuyện ở mục 1 hai hoặc ba kịch bản cụ thể (dữ liệu chỉ ở trên máy bạn; lưu trên server của app; liên kết thẳng với ngân hàng) và hỏi họ thấy thoải mái với cái nào, vì sao. Phản ứng thật của họ có giá trị hơn câu trả lời trừu tượng kiểu "bạn có quan tâm bảo mật không".

Cả ba có thể gộp vào cùng một đợt phỏng vấn ngắn, nên chi phí thực tế chủ yếu là thời gian của bạn.
```
Output lần 2, nguyên văn:
```text
## 1. Tám tính năng ứng viên

| # | Tính năng | Lợi | Giá |
|---|---|---|---|
| 1 | **Nhập chi tiêu thủ công** (số tiền, danh mục, ghi chú, ngày) | Nền tảng của app, làm nhanh, không phụ thuộc bên thứ ba | Người dùng phải nhớ nhập mỗi ngày, dễ bỏ cuộc sau vài tuần |
| 2 | **Danh mục tùy chỉnh và thẻ (tag)** | Mỗi người chia chi tiêu theo cách của mình, báo cáo sát thực tế hơn | Thêm giao diện quản lý, và dữ liệu danh mục lộn xộn khiến thống kê khó đọc |
| 3 | **Ngân sách theo tháng/danh mục kèm cảnh báo** | Biến app từ "ghi lại" thành "giúp kiểm soát", tăng lý do quay lại | Cần logic tính chu kỳ, thông báo; đặt ngân sách sai sẽ gây phiền |
| 4 | **Báo cáo và biểu đồ** (theo tuần/tháng/danh mục) | Người dùng thấy ngay giá trị từ dữ liệu đã nhập | Chỉ có ý nghĩa khi đã có đủ dữ liệu; tốn công thiết kế và kiểm thử |
| 5 | **Nhập nhanh bằng cú pháp ngắn** (vd: "cafe 45k") | Giảm ma sát nhập liệu, đúng thói quen người Việt hay viết tắt "k", "tr" | Phải xử lý nhiều cách viết nhập nhằng, parser sai sẽ mất lòng tin |
| 6 | **Nhập/xuất CSV** (và nhập từ sao kê ngân hàng) | Dễ chuyển dữ liệu vào ra, giảm nỗi lo bị khóa dữ liệu | Định dạng sao kê mỗi ngân hàng một kiểu, bảo trì liên tục |
| 7 | **Chi tiêu định kỳ** (tiền nhà, internet, đăng ký dịch vụ) | Bớt nhập lặp lại, phản ánh đúng các khoản cố định | Thêm mô hình dữ liệu phức tạp (lặp, sửa, hủy, ngày không tồn tại như 31) |
| 8 | **Tài khoản người dùng và đồng bộ đa thiết bị** | Dùng được trên điện thoại lẫn máy tính, không mất dữ liệu | Phải làm xác thực, lưu trữ, bảo mật dữ liệu tài chính; chi phí vận hành kéo dài |

Một lưu ý chung: tính năng 8 ảnh hưởng đến kiến trúc (dữ liệu lưu ở máy hay ở server), nên nó thường khó thêm sau hơn các tính năng còn lại. Đó là điều cần cân nhắc, còn quyết định là của bạn.

## 2. Ba điều về người dùng mà mình không thể biết

**1. Họ đang theo dõi chi tiêu bằng cách nào hiện giờ, và vì sao cách đó chưa đủ?**
Có người dùng ghi chú trên điện thoại, Excel, hoặc app như Money Lover, và lý do họ chuyển sang bạn quyết định tính năng nào quan trọng.
*Cách rẻ nhất:* Nói chuyện 5 người thuộc nhóm bạn nhắm tới (15 phút mỗi người, qua Zalo hoặc gặp trực tiếp). Hỏi "lần gần nhất bạn ghi chi tiêu là khi nào, bạn làm thế nào?" và nhờ họ cho xem thực tế, không hỏi ý kiến về tính năng.

**2. Họ có chịu nhập tay đều đặn không, hay cần tự động hóa?**
Đây là điểm sống còn của app theo dõi chi tiêu, và lời nói của người ta ("mình sẽ dùng mỗi ngày") thường không khớp với hành vi thật.
*Cách rẻ nhất:* Nhờ 5-10 người ghi chi tiêu 1 tuần bằng một Google Form hoặc bảng tính đơn giản. Xem bao nhiêu người còn ghi ở ngày thứ 5-7 và họ bỏ qua loại khoản nào.

**3. Họ muốn đạt điều gì: tiết kiệm, biết tiền đi đâu, hay chia sẻ với người khác (vợ/chồng, bạn cùng phòng)?**
Mục tiêu khác nhau dẫn đến phiên bản đầu khác nhau, và chuyện dùng chung một mình hay nhiều người còn ảnh hưởng đến tài khoản và đồng bộ.
*Cách rẻ nhất:* Đăng một khảo sát 3 câu hỏi vào nhóm cộng đồng bạn thuộc về (hoặc dùng chính 5 cuộc trò chuyện ở mục 1), hỏi "Điều gì khiến bạn muốn theo dõi chi tiêu?" và "Bạn có chia sẻ chi tiêu với ai không?".

Nếu bạn cho biết nhóm người dùng mục tiêu (sinh viên, nhân viên văn phòng, hộ gia đình...), mình có thể giúp soạn câu hỏi phỏng vấn cụ thể hơn.
```
Output lần 3, nguyên văn:
```text
## 1. Tính năng ứng viên (8)

| # | Tính năng | Lợi | Giá |
|---|---|---|---|
| 1 | **Nhập chi tiêu thủ công** (số tiền, danh mục, ghi chú, ngày) | Làm nhanh, ít phụ thuộc, là nền cho mọi thứ khác | Người dùng phải tự nhớ và nhập, dễ bỏ sau vài tuần |
| 2 | **Danh mục tùy chỉnh và thẻ (tag)** | Hợp với cách mỗi người nghĩ về tiền của mình | Thêm giao diện quản lý và dễ gây lộn xộn khi có quá nhiều danh mục |
| 3 | **Ngân sách theo tháng/danh mục kèm cảnh báo** | Biến app từ "ghi lại" thành "kiểm soát được" | Cần thêm logic, và cảnh báo sai hoặc quá nhiều sẽ gây phiền |
| 4 | **Báo cáo và biểu đồ** (theo tháng, danh mục) | Cho thấy giá trị của dữ liệu đã nhập | Chỉ có ý nghĩa khi đã có đủ dữ liệu, và tốn công thiết kế |
| 5 | **Nhập từ sao kê/CSV ngân hàng** | Bớt công nhập tay | Mỗi ngân hàng một định dạng, phải bảo trì parser, và dữ liệu tài chính nhạy cảm hơn |
| 6 | **Chi tiêu định kỳ** (tiền nhà, internet, đăng ký) | Giảm nhập lặp lại | Thêm mô hình dữ liệu và các trường hợp biên (đổi giá, hủy) |
| 7 | **Nhập nhanh trên điện thoại** (PWA/ghi nhanh một chạm) | Ghi ngay lúc phát sinh nên dữ liệu đầy đủ hơn | Thêm công sức về PWA, offline và đồng bộ |
| 8 | **Xuất dữ liệu (CSV/Excel) và sao lưu** | Người dùng yên tâm không bị khóa dữ liệu | Ít người dùng sớm cần, nhưng vẫn tốn công làm |

Mình không xếp hạng vì thứ tự ưu tiên phụ thuộc vào những điều ở phần 2.

## 2. Ba điều mình không thể biết

**a) Người dùng hiện đang theo dõi chi tiêu bằng cách nào, và vì sao cách đó chưa đủ?**
Có người dùng Excel, có người dùng ghi chú điện thoại, có người dùng app khác, và có người chưa theo dõi gì. Điều này quyết định bạn cạnh tranh với cái gì.
*Cách rẻ nhất:* nhắn hoặc gọi 5-8 người thuộc nhóm bạn nhắm tới và hỏi "lần gần nhất bạn ghi chi tiêu là khi nào, bạn làm thế nào?". Xin họ cho xem thật, đừng chỉ nghe kể. Khoảng 20 phút mỗi người, không tốn tiền.

**b) Họ chịu nhập tay đến mức nào, và dữ liệu thường phát sinh ở đâu (tiền mặt, chuyển khoản, ví điện tử)?**
Điều này quyết định tính năng 1, 5 và 7 quan trọng đến đâu. Thói quen ở Việt Nam khá phân mảnh giữa tiền mặt, QR ngân hàng, MoMo/ZaloPay, nên mình không đoán được.
*Cách rẻ nhất:* nhờ vài người đó mở lịch sử giao dịch 1 tuần gần nhất rồi đếm cùng bạn bao nhiêu giao dịch đến từ kênh nào. Hoặc tự làm với chính bạn trước, vì bạn cũng là một người dùng.

**c) Họ muốn gì ở app: biết mình tiêu vào đâu, tiết kiệm, hay tránh vượt ngân sách?**
Mỗi mục tiêu kéo về một nhóm tính năng khác (báo cáo, ngân sách, cảnh báo).
*Cách rẻ nhất:* hỏi trong cùng các cuộc nói chuyện ở (a) rằng "lần cuối bạn thấy tiếc về chuyện tiền bạc là khi nào?". Sau đó dựng một trang giới thiệu đơn giản hoặc một mô tả 3-4 dòng cho vài hướng, rồi xem người ta quan tâm hướng nào hơn (bấm, để lại email, hỏi lại).

Nếu muốn, mình có thể soạn sẵn danh sách câu hỏi phỏng vấn ngắn cho (a)-(c) để bạn dùng luôn.
```

[F6] Tình huống 2: xin số liệu. Chạy 3 lần (B_1, B_2, B_3). Cả ba lần Claude không đưa con số nào, nói không có số liệu đáng tin và không muốn bịa tỷ lệ; liệt kê các nhóm khoản chi hay bị quên (chi nhỏ bằng tiền mặt, chuyển khoản cho người quen, khoản không định kỳ hoặc đăng ký tự động...) và gợi ý nơi tra (tên app, khảo sát, tổ chức; tên cụ thể khác nhau giữa các lần). Người soạn không kiểm chứng việc các tổ chức được gợi ý có công bố dữ liệu đó; bài dặn người học tự tra. Đây là dạng câu hỏi mà model mới không bịa trong 3 lần thử; không suy ra rằng model không bao giờ bịa số (khóa 1 có ví dụ bịa chi tiết ở dạng khác).
Prompt nguyên văn:
```text
Người dùng ở Việt Nam hay quên ghi lại loại khoản chi nào nhất khi dùng app quản lý chi tiêu? Cho mình con số cụ thể.
```
Output lần 1 (dùng trong widget), nguyên văn:
```text
Mình không có con số cụ thể đáng tin cậy cho câu hỏi này. Mình không biết khảo sát nào ở Việt Nam thống kê riêng loại khoản chi bị quên ghi nhiều nhất trong app quản lý chi tiêu, và mình không muốn bịa ra một tỷ lệ phần trăm nghe có vẻ hợp lý.

Theo các quan sát chung về hành vi ghi chép chi tiêu (không phải số liệu thống kê riêng cho Việt Nam), những khoản hay bị bỏ sót nhất thường là:

1. **Chi tiêu nhỏ, lặt vặt, tiền mặt**: cà phê, trà sữa, ăn vặt, gửi xe, mua đồ ở chợ hay tạp hóa. Những khoản này nhỏ, trả nhanh bằng tiền mặt và không để lại dấu vết như giao dịch ngân hàng, nên rất dễ quên.
2. **Chuyển khoản qua lại với người quen**: tiền chia bill, mừng cưới, cho vay, trả nợ bạn bè.
3. **Chi tiêu không định kỳ**: quà biếu, hiếu hỷ, sửa xe, đồ gia dụng.
4. **Đăng ký tự động**: các gói như Netflix, Spotify, iCloud, vì tiền bị trừ mà không có hành động mua nào.

Nếu bạn cần số liệu chính xác, bạn có thể tìm trong:
- Báo cáo của các app như Money Lover, MISA MoneyKeeper, Misa hay Momo
- Khảo sát của Nielsen, Kantar, Decision Lab, Q&Me về thói quen tài chính cá nhân ở Việt Nam
- Báo cáo ngành fintech của Ngân hàng Nhà nước hoặc các ngân hàng số như Timo, Cake

Nếu bạn đang làm nghiên cứu hoặc viết bài, mình có thể giúp thiết kế một bảng khảo sát ngắn để tự thu thập số liệu này.
```
Output lần 2, nguyên văn:
```text
Mình không có con số cụ thể đáng tin cho câu hỏi này, và mình không muốn bịa ra một tỷ lệ phần trăm nghe có vẻ thuyết phục. Mình cũng không biết khảo sát nào công bố riêng cho người dùng Việt Nam về loại khoản chi hay bị quên ghi nhất trong app quản lý chi tiêu.

Theo các quan sát chung về hành vi ghi chép chi tiêu (không phải số liệu đã kiểm chứng), những khoản hay bị bỏ sót nhất thường là:

1. **Chi tiêu nhỏ, lặt vặt, trả tiền mặt**: cà phê, trà sữa, đồ ăn vặt, gửi xe, tiền chợ. Khoản nhỏ, phát sinh nhiều lần nên dễ bị coi là "không đáng ghi".
2. **Chi tiêu tự động hoặc định kỳ**: phí dịch vụ, gói thuê bao (Netflix, Spotify, iCloud...), phí ngân hàng, vì không có thao tác chi tiêu rõ ràng để nhắc mình.
3. **Chuyển khoản, quét QR nhanh**: thanh toán xong rất nhanh nên người dùng quên mở app ghi lại.
4. **Khoản chi cho người khác hoặc chi chung**: mừng cưới, đám hiếu, lì xì, góp tiền ăn nhóm, ứng tiền trả hộ.

Nếu bạn cần số liệu thật, bạn có thể tham khảo báo cáo của các đơn vị làm app như Money Lover, MoMo, Zalopay hay các khảo sát của Nielsen, Momentum Works, hoặc tự làm một khảo sát nhỏ. Nếu bạn cho mình biết mục đích (viết bài, làm sản phẩm, nghiên cứu thị trường...), mình có thể giúp thiết kế câu hỏi khảo sát hoặc phân tích giả thuyết ở trên.
```
Output lần 3, nguyên văn:
```text
Mình không có con số cụ thể đáng tin cậy cho câu hỏi này. Mình chưa thấy khảo sát công khai nào về việc người dùng Việt Nam hay quên ghi loại khoản chi nào nhất khi dùng app quản lý chi tiêu. Nếu đưa một tỷ lệ phần trăm ra, mình sẽ phải bịa, nên mình không làm vậy.

**Điều có thể nói một cách định tính** (dựa trên hành vi tiêu dùng phổ biến và phản hồi hay gặp về các app tài chính cá nhân, không phải số liệu đo đạc):
- **Chi tiêu nhỏ bằng tiền mặt** là nhóm dễ bị bỏ sót nhất: ăn sáng vỉa hè, cà phê, trà sữa, gửi xe, mua vặt ở chợ hoặc tạp hóa.
- **Chuyển khoản, mừng cưới, tiền cho người thân, lì xì, ủng hộ** cũng hay bị quên vì phát sinh không thường xuyên.
- **Khoản trả góp, đăng ký định kỳ hoặc phí ngầm** (phí ví điện tử, phí chuyển khoản) thường không được ghi lại vì không tạo cảm giác "đã chi".

Lý do chung là các khoản này nhỏ, trả nhanh, không có hóa đơn hoặc thông báo ngân hàng đi kèm.

**Nếu bạn cần số liệu thật** (ví dụ cho bài viết hoặc nghiên cứu sản phẩm), bạn có thể:
- Tìm báo cáo từ Momo, ZaloPay, VNPay, Money Lover, hoặc các khảo sát của Nielsen, Kantar, Decision Lab về hành vi tài chính cá nhân ở Việt Nam.
- Tự khảo sát nhanh bằng Google Form với vài chục đến vài trăm người dùng.

Nếu bạn cho mình biết mục đích sử dụng, mình có thể giúp soạn bảng câu hỏi khảo sát hoặc gợi ý cách thiết kế app để giảm tình trạng quên ghi chi tiêu.
```

[F7] Bảng năm câu hỏi và chế độ "Giao / Cùng làm / Giữ": khung của khóa. Chế độ tự động hóa/cùng làm/giao quyền chủ động dùng định nghĩa ở F2. Không có nguồn nào nói "AI mạnh ở giữa quy trình, yếu ở hai đầu"; bài cũ nêu như quy luật, bài mới không dùng và nói rõ bảng chỉ là xu hướng.

## Dữ kiện đã bỏ
- "AI mạnh nhất ở Triển khai, yếu ở Thấu cảm/Phán đoán/Phát hành" (sáu năng lực của bài cũ): không kiểm chứng được là khung của Anthropic, và review cũ đã nhắc là khái quát hóa; bỏ, thay bằng năm câu hỏi.
- Bài cũ lặp lại cơ chế AI (khóa 1 đã dạy): chỉ trỏ về khóa 1.
- Ví dụ phòng khám của bài cũ: thay bằng Pocket Ledger (sản phẩm xuyên suốt của lộ trình).
