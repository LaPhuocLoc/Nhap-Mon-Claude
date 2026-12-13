# facts.md — 04-mo-ta

Ngày tra: 2026-12-13. Ví dụ "Claude trả lời" (F3, F4) là output chạy thật. Brief mẫu (F4) và mẫu brief (F5) do người soạn tự viết cho bài, mô tả sản phẩm Pocket Ledger của lộ trình; không phải dữ kiện bên ngoài, không dựa trên người hay công ty có thật. Các ví dụ "cuối tháng mình không biết tiền đi đâu" và các con số (5.000.000 đ, 80%, 3 thao tác) là minh họa do khóa soạn.

[F1] Description theo khung AI Fluency: truyền đạt ý tưởng, yêu cầu và ràng buộc cho AI; ba kỹ năng con theo trang khóa Anthropic Academy: Product Description, Process Description, Performance Description. Cách diễn giải sang tiếng Việt (mô tả sản phẩm cần có / quy trình làm / cách AI nên cư xử trong lúc làm) khớp với tóm tắt: "defining the desired output, guiding the collaborative process, and specifying how an AI system should behave" (qua kết quả tìm kiếm tổng hợp, trích lại một bản tóm tắt dẫn Dakan & Feller 2025; không đọc trực tiếp trang gốc nên bài chỉ dùng cách diễn giải, không trích nguyên văn).
Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations ; https://ringling.libguides.com/ai/framework . Tra 2026-12-13.

[F2] Anthropic Education Report "The AI Fluency Index" (23/2/2026; 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai, tuần 20 đến 26/1/2026): clarifies goal before asking for help 51,1%; provides examples of what good looks like 41,1%; specifies format and structure needed 30%; sets interaction mode 30%; communicates tone and style preferences 22,7%; defines audience for the output 17,6%; consults AI on approach before execution 10,1%. Hạn chế do tác giả nêu: mẫu nghiêng về người dùng sớm, một tuần, chỉ Claude.ai; tương quan. Bài không ghép hành vi nào vào chữ D nào vì chưa xác minh được bảng ghép; chỉ nêu các hành vi này là "những thứ nên có trong một bản mô tả" theo cách đọc của khóa.
Nguồn: https://academy.claude.com/tutorials/the-ai-fluency-index . Tra 2026-12-13.

[F3] Ví dụ chạy thật, môi trường: Claude Sonnet 5.5 (`claude-sonnet-5-5`), Claude Code 2.1.339, ngày 2026-12-13, mỗi lần trong một thư mục tạm mới (`claude -p`, không phải giao diện claude.ai).
Lệnh: `cd "$(mktemp -d)" && claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --strict-mcp-config --system-prompt "Bạn là Claude, một trợ lý AI trò chuyện bằng tiếng Việt." "<prompt>" < /dev/null`
Prompt phản biện (dạng người học dùng; khi chạy, "[dán brief của bạn]" được thay bằng brief mẫu F4):
```text
Mình đang viết brief cho một web app chi tiêu cá nhân. Hãy đóng vai kỹ sư sẽ phải làm đúng theo brief này, và phản biện thẳng thắn. Đừng viết lại brief. Chỉ làm 4 việc, mỗi việc tối đa 4 gạch đầu dòng, mỗi gạch một hoặc hai câu:

1. Chỗ mơ hồ khiến bạn phải tự đoán: nói bạn sẽ đoán thế nào và đoán sai thì hậu quả gì.
2. Chỗ mâu thuẫn hoặc khó cùng đúng một lúc.
3. Tình huống biên chưa được nhắc tới.
4. Phần "Khi nào coi là xong": bạn có kiểm tra được không, và nên sửa thế nào.

Cuối cùng, liệt kê đúng 3 câu hỏi quan trọng nhất mình cần trả lời trước khi bắt đầu code.

Brief:

[dán brief của bạn]
```
Ghi chú: một phiên bản prompt dài hơn (không giới hạn "mỗi việc tối đa 4 gạch", yêu cầu liệt kê tối đa 5 câu hỏi) cũng chạy 3 lần; output dài khoảng 6.100 đến 6.800 ký tự và cùng chạm các điểm chính; bài chọn bản ngắn (khoảng 3.400 đến 3.900 ký tự) cho dễ đọc. Chỉ bản ngắn được ghi ở đây và dùng trong bài.

[F4] Brief mẫu (người soạn tự viết, cố ý còn yếu), nguyên văn:
```text
# Pocket Ledger: brief (bản nháp)

Pocket Ledger là một web app quản lý chi tiêu cá nhân bằng VND. Mình muốn app đơn giản, nhanh và đẹp, dùng được trên điện thoại lẫn máy tính, không cần đăng nhập.

## Tính năng
- Thêm khoản chi: nhập số tiền, danh mục và ghi chú.
- Danh mục: có các danh mục phổ biến như ăn uống, đi lại, nhà ở. Người dùng có thể thêm danh mục riêng.
- Ngân sách tháng: người dùng đặt ngân sách cho tháng, app cảnh báo khi sắp hết.
- Dashboard: hiển thị tổng quan chi tiêu để người dùng biết mình tiêu vào đâu.

## Yêu cầu
- Giao diện đẹp, hiện đại.
- Chạy nhanh.
- Dữ liệu an toàn.

## Khi nào coi là xong
Khi app chạy ổn và người dùng thấy dễ dùng.
```
Chỗ yếu cố ý đặt vào: "đơn giản, nhanh, đẹp"; "dùng được trên điện thoại lẫn máy tính" đi cùng "không cần đăng nhập" (có thể hiểu là cùng dữ liệu hai thiết bị, mâu thuẫn); "dữ liệu an toàn" mơ hồ; ngân sách tháng không nói tổng hay theo danh mục, "sắp hết" không có ngưỡng; chỉ có "thêm" khoản chi, không sửa hoặc xóa (chỗ này người soạn không cố ý, Claude tự chỉ ra); phần "xong" không kiểm được.
Kết quả 3 lần chạy (S1, S2, S3), cả ba lần đều: (a) nêu "không đăng nhập" đi với "dữ liệu an toàn" và/hoặc "dùng cả hai thiết bị" là khó cùng đúng (lưu cục bộ thì dễ mất khi xóa dữ liệu trình duyệt, đồng bộ cần có danh tính); (b) nêu brief chỉ có "thêm", không có sửa hoặc xóa khoản chi; (c) nói phần "Khi nào coi là xong" không kiểm tra được và đề xuất tiêu chí cụ thể (thao tác tối đa, tải lại trang không mất dữ liệu, trình duyệt và độ rộng màn hình...); (d) kết bằng đúng 3 câu hỏi cần trả lời trước khi code; câu đầu tiên của cả 3 lần là về nơi lưu dữ liệu và việc có cần đồng bộ giữa điện thoại và máy tính; các câu còn lại xoay quanh ý nghĩa của "an toàn", phạm vi bản đầu (có sửa/xóa không), ngân sách (tổng hay theo danh mục, ngưỡng cảnh báo) và những câu hỏi dashboard phải trả lời. Ca biên Claude nêu khác nhau giữa các lần (xóa danh mục đã có khoản chi, qua tháng, múi giờ, số âm hoặc hoàn tiền, trạng thái trống...). Các con số Claude gợi ý (tải dưới 2 giây, Lighthouse ≥ 90, 3 thao tác, 10 giây) là ví dụ của Claude, không phải chuẩn.
Output lần 1 (dùng trong bài), nguyên văn:
```text
## 1. Chỗ mơ hồ khiến mình phải tự đoán

- **"Không cần đăng nhập" + "dữ liệu an toàn":** mình sẽ đoán là lưu cục bộ trong trình duyệt (localStorage/IndexedDB), không có server. Nếu bạn muốn đồng bộ điện thoại và máy tính, kiến trúc phải làm lại từ đầu (cần backend và danh tính người dùng).
- **"Cảnh báo khi sắp hết":** mình sẽ đoán là banner trong app khi chi tiêu đạt 80% ngân sách, và đổi màu khi vượt 100%. Nếu bạn muốn thông báo đẩy hoặc email, đó là việc khác hẳn (cần service worker hoặc server), còn ngưỡng sai thì cảnh báo thành vô dụng hoặc gây phiền.
- **"Dashboard tổng quan":** mình sẽ đoán là tổng chi tháng này, biểu đồ tròn theo danh mục và danh sách giao dịch gần đây. Nếu bạn cần xu hướng theo thời gian, so sánh tháng, hay lọc theo khoảng ngày, mình sẽ phải dựng lại mô hình truy vấn dữ liệu.
- **"Đẹp, hiện đại, nhanh":** mình sẽ đoán là giao diện sạch, có chế độ sáng, và tải dưới khoảng 2 giây trên mạng 4G. Không có tiêu chí thì mình và bạn sẽ tranh luận cảm tính ở lúc nghiệm thu.

## 2. Mâu thuẫn hoặc khó cùng đúng một lúc

- **Không đăng nhập vs. dữ liệu an toàn:** lưu cục bộ thì xóa cache, đổi máy hoặc dùng chế độ ẩn danh là mất sạch. Muốn "an toàn" thật thì cần ít nhất xuất/nhập file sao lưu, hoặc phải chấp nhận có tài khoản.
- **Dùng được trên điện thoại lẫn máy tính vs. không đăng nhập:** nếu hiểu là "cùng một dữ liệu trên cả hai thiết bị" thì mâu thuẫn trực tiếp với lưu cục bộ. Nếu chỉ hiểu là "giao diện responsive" thì không mâu thuẫn, nhưng brief không nói rõ.
- **Đơn giản vs. thêm danh mục riêng và ngân sách:** mỗi tính năng kéo theo màn hình quản lý (sửa, xóa, đổi tên danh mục). Nếu "đơn giản" nghĩa là ít màn hình thì mình phải cắt bớt phần quản lý đó.
- **Ngân sách tháng vs. danh mục:** brief chỉ nói một ngân sách tổng. Nếu bạn nghĩ tới ngân sách theo từng danh mục thì phạm vi nhân lên đáng kể.

## 3. Tình huống biên chưa được nhắc tới

- **Xóa hoặc đổi tên danh mục đã có giao dịch:** giao dịch cũ sẽ mồ côi, đổi tên hoặc gộp sang "Khác"? Mình sẽ phải chọn một cách và nó ảnh hưởng đến báo cáo.
- **Sửa/xóa khoản chi, và nhập sai:** brief chỉ có "thêm". Không có sửa/xóa thì một lần gõ nhầm số 0 làm hỏng cả ngân sách, vì tiền VND dễ nhầm 50.000 và 500.000.
- **Qua tháng mới, múi giờ và ngày của khoản chi:** ngân sách có tự lặp lại không, khoản chi nhập bù cho ngày cũ tính vào tháng nào, và tháng bắt đầu từ mùng 1 hay ngày nhận lương?
- **Số tiền không hợp lệ:** số âm, số 0, số thập phân, số quá lớn, và hoàn tiền (khoản "chi" âm). VND không có phần lẻ nên mình sẽ chặn thập phân, nhưng hoàn tiền thì chưa biết xử lý ra sao.

## 4. "Khi nào coi là xong"

- **Kiểm tra được không:** không. "Chạy ổn" và "dễ dùng" là cảm nhận, mình không thể tự chứng minh là đã đạt, và bạn có thể bảo chưa xong bất cứ lúc nào.
- **Nên sửa thành tiêu chí kiểm tra được:** ví dụ "thêm một khoản chi trong tối đa 3 lần chạm/10 giây"; "tải lần đầu dưới 2 giây trên 4G giả lập (Lighthouse Performance ≥ 90)"; "dữ liệu còn nguyên sau khi tải lại trang và đóng/mở trình duyệt".
- **Thêm tiêu chí theo tính năng:** "đặt ngân sách 5.000.000, thêm chi 4.000.000 thì hiện cảnh báo, thêm tiếp 1.100.000 thì hiện trạng thái vượt"; "xóa danh mục đang dùng thì giao dịch cũ vẫn hiển thị đúng".
- **Thêm phạm vi thiết bị:** liệt kê trình duyệt và độ rộng màn hình tối thiểu (ví dụ 360px) phải chạy được, và có nút xuất/nhập sao lưu nếu "an toàn" nghĩa là không mất dữ liệu.

## 3 câu hỏi quan trọng nhất cần trả lời trước khi code

1. **Dữ liệu có cần đồng bộ giữa điện thoại và máy tính không?** (Quyết định kiến trúc: chỉ lưu cục bộ, hay cần backend và một dạng danh tính.)
2. **"Dữ liệu an toàn" cụ thể nghĩa là gì?** (Không mất khi xóa cache, có sao lưu/xuất file, hay phải bảo mật khỏi người khác dùng chung máy?)
3. **Phạm vi chính xác của v1:** có sửa/xóa khoản chi không, ngân sách là một tổng hay theo từng danh mục, và dashboard cần những biểu đồ nào?
```
Output lần 2, nguyên văn:
```text
## 1. Chỗ mơ hồ khiến mình phải tự đoán

- **"Dữ liệu an toàn" khi không đăng nhập:** Mình sẽ đoán là lưu cục bộ trên thiết bị (IndexedDB), không có server. Nếu bạn muốn xem cùng dữ liệu trên điện thoại và máy tính, mình phải làm lại tầng lưu trữ và thêm backend cùng cơ chế định danh.
- **"Ngân sách tháng":** Mình sẽ đoán là một con số tổng cho cả tháng, không chia theo danh mục. Nếu bạn muốn ngân sách theo từng danh mục, schema và màn hình cài đặt phải đổi.
- **"Cảnh báo khi sắp hết":** Mình sẽ đoán là banner trong app khi chi tiêu đạt 80% ngân sách. Nếu bạn kỳ vọng thông báo đẩy hay email thì cần backend, và nếu bạn muốn ngưỡng khác thì người dùng sẽ nhận cảnh báo sai thời điểm.
- **"Dashboard hiển thị tổng quan":** Mình sẽ đoán là tổng chi tháng này, biểu đồ theo danh mục và vài khoản gần nhất. Đây là màn tốn công nhất, nên đoán sai là mất nhiều công nhất.

## 2. Chỗ mâu thuẫn hoặc khó cùng đúng

- **Không đăng nhập vs. dữ liệu an toàn:** Không có tài khoản thì xóa cache hay đổi trình duyệt là mất sạch dữ liệu. Muốn "an toàn" thì ít nhất phải có export/import hoặc backup, mà brief không nhắc.
- **Dùng trên điện thoại lẫn máy tính vs. không đăng nhập:** Nếu "dùng được trên cả hai" nghĩa là cùng một bộ dữ liệu thì không thể vừa không có tài khoản vừa đồng bộ. Nếu chỉ nghĩa là giao diện responsive thì brief nên nói rõ.
- **Nhanh vs. đẹp, hiện đại:** Animation, biểu đồ và font tùy biến đều tốn thời gian tải. Brief không nói khi hai thứ xung đột thì ưu tiên cái nào.
- **Đơn giản vs. phạm vi tính năng:** Danh mục tự thêm, ngân sách, cảnh báo và dashboard cộng lại không còn là app "đơn giản". Brief chưa nói cái nào là bản đầu tiên bắt buộc và cái nào có thể cắt.

## 3. Tình huống biên chưa được nhắc

- **Khoản chi không có ngày:** Brief chỉ có số tiền, danh mục, ghi chú. Không rõ người dùng có nhập bù khoản chi hôm qua được không, và "tháng" tính theo múi giờ nào.
- **Dữ liệu số tiền và danh mục:** Chưa nói về số 0, số âm (hoàn tiền?), định dạng nhập ("50.000" hay "50k"), danh mục trùng tên, và việc xóa một danh mục đang có khoản chi.
- **Vòng đời ngân sách:** Chưa nói gì về trường hợp chưa đặt ngân sách, đổi ngân sách giữa tháng, chi vượt 100%, và sang tháng mới thì ngân sách kế thừa hay phải đặt lại.
- **Sửa, xóa và trạng thái trống/lỗi:** Brief không có sửa hoặc xóa khoản chi, và không nói dashboard hiển thị gì khi chưa có dữ liệu hoặc khi trình duyệt chặn lưu trữ (chế độ riêng tư, đầy bộ nhớ).

## 4. "Khi nào coi là xong"

- **Mình không kiểm tra được:** "Chạy ổn" và "dễ dùng" đều chủ quan, nên mình không thể chứng minh là đã xong, còn bạn thì có thể luôn nói là chưa.
- **Sửa phần "nhanh":** Ghi con số, ví dụ điểm Lighthouse mobile ≥ 90, tải lần đầu dưới 2 giây trên 4G, và dashboard render dưới 1 giây với 5.000 khoản chi.
- **Sửa phần "dễ dùng":** Ghi một thao tác đo được, ví dụ thêm một khoản chi trong tối đa 3 lần chạm và 10 giây, hoặc 4/5 người thử hoàn thành việc đó mà không cần hướng dẫn.
- **Sửa phần "chạy ổn":** Liệt kê điều kiện kiểm tra được, như tải lại trang không mất dữ liệu, cảnh báo xuất hiện đúng ngưỡng đã chốt, và chạy được trên Chrome và Safari iOS bản mới nhất.

## 3 câu hỏi quan trọng nhất cần trả lời trước khi code

1. Dữ liệu có cần đồng bộ giữa điện thoại và máy tính không, và "an toàn" nghĩa là chống mất dữ liệu hay chống người khác xem được?
2. Ngân sách là một tổng chung hay theo từng danh mục, cảnh báo ở ngưỡng nào và hiện dưới dạng gì?
3. Dashboard phải giúp người dùng trả lời những câu hỏi cụ thể nào (ví dụ "tháng này tiêu vào đâu nhiều nhất", "so với tháng trước thế nào")?
```
Output lần 3, nguyên văn:
```text
## 1. Chỗ mơ hồ phải tự đoán

- **"Không cần đăng nhập" + "dữ liệu an toàn":** mình sẽ đoán là lưu cục bộ trên trình duyệt (localStorage/IndexedDB), không có server. Nếu bạn muốn đồng bộ giữa điện thoại và máy tính, kiến trúc sai hoàn toàn và phải làm lại phần lưu trữ.
- **"Sắp hết" ngân sách:** mình sẽ đoán ngưỡng 80% và 100%. Nếu bạn muốn ngưỡng khác hoặc tùy chỉnh được, cảnh báo sẽ không đúng ý và phải sửa cả logic lẫn giao diện cài đặt.
- **"Cảnh báo" là gì:** mình sẽ đoán là banner/màu trên dashboard khi đang mở app. Nếu bạn nghĩ là thông báo đẩy hay email, thì cần service worker hoặc backend, công sức khác hẳn.
- **"Tổng quan chi tiêu" ở dashboard:** mình sẽ đoán là tổng tháng này, biểu đồ theo danh mục và danh sách gần đây. Đoán sai thì màn hình quan trọng nhất phải làm lại, và đây là phần tốn thời gian nhất.

## 2. Mâu thuẫn hoặc khó cùng đúng

- **Không đăng nhập vs. dữ liệu an toàn:** không có tài khoản thì không có sao lưu hay khôi phục. Xóa cache trình duyệt hoặc đổi máy là mất sạch, nên "an toàn" gần như không thể đạt nếu không có xuất/nhập file.
- **Dùng trên cả điện thoại lẫn máy tính vs. không đăng nhập:** hai thiết bị sẽ có hai bộ dữ liệu tách biệt, trừ khi bạn chấp nhận đồng bộ thủ công. Người dùng sẽ thấy đây là lỗi.
- **"Đơn giản" vs. "đẹp, hiện đại" vs. "chạy nhanh":** ba tiêu chí này không đo được và kéo nhau. Hiệu ứng, biểu đồ động làm đẹp hơn nhưng chậm hơn, mà không có ưu tiên thì mình tự chọn.

## 3. Tình huống biên chưa được nhắc

- **Sửa/xóa khoản chi:** brief chỉ có "thêm". Nhập nhầm số tiền thì không sửa được, và xóa danh mục đang có khoản chi thì các khoản đó xử lý thế nào (xóa theo, chuyển về "Khác", hay chặn xóa).
- **Tháng không có ngân sách, và chuyển tháng:** sang tháng mới ngân sách có tự kế thừa không, tháng cũ xem lại được không? Chi vượt ngân sách thì chặn hay chỉ cảnh báo?
- **Nhập tiền:** số âm, bằng 0, số rất lớn, dấu phân cách (1.000.000 vs 1,000,000), dán chữ vào ô. Ngoài ra ngày của khoản chi: mặc định hôm nay hay cho chọn ngày quá khứ? Múi giờ ảnh hưởng ranh giới tháng.
- **Danh mục riêng:** trùng tên, tên rỗng, tên quá dài, số lượng tối đa, và có cho đổi tên không.

## 4. "Khi nào coi là xong"

- **Không kiểm tra được:** "chạy ổn" và "dễ dùng" là cảm nhận, mình không thể xác nhận là đã xong, nên sẽ không bao giờ biết khi nào dừng.
- **Sửa thành tiêu chí chạy được:** ví dụ "thêm một khoản chi trong tối đa 3 thao tác và dưới 10 giây", "tải lần đầu dưới 2 giây trên 4G với 1.000 khoản chi", "reload trang không mất dữ liệu".
- **Thêm kịch bản chấp nhận cụ thể:** ví dụ "đặt ngân sách 5 triệu, thêm khoản chi đến 4 triệu thì hiện cảnh báo, đến 5 triệu trở lên thì hiện màu đỏ".
- **Chỉ định thiết bị/trình duyệt cần hỗ trợ** (ví dụ Chrome và Safari iOS bản mới nhất, màn hình từ 360px) để "dùng được trên điện thoại" có thể kiểm thử.

## 3 câu hỏi cần trả lời trước khi code

1. **Dữ liệu lưu ở đâu, và có cần dùng chung giữa điện thoại và máy tính không?** (chỉ trên một trình duyệt kèm xuất/nhập file, hay cần đồng bộ, tức là phải có backend và một dạng định danh người dùng)
2. **Cảnh báo ngân sách cụ thể là gì?** (ngưỡng bao nhiêu phần trăm, hiển thị ở đâu, chặn hay chỉ nhắc, và ngân sách có tự chuyển sang tháng sau không)
3. **Dashboard phải trả lời những câu hỏi nào?** (ví dụ "tháng này tiêu bao nhiêu, còn lại bao nhiêu, danh mục nào nhiều nhất, so với tháng trước ra sao") và có cần sửa/xóa khoản chi trong bản đầu tiên không.
```

[F5] Mẫu brief cho người học (người soạn tự viết, theo ba lớp Description F1 và theo bốn tính năng của Pocket Ledger: thêm khoản chi, danh mục, ngân sách tháng, dashboard), nguyên văn:
```text
# Pocket Ledger: brief v0.1

## 1. Vấn đề và người dùng
- Người dùng chính: [ai? nghề, thói quen; nếu là chính bạn, hãy viết "mình"]
- Hiện họ ghi chi tiêu bằng cách nào (sổ, Excel, ghi chú điện thoại, không ghi)?
- Vì sao cách đó chưa đủ tốt: [1 đến 2 câu, nêu một tình huống cụ thể]

## 2. Mục tiêu
- Sau khi dùng app, người dùng làm được: [một câu, nhìn vào là biết đạt hay chưa]

## 3. Tính năng của bản đầu
(Với mỗi tính năng: hành vi + ít nhất 1 ví dụ có số + ít nhất 1 trường hợp biên)

### 3.1 Thêm khoản chi
- Nhập những gì:
- Ví dụ có số:
- Trường hợp biên (số 0? nhập nhầm? sửa hoặc xóa?):

### 3.2 Danh mục
- Có sẵn những danh mục nào? Người dùng thêm, đổi tên, xóa được không?
- Ví dụ có số:
- Trường hợp biên (xóa danh mục đã có khoản chi thì khoản đó đi đâu?):

### 3.3 Ngân sách tháng
- "Tháng" tính từ ngày nào đến ngày nào?
- Ngân sách đặt theo tổng hay theo từng danh mục?
- "Sắp hết" là bao nhiêu phần trăm? Vượt ngân sách thì app làm gì?
- Ví dụ có số:
- Trường hợp biên (chưa đặt ngân sách? sang tháng mới?):

### 3.4 Dashboard
- Dashboard phải trả lời được những câu hỏi nào của người dùng? (liệt kê 2 đến 3 câu hỏi)
- Ví dụ có số:
- Trường hợp biên (tháng chưa có khoản chi nào thì hiển thị gì?):

## 4. Ngoài phạm vi (bản đầu chưa làm)
- 

## 5. Ràng buộc
- Tiền: VND. Lưu và hiển thị thế nào?
- Thiết bị: [điện thoại / máy tính / cả hai]
- Dữ liệu: [lưu ở đâu? có cần đăng nhập, đồng bộ không? Nếu chưa biết, ghi "chưa quyết" và đưa vào mục 8]

## 6. Khi nào coi là xong
(3 đến 5 kiểm tra mà người khác làm được và trả lời "đạt" hoặc "không đạt")
1. 
2. 
3. 

## 7. Cách mình muốn Claude làm việc cùng mình
- Hỏi lại mình trước khi giả định điều mình chưa nói.
- Khi phải giả định, nói rõ giả định đó.
- Không thêm tính năng ngoài mục 3.

## 8. Câu hỏi còn mở
- 
```

[F6] Khung "chuỗi mô tả" (lời người dùng → yêu cầu sản phẩm → đặc tả → chỉ dẫn cho AI) và việc "lần ngược khi sản phẩm lệch ý": cách nhìn của khóa, dựa trên nội dung bài cũ. Không tìm thấy nguồn xác nhận đây là thuật ngữ chính thức của Anthropic, nên bài nói rõ "cách nhìn của khóa". Câu "kiểm tra đạt/trượt là dạng mô tả chính xác nhất" là nhận định của khóa.

## Dữ kiện đã bỏ
- Bước dựng app phòng khám, dữ liệu API và người đóng vai bệnh nhân của bài cũ: không còn trong khóa (Pocket Ledger thay thế; khóa 2 chưa code).
- Câu "mỗi năm phút một lần" và các lỗi dịch của bài cũ: không dùng.
- Số liệu "Behavioral indicator prevalence" của bài cũ: đã tra, khớp với The AI Fluency Index (F2), nhưng chỉ giữ các số liên quan đến mô tả và có nêu giới hạn mẫu.
