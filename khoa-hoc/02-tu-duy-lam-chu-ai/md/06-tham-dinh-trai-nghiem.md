# Discernment cho trải nghiệm: kiểm giao diện và câu chữ AI thiết kế

## Học xong bài này bạn làm được gì

Khi bạn nhờ Claude tạo một màn hình hay một công cụ nhỏ, giao diện mở lên có thể nhìn khá gọn ngay từ lần đầu. Nhưng "nhìn gọn" chưa chắc đã dễ dùng. Học xong bài này, bạn sẽ biết cách tự dùng thử một giao diện do AI viết, chỉ ra đúng chỗ gây vướng bằng những chi tiết cụ thể (thay vì nói chung chung là "nhìn hơi rối"), rồi chuyển nhận xét đó thành yêu cầu để Claude sửa lại được.

Để việc kiểm tra không bị cảm tính, bài học dùng khung bốn nguyên tắc gồm: **rõ ràng**, **thứ bậc thông tin**, **tiếp cận** và **phản hồi**. Đây là khung sư phạm riêng của khóa học để bạn dễ nhớ và áp dụng từng bước, không phải một chuẩn ngành bắt buộc.

Cụ thể, bạn sẽ kiểm được những thứ nhìn thấy và đo đếm được ngay trên giao diện: nhãn có gắn đúng với ô nhập không, độ tương phản của chữ có đủ dễ đọc không, các trạng thái đang tải / rỗng / lỗi có hoạt động hợp lý không, và câu chữ tiếng Việt có tự nhiên, dễ hiểu với người dùng không.

Quan trọng hơn, bạn sẽ thấy **Discernment** (thẩm định — đánh giá kỹ đầu ra, quy trình của AI và tinh chỉnh kết quả) nối trực tiếp thành một vòng lặp với **Description** (mô tả): bạn dùng thử và quan sát điều gì chưa ổn, kể rõ điều đã thấy cho Claude, Claude sửa lại, rồi bạn kiểm tra lại một lần nữa.

![Bốn nguyên tắc kiểm giao diện AI thiết kế: rõ ràng, thứ bậc thông tin, tiếp cận, phản hồi. Mỗi nguyên tắc đi kèm một câu hỏi bạn tự trả lời bằng cách dùng thử, không cần là nhà thiết kế.](diagrams/bon-nguyen-tac-ux.svg)

## “Làm cho đẹp” chưa phải yêu cầu

Khi nói chuyện với một người bạn làm thiết kế, câu nhận xét "màn hình này hơi rối" hay "làm cho đẹp hơn đi" vẫn có tác dụng, vì họ có thể hỏi lại bạn hoặc tự đoán ý. Nhưng khi làm việc với Claude, những lời nhận xét chung chung như vậy không phải là chỉ dẫn rõ ràng. Model không biết chính xác chỗ nào đang làm bạn thấy rối, và cũng không biết "đẹp" theo ý bạn là thay đổi kích thước, màu sắc hay bố cục.

Muốn Claude sửa trúng đích, bạn cần đổi cảm giác mơ hồ thành một điều cụ thể có thể kiểm tra được ngay sau khi sửa:

- Thay vì nói *"nhìn rối quá, chưa biết số nào quan trọng"*, hãy yêu cầu: *"cho số ngân sách còn lại cỡ chữ lớn nhất và đặt lên trên cùng"*.
- Thay vì nói *"bấm vào chữ phía trên ô nhập mà không thấy gì"*, hãy yêu cầu: *"gắn từng nhãn với đúng ô nhập bằng thuộc tính `for` và `id`"*.
- Thay vì nói *"lúc mạng lỗi nhìn cụt lủn quá"*, hãy yêu cầu: *"khi tải dữ liệu bị lỗi thì hiện thông báo tiếng Việt rõ ràng kèm nút **Thử lại** ngay bên dưới"*.

Quy trình làm việc hiệu quả rất đơn giản: **mô tả rõ điều bạn muốn -> xem kết quả Claude tạo ra -> nói đúng khoảng chênh giữa kết quả với điều bạn cần -> lặp lại**. Chỉ cần chỉ đúng khoảng chênh bằng ngôn ngữ kiểm được, bạn không cần biết viết code vẫn điều khiển được Claude sửa giao diện theo ý mình.

> [!TIP]
> **“Làm cho đẹp” chưa phải yêu cầu**
>
> Câu nhận xét với đồng nghiệp (“bố cục hơi rối”) khác với chỉ dẫn cho AI. Hãy đổi nhận xét thành điều cụ thể có thể làm và kiểm được: “số còn lại cỡ lớn nhất trang”, “mỗi ô nhập có nhãn gắn bằng for/id”, “khi lỗi hiện nút Thử lại”. Cách làm này chính là Description (mô tả) phối hợp với Discernment (thẩm định).

## Bốn màn hình chạy thật

Để không nói lý thuyết suông, mình đã cho **Claude Sonnet 5.5** viết bốn màn hình HTML cho ứng dụng chi tiêu cá nhân bằng VND, mỗi màn hình ứng với một nguyên tắc và mỗi yêu cầu đều chạy lặp 3 lần để xem kết quả ra sao: màn hình danh sách chi tiêu, màn hình tổng quan tháng, form thêm khoản chi (có kèm câu dặn *"Làm cho đẹp"*), và màn hình tải danh sách từ máy chủ.

Phần kiểm tra sau đó được thực hiện bằng `grep` (tìm nhanh các thẻ và thuộc tính trong mã HTML), đọc thông số CSS, tính độ tương phản màu bằng script Python và thử xử lý dữ liệu bằng Node v22; các trang này chưa được dựng lại trên trình duyệt để bấm thử trực tiếp và cũng chưa chạy qua trình đọc màn hình thật.

Dưới đây là những gì hiện ra từ 4 màn hình chạy thật và cách sửa chỉ trong một lượt phản hồi:

**1. Rõ ràng — màn hình danh sách chi tiêu**
- **Chỗ làm tốt:** định dạng tiền tệ đúng kiểu Việt Nam (`vi-VN`, kèm ký hiệu `₫`). Ở 2 trong 3 lần chạy, Claude tự thêm dòng báo danh sách rỗng (*"Chưa có khoản chi nào"*), còn 1 lần bỏ sót.
- **Chỗ vướng:** ở cả **3/3 lần**, bấm nút **Xóa** là xóa thẳng, không hề hỏi xác nhận lại. Ở 1/3 lần, việc thêm khoản mới bật liên tiếp 2 hộp thoại `prompt()` thay vì có form rõ ràng. Đặc biệt, khi thử nhập `"1.500.000"` theo thói quen gõ dấu chấm ngăn hàng nghìn của người Việt, hàm `parseInt("1.500.000", 10)` chạy trên Node v22 trả về kết quả bằng **`1`** vì gặp dấu chấm là dừng đọc.
- **Một bước sửa:** chỉ ra đúng ba điểm này. Claude bổ sung hộp thoại xác nhận trước khi xóa, hiển thị câu nhắc khi danh sách rỗng, và lọc bỏ dấu chấm, dấu phẩy, khoảng trắng cùng ký hiệu tiền trước khi đổi thành số; theo bản sửa thì `"1.500.000"` sẽ đọc thành `1500000` (mình mới đọc lại đoạn sửa, chưa dựng lại trang để bấm thử).

**2. Thứ bậc thông tin — màn hình tổng quan tháng**
- **Chỗ làm tốt:** bố cục chia thẻ gọn gàng, hiển thị tiền `vi-VN` chính xác.
- **Chỗ vướng:** khi đọc CSS ở cả **3/3 lần**, hai con số chính là "Tổng đã chi" và "Ngân sách còn lại" đều có cùng cỡ chữ `18px`, nên nhìn lướt qua chưa phân biệt được số nào cần ưu tiên xem trước. Ngoài ra, chữ phụ màu xám nhạt ở lần chạy đầu (`#9ca3af`) trên nền trắng chỉ đạt độ tương phản `2.54:1`, lần hai (`#7a8296`) đạt `3.85:1`, còn màu xanh lá `#16a34a` đạt `3.30:1` — đều thấp hơn mức dễ đọc (chỉ màu đỏ `#dc2626` đạt `4.83:1`).
- **Một bước sửa:** yêu cầu đưa ô "Còn lại" lên trước với cỡ chữ `36px` có viền nổi bật và thu nhỏ "Đã chi" xuống `16px`; tăng độ đậm màu chữ phụ lên `#4b5563` (`7.56:1` trên nền trắng, `6.86:1` trên nền xám nhạt `#f2f4f8`), đổi xanh lá sang `#15803d` (`5.02:1`) và đỏ sang `#b91c1c` (`6.47:1`); đồng thời thêm ký hiệu `✓` và `−` đi kèm chữ để người dùng không phải dựa mỗi vào màu sắc để phân biệt.

**3. Tiếp cận — form thêm khoản chi (với lời dặn “Làm cho đẹp”)**
- **Chỗ vướng:** khi dùng `grep` quét cả **3/3 lần**, bản nào cũng có đủ 4 thẻ `<label>` hiện trên màn hình, nhưng số thẻ có thuộc tính `for=` gắn với ô nhập là **0/3**, và số thuộc tính `aria-` hay `role=` cũng là **0/3**. Nghĩa là mắt thường nhìn thấy chữ nhãn, nhưng trình đọc màn hình không biết nhãn đó thuộc về ô nào, và bấm vào chữ nhãn cũng không đưa con trỏ vào ô nhập. Màu thông báo thành công cũng khá nhạt (`#16a34a` đạt `3.30:1` ở hai lần và `#27ae60` đạt `2.87:1` ở một lần), còn chữ trắng trên nền nút `#6366f1` ở lần đầu chỉ đạt `4.47:1`, thiếu một chút so với mức `4.5:1` của chữ thường. Thêm nữa, ở lần chạy đầu, nếu nhập số tiền bằng `0`, đoạn mã kiểm tra im lặng bỏ qua mà không báo lỗi gì cho người dùng biết.
- **Một bước sửa:** yêu cầu gắn `for=` khớp với `id` cho cả 4 nhãn, thêm `role="alert"` cho thông báo lỗi (báo rõ khi số tiền bằng `0` và đưa con trỏ quay lại ô nhập), thêm `role="status"` và `aria-live="polite"` cho thông báo thành công, đồng thời kéo màu chữ thông báo sang `#15803d` (`5.02:1`) và màu lỗi sang `#be123c` (`6.29:1` trên nền trắng).

**4. Phản hồi — màn hình tải danh sách chi tiêu**
- **Chỗ làm tốt:** ở cả **3/3 lần**, dù đề bài không hề nhắc, Claude vẫn tự viết đủ ba trạng thái cơ bản: *"Đang tải..."*, *"Chưa có khoản chi nào"* (hoặc câu tương đương), và khối `try/catch` để bắt lỗi.
- **Chỗ vướng:** ở cả **3/3 lần**, ô tổng chi tiêu được điền sẵn **`0 ₫`** ngay từ đầu và không đổi khi danh sách rỗng hoặc tải lỗi — người dùng rất dễ hiểu nhầm là mình chưa tiêu đồng nào trong khi thực ra mạng đang lỗi. Khi có sự cố, giao diện chỉ nối thẳng `"Không tải được dữ liệu: " + err.message` (khi thử bằng Node v22 gọi tới cổng đóng, `err.message` trả ra đúng chuỗi kỹ thuật tiếng Anh `"fetch failed"`; mình chưa đo trên trình duyệt), hoàn toàn không có nút **Thử lại** (**0/3**), và không có `aria-live` hay `role="status"`/`role="alert"`.
- **Một bước sửa:** hiển thị dấu `"—"` trên nền xám ở ô tổng khi đang tải, rỗng hoặc lỗi, chỉ hiện số tiền thật khi tải xong dữ liệu; giữ lỗi kỹ thuật lại cho phần ghi log kỹ thuật và hiện câu báo tiếng Việt dễ hiểu kèm nút **Thử lại** tự nhận tiêu điểm; bổ sung `role="status"`, `aria-live="polite"` và `aria-busy` để trình đọc màn hình theo dõi được trạng thái.

Nhìn lại cả bốn màn hình một cách chọn lọc: Claude tự làm tốt một số phần nền tảng như định dạng tiền `vi-VN` hay tạo sẵn ba trạng thái tải/rỗng/lỗi. Nhưng những lỗi ảnh hưởng trực tiếp tới người dùng thật lại lặp lại ở cả **3/3 lần**: nút Xóa không hỏi lại, hai số chính cùng cỡ chữ, nhãn không gắn vào ô nhập, và ô tổng hiện `"0 ₫"` khi đang lỗi.

Để có thước đo rõ ràng khi kiểm tra phần tiếp cận, bạn nên biết ngưỡng của **WCAG 2.1 mức AA** — đây là chuẩn quốc tế về khả năng tiếp cận (không phải luật Việt Nam, và bài học này không nói tới nghĩa vụ pháp lý nào):

- **Độ tương phản màu chữ:** chữ thường cần từ **4.5:1** trở lên; chữ lớn cần từ **3:1** trở lên (chữ lớn tính từ `18pt` tương đương `24px`, hoặc từ `14pt` tương đương `18.67px` nếu in đậm; không làm tròn số khi đối chiếu).
- **Nhãn và cấu trúc:** nhãn của ô điều khiển phải gắn được với ô nhập bằng mã (`<label>`).
- **Thông báo trạng thái:** phải nhận ra được bằng mã (`role` hoặc thuộc tính phù hợp) để công nghệ hỗ trợ đọc lên mà không làm nhảy vị trí con trỏ của người dùng.
- **Màu sắc:** không dùng màu sắc làm cách duy nhất để truyền đạt thông tin.

![Bốn trạng thái của một danh sách: đang tải, rỗng, lỗi và có dữ liệu. Trạng thái có dữ liệu là cái bạn thấy ngay khi xem thử; ba trạng thái còn lại, theo kinh nghiệm của khóa và trong 3 lần thử của mình, chỉ lộ ra khi bạn chủ động đi qua.](diagrams/bon-trang-thai.svg)
> **Phần tương tác:** mở bản HTML của bài này để dùng.

Bốn nguyên tắc UX, mỗi nguyên tắc một màn hình HTML do Claude Sonnet 5.5 viết thật: prompt, code, cách kiểm của mình (đọc code, tính độ tương phản), lỗi tìm thấy và bản sửa; có chỗ model làm tốt.
> [!IMPORTANT]
> **Ngưỡng tiếp cận nên biết (WCAG 2.1, mức A và AA)**
>
> Chữ thường cần độ tương phản ít nhất 4,5:1 với nền; chữ lớn (từ 18pt, hoặc 14pt nếu in đậm; khoảng 24px hoặc 18,7px) cần 3:1; WCAG nhấn mạnh không làm tròn số. Màu không được là cách duy nhất truyền thông tin (1.4.1, mức A). Nhãn của ô nhập phải gắn được bằng code (1.3.1, mức A). Thông báo trạng thái phải được trình đọc màn hình nhận ra mà không cần chuyển focus (4.1.3, mức AA); tiêu chí tương phản 1.4.3 cũng là mức AA. WCAG 2.2 là bản mới hơn và vẫn giữ số của các tiêu chí này. Đây là chuẩn quốc tế, không phải luật Việt Nam. Nguồn: w3.org/WAI/WCAG21/Understanding, tra 13/12/2026.

## Tiếng Việt trong giao diện

Code chạy đúng và màu sắc đạt chuẩn vẫn chưa đủ nếu câu chữ trên nút bấm và thông báo nghe như dịch máy. Khi dịch vội từ tiếng Anh sang tiếng Việt, các giao diện rất dễ mắc những lỗi gượng gạo hoặc gây hiểu nhầm:

- Nút **"Nộp"** (dịch từ *Submit*) nghe như nộp bài hay nộp phạt, không hợp với việc lưu một khoản chi.
- Câu **"Bạn đã thành công thêm giao dịch"** bị ngược trật tự câu theo kiểu tiếng Anh.
- Thông báo **"Đầu vào không hợp lệ"** dùng thuật ngữ kỹ thuật, người dùng phổ thông không hiểu mình sai ở đâu.
- Nút **"Hủy"** đặt cho hành động xóa rất nguy hiểm, vì người dùng dễ tưởng bấm vào là "hủy thao tác / đóng hộp thoại", không ngờ dữ liệu bị xóa mất.
- Trạng thái rỗng **"Không có dữ liệu"** nghe khô và giống lỗi hệ thống hơn là báo chưa có khoản chi nào.
- Nhãn **"Nhập số lượng tiền"** dùng sai loại từ, vì "số lượng" dùng để đếm đồ vật chứ không dùng cho tiền.

Khi mình đưa 6 câu chữ tự soạn trên cho Claude và nhờ đọc lại như một người dùng Việt Nam bình thường, trong cả 2 lần chạy thử, Claude đều bắt được các lỗi này và đề xuất bản sửa (hai output nằm bên dưới). Tuy vậy, đây chỉ là kết quả quan sát qua 2 lần chạy thử; bạn không nên mặc định lúc nào model cũng tự sửa hết mọi lỗi diễn đạt.

Giới hạn lớn nhất của AI là model không biết người dùng thật của bạn là ai, quen cách xưng hô nào và hiểu những từ gì trong bối cảnh của họ. Vì thế, bước kiểm tra cuối cùng vẫn là bạn tự đọc to từng câu chữ trên màn hình bằng giọng của chính người sẽ dùng nó.

Riêng với thông báo lỗi, một câu báo lỗi tốt cần nói rõ hai ý: **chuyện gì vừa xảy ra** và **người dùng cần làm gì tiếp theo**. Nếu so câu *"Số tiền chỉ được chứa chữ số"* — mới chỉ chặn chứ chưa hướng dẫn — với bản sửa kèm ví dụ cụ thể như ở bài 05, bạn sẽ thấy chỉ cần thêm một ví dụ ngắn gọn về cách gõ hợp lệ là người dùng biết ngay mình cần sửa gì để bấm lưu tiếp.

Prompt mình dùng (chạy hai lần):

```text
Đây là các dòng chữ trong giao diện app chi tiêu cá nhân bằng VND mà mình dịch nhanh từ bản tiếng Anh. Hãy đọc như một người dùng Việt Nam bình thường và cho mình biết dòng nào nghe lạ, khó hiểu hoặc dễ hiểu nhầm, rồi đề xuất bản sửa (mỗi dòng một dòng trả lời):

1. Nút: "Nộp"  (bản gốc: Submit, dùng để lưu một khoản chi)
2. Thông báo: "Bạn đã thành công thêm giao dịch"
3. Lỗi: "Đầu vào không hợp lệ"
4. Nút: "Hủy" (dùng cho nút xóa một khoản chi)
5. Trạng thái rỗng: "Không có dữ liệu"
6. Ô nhập: "Nhập số lượng tiền"
```

Output thật, lần chạy 1 (Claude Sonnet 5.5, 13/12/2026):

```text
1. "Nộp" → nghe như nộp bài/nộp tiền, dễ hiểu nhầm. Sửa: **"Lưu"** (hoặc "Lưu khoản chi").

2. "Bạn đã thành công thêm giao dịch" → cấu trúc ngược, nghe như dịch máy. Sửa: **"Đã thêm giao dịch thành công"** (hoặc gọn hơn: "Đã thêm giao dịch").

3. "Đầu vào không hợp lệ" → "đầu vào" quá kỹ thuật, không rõ sai chỗ nào. Sửa: **"Thông tin không hợp lệ. Vui lòng kiểm tra lại."** (hoặc nói cụ thể: "Số tiền không hợp lệ").

4. "Hủy" cho nút xóa → dễ nhầm với "Hủy bỏ/Đóng" (thoát thao tác), người dùng không biết có xóa thật không. Sửa: **"Xóa"** (hộp xác nhận: "Xóa khoản chi này?" với nút "Xóa" / "Giữ lại").

5. "Không có dữ liệu" → hơi khô, nghe như lỗi hệ thống. Sửa: **"Chưa có khoản chi nào"** (có thể thêm: "Nhấn + để thêm khoản đầu tiên").

6. "Nhập số lượng tiền" → "số lượng" dùng cho đồ vật, không dùng cho tiền. Sửa: **"Nhập số tiền"** (placeholder có thể là "Ví dụ: 50.000").
```

Output thật, lần chạy 2:

```text
1. "Nộp" → **"Lưu"**. "Nộp" nghe như nộp bài hay nộp phạt, không hợp với việc lưu khoản chi.

2. "Bạn đã thành công thêm giao dịch" → **"Đã thêm giao dịch"**. Câu gốc theo cấu trúc tiếng Anh nên gượng. Bản sửa ngắn và tự nhiên hơn. Nếu muốn thân thiện thì dùng "Đã thêm giao dịch thành công".

3. "Đầu vào không hợp lệ" → **"Giá trị bạn nhập không hợp lệ"**. "Đầu vào" là thuật ngữ kỹ thuật, người dùng thường khó hiểu. Tốt hơn nữa là nói rõ lỗi, ví dụ "Vui lòng nhập số tiền hợp lệ".

4. "Hủy" (nút xóa) → **"Xóa"**. "Hủy" dễ hiểu thành "hủy thao tác" hoặc "đóng hộp thoại". Người dùng có thể bấm nhầm và tưởng là không xóa.

5. "Không có dữ liệu" → **"Chưa có khoản chi nào"**. Bản gốc nghe lạnh và như báo lỗi hệ thống. Bản sửa nói đúng ngữ cảnh và có thể thêm gợi ý: "Chưa có khoản chi nào. Bấm + để thêm."

6. "Nhập số lượng tiền" → **"Nhập số tiền"**. "Số lượng" dùng cho đếm đồ vật, không dùng cho tiền. Có thể thêm đơn vị: "Nhập số tiền (₫)".
```
> [!NOTE]
> **Hai lần chạy đều bắt đúng mấy lỗi dịch quen thuộc**
>
> Ở cả hai lần, Claude đề nghị đổi “Nộp” thành “Lưu”, bỏ “số lượng tiền” để nói “số tiền”, và cảnh báo nút “Hủy” dễ nhầm với đóng hộp thoại khi dùng để xóa. Đây là việc model làm tốt khi bạn đưa câu chữ cụ thể. Nhưng model không biết người dùng của bạn là ai: bạn vẫn nên đọc lại bằng giọng của chính họ, và thử với một người thật nếu được.

## Thử ngay: năm việc kiểm trên giao diện Claude viết

Bây giờ tới lượt bạn tự đóng vai người thẩm định. Bạn hãy mở Claude và nhờ viết một màn hình gồm form thêm khoản chi kèm danh sách chi tiêu trong một file HTML duy nhất. Sau đó, bạn lưu đoạn code đó thành một file `.html` trên máy và nháy đúp để mở thẳng bằng trình duyệt.

Prompt nhờ Claude viết trang và năm việc kiểm bạn làm trên trang đó nằm ngay bên dưới. Ở việc thứ hai, nếu con trỏ không nhảy vào ô khi bạn bấm chữ nhãn, nghĩa là nhãn chưa được gắn bằng mã với ô nhập, đúng loại lỗi bạn đã gặp ở màn hình 3 phía trên (trang của bạn có mắc lại hay không thì phải tự thử mới biết).

```text
Viết cho mình một file HTML (có CSS và JS gọn, dưới 70 dòng) cho form thêm khoản chi của app chi tiêu cá nhân bằng VND, kèm danh sách khoản chi bên dưới. Chỉ trả code.
```

Lưu code vào file (ví dụ `thu.html`), mở bằng trình duyệt, rồi tự làm đủ năm việc kiểm:

```text
1. Bấm phím Tab liên tục: có đi qua mọi ô và nút theo thứ tự hợp lý không? Chỗ đang được chọn có nhìn thấy không?
2. Bấm vào chữ nhãn của một ô nhập: con trỏ có nhảy vào ô không?
3. Phóng to trang 200% (Ctrl/Cmd và dấu +): chữ có bị che hay tràn không?
4. Làm cho danh sách rỗng (xóa hết hoặc mở lần đầu): trang nói gì?
5. Nhập số tiền sai kiểu: "1,5", "50k", chữ cái, để trống rồi bấm Lưu: trang báo gì, bằng câu chữ nào?
```

Sau đó quay lại Claude, kể đúng điều đã thấy ở từng việc (không nói “sửa cho tốt hơn”), và nhờ chỉ trả đoạn code thay đổi.

## Tóm tắt và kiểm tra nhanh

- Khung bốn nguyên tắc — **rõ ràng**, **thứ bậc thông tin**, **tiếp cận**, **phản hồi** — giúp bạn có danh sách kiểm cụ thể cho mọi giao diện AI viết, từ đó biến các nhận xét cảm tính thành yêu cầu có thể kiểm tra được.
- Trong 3 lần thử ở bài học này, Claude tự xử lý được một số phần cơ bản như định dạng tiền `vi-VN` hay tạo sẵn ba trạng thái đang tải, rỗng và lỗi dù prompt không nhắc tới. Nhưng những chỗ còn hở vẫn nằm ở các chi tiết tương tác và cách thông báo (như nút Xóa không hỏi lại, nhãn chưa gắn ô nhập, chữ phụ nhạt màu hay ô tổng hiện `"0 ₫"` khi tải lỗi). Điều này cho thấy không thể mặc định model luôn làm tốt mọi phần, mà chính vòng lặp thẩm định và mô tả lại của bạn mới giúp giao diện đạt mức dùng được thật sự.

1. Trang tổng quan Claude viết có hai con số “đã chi” và “còn lại” cùng cỡ 18px, đứng cạnh nhau. Đây là vấn đề thuộc nguyên tắc nào?
   - Thứ bậc thông tin: người dùng cần biết số nào trước, nhưng trang chưa chỉ ra.
   - Tiếp cận: vì thiếu thuộc tính alt.
   - Phản hồi: vì thiếu trạng thái đang tải.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Thứ bậc thông tin: người dùng cần biết số nào trước, nhưng trang chưa chỉ ra.

   - Thứ bậc thông tin: người dùng cần biết số nào trước, nhưng trang chưa chỉ ra.
     - **Đúng.** Ở cả 3 lần chạy, hai số chính ngang hàng nhau; người quyết định số nào quan trọng nhất là bạn.
   - Tiếp cận: vì thiếu thuộc tính alt.
     - **Sai.** Trang không có ảnh cần alt; vấn đề ở bố cục và cỡ chữ.
   - Phản hồi: vì thiếu trạng thái đang tải.
     - **Sai.** Trang dùng dữ liệu cứng nên không có tải.

   </details>

2. Form Claude viết có 4 thẻ label, không thẻ nào có for. Hậu quả đúng nhất là gì?
   - Bấm vào nhãn không đưa con trỏ vào ô, và trình đọc màn hình không biết ô đó tên gì.
   - Chỉ ảnh hưởng đến màu sắc của form.
   - Không ảnh hưởng gì vì trình duyệt tự đoán.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Bấm vào nhãn không đưa con trỏ vào ô, và trình đọc màn hình không biết ô đó tên gì.

   - Bấm vào nhãn không đưa con trỏ vào ô, và trình đọc màn hình không biết ô đó tên gì.
     - **Đúng.** Đây là lý do WCAG 1.3.1 đòi nhãn gắn được bằng code; thử bằng cách bấm vào chữ nhãn.
   - Chỉ ảnh hưởng đến màu sắc của form.
     - **Sai.** Nhãn không liên quan màu; nó liên quan đến việc gắn nhãn với ô.
   - Không ảnh hưởng gì vì trình duyệt tự đoán.
     - **Sai.** Trình duyệt không tự gắn nhãn với ô chỉ vì chúng nằm gần nhau.

   </details>

3. Khi tải danh sách lỗi hoặc rỗng, trang vẫn hiện “Tổng chi 0 ₫”. Vì sao đây là vấn đề?
   - Người dùng đọc “0 ₫” thành “mình chưa tiêu gì”, trong khi thật ra chưa có dữ liệu hoặc không tải được.
   - Vì “₫” không hiển thị được trên trình duyệt.
   - Vì tổng chi luôn phải bằng 0 khi có lỗi.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Người dùng đọc “0 ₫” thành “mình chưa tiêu gì”, trong khi thật ra chưa có dữ liệu hoặc không tải được.

   - Người dùng đọc “0 ₫” thành “mình chưa tiêu gì”, trong khi thật ra chưa có dữ liệu hoặc không tải được.
     - **Đúng.** Con số giả này không phải lỗi cú pháp, nên chỉ lộ ra khi bạn tự đi qua các trạng thái.
   - Vì “₫” không hiển thị được trên trình duyệt.
     - **Sai.** Ký hiệu ₫ hiển thị bình thường.
   - Vì tổng chi luôn phải bằng 0 khi có lỗi.
     - **Sai.** Khi không biết, hiện dấu gạch hoặc ẩn đi sẽ trung thực hơn là hiện 0.

   </details>

4. Bạn chạy lại các ví dụ UX của bài và thấy ba trạng thái tải, rỗng, lỗi đều có sẵn. Cách nhìn nào hợp lý nhất?
   - Trong 3 lần thử này, Claude tự xử lý ba trạng thái dù prompt không nhắc; hãy kiểm tiếp ở chi tiết: con số mặc định, câu chữ lỗi, nút thử lại, thông báo cho trình đọc màn hình.
   - Không cần kiểm nữa, vì model luôn làm đủ trạng thái.
   - Đây là bằng chứng giao diện AI viết không đáng tin.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Trong 3 lần thử này, Claude tự xử lý ba trạng thái dù prompt không nhắc; hãy kiểm tiếp ở chi tiết: con số mặc định, câu chữ lỗi, nút thử lại, thông báo cho trình đọc màn hình.

   - Trong 3 lần thử này, Claude tự xử lý ba trạng thái dù prompt không nhắc; hãy kiểm tiếp ở chi tiết: con số mặc định, câu chữ lỗi, nút thử lại, thông báo cho trình đọc màn hình.
     - **Đúng.** Ở các lần chạy của bài, ba trạng thái đều có nhưng chi tiết vẫn thiếu.
   - Không cần kiểm nữa, vì model luôn làm đủ trạng thái.
     - **Sai.** Chỉ có 3 lần chạy; không khái quát được thành “luôn”.
   - Đây là bằng chứng giao diện AI viết không đáng tin.
     - **Sai.** Trong 3 lần thử này, phần cơ bản (ba trạng thái) đã có; việc của bạn là kiểm phần chi tiết.

   </details>
