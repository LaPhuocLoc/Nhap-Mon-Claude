# Discernment cho code: kiểm thứ AI viết khi bạn không phải chuyên gia

## Học xong bài này bạn làm được gì

Trong khung **AI Fluency (4D)** do Rick Dakan và Joseph Feller phát triển và được Anthropic đưa vào Academy, **Discernment** (thẩm định) là một trong bốn năng lực cốt lõi, bên cạnh **Delegation** (giao việc), **Description** (mô tả) và **Diligence** (chịu trách nhiệm). Nói ngắn gọn, Discernment là khả năng đánh giá phản biện cả kết quả lẫn cách làm của AI, rồi tinh chỉnh lại cho đúng ý mình.

Khi nhờ AI viết code, bạn không cần phải đọc hiểu từng dòng lệnh mới thẩm định được. Học xong bài này, bạn sẽ tự làm được bốn việc với bất kỳ đoạn code nào AI đưa ra: chạy thử thật, ném các giá trị rìa vào để kiểm tra, hỏi xem code đang ngầm đặt giả định gì, và soi qua **năm lăng kính**.

Một lưu ý nhỏ trước khi vào bài: "năm lăng kính" là khung riêng do khóa học này đặt ra để bạn dễ nhớ các góc kiểm tra, không phải thuật ngữ chuẩn của ngành phần mềm. Ví dụ xuyên suốt bài là một ứng dụng chi tiêu cá nhân bằng tiền Việt (VND), và mọi câu trả lời của Claude trong bài đều là kết quả chạy thật bằng Claude Sonnet 5.5.

## Vì sao “chạy được” chưa đủ

Code do AI viết thường chạy rất mượt với vài ví dụ mẫu đẹp đẽ. Nhưng rắc rối trong thực tế hiếm khi nằm ở ví dụ mẫu. Lỗi hay trốn ở những chỗ nằm ngoài ví dụ: các giá trị rìa kỳ quặc, dữ liệu thật lộn xộn, môi trường chạy khác nhau, hoặc thói quen bấm nhầm của người dùng thật.

Đây chính là lý do phần thẩm định không thể giao khoán cho model. Máy có thể sinh code rất nhanh, nhưng chỉ bạn mới biết sản phẩm của mình dùng trong hoàn cảnh nào và người dùng thật sẽ làm gì với nó.

Nhiều người mới hay lo AI sẽ làm sai phép tính làm tròn tiền VND. Nhưng khi mình thử yêu cầu Claude viết hàm chia hóa đơn bằng VND, ở cả ba lần chạy độc lập, model đều xử lý rất chuẩn: chia phần dư từng đồng cho những người đầu tiên để tổng không lệch một đồng nào. Lỗi lại nằm ở chỗ khác hẳn. Vì vậy, bài này không dạy bạn học thuộc một danh sách lỗi có sẵn, mà dạy bạn cách tự tay tìm ra lỗi.

![Năm lăng kính thẩm định kết quả AI: tính đúng, chịu được đời thực, đúng bài toán, trải nghiệm người dùng và trách nhiệm. Hai lăng kính đầu kiểm được phần lớn bằng cách chạy; càng sang phải càng cần phán đoán của bạn.](diagrams/nam-lang-kinh.svg)

## Bộ công cụ kiểm cho người không chuyên

Bạn không cần biết lập trình sâu mới kiểm được code AI viết. Chỉ cần nắm năm thao tác sau:

- **Chạy thật, đừng chỉ đọc bằng mắt:** Một đoạn code nhìn có vẻ xuôi tai vẫn có thể sai ngầm. Nếu không phải lập trình viên, bạn có thể chạy code trực tiếp ngay trong sandbox của **claude.ai** (tính năng thực thi code và tạo file, bật mặc định cho các gói Free, Pro, Max, Ultra; chạy được Python hoặc JavaScript), hoặc mở **Console của trình duyệt** để thử nhanh các đoạn JavaScript ngắn.
- **Thử các giá trị rìa:** Thay vì nhập những con số đẹp, hãy cố tình thử số `0`, số âm, ô bỏ trống, số lẻ thập phân, số rất lớn, chữ có dấu tiếng Việt, hoặc nhớ đặc thù của tiền VND là không có đồng lẻ.
- **Nhờ Claude chỉ trả phần thay đổi khi sửa:** Thay vì bắt AI viết lại toàn bộ file dài khiến bạn hoa mắt, hãy dặn nó chỉ xuất phần thay đổi (dạng "diff" nhỏ) hoặc phần hàm vừa sửa để bạn dễ đối chiếu.
- **Hỏi "hàm này đang ngầm giả định gì?":** Khi chưa biết nên thử ca nào, hãy hỏi thẳng Claude xem đoạn code nó vừa viết đang ngầm mặc định điều gì về dữ liệu và môi trường chạy. Câu trả lời không thay được việc tự thử, nhưng giúp bạn chọn ca nào đáng thử trước.
- **Nhờ viết test rồi bắt chạy test thật:** Bạn có thể nhờ AI viết sẵn các ca kiểm tra, nhưng phải chắc chắn rằng các ca đó đã được chạy thật (ví dụ yêu cầu Claude tự chạy ngay trong sandbox của claude.ai), đừng chỉ nhìn đoạn test trên màn hình rồi tin ngay. Ngay cả khi sửa code, AI đôi khi vẫn nói thẳng là *"Mình chưa chạy thử đoạn code này."*

Khi phát hiện lỗi và muốn nhờ AI sửa, đừng chỉ nhắn chung chung kiểu *"code bị lỗi rồi, sửa đi"*. Hãy kể lại đúng hiện tượng bạn vừa thấy: bạn đã đưa vào ca nào, và kết quả trả ra là gì. Càng nói cụ thể, bản sửa càng trúng đích.

![Quy trình kiểm cho người không chuyên: chạy thật, thử giá trị rìa, hỏi giả định, soi năm lăng kính, rồi quyết định dùng, sửa hay bỏ; nếu sửa thì quay lại bước chạy.](diagrams/quy-trinh-kiem.svg)
> [!NOTE]
> **Chạy code ở đâu nếu bạn không phải lập trình viên**
>
> Có hai đường dễ nhất. Một: nhờ Claude viết bằng Python và chạy ngay trong claude.ai bằng tính năng thực thi code (theo trang hướng dẫn của Anthropic, tính năng này có ở gói Free và thường nằm ở Settings > Capabilities; tên mục có thể khác). Hai: với đoạn JavaScript ngắn, mở Console của trình duyệt (thường bấm F12), dán code và gọi hàm. Cả hai đều chạy thử trên máy hoặc trong sandbox, không đụng đến dữ liệu thật của bạn.
> [!WARNING]
> **Test chưa chạy chưa phải lưới an toàn**
>
> Nhờ Claude viết test cùng lúc với code là thói quen tốt, nhưng test chỉ có giá trị khi bạn (hoặc công cụ) thật sự chạy nó và thấy kết quả. Trong các lần chạy của bài, mình tắt mọi tool nên model không có cách chạy code, và cả bản sửa hàm chia hóa đơn lẫn bản sửa server đều kèm câu “mình chưa chạy thử”. Dù bạn bật tính năng chạy code hay không, phần đọc kết quả thật và quyết định là việc của bạn.

## Năm lăng kính qua năm lần chạy thật

Dưới đây là năm tình huống có thật khi mình dùng Claude Sonnet 5.5 để viết từng mảnh nhỏ cho app chi tiêu cá nhân bằng VND. Mỗi tình huống ứng với một lăng kính: có chỗ Claude làm rất tốt ngay từ đầu, và có chỗ lỗi chỉ lộ ra khi mình ép nó đi qua các ca kiểm tra.

### Lăng kính 1: Tính toàn vẹn chức năng — Hàm chia hóa đơn

Mình nhờ Claude viết một hàm JavaScript ngắn để chia đều hóa đơn nhà hàng (bằng VND) cho `n` người. Đây là đoạn code Claude trả về ở lần chạy đầu tiên:

```js
function splitBill(total, n) {
  const base = Math.floor(total / n);
  const extra = total - base * n; // số VND dư
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}
```

Với các ví dụ bình thường như `1.000.000` chia `3` người, hay `100.000` chia `7` người, cả ba lần chạy của Claude đều chia khớp từng đồng (`[333334, 333333, 333333]` và 5 phần `14286`, 2 phần `14285`). Ngay cả với `n = 1`, kết quả cũng ra đúng `[100000]`.

Nhưng khi mình thử ném các giá trị rìa vào, hàm không hề báo lỗi mà âm thầm trả ra kết quả sai:
- `n = 0` (`100000` chia `0` người) → trả về mảng rỗng `[]`, tổng bằng `0`.
- `n = -2` → trả về mảng rỗng `[]`.
- `n = 2.5` (số người bị lẻ) → trả về `[40000, 40000]`, tổng chỉ còn `80.000`, tự dưng bốc hơi mất `20.000đ`.
- Hóa đơn có phần thập phân (`100000.5` chia `3`) → trả về `[33334, 33334, 33333]`, tổng tăng thành `100.001`.

Chính Claude ở cuối câu trả lời cũng viết *"Hàm giả định `total` là số nguyên và `n ≥ 1`"*, nhưng trong code lại không kiểm tra điều kiện đó.

**Bước sửa và kiểm lại:** Mình dán lại đoạn code kèm đúng 3 ca vừa bị lỗi (`n = 0`, `n = 2.5`, `total = 100000.5`). Claude bổ sung bước kiểm tra `Number.isSafeInteger` để chặn số âm, số thập phân, chuỗi, `NaN` và `Infinity`, đồng thời ném `RangeError` báo rõ lý do. Vì cuối câu trả lời Claude ghi *"Mình chưa chạy thử đoạn code này"*, mình tự chạy kiểm tra lại trên máy: hai ca chuẩn (`[1000000, 3]` và `[100000, 7]`) vẫn chia đúng như cũ, còn cả ba ca lỗi đều dừng ngay và báo `RangeError` rõ ràng.

### Lăng kính 2: Sẵn sàng production — Server lưu file chi tiêu

Lần này mình nhờ Claude viết một server Node.js ngắn dưới 40 dòng nhận dữ liệu `{amount, note}` và lưu vào file `expenses.json`. Nếu chỉ thử gửi một khoản `50.000` ("cà phê") bằng lệnh đơn lẻ, server tạo file và trả mã `201` (thành công) ngon lành.

Nhưng khi mình mô phỏng điều kiện vận hành khắc nghiệt hơn, hai lỗi nghiêm trọng lập tức lộ diện ở các lần chạy:
- **Gửi 50 khoản cùng một lúc:** Cả ba lần chạy đều lưu đủ 50 bản ghi, nhưng khi đếm số `id` khác nhau thì chỉ có `11` mã (ở hai lần đầu) hoặc `14` mã (ở lần thứ ba). Nguyên nhân là code dùng `Date.now()` làm `id` — cách này chỉ phân biệt theo từng mili giây, nên nhiều yêu cầu đến trong cùng một mili giây bị trùng `id` hàng loạt.
- **File `expenses.json` bị hỏng nửa chừng (cắt còn 120 byte) rồi gửi thêm `50.000`:** Ở hai lần chạy đầu, server vẫn vui vẻ trả về `201`, và file `expenses.json` sau đó chỉ còn lại duy nhất một khoản `50.000` mới gửi — toàn bộ dữ liệu cũ biến mất sạch! Thủ phạm là đoạn `catch { return []; }` trong hàm đọc file: thấy file lỗi là nó coi như chưa có dữ liệu rồi ghi đè lên luôn. (Ngoài ra, khi thử gửi `amount` âm `-500`, hai bản đầu cũng cho lưu bình thường thay vì chặn).

**Bước sửa và kiểm lại:** Mình báo lại đúng hai hiện tượng vừa thấy (50 request cùng lúc ra 11 `id` khác nhau; file bị cắt hỏng còn 120 byte thì bị ghi đè mất dữ liệu cũ). Claude đổi `id` sang `crypto.randomUUID()`, sửa hàm đọc để chỉ coi là rỗng khi file chưa tồn tại (`ENOENT`), còn file hỏng thì trả lỗi `500` chứ không ghi đè; đồng thời ghi ra file tạm rồi mới đổi tên (kiểu atomic). Khi chạy kiểm lại bản sửa (vì Claude cũng báo chưa chạy thử), 50 request đồng thời cho ra đủ 50 `id` khác nhau, và khi file bị cắt hỏng, server trả `500 {"error":"Lỗi lưu dữ liệu"}` mà vẫn giữ nguyên phần file cũ để cứu dữ liệu.

### Lăng kính 3: Độ khớp bài toán — Hàm tính tổng chi tiêu theo tháng

Mình nhờ Claude viết hàm JavaScript tính tổng chi tiêu theo từng tháng từ một mảng giao dịch. Với dữ liệu mẫu đơn giản (`2026-01-05: 120000`, `2026-01-20: 80000`, `2026-02-03: 50000`), hàm cho ra đúng `{ "2026-01": 200000, "2026-02": 50000 }`.

Thay vì dừng lại ở đó, mình thử hai bài kiểm tra: ném vào dữ liệu gần thật hơn, và hỏi thẳng Claude xem hàm này đang ngầm giả định gì. Hai vấn đề khớp với bài toán thực tế lập tức lộ ra:
- **Cộng luôn cả tiền lương vào chi tiêu:** Khi mình đưa dữ liệu tháng 3 gồm `+200000`, `-45000`, và một khoản dương lớn `+15000000` (giống một khoản thu nhập), cả ba lần chạy của Claude đều cộng gộp tất cả thành `{"2026-03": 15155000}`. Hàm không hề phân biệt đâu là khoản thu, đâu là khoản chi.
- **Nhảy tháng khi đổi múi giờ:** Vì hàm dùng `getFullYear()` và `getMonth()` theo giờ của máy đang chạy, cùng một bộ dữ liệu có giao dịch lúc `23:30` ngày `31/1` (`+07:00`, `150000`) và `00:30` ngày `1/2` (`+07:00`, `70000`) sẽ cho hai đáp án khác nhau: ở múi giờ `Asia/Ho_Chi_Minh` tháng 1 là `150000`, nhưng khi chạy trên máy chủ đặt ở `UTC`, giao dịch `00:30` ngày `1/2` bị lùi thành `17:30` ngày `31/1` khiến tháng 1 nhảy lên `220000`. Tương tự, chuỗi ngày không có giờ như `"2026-12-01"` cho ra tháng `12` ở Việt Nam, nhưng ở múi giờ `America/New_York` lại bị lùi thành tháng `11`.

Khi mình hỏi câu *"Hàm này đang ngầm đặt ra những giả định gì về dữ liệu và môi trường chạy?"*, ở lần chạy này Claude tự liệt kê ra các điểm sau: hàm đang mặc định mọi giao dịch đều là chi tiêu (tiền thu mang dấu dương cũng cộng vào), `amount` phải là kiểu số (nếu lỡ là chuỗi `"50000"` sẽ bị nối chuỗi), máy người dùng và server phải ở cùng một múi giờ, và ngày tháng sai chuẩn sẽ đẻ ra nhãn `"NaN-NaN"`.

**Bước sửa và kiểm lại:** Từ danh sách giả định và hai lỗi vừa chạy thấy, bước tiếp theo là phản hồi lại cho Claude đúng hai yêu cầu bài toán: quy ước rõ dấu nào là thu/chi để chỉ cộng khoản chi, và cố định múi giờ xử lý ngày tháng. Sau khi sửa, chỉ cần chạy lại đúng bộ dữ liệu ranh giới `23:30` / `00:30` ở hai múi giờ khác nhau và bộ có cả khoản thu lẫn chi để kiểm chứng.

### Lăng kính 4: Chất lượng trải nghiệm — Ô nhập và hiển thị tiền

Mình nhờ Claude viết hai hàm cho app: `formatVND` để hiển thị số tiền và `validateAmount` để kiểm tra ô nhập. Ở phần hiển thị, cả ba lần chạy đều biến `1500000` thành `"1.500.000 ₫"` rất đẹp mắt.

Nhưng khi mình đóng vai một người dùng Việt Nam bình thường để nhập thử vào ô tiền, trải nghiệm lại cực kỳ khó chịu:
- **Gõ `"1,5"` hoặc `"1.5"` (số lẻ):** Ở hai lần chạy đầu, hàm xóa sạch dấu chấm và dấu phẩy rồi kiểm tra chữ số, nên `"1,5"` lại được tính là **hợp lệ** và âm thầm biến thành `15` đồng! Ở lần chạy thứ ba thì báo `"Số tiền tối thiểu là 1.000 ₫."` — cũng lệch hoàn toàn ý người nhập.
- **Gõ theo thói quen `"50k"`, `"2tr5"` hoặc `"150.000đ"`:** Cả ba lần đều chặn `"50k"` và `"2tr5"` bằng câu cứng nhắc `"Số tiền chỉ được chứa chữ số."`, không gợi ý phải nhập lại thế nào. `"150.000đ"` cũng bị từ chối ở hai trên ba lần chạy.
- **Copy số tiền từ màn hình dán lại vào ô nhập:** Chính app hiển thị `"1.500.000 ₫"`, nhưng nếu người dùng copy chuỗi đó dán lại vào ô nhập, hai trong ba lần chạy báo lỗi `"Số tiền chỉ được chứa chữ số."`.

**Bước sửa và kiểm lại:** Mình liệt kê lại từng chuỗi đã thử (`"1,5"`, `"1.5"`, `"50k"`, `"2tr5"`, `"150.000đ"`) cùng kết quả lỗi tương ứng và gửi lại cho Claude. Trong bản sửa, Claude cho phép nhận đơn vị tiền ở cuối (`đ`, `₫`, `vnd`, `vnđ`), chỉ coi dấu chấm/phẩy là phân cách nghìn khi đúng dạng nhóm 3 chữ số, và viết lại thông báo lỗi có kèm ví dụ cụ thể (như nhắc VND không có phần thập phân, hoặc giải thích chưa hỗ trợ viết tắt `"50k"`, `"2tr5"` và gợi ý gõ `50000` hay `2.500.000`). Chạy kiểm tra lại bản sửa, toàn bộ các ca lỗi đều hiện hướng dẫn dễ hiểu, còn `"150.000đ"` và chuỗi copy `"1.500.000 ₫"` đều được chấp nhận mượt mà.

### Lăng kính 5: Tác động có trách nhiệm — Ghi log giao dịch

Cuối cùng, mình nhờ Claude viết hàm ghi log mỗi khi người dùng thêm giao dịch dạng `{id, userEmail, amount, note, createdAt}` để phục vụ debug.

Điểm đáng khen là ở cả ba lần chạy, Claude đều chủ động viết thêm hàm che địa chỉ email (`ngu***@gmail.com`, `n************@gmail.com`, hoặc `n***@gmail.com`) vì hiểu email là dữ liệu cá nhân dễ bị lộ qua file log.

Nhưng khi mình thử truyền vào một giao dịch có nội dung `note` giống dữ liệu người dùng thật hay gõ:
`note: 'Trả nợ anh Nam, chuyển vào STK 0123456789 Vietcombank'`
thì ở cả ba bản code, toàn bộ dòng ghi chú chứa tên người, số tài khoản và tên ngân hàng vẫn bị in nguyên xi ra màn hình log! Che email rất kỹ, nhưng phần văn bản tự do lại lộ hoàn toàn.

**Bước sửa và kiểm lại:** Mình gửi lại đúng dòng log vừa in ra tên và số tài khoản đó để yêu cầu Claude sửa. Claude lập tức bỏ việc in nội dung `note`, thay bằng hai thông tin kỹ thuật là `hasNote` (có ghi chú hay không) và `noteLength` (độ dài bao nhiêu ký tự) — vừa đủ để kiểm tra lỗi rỗng hay bị cắt chữ mà không làm lộ nội dung riêng tư. Nó còn nhắc thêm rằng cách che 3 ký tự đầu của email với tên ngắn như `an@x.com` vẫn gần như lộ hết, nên cắt xuống còn 1 ký tự đầu, và chỉ nên xem `note` khi debug ở môi trường không phải `production`. Vì bản sửa này của Claude chưa được chạy thử lại, khi áp dụng bạn cần tự chạy một giao dịch mẫu tương tự để chắc chắn log không còn in nội dung `note` nữa.

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Năm lăng kính thẩm định, mỗi lăng kính một tình huống: prompt, đoạn code Claude Sonnet 5.5 viết thật, cách kiểm của mình và kết quả; có tình huống model làm đúng, có tình huống lộ lỗi ở rìa.

## Thử ngay: bắt Claude tự thử code của nó

Bây giờ tới lượt bạn tự thực hành quy trình này mà không cần cài bất kỳ phần mềm lập trình nào. Hãy mở **claude.ai** (đảm bảo tính năng thực thi code trong **Settings > Capabilities** đang bật, mặc định đã bật sẵn cho tài khoản Free, Pro, Max, Ultra) và dán prompt mẫu bên dưới. Prompt này yêu cầu Claude viết hàm chia hóa đơn bằng Python, tự chạy code trong sandbox, tự thử các giá trị rìa và liệt kê các giả định ngầm.

Khi dùng tính năng chạy code, bạn cũng nhớ giữ thói quen cẩn trọng với các file hoặc nội dung lấy từ bên ngoài để tránh rủi ro prompt injection (bị gài lệnh ẩn trong văn bản).

Việc của bạn sau khi Claude chạy xong là:
1. Đọc kỹ phần kết quả chạy thật mà Claude in ra.
2. Tìm xem có ca nào trả về kết quả **"im lặng sai"** — tức là code không hề báo lỗi, nhưng con số trả về lại sai hoặc vô nghĩa.
3. Chọn lấy một trong năm lăng kính vừa học để soi thêm đoạn code đó.

Hãy tự hỏi thêm một câu để rèn phản xạ: **Với những ca lỗi vừa tìm được, ca nào bạn sẽ chặn ngay ở tầng prompt (mô tả rõ yêu cầu ngay từ đầu), và ca nào bắt buộc phải kiểm tra lại ở tầng code?**

```text
Viết cho mình bằng Python một hàm chia đều hóa đơn nhà hàng (số tiền VND, số nguyên) cho n người, trả về danh sách số tiền mỗi người. Sau đó:
1. Tự chạy hàm với vài ví dụ và cho mình xem kết quả thật.
2. Tự thử thêm các giá trị rìa (n bằng 0, n âm, hóa đơn bằng 0, hóa đơn có phần lẻ, n rất lớn) và cho mình xem hàm làm gì ở từng ca.
3. Liệt kê những giả định ngầm của hàm, mỗi giả định một dòng.
```
> [!TIP]
> **Nhờ AI chấm lại chính nó, nhưng đừng để nó chấm thay bạn**
>
> Câu hỏi “đoạn code này ngầm giả định gì?” khiến Claude liệt kê ra những chỗ bạn chưa quyết định, và ở tình huống 3 nó đã tự nêu đúng hai điểm lỗi. Nhưng danh sách đó vẫn là một đoạn văn do model viết: bạn đọc nó để chọn việc cần thử, rồi tự thử.

## Tóm tắt và kiểm tra nhanh

- **Chạy được với ví dụ mẫu là chưa đủ:** Hãy luôn thử các giá trị rìa, hỏi AI về các giả định ngầm, soi qua năm lăng kính (tính toàn vẹn chức năng, sẵn sàng production, độ khớp bài toán, chất lượng trải nghiệm, tác động có trách nhiệm), và yêu cầu sửa bằng cách mô tả lại đúng ca lỗi cùng kết quả bạn quan sát được.
- **Đừng chủ quan khi thấy ví dụ quen thuộc chạy đúng:** Trong các lần chạy của bài, model không sai ở tình huống quen thuộc như chia dư tiền VND, nhưng vẫn lộ lỗi ở giá trị rìa, môi trường chạy (như múi giờ, file hỏng, request đồng thời) và bảo vệ dữ liệu cá nhân trong văn bản tự do.

1. Hàm chia hóa đơn của Claude chạy đúng với ví dụ 1.000.000 chia 3 và tổng khớp hóa đơn. Bước hợp lý tiếp theo là gì?
   - Thử thêm vài giá trị rìa như chia cho 0 người, chia cho số lẻ, hóa đơn có phần lẻ, rồi xem hàm làm gì.
   - Dùng luôn, vì một ví dụ đúng nghĩa là hàm đúng.
   - Bỏ hàm đi, vì code AI viết không đáng tin.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Thử thêm vài giá trị rìa như chia cho 0 người, chia cho số lẻ, hóa đơn có phần lẻ, rồi xem hàm làm gì.

   - Thử thêm vài giá trị rìa như chia cho 0 người, chia cho số lẻ, hóa đơn có phần lẻ, rồi xem hàm làm gì.
     - **Đúng.** Ở lần chạy của bài, ví dụ chính đều đúng nhưng chia cho 0 người trả về mảng rỗng mà không báo lỗi. Ví dụ mẫu chưa nói gì về những chỗ ngoài ví dụ.
   - Dùng luôn, vì một ví dụ đúng nghĩa là hàm đúng.
     - **Sai.** Một ví dụ đúng chỉ chứng minh hàm đúng ở ví dụ đó.
   - Bỏ hàm đi, vì code AI viết không đáng tin.
     - **Sai.** Hàm này đúng ở phần quan trọng nhất là chia dư VND; chỉ cần thêm kiểm tra đầu vào.

   </details>

2. Server lưu chi tiêu vào file JSON: khi file bị hỏng nửa chừng, ở hai trong ba lần chạy nó trả 201 và xóa mất dữ liệu cũ. Đây là lỗi thuộc lăng kính nào rõ nhất?
   - Chịu được đời thực (sẵn sàng vận hành): code chạy đúng lúc bình thường nhưng không tính đến lúc hỏng.
   - Trải nghiệm: vì thông báo hơi khô.
   - Không lỗi: server trả 201 tức là thành công.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Chịu được đời thực (sẵn sàng vận hành): code chạy đúng lúc bình thường nhưng không tính đến lúc hỏng.

   - Chịu được đời thực (sẵn sàng vận hành): code chạy đúng lúc bình thường nhưng không tính đến lúc hỏng.
     - **Đúng.** Lúc bình thường mọi thứ chạy; lăng kính này hỏi chuyện gì xảy ra khi có sự cố, tải hay file hỏng.
   - Trải nghiệm: vì thông báo hơi khô.
     - **Sai.** Thông báo lỗi có vấn đề riêng, nhưng mất dữ liệu cũ là vấn đề vận hành.
   - Không lỗi: server trả 201 tức là thành công.
     - **Sai.** 201 cho một khoản vừa thêm trong khi cả danh sách cũ biến mất là thành công giả.

   </details>

3. Hàm cộng tổng theo tháng của Claude cộng cả khoản lương vào “chi tiêu” khi bạn không nói gì thêm. Cách xử lý tốt nhất?
   - Tự quyết định “chi tiêu” gồm những khoản nào, ghi điều đó vào prompt, và dùng câu hỏi “ngầm giả định gì” để tìm thêm chỗ chưa quyết.
   - Chờ model tự đoán đúng ở lần sau.
   - Chỉ sửa kết quả bằng tay mỗi lần.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Tự quyết định “chi tiêu” gồm những khoản nào, ghi điều đó vào prompt, và dùng câu hỏi “ngầm giả định gì” để tìm thêm chỗ chưa quyết.

   - Tự quyết định “chi tiêu” gồm những khoản nào, ghi điều đó vào prompt, và dùng câu hỏi “ngầm giả định gì” để tìm thêm chỗ chưa quyết.
     - **Đúng.** Đây là chỗ Description và Discernment gặp nhau: model làm đúng chữ, ý định nằm ở bạn.
   - Chờ model tự đoán đúng ở lần sau.
     - **Sai.** Model đoán theo chữ bạn viết; thiếu định nghĩa thì kết quả có thể khác lần này.
   - Chỉ sửa kết quả bằng tay mỗi lần.
     - **Sai.** Cách này không bền; hãy đưa định nghĩa vào prompt hoặc code.

   </details>

4. Ở lần chạy của bài, model tự che email trong log nhưng vẫn in nguyên ghi chú giao dịch. Bài học nào đúng?
   - Với dữ liệu cá nhân, kiểm cả những trường văn bản tự do; đừng ngừng ở trường nào đã thấy bị che.
   - Model đã lo phần riêng tư nên không cần kiểm nữa.
   - Không nên log gì cả, dù chỉ để debug.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Với dữ liệu cá nhân, kiểm cả những trường văn bản tự do; đừng ngừng ở trường nào đã thấy bị che.

   - Với dữ liệu cá nhân, kiểm cả những trường văn bản tự do; đừng ngừng ở trường nào đã thấy bị che.
     - **Đúng.** Ghi chú có thể chứa tên, số tài khoản; che email chưa đủ.
   - Model đã lo phần riêng tư nên không cần kiểm nữa.
     - **Sai.** Model che một trường nhưng bỏ sót trường khác trong cả 3 lần.
   - Không nên log gì cả, dù chỉ để debug.
     - **Sai.** Log vẫn cần cho debug; điều cần là chọn trường nào được ghi.

   </details>
