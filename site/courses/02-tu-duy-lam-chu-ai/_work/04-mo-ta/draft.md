## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ không cần viết một dòng code nào, nhưng sẽ có trong tay thứ quyết định xem app sau này có dùng được hay không:

- Viết được bản brief một trang cho **Pocket Ledger** (app quản lý chi tiêu cá nhân bằng VND) với bốn phần chính: thêm khoản chi, danh mục, ngân sách tháng và dashboard.
- Nhờ Claude đóng vai người phản biện brief, tự trả lời các câu hỏi nó nêu ra và sửa lại thành bản v0.2.
- Phân biệt được ba lớp của Description (sản phẩm, quy trình, cách AI cư xử) và viết được tiêu chí "thế nào là xong" ở dạng kiểm tra được.

Bạn nhớ giữ lại bản brief này sau khi học xong: sang khóa 4, chúng mình sẽ dùng chính nó để bắt đầu dựng app.

## Description không chỉ là viết prompt

Ở khóa 1 (bài Điều hướng), bạn đã thấy một tính cách rất rõ của Claude: nó bám sát từng chữ bạn viết. Điều gì bạn không viết ra, Claude buộc phải tự đoán. **Description** (mô tả) — chữ D thứ hai trong khung 4D — chính là cách bạn thu hẹp khoảng trống để AI bớt phải đoán mò.

Nhiều người mới nghĩ Description chỉ đơn giản là gõ một câu prompt thật dài. Thực ra, khung AI Fluency chia Description thành ba kỹ năng con tương ứng với ba lớp thông tin bạn cần truyền đạt cho AI: mô tả sản phẩm cần có (Product Description), mô tả quy trình làm việc (Process Description), và mô tả cách AI nên cư xử trong lúc làm (Performance Description).

{{BLOCK:table-ba-lop}}

Trong thực tế, người dùng thường bỏ sót những mảnh ghép rất quan trọng của một bản mô tả. Theo báo cáo *The AI Fluency Index* của Anthropic (công bố ngày 23/2/2026, phân tích 9.830 cuộc trò chuyện nhiều lượt trên claude.ai trong một tuần từ 20 đến 26/1/2026):

- 51,1% cuộc trò chuyện có hành vi làm rõ mục tiêu trước khi nhờ giúp.
- 41,1% có đưa ví dụ về kết quả tốt.
- 17,6% xác định đối tượng đọc hoặc sử dụng đầu ra.
- Chỉ 10,1% hỏi Claude về cách tiếp cận trước khi bắt tay vào làm.

Theo cách đọc của khóa, đây đều là những thứ rất nên có trong một bản mô tả đầy đủ (khóa không ghép từng hành vi này vào riêng chữ D nào vì chưa xác minh bảng ghép gốc). Bạn cũng cần lưu ý giới hạn của số liệu: mẫu khảo sát chỉ diễn ra trong một tuần trên claude.ai, nghiêng về nhóm người dùng sớm, và các con số chỉ phản ánh tương quan chứ không chứng minh quan hệ nhân quả.

{{BLOCK:note-chi-so-mo-ta}}

Nếu mỗi lần mở một cuộc trò chuyện mới bạn lại phải gõ lại từng ấy thứ thì rất mất công. **Brief** chính là bản Description được viết ra giấy một lần để dùng đi dùng lại nhiều lần.

## Chuỗi mô tả: từ lời người dùng đến chỉ dẫn cho AI

Để thấy rõ vì sao một ý tưởng hay đôi khi biến thành một sản phẩm khó dùng, bạn có thể hình dung quá trình đưa ý tưởng thành hiện thực như một **chuỗi mô tả** gồm bốn mắt xích:

1. Lời người dùng
2. Yêu cầu sản phẩm
3. Đặc tả
4. Chỉ dẫn cho AI

Lưu ý nhỏ: "chuỗi mô tả" là cách nhìn của khóa giúp bạn dễ lần tìm vấn đề, không phải thuật ngữ chính thức của Anthropic.

{{BLOCK:fig-chuoi-mo-ta}}

Mỗi mắt xích là một lần bạn "dịch" ý định từ dạng này sang dạng khác. Và giống như dịch ngôn ngữ, mỗi lần dịch đều có nguy cơ làm rơi mất ý ban đầu. Hãy xem một ví dụ minh họa với Pocket Ledger (đây là ví dụ do khóa tự soạn để minh họa, không phải kết quả chạy thật):

- **Lời người dùng:** "Cuối tháng mình không biết tiền đi đâu."
- **Yêu cầu sản phẩm:** "Xem tổng chi theo danh mục của tháng này."
- **Đặc tả:** "Mỗi khoản chi có số tiền (số nguyên, VND), danh mục, ngày."
- **Chỉ dẫn cho AI:** Yêu cầu kèm ví dụ có số cụ thể để Claude biết chính xác cần tính và hiển thị thế nào.

Từ góc nhìn này, có một thói quen rất đáng luyện (đây là nhận định của khóa, không dựa trên nguồn ngoài): khi thấy app chạy đúng kỹ thuật mà vẫn không dùng được, hãy nghi ngờ phần mô tả trước khi nghi lỗi kỹ thuật. Bạn chỉ cần lần ngược từ mắt xích 4 về mắt xích 1 để xem ý định đã bị rơi ở khâu dịch nào.

Trong các dạng mô tả, việc viết ra tiêu chí "xong" có thể kiểm tra được theo kiểu đạt hoặc trượt (đạt/không đạt) là dạng chính xác nhất. Bạn sẽ dùng ngay cách viết này ở phần tiếp theo.

## Một bản brief tốt có gì

Một bản brief không cần dài hàng chục trang, nhưng cần trả lời đủ tám phần cơ bản để người đọc — và Claude — không phải đoán những chỗ quan trọng.

{{BLOCK:table-brief}}

Khi viết brief, bẫy phổ biến nhất của người mới là dùng toàn tính từ cảm tính như "đẹp", "nhanh", "dễ dùng" hay "dữ liệu an toàn". Những từ này nghe thì xuôi tai, nhưng không ai kiểm tra nổi thế nào là đạt. Bạn cần chuyển chúng từ dạng "yếu" sang dạng "mạnh" — tức là kiểm tra được. Các con số xuất hiện trong bảng ví dụ dưới đây chỉ mang tính minh họa; khi viết brief của riêng bạn, bạn tự chọn con số phù hợp với nhu cầu của mình.

{{BLOCK:table-yeu-manh}}

Một nguyên tắc giúp bạn đỡ áp lực khi viết: ở mục **Câu hỏi còn mở**, bạn hoàn toàn được phép ghi thẳng là "chưa quyết". Ghi "chưa quyết" tốt hơn nhiều so với việc đoán đại một câu trả lời rồi viết vào brief như thể bạn đã chốt chắc chắn.

Cuối cùng, nhớ lại bài **Delegation (giao việc)** ở trước: bạn có thể nhờ Claude nháp, gợi ý cấu trúc hoặc sắp xếp lại câu chữ cho gọn, nhưng người quyết định nội dung trong brief phải là bạn.

{{BLOCK:tip-claude-nhap}}

## Thử ngay (1): viết brief v0.1 theo mẫu

Bây giờ bạn hãy dành khoảng 20 đến 30 phút để điền vào mẫu brief dưới đây, tạo thành bản **Pocket Ledger brief v0.1**.

{{BLOCK:template-brief}}

Nếu ngồi trước trang giấy trắng mà thấy bí, bạn có thể dùng lại prompt ở bài giới thiệu để nhờ Claude hỏi ngược lại về ý tưởng của bạn. Bạn trả lời các câu hỏi đó bằng chính lời của mình, rồi chỉ nhờ Claude sắp xếp lại câu chữ cho gọn — đừng nhờ nó quyết định thay bạn xem app nên có tính năng gì.

Khi điền mẫu, bạn giữ giúp mình ba quy tắc nhỏ sau:

- **Với mỗi tính năng (thêm khoản chi, danh mục, ngân sách tháng, dashboard):** ghi rõ hành vi của app, ít nhất một ví dụ có số cụ thể, và ít nhất một trường hợp biên (chẳng hạn người dùng nhập số tiền 0, nhập nhầm số tiền, hoặc bước qua tháng mới).
- **Với mục "Khi nào coi là xong":** viết từ 3 đến 5 kiểm tra cụ thể sao cho một người khác cầm máy lên làm thử là trả lời được ngay "đạt" hoặc "không đạt".
- **Giữ an toàn dữ liệu:** nhớ lại hộp bảo mật ở bài Delegation, bạn tuyệt đối không dán dữ liệu tài chính thật của mình vào brief hay vào khung chat với Claude. Khi cần ví dụ có số, cứ dùng số tự bịa.

## Thử ngay (2): nhờ Claude phản biện, rồi sửa

Viết xong bản nháp đầu tiên chưa phải là hết việc. Giờ là lúc kiểm tra xem bản mô tả của bạn còn kẽ hở nào khiến người làm app phải tự đoán hay không.

**Bước 1: Đọc brief mẫu và tự đoán chỗ yếu.**
Dưới đây là một bản brief mẫu do khóa soạn sẵn cho Pocket Ledger (cố ý để nhiều chỗ còn yếu). Trước khi mở phần giải đáp, bạn thử đọc qua và tự đoán xem nếu đưa cho Claude phản biện, nó sẽ chỉ ra những điểm nào.

{{BLOCK:brief-mau}}

{{BLOCK:predict-reveal-phan-bien}}

**Bước 2: Nhờ Claude phản biện brief của bạn.**
Bây giờ, bạn mở `claude.ai`, dán prompt phản biện dưới đây kèm theo bản **brief v0.1** bạn vừa tự viết ở phần Thử ngay (1).

{{BLOCK:prompt-phan-bien}}

**Bước 3: Đối chiếu với lần chạy thật trên brief mẫu.**
Để bạn dễ hình dung Claude phản ứng ra sao, dưới đây là kết quả chạy thật khi đưa bản brief mẫu và chính prompt trên cho Claude.

{{BLOCK:run-phan-bien}}

Khi thử chạy 3 lần độc lập trên cùng bản brief mẫu đó, mình quan sát thấy một điểm rất đáng chú ý: cả 3 lần Claude đều chỉ ra đúng ba vấn đề cốt lõi giống nhau:

1. **"Không cần đăng nhập" đi cùng "dữ liệu an toàn" hoặc "dùng được trên điện thoại lẫn máy tính"** rất khó cùng đúng một lúc: lưu cục bộ trên trình duyệt thì dễ mất sạch khi xóa cache hoặc đổi máy, còn muốn đồng bộ giữa hai thiết bị thì lại cần một dạng danh tính.
2. **Brief chỉ có "thêm" khoản chi mà thiếu sửa hoặc xóa** (chỗ này người soạn không cố ý gài vào, nhưng cả 3 lần Claude đều tự phát hiện ra — vì với tiền VND, gõ nhầm giữa 50.000 và 500.000 rất dễ làm hỏng cả ngân sách).
3. **Phần "Khi nào coi là xong" không kiểm tra được** vì "chạy ổn" và "dễ dùng" đều là cảm nhận chủ quan.

Còn câu chữ diễn đạt và các tình huống biên khác (như xóa danh mục đã có khoản chi, qua tháng mới, múi giờ, số âm hoặc hoàn tiền, trạng thái chưa có dữ liệu...) thì mỗi lần chạy Claude nêu một khác. Những con số cụ thể mà Claude gợi ý trong câu trả lời (như tải dưới 2 giây, điểm Lighthouse từ 90 trở lên, tối đa 3 thao tác hay dưới 10 giây) chỉ là ví dụ của Claude, không phải tiêu chuẩn bắt buộc bạn phải theo.

**Bước 4: Tự trả lời và nâng cấp brief lên v0.2.**
Từ phần phản biện Claude vừa trả về cho brief của riêng bạn, hãy đọc kỹ 3 câu hỏi quan trọng nhất ở cuối. Bạn **tự trả lời** cả 3 câu hỏi đó (đừng nhờ Claude trả lời hộ), rồi sửa lại brief thành bản **v0.2** và lưu lại cẩn thận để dùng cho khóa 4.

{{BLOCK:note-gioi-han-phan-bien}}

Cuối cùng, nhớ lấy tinh thần của **Discernment (thẩm định)**: Claude chỉ nhìn thấy những chữ bạn viết ra, nên nó không thể đọc được ý định còn nằm trong đầu bạn. Một lượt phản biện sắc sảo từ AI rất có ích để bịt lỗ hổng logic, nhưng nó không thay thế được việc hỏi người dùng thật — hoặc nhìn lại chính nhu cầu của bạn, vì với Pocket Ledger, chính bạn là người dùng đầu tiên.

## Kiểm tra nhanh

Trước khi khép lại bài học, bạn làm nhanh bài kiểm tra nhỏ dưới đây để chốt lại những điểm cốt lõi về Description nhé.

{{BLOCK:quickcheck}}
