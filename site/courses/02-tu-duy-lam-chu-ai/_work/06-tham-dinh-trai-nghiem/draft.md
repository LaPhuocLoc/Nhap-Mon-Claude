## Học xong bài này bạn làm được gì

Khi bạn nhờ Claude tạo một màn hình hay một công cụ nhỏ, giao diện mở lên thường nhìn khá gọn ngay từ lần đầu. Nhưng "nhìn gọn" chưa chắc đã dễ dùng. Học xong bài này, bạn sẽ biết cách tự dùng thử một giao diện do AI viết, chỉ ra đúng chỗ gây vướng bằng những chi tiết cụ thể (thay vì nói chung chung là "nhìn hơi rối"), rồi chuyển nhận xét đó thành yêu cầu để Claude sửa lại được.

Để việc kiểm tra không bị cảm tính, bài học dùng khung bốn nguyên tắc gồm: **rõ ràng**, **thứ bậc thông tin**, **tiếp cận** và **phản hồi**. Đây là khung sư phạm riêng của khóa học để bạn dễ nhớ và áp dụng từng bước, không phải một chuẩn ngành bắt buộc.

Cụ thể, bạn sẽ kiểm được những thứ nhìn thấy và đo đếm được ngay trên giao diện: nhãn có gắn đúng với ô nhập không, độ tương phản của chữ có đủ dễ đọc không, các trạng thái đang tải / rỗng / lỗi có hoạt động hợp lý không, và câu chữ tiếng Việt có tự nhiên, dễ hiểu với người dùng không.

Quan trọng hơn, bạn sẽ thấy **Discernment** (thẩm định — đánh giá kỹ đầu ra, quy trình của AI và tinh chỉnh kết quả) nối trực tiếp thành một vòng lặp với **Description** (mô tả): bạn dùng thử và quan sát điều gì chưa ổn, kể rõ điều đã thấy cho Claude, Claude sửa lại, rồi bạn kiểm tra lại một lần nữa.

{{BLOCK:fig-bon-nguyen-tac}}

## “Làm cho đẹp” chưa phải yêu cầu

Khi nói chuyện với một người bạn làm thiết kế, câu nhận xét "màn hình này hơi rối" hay "làm cho đẹp hơn đi" vẫn có tác dụng, vì họ có thể hỏi lại bạn hoặc tự đoán ý. Nhưng khi làm việc với Claude, những lời nhận xét chung chung như vậy không phải là chỉ dẫn rõ ràng. Model không biết chính xác chỗ nào đang làm bạn thấy rối, và cũng không biết "đẹp" theo ý bạn là thay đổi kích thước, màu sắc hay bố cục.

Muốn Claude sửa trúng đích, bạn cần đổi cảm giác mơ hồ thành một điều cụ thể có thể kiểm tra được ngay sau khi sửa:

- Thay vì nói *"nhìn rối quá, chưa biết số nào quan trọng"*, hãy yêu cầu: *"cho số ngân sách còn lại cỡ chữ lớn nhất và đặt lên trên cùng"*.
- Thay vì nói *"bấm vào chữ phía trên ô nhập mà không thấy gì"*, hãy yêu cầu: *"gắn từng nhãn với đúng ô nhập bằng thuộc tính `for` và `id`"*.
- Thay vì nói *"lúc mạng lỗi nhìn cụt lủn quá"*, hãy yêu cầu: *"khi tải dữ liệu bị lỗi thì hiện thông báo tiếng Việt rõ ràng kèm nút **Thử lại** ngay bên dưới"*.

Quy trình làm việc hiệu quả rất đơn giản: **mô tả rõ điều bạn muốn -> xem kết quả Claude tạo ra -> nói đúng khoảng chênh giữa kết quả với điều bạn cần -> lặp lại**. Chỉ cần chỉ đúng khoảng chênh bằng ngôn ngữ kiểm được, bạn không cần biết viết code vẫn điều khiển được Claude sửa giao diện theo ý mình.

{{BLOCK:callout-lam-cho-dep}}

## Bốn màn hình chạy thật

Để không nói lý thuyết suông, mình đã cho **Claude Sonnet 5.5** viết bốn màn hình HTML cho ứng dụng chi tiêu cá nhân bằng VND, mỗi màn hình ứng với một nguyên tắc và mỗi yêu cầu đều chạy lặp 3 lần để xem kết quả ra sao: màn hình danh sách chi tiêu, màn hình tổng quan tháng, form thêm khoản chi (có kèm câu dặn *"Làm cho đẹp"*), và màn hình tải danh sách từ máy chủ.

Phần kiểm tra sau đó được thực hiện bằng `grep` (tìm nhanh các thẻ và thuộc tính trong mã HTML), đọc thông số CSS, tính độ tương phản màu bằng script Python và thử xử lý dữ liệu bằng Node v22; các trang này chưa được dựng lại trên trình duyệt để bấm thử trực tiếp và cũng chưa chạy qua trình đọc màn hình thật.

Dưới đây là những gì hiện ra từ 4 màn hình chạy thật và cách sửa chỉ trong một lượt phản hồi:

**1. Rõ ràng — màn hình danh sách chi tiêu**
- **Chỗ làm tốt:** định dạng tiền tệ đúng kiểu Việt Nam (`vi-VN`, kèm ký hiệu `₫`). Ở 2 trong 3 lần chạy, Claude tự thêm dòng báo danh sách rỗng (*"Chưa có khoản chi nào"*), còn 1 lần bỏ sót.
- **Chỗ vướng:** ở cả **3/3 lần**, bấm nút **Xóa** là xóa thẳng, không hề hỏi xác nhận lại. Ở 1/3 lần, việc thêm khoản mới bật liên tiếp 2 hộp thoại `prompt()` thay vì có form rõ ràng. Đặc biệt, khi thử nhập `"1.500.000"` theo thói quen gõ dấu chấm ngăn hàng nghìn của người Việt, hàm `parseInt("1.500.000", 10)` chạy trên Node v22 trả về kết quả bằng **`1`** vì gặp dấu chấm là dừng đọc.
- **Một bước sửa:** chỉ ra đúng ba điểm này. Claude bổ sung hộp thoại xác nhận trước khi xóa, hiển thị câu nhắc khi danh sách rỗng, và lọc bỏ dấu chấm, dấu phẩy, khoảng trắng cùng ký hiệu tiền trước khi đổi thành số để `"1.500.000"` đọc đúng thành `1500000`.

**2. Thứ bậc thông tin — màn hình tổng quan tháng**
- **Chỗ làm tốt:** bố cục chia thẻ gọn gàng, hiển thị tiền `vi-VN` chính xác.
- **Chỗ vướng:** khi đọc CSS ở cả **3/3 lần**, hai con số chính là "Tổng đã chi" và "Ngân sách còn lại" đều có cùng cỡ chữ `18px`, nên nhìn lướt qua chưa phân biệt được số nào cần ưu tiên xem trước. Ngoài ra, chữ phụ màu xám nhạt ở lần chạy đầu (`#9ca3af`) trên nền trắng chỉ đạt độ tương phản `2.54:1`, lần hai (`#7a8296`) đạt `3.85:1`, còn màu xanh lá `#16a34a` đạt `3.30:1` — đều thấp hơn mức dễ đọc (chỉ màu đỏ `#dc2626` đạt `4.83:1`).
- **Một bước sửa:** yêu cầu đưa ô "Còn lại" lên trước với cỡ chữ `36px` có viền nổi bật và thu nhỏ "Đã chi" xuống `16px`; tăng độ đậm màu chữ phụ lên `#4b5563` (`7.56:1` trên nền trắng, `6.86:1` trên nền xám nhạt `#f2f4f8`), đổi xanh lá sang `#15803d` (`5.02:1`) và đỏ sang `#b91c1c` (`6.47:1`); đồng thời thêm ký hiệu `✓` và `−` đi kèm chữ để người dùng không phải dựa mỗi vào màu sắc để phân biệt.

**3. Tiếp cận — form thêm khoản chi (với lời dặn “Làm cho đẹp”)**
- **Chỗ vướng:** khi dùng `grep` quét cả **3/3 lần**, bản nào cũng có đủ 4 thẻ `<label>` hiện trên màn hình, nhưng số thẻ có thuộc tính `for=` gắn với ô nhập là **0/3**, và số thuộc tính `aria-` hay `role=` cũng là **0/3**. Nghĩa là mắt thường nhìn thấy chữ nhãn, nhưng trình đọc màn hình không biết nhãn đó thuộc về ô nào, và bấm vào chữ nhãn cũng không đưa con trỏ vào ô nhập. Màu thông báo thành công cũng khá nhạt (`#16a34a` đạt `3.30:1` ở hai lần và `#27ae60` đạt `2.87:1` ở một lần), còn chữ trắng trên nền nút `#6366f1` ở lần đầu đạt `4.47:1`. Thêm nữa, ở lần chạy đầu, nếu nhập số tiền bằng `0`, đoạn mã kiểm tra im lặng bỏ qua mà không báo lỗi gì cho người dùng biết.
- **Một bước sửa:** yêu cầu gắn `for=` khớp với `id` cho cả 4 nhãn, thêm `role="alert"` cho thông báo lỗi (báo rõ khi số tiền bằng `0` và đưa con trỏ quay lại ô nhập), thêm `role="status"` và `aria-live="polite"` cho thông báo thành công, đồng thời kéo màu chữ thông báo sang `#15803d` (`5.02:1`) và màu lỗi sang `#be123c` (`6.29:1` trên nền trắng).

**4. Phản hồi — màn hình tải danh sách chi tiêu**
- **Chỗ làm tốt:** ở cả **3/3 lần**, dù đề bài không hề nhắc, Claude vẫn tự viết đủ ba trạng thái cơ bản: *"Đang tải..."*, *"Chưa có khoản chi nào"* (hoặc câu tương đương), và khối `try/catch` để bắt lỗi.
- **Chỗ vướng:** ở cả **3/3 lần**, ô tổng chi tiêu được điền sẵn **`0 ₫`** ngay từ đầu và không đổi khi danh sách rỗng hoặc tải lỗi — người dùng rất dễ hiểu nhầm là mình chưa tiêu đồng nào trong khi thực ra mạng đang lỗi. Khi có sự cố, giao diện chỉ nối thẳng `"Không tải được dữ liệu: " + err.message` (khi thử bằng Node v22 gọi tới cổng đóng, `err.message` trả ra đúng chuỗi kỹ thuật tiếng Anh `"fetch failed"`), hoàn toàn không có nút **Thử lại** (**0/3**), và không có `aria-live` hay `role="status"`/`role="alert"`.
- **Một bước sửa:** hiển thị dấu `"—"` trên nền xám ở ô tổng khi đang tải, rỗng hoặc lỗi, chỉ hiện số tiền thật khi tải xong dữ liệu; giữ lỗi kỹ thuật lại cho phần ghi log kỹ thuật và hiện câu báo tiếng Việt dễ hiểu kèm nút **Thử lại** tự nhận tiêu điểm; bổ sung `role="status"`, `aria-live="polite"` và `aria-busy` để trình đọc màn hình theo dõi được trạng thái.

Nhìn lại cả bốn màn hình một cách chọn lọc: Claude tự làm tốt nhiều phần nền tảng như định dạng tiền `vi-VN` hay tạo sẵn ba trạng thái tải/rỗng/lỗi. Nhưng những lỗi ảnh hưởng trực tiếp tới người dùng thật lại lặp lại ở cả **3/3 lần**: nút Xóa không hỏi lại, hai số chính cùng cỡ chữ, nhãn không gắn vào ô nhập, và ô tổng hiện `"0 ₫"` khi đang lỗi.

Để có thước đo rõ ràng khi kiểm tra phần tiếp cận, bạn nên biết ngưỡng của **WCAG 2.1 mức AA** — đây là chuẩn quốc tế về khả năng tiếp cận (không phải luật Việt Nam, và bài học này không nói tới nghĩa vụ pháp lý nào):

- **Độ tương phản màu chữ:** chữ thường cần từ **4.5:1** trở lên; chữ lớn cần từ **3:1** trở lên (chữ lớn tính từ `18pt` tương đương `24px`, hoặc từ `14pt` tương đương `18.67px` nếu in đậm; không làm tròn số khi đối chiếu).
- **Nhãn và cấu trúc:** nhãn của ô điều khiển phải gắn được với ô nhập bằng mã (`<label>`).
- **Thông báo trạng thái:** phải nhận ra được bằng mã (`role` hoặc thuộc tính phù hợp) để công nghệ hỗ trợ đọc lên mà không làm nhảy vị trí con trỏ của người dùng.
- **Màu sắc:** không dùng màu sắc làm cách duy nhất để truyền đạt thông tin.

{{BLOCK:fig-bon-trang-thai}}
{{BLOCK:steer-bon-nguyen-tac}}
{{BLOCK:callout-wcag}}

## Tiếng Việt trong giao diện

Code chạy đúng và màu sắc đạt chuẩn vẫn chưa đủ nếu câu chữ trên nút bấm và thông báo nghe như dịch máy. Khi dịch vội từ tiếng Anh sang tiếng Việt, các giao diện rất dễ mắc những lỗi gượng gạo hoặc gây hiểu nhầm:

- Nút **"Nộp"** (dịch từ *Submit*) nghe như nộp bài hay nộp phạt, không hợp với việc lưu một khoản chi.
- Câu **"Bạn đã thành công thêm giao dịch"** bị ngược trật tự câu theo kiểu tiếng Anh.
- Thông báo **"Đầu vào không hợp lệ"** dùng thuật ngữ kỹ thuật, người dùng phổ thông không hiểu mình sai ở đâu.
- Nút **"Hủy"** đặt cho hành động xóa rất nguy hiểm, vì người dùng dễ tưởng bấm vào là "hủy thao tác / đóng hộp thoại", không ngờ dữ liệu bị xóa mất.
- Trạng thái rỗng **"Không có dữ liệu"** nghe khô và giống lỗi hệ thống hơn là báo chưa có khoản chi nào.
- Nhãn **"Nhập số lượng tiền"** dùng sai loại từ, vì "số lượng" dùng để đếm đồ vật chứ không dùng cho tiền.

Khi mình đưa 6 câu chữ tự soạn trên cho Claude và nhờ đọc lại như một người dùng Việt Nam bình thường, trong cả 2 lần chạy thử, Claude đều bắt đúng các lỗi này: đề nghị sửa **"Nộp"** thành **"Lưu"**, sửa **"số lượng tiền"** thành **"số tiền"**, và không dùng **"Hủy"** cho nút xóa mà đổi thành **"Xóa"**. Tuy vậy, đây chỉ là kết quả quan sát qua 2 lần chạy thử; bạn không nên mặc định lúc nào model cũng tự sửa hết mọi lỗi diễn đạt.

Giới hạn lớn nhất của AI là model không biết người dùng thật của bạn là ai, quen cách xưng hô nào và hiểu những từ gì trong bối cảnh của họ. Vì thế, bước kiểm tra cuối cùng vẫn là bạn tự đọc to từng câu chữ trên màn hình bằng giọng của chính người sẽ dùng nó.

Riêng với thông báo lỗi, một câu báo lỗi tốt cần nói rõ hai ý: **chuyện gì vừa xảy ra** và **người dùng cần làm gì tiếp theo**. Nếu so câu *"Số tiền chỉ được chứa chữ số"* — mới chỉ chặn chứ chưa hướng dẫn — với bản sửa kèm ví dụ cụ thể như ở bài 05, bạn sẽ thấy chỉ cần thêm một ví dụ ngắn gọn về cách gõ hợp lệ là người dùng biết ngay mình cần sửa gì để bấm lưu tiếp.

{{BLOCK:out-tieng-viet}}
{{BLOCK:callout-tieng-viet}}

## Thử ngay: năm việc kiểm trên giao diện Claude viết

Bây giờ tới lượt bạn tự đóng vai người thẩm định. Bạn hãy mở Claude và nhờ viết một màn hình gồm form thêm khoản chi kèm danh sách chi tiêu trong một file HTML duy nhất. Sau đó, bạn lưu đoạn code đó thành một file `.html` trên máy và nháy đúp để mở thẳng bằng trình duyệt.

Trên trang vừa mở, bạn làm thử đúng năm việc sau:

1. **Nhấn phím Tab liên tục:** kiểm tra xem khung chọn có đi lần lượt qua từng ô nhập và nút bấm không, hay bị kẹt và biến mất không rõ đang đứng ở đâu.
2. **Bấm chuột vào chữ nhãn** (ví dụ chữ "Số tiền"): xem con trỏ nhập liệu có tự nhảy vào đúng ô bên dưới không. Nếu không nhảy vào, nhãn chưa được gắn bằng mã với ô nhập.
3. **Phóng to trình duyệt lên 200%:** xem chữ có bị cắt mất, đè lên nhau hay nút bấm có bị đẩy ra khỏi màn hình không.
4. **Xóa hết để danh sách rỗng:** xem giao diện có hiện câu báo rỗng rõ ràng và nút xóa có hỏi xác nhận trước khi xóa không.
5. **Nhập sai kiểu dữ liệu**, ví dụ gõ `"1,5"` hoặc `"50k"` vào ô số tiền: xem giao diện có im lặng bỏ qua, hiểu nhầm số tiền hay hiện thông báo hướng dẫn rõ ràng bằng tiếng Việt không.

Làm xong năm việc, bạn quay lại cuộc trò chuyện với Claude, kể đúng những gì bạn vừa quan sát được (không nói chung chung), và dặn Claude **chỉ trả về các đoạn cần thay đổi** để bạn dễ theo dõi và cập nhật.

{{BLOCK:prompt-thu-ngay}}

## Tóm tắt và kiểm tra nhanh

- Khung bốn nguyên tắc — **rõ ràng**, **thứ bậc thông tin**, **tiếp cận**, **phản hồi** — giúp bạn có danh sách kiểm cụ thể cho mọi giao diện AI viết, từ đó biến các nhận xét cảm tính thành yêu cầu có thể kiểm tra được.
- Trong 3 lần thử ở bài học này, Claude tự xử lý được một số phần cơ bản như định dạng tiền `vi-VN` hay tạo sẵn ba trạng thái đang tải, rỗng và lỗi dù prompt không nhắc tới. Nhưng những chỗ còn hở vẫn nằm ở các chi tiết tương tác và cách thông báo (như nút Xóa không hỏi lại, nhãn chưa gắn ô nhập, chữ phụ nhạt màu hay ô tổng hiện `"0 ₫"` khi tải lỗi). Điều này cho thấy không thể mặc định model luôn làm tốt mọi phần, mà chính vòng lặp thẩm định và mô tả lại của bạn mới giúp giao diện đạt mức dùng được thật sự.

{{BLOCK:quickcheck}}
