## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ nắm được những điểm thực tế nhất để chọn đúng phiên bản Claude cho từng công việc hằng ngày:

- Nêu được vai trò của bốn model hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5) và biết gói của bạn đang có những model nào.
- Phân biệt được hai nút chỉnh (**model** và **effort**), biết cần chỉnh nút nào trước và nhận ra dấu hiệu khi nào nên tăng hoặc giảm effort.
- Có một quy tắc bắt đầu rõ ràng theo gói bạn đang dùng, đồng thời hiểu vì sao lời khuyên "bắt đầu từ Opus" và "bắt đầu từ Sonnet" thực chất không mâu thuẫn nhau.
- Hiểu cách hạn mức sử dụng hoạt động và khái niệm "chi phí trên mỗi tác vụ" để không chọn model chỉ dựa vào đơn giá.
- Tự chạy thử cùng một prompt trên hai đến ba model có trong menu của mình và ghi lại kết quả để tự đánh giá.

{{BLOCK:w-effort}}

## Bốn model và hai nút chỉnh

Khi mở claude.ai lên, bạn không chỉ có một "Claude" duy nhất mà có thể chọn giữa nhiều phiên bản khác nhau — gọi là **model**. Theo tài liệu chính thức tra ngày 13/12/2026, Claude có bốn model hiện hành, mỗi cái đảm nhận một thế mạnh riêng:

- **Fable 5.2**: dành cho những việc đòi hỏi suy luận hóc búa và các tác vụ nhiều bước kéo dài.
- **Opus 5.5**: phù hợp với công việc tri thức phức tạp và lập trình nhiều bước dài.
- **Sonnet 5.5**: là sự kết hợp cân bằng giữa tốc độ và năng lực cho các công việc có phạm vi rõ ràng.
- **Haiku 5.5**: sinh ra cho những việc khối lượng lớn cần phản hồi nhanh như phân loại, trích xuất dữ liệu hay điều hướng yêu cầu.

Dù khác nhau về vai trò, cả bốn model đều có hai điểm chung quan trọng (theo tài liệu chính thức tra ngày 13/12/2026): **context window 1 triệu token** (với đầu ra tối đa 128 nghìn token) và **mốc kiến thức đáng tin đến tháng 6/2026**. Về độ trễ tương đối trong dòng hiện hành, tài liệu xếp Haiku 5.5 nhanh nhất, Sonnet 5.5 nhanh, còn Opus 5.5 và Fable 5.2 ở mức vừa — tất nhiên tốc độ thực tế còn tùy thuộc độ dài prompt, độ dài câu trả lời và mức effort bạn chọn.

Không phải gói tài khoản nào cũng mở sẵn cả bốn model. Theo tài liệu chính thức tra ngày 13/12/2026:

- **Gói Free** có **Sonnet 5.5** và **Haiku 5.5** (không có Opus và Fable).
- **Gói Pro** có **Opus 5.5**, **Sonnet 5.5** và **Haiku 5.5**; còn **Fable 5.2** dùng qua usage credits (hình thức trả thêm theo mức dùng ngoài hạn mức gói).
- **Gói Max**, **Ultra**, cùng ghế premium của **Team** và **Enterprise** có cả bốn model, trong đó Fable 5.2 được dùng tối đa 50% hạn mức tuần không mất thêm phí (hết mức này bạn có thể dùng tiếp bằng usage credits hoặc đổi sang model khác; với ghế standard của Team/Enterprise thì Fable dùng qua usage credits).

{{BLOCK:fig-models}}

{{BLOCK:callout-models}}

Bên cạnh việc chọn model, bạn còn có một nút chỉnh thứ hai rất quan trọng là **effort**. Nếu **model** quyết định năng lực nền của Claude, thì **effort** quyết định Claude sẽ dồn sức suy nghĩ và làm kỹ đến đâu trước khi trả lời bạn.

Trên claude.ai, bạn có thể chỉnh effort ngay tại chỗ chọn model: trên máy tính bạn bấm vào tên model cạnh nút gửi rồi chọn mục **Effort**; trên điện thoại bạn bấm vào tên model trong ô nhập rồi chọn **Effort**. Các mức gồm **Low**, **Medium**, **High**, **Extra high** và **Max** (tùy model mà menu sẽ hiện những mức phù hợp, và mỗi model đều có sẵn một mức khuyến nghị được đánh dấu **Default**).

Tăng hay giảm effort sẽ đổi trải nghiệm của bạn khá trực tiếp:

- **Effort cao hơn** (như High, Extra high, Max): Claude xử lý kỹ lưỡng hơn, nhưng sẽ mất nhiều thời gian chờ hơn, dùng nhiều token hơn và tốn hạn mức hơn.
- **Effort thấp hơn** (như Low, Medium): câu trả lời gọn hơn, nhanh hơn và ít tốn hạn mức hơn (thường đủ cho các việc đơn giản, nhưng bạn vẫn nên kiểm tra lại vì việc hạ effort có thể làm giảm bớt năng lực xử lý).

Làm sao biết mình đang để effort bị lệch? Nếu effort **quá thấp**, Claude dễ bỏ sót chỉ dẫn của bạn hoặc kết thúc sớm khi công việc dài chưa hoàn tất. Nếu effort **quá cao**, câu trả lời dễ trở nên dài dòng mà chất lượng lại không tăng thêm. Khi effort khớp đúng với công việc, việc sẽ xong gọn trong một vài lượt và thời gian chờ tương xứng với độ khó của bài toán.

Một chi tiết dễ gây nhầm lẫn là công tắc **Thinking** (hoặc **Extended**) nằm ngay dưới mục Effort trong menu. Đây là thiết lập riêng, không phải nút effort. Với hai model thuộc nhóm luôn suy nghĩ là **Fable 5.2** và **Opus 5.5**, công tắc này sẽ không hiện ra vì bạn không thể tắt thinking; nếu muốn Claude suy nghĩ gọn lại ở hai model này, bạn chỉ cần hạ mức effort xuống. Còn với **Sonnet 5.5** và **Haiku 5.5**, thinking hoạt động ở chế độ thích ứng. (Ngoài ra, nếu bạn dùng tài khoản Enterprise, quản trị viên có thể tắt bớt một số model hoặc mức effort tùy theo vai trò.)

{{BLOCK:callout-effort}}

Tin vui là bạn không bị khóa cứng lựa chọn từ đầu đến cuối: bạn có thể đổi model hoặc đổi effort ngay giữa cuộc trò chuyện, và thay đổi sẽ được áp dụng ngay từ câu trả lời kế tiếp của Claude.

## Nên bắt đầu từ model nào

Nếu từng tìm hiểu về Claude, có thể bạn đã thấy chỗ khuyên nên bắt đầu từ Sonnet, chỗ lại khuyên bắt đầu từ Opus. Thực ra hai lời khuyên này không mâu thuẫn nhau, mà phụ thuộc vào gói bạn đang dùng, mặc định của tài khoản và ưu tiên công việc của bạn.

Theo tài liệu chính thức tra ngày 13/12/2026, bạn chỉ cần nhớ quy tắc bắt đầu gọn trong bốn trường hợp sau:

1. **Menu của bạn có Opus và đang đặt Opus làm mặc định** (theo Claude Academy, Opus là mặc định trên gói Pro, Max, Ultra và Team — tuy nhiên bạn hãy nhìn thẳng vào menu tài khoản của mình để kiểm tra): bắt đầu với **Opus 5.5** ở effort mặc định.
2. **Mặc định trong menu của bạn là Sonnet, hoặc bạn đang dùng gói Free** (chỉ có Sonnet 5.5 và Haiku 5.5): bắt đầu với **Sonnet 5.5** ở effort mặc định.
3. **Việc của bạn đơn giản, khối lượng lớn và cần tốc độ nhanh** (như phân loại hay trích xuất): chọn **Haiku 5.5**.
4. **Bạn đã thử Opus 5.5 ở mức effort cao mà kết quả vẫn chưa đạt**: hãy thử chuyển sang **Fable 5.2** nếu gói của bạn cho phép. (Nếu bạn dùng gói Free và không có Opus hay Fable, phương án của bạn là tăng mức effort của Sonnet 5.5 lên cao hơn.)

Khi kết quả chưa vừa ý, thứ tự chỉnh tốt nhất là: **ở mức mặc định trước → đổi mức effort → rồi mới đổi model**. Tài liệu chính thức nhấn mạnh việc chỉnh effort thường hiệu quả hơn là vội chuyển sang model khác. Cụ thể, bạn tăng effort lên nếu thấy Claude làm thiếu bước hoặc chưa kỹ; chỉ khi bạn đã đưa đủ ngữ cảnh và việc thật sự hóc búa mà vẫn sai thì mới lên model mạnh hơn. Ngược lại, nếu thấy model mặc định xử lý quá nhẹ nhàng, hoặc muốn tiết kiệm hạn mức, bạn hãy hạ effort trước rồi mới cân nhắc chuyển xuống model nhỏ hơn cho các việc mang tính cơ học, từng bước rõ ràng.

{{BLOCK:callout-start}}

Để dễ chọn điểm xuất phát trước khi bắt tay vào một việc cụ thể, bạn có thể tự trả lời hai câu hỏi gợi ý sau:

1. **Nếu không có AI, bạn tự làm việc này mất bao lâu?**
2. **Đầu ra đúng của việc này được xác định rõ ràng đến đâu** (đã có khuôn mẫu cụ thể hay còn mở và cần nhiều suy xét)?

Nói ngắn gọn, công việc càng mất nhiều thời gian và đầu ra càng mở, càng mơ hồ thì model lớn càng có giá trị, vì model lớn xử lý sự mơ hồ tốt hơn, còn model nhỏ làm tốt khi nhận được chỉ dẫn chính xác từng bước.

{{BLOCK:fig-matrix}}

{{BLOCK:table-matrix}}

Mình muốn nói rõ để bạn khỏi hiểu nhầm: ma trận 3×3 ở trên là gợi ý khởi điểm do khóa học xây dựng để bạn dễ hình dung, không phải bảng quy định chính thức. Cách đáng tin nhất để chọn đúng model vẫn là tự chạy thử trên việc của chính bạn như ở phần "Thử ngay" bên dưới.

## Hạn mức sử dụng và chi phí trên mỗi tác vụ

Dù không phải lập trình viên hay không trả tiền theo từng dòng chữ, bạn vẫn nên hiểu cách Claude tính hạn mức để không bị gián đoạn giữa chừng khi đang làm việc. Theo tài liệu chính thức tra ngày 13/12/2026, hạn mức trên các gói hoạt động như sau:

- **Giới hạn phiên 5 giờ**: đồng hồ 5 giờ bắt đầu đếm từ tin nhắn đầu tiên của bạn trong phiên và sẽ đặt lại sau 5 giờ (riêng gói Ultra không có giới hạn 5 giờ với tài khoản đã xác minh). Bạn có thể xem mức đã dùng tại **Settings > Usage**, mục **Current session**.
- **Giới hạn tuần chung**: áp dụng chung cho mọi model và đặt lại vào một giờ cố định của tài khoản. Một số gói (Max, Ultra, ghế premium của Team/Enterprise) còn có giới hạn tuần riêng cho Fable là tối đa 50% tổng hạn mức tuần. Về độ rộng của hạn mức giữa các gói: Pro nhiều hơn Free, Max gấp 5 lần mức dùng của Pro, và Ultra gấp 10 lần mức dùng tuần của Pro (tài liệu chính thức không đưa con số tin nhắn cụ thể cho từng gói).
- **Dùng chung giữa các ứng dụng**: nếu bạn dùng cả **claude.ai**, **Claude Code** và **Claude Desktop** trên cùng một tài khoản, tất cả đều trừ vào chung một hạn mức. Khi cần làm tiếp lúc gần hết hạn mức, người dùng gói trả phí có thể dùng usage credits thay vì dừng lại.

{{BLOCK:callout-limits}}

Theo tài liệu chính thức, có **bốn thứ** làm bạn tốn nhiều hạn mức hơn: **độ dài và độ phức tạp của cuộc trò chuyện**, **các tính năng đang bật**, **model bạn chọn**, và **mức effort**. Vì vậy, khi muốn tiết kiệm hạn mức, bạn có thể áp dụng bốn cách đơn giản sau:

- Hạ **effort** xuống trước (hoặc tắt **thinking** nếu model cho phép, như ở Sonnet 5.5 và Haiku 5.5).
- Tắt **connector** và **tìm kiếm web** khi câu hỏi của bạn không cần dùng tới.
- Giữ hướng dẫn trong **Project** ngắn gọn và bỏ bớt những file không còn sử dụng.
- Mở một **cuộc trò chuyện mới** khi thấy đoạn chat đã dài hoặc sắp chạm giới hạn (vì cuộc trò chuyện quá dài sẽ kích hoạt cơ chế quản lý ngữ cảnh tự động, làm tốn nhiều hạn mức hơn).

Hiểu về hạn mức rồi, bạn cũng cần phân biệt **"chi phí trên mỗi tác vụ"** với **"đơn giá mỗi token"**. Trên claude.ai bạn không trả tiền trực tiếp theo từng token, nhưng nguyên tắc tiêu hao tài nguyên thì giống nhau. Nếu nhìn vào bảng giá API tham khảo tra ngày 13/12/2026 để so **tỉ lệ đơn giá** giữa bốn model (lấy **Sonnet 5.5** làm mốc 1): **Haiku 5.5** có mức khởi điểm rẻ bằng khoảng **1/20**, **Opus 5.5** đắt gấp **2 lần**, và **Fable 5.2** đắt gấp **4 lần** Sonnet 5.5.

Nghe qua thì có vẻ chọn model nhỏ là tiết kiệm nhất, nhưng thực tế không đơn giản như vậy:

- Ở những việc **đơn giản, rõ ràng**, model nhỏ như Haiku 5.5 hay Sonnet 5.5 sẽ rẻ hơn rất nhiều mà chất lượng vẫn ổn.
- Ở những việc **khó hoặc mơ hồ**, một model mạnh hơn (như Opus 5.5 trên gói trả phí, hoặc Sonnet 5.5 so với Haiku 5.5 trên gói Free) tuy có đơn giá mỗi token cao hơn, nhưng có thể giúp bạn giải quyết xong trong ít lượt trao đổi hơn, nên tổng chi phí hay mức tốn hạn mức cho cả tác vụ đó có khi lại thấp hơn.

Để bạn dễ hình dung con số, hãy xem ước lượng riêng phần chi phí token đầu ra (output) khi mình chạy thử Việc B (so sánh hai báo giá in ấn) với đơn giá API tham khảo tra ngày 13/12/2026:

- **Haiku 5.5**: xuất ra 1.053 token, ước lượng chi phí phần output ở mức khởi điểm khoảng **$0,0005**.
- **Sonnet 5.5**: xuất ra 553 token, ước lượng chi phí phần output khoảng **$0,0055**.
- **Opus 5.5**: xuất ra 718 token, ước lượng chi phí phần output khoảng **$0,0144**.
- **Fable 5.2**: xuất ra 714 token, ước lượng chi phí phần output khoảng **$0,0286**.

(Các con số trên mới tính phần token đầu ra, chưa tính token đầu vào.)

{{BLOCK:callout-cost}}

**Một cảnh báo quan trọng**: ví dụ so sánh ở trên chỉ chạy trong đúng **một lượt** hỏi-đáp, nên nó **không** chứng minh được việc "model mạnh rẻ hơn nhờ ít lượt hơn". Nó chỉ cho thấy một model nhỏ dù viết nhiều token hơn vẫn có thể tốn ít chi phí hơn ở việc đơn giản. Còn với việc khó cần sửa qua lại nhiều lần, bạn phải tự đếm số lượt trên chính công việc của mình mới kết luận được.

## Ví dụ chạy thật: cùng một prompt, nhiều model

Để bạn nhìn thấy các model phản ứng ra sao trước cùng một yêu cầu, mình đã chạy thử hai tình huống thực tế vào ngày 13/12/2026 ở mức effort mặc định qua dòng lệnh (mỗi cấu hình chạy một lần duy nhất, riêng Haiku 5.5 ở Việc A được chạy ba lần; lưu ý mức mặc định của công cụ dòng lệnh chưa chắc giống hệt mặc định trên giao diện claude.ai).

**Việc A — Đầu ra rõ ràng (phân loại 6 email)**

Mình đưa 6 email ngắn của khách hàng và yêu cầu Claude xếp mỗi email vào đúng một trong ba nhóm: `"Hóa đơn"`, `"Khiếu nại"`, hoặc `"Hỏi thông tin"`, chỉ trả về danh sách, không giải thích. Trong đó, email số 1 (*"Anh chị cho em xin bản scan hóa đơn tháng 10 để bên em làm quyết toán."*) hơi có chỗ giao thoa giữa xin thông tin và chuyện hóa đơn; theo đáp án mình coi là hợp lý thì email 1 nên vào nhóm `"Hóa đơn"`.

Kết quả ở các lần chạy của mình như sau:

- **Sonnet 5.5** (1.130 ms) và **Opus 5.5** (1.483 ms): ở lần chạy này, cả hai đều xếp khớp toàn bộ 6 email ngay.
- **Haiku 5.5**: trong ba lần thử của mình, **lần 1** (1.109 ms) xếp email số 1 sang `"Hỏi thông tin"` (khác với đáp án của mình), còn **lần 2** (2.015 ms) và **lần 3** (1.956 ms) lại xếp đúng cả 6 email. Một chi tiết thú vị là ở lần 1 Haiku không dùng token suy nghĩ (`thinking_tokens = 0`), còn ở lần 2 và lần 3 có dùng lần lượt 180 và 152 token suy nghĩ. Mình kể lại đúng hiện tượng ở ba lần thử này để bạn thấy sự biến thiên tự nhiên giữa các lần chạy cùng một model — đây không phải kết luận về nguyên nhân hay đánh giá cố định về Haiku 5.5.

**Việc B — Cần cân nhắc giả định (so sánh hai báo giá in ấn)**

Mình yêu cầu Claude so sánh hai báo giá in 500 bộ tài liệu đào tạo nội bộ: **Báo giá A** là 48.000 đồng/bộ đã gồm VAT 8%, phí giao 300.000 đồng, giao 7 ngày; **Báo giá B** là 44.000 đồng/bộ chưa gồm VAT 10%, miễn phí giao, giao 5 ngày. Yêu cầu tính tổng chi phí, nêu giả định, chọn phương án và trả lời dưới 150 từ.

Ở lần chạy này, cả bốn model đều tính đúng tổng chi phí (A là 24.300.000 đồng, B là 24.200.000 đồng), giữ câu trả lời ngắn gọn và đều khuyên chọn **Báo giá B**. Điểm khác nhau nằm ở chi tiết các giả định mà mỗi model tự đặt ra:

- **Haiku 5.5** (5.271 ms; 1.053 token output, gồm 603 token thinking): nêu 4 giả định về thuế trên phí giao hàng, không phát sinh thêm chi phí và chất lượng tương đương; chưa nhắc tới trường hợp công ty có được khấu trừ VAT đầu vào hay không.
- **Sonnet 5.5** (4.409 ms; 553 token output, 0 token thinking): nêu 4 giả định, có tính luôn trường hợp công ty được khấu trừ VAT (khi đó giá chưa VAT của A khoảng 22,5 triệu đồng, còn B là 22 triệu đồng).
- **Opus 5.5** (6.961 ms; 718 token output, 255 token thinking): nêu 5 giả định, bao gồm cả khấu trừ VAT đầu vào, việc xuất hóa đơn và nhắc kiểm tra quy cách in cũng như phí ẩn.
- **Fable 5.2** (6.868 ms; 714 token output, 330 token thinking): nêu 4 giả định, đề cập khấu trừ VAT và chú ý thêm chi tiết hai nhà in đang áp hai mức thuế suất khác nhau (8% và 10%) cho cùng một loại hàng để bạn hỏi lại cho chắc.

{{BLOCK:run-compare}}

Khi đọc bảng so sánh này, bạn cần giữ thái độ thật thận trọng:

- Ở lần chạy Việc B này, **Sonnet 5.5** (4,4 giây) xong trước **Haiku 5.5** (5,3 giây, với 603 token thinking), còn **Opus 5.5** (7,0 giây) và **Fable 5.2** (6,9 giây) chênh nhau rất ít. Vì đây chỉ là **một lần chạy duy nhất** cho mỗi cấu hình, chúng ta không kết luận nguyên nhân và càng không lấy thời gian hay độ dài câu trả lời ở đây để xếp hạng model.
- Như tài liệu chính thức đã lưu ý, độ trễ thực tế luôn phụ thuộc vào độ dài prompt, độ dài câu trả lời và mức effort tại thời điểm bạn chạy.

{{BLOCK:w-pick}}

## Thử ngay

Cách nhanh nhất để hiểu model nào hợp với công việc của bạn là chạy thử ngay trên hai việc thật trong tuần này:

1. **Chọn hai việc có thật của bạn**: một việc gọn gàng, yêu cầu và đầu ra đã rõ ràng (như phân loại hoặc trích xuất thông tin theo mẫu); và một việc dài hơn hoặc còn nhiều điểm mở, cần đặt giả định.
2. **Chạy cả hai ở mức effort mặc định trên hai model có trong menu của bạn**:
   - Nếu bạn dùng gói **Free**: thử trên **Haiku 5.5** và **Sonnet 5.5**.
   - Nếu bạn dùng gói **trả phí** (Pro, Max, Ultra, Team...): thử trên **Opus 5.5** và **Sonnet 5.5** (nếu gói có Fable 5.2 và bạn muốn thử thêm cho việc khó số 2 thì có thể chạy thêm, nhớ để ý hạn mức hoặc usage credits).
3. **Ghi lại vào bảng theo dõi**: tên việc, model, mức effort, số lượt bạn phải chỉnh sửa thêm để ra được kết quả dùng được, thời gian bạn cảm nhận, và vài dòng ghi chú xem mình ưng phương án nào hơn.

{{BLOCK:try-compare}}

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
