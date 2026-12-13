---
title: "Chọn model và effort: bốn model Claude hiện hành"
minutes: 40
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ nắm được những điểm thực tế nhất để chọn đúng phiên bản Claude cho từng công việc hằng ngày:

- Nêu được vai trò của bốn model hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5) và biết gói của bạn đang có những model nào.
- Phân biệt được hai nút chỉnh (**model** và **effort**), biết cần chỉnh nút nào trước và nhận ra dấu hiệu khi nào nên tăng hoặc giảm effort.
- Có một quy tắc bắt đầu rõ ràng theo gói bạn đang dùng, đồng thời hiểu vì sao lời khuyên "bắt đầu từ Opus" và "bắt đầu từ Sonnet" thực chất không mâu thuẫn nhau.
- Hiểu cách hạn mức sử dụng hoạt động và khái niệm "chi phí trên mỗi tác vụ" để không chọn model chỉ dựa vào đơn giá.
- Tự chạy thử cùng một prompt trên hai đến ba model có trong menu của mình và ghi lại kết quả để tự đánh giá.

::: widget predict-reveal
Câu hỏi dự đoán: Claude bỏ sót vài chỉ dẫn trong một việc dài; nên chỉnh effort hay đổi model trước?
{"question": "Bạn giao Claude một việc dài. Claude có đủ tài liệu nhưng bỏ sót vài chỉ dẫn của bạn và kết thúc sớm. Bạn nên chỉnh gì trước?", "choices": ["Đổi ngay sang model mạnh nhất", "Tăng effort, giữ nguyên model", "Giảm effort cho đỡ tốn hạn mức"], "answerIndex": 1, "explain": "Theo hướng dẫn của Anthropic tra ngày 13/12/2026, dấu hiệu bỏ sót chỉ dẫn hoặc kết thúc sớm là lúc tăng effort; chỉnh effort trước, model sau, và chỉ đổi một thiết lập mỗi lần để biết cái nào tạo ra khác biệt. Nếu đã tăng effort mà Claude đã có đủ ngữ cảnh vẫn chưa đạt, việc đổi sang model mạnh hơn là bước kế tiếp hợp lý (đây là gợi ý của khóa, cùng hướng với lời khuyên chọn model lớn hơn khi việc thật sự khó). Giảm effort là hướng ngược lại, dành cho lúc câu trả lời dài dòng mà chất lượng không tăng."}
:::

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

::: figure diagrams/bon-model.svg
Bốn model Claude hiện hành theo tài liệu tra ngày 13/12/2026: mỗi model một vai, độ trễ tương đối, và gói nào có trong claude.ai. Fable 5.2 và Opus 5.5 không có ở gói Free.
:::

::: callout note Bốn model hiện hành (tra ngày 13/12/2026)
Theo tài liệu của Anthropic, mô tả chính thức và độ trễ tương đối của bốn model là: Fable 5.2, dành cho việc suy luận đòi hỏi cao và việc dài (độ trễ vừa); Opus 5.5, dành cho lập trình và công việc tri thức chạy lâu (độ trễ vừa); Sonnet 5.5, "sự kết hợp tốt nhất giữa tốc độ và trí thông minh" (nhanh); Haiku 5.5, dành cho việc khối lượng lớn cần độ trễ thấp như phân loại, trích xuất, định tuyến (nhanh nhất). Cả bốn có context window 1 triệu token, và thông tin đáng tin đến khoảng tháng 6/2026. Độ trễ thật còn phụ thuộc độ dài prompt, độ dài câu trả lời và effort. Tên và phiên bản model đổi nhanh; hãy nhìn menu model cạnh nút gửi trên tài khoản của bạn (tên mục có thể khác). Nguồn: platform.claude.com, trang "Models overview".
:::

Bên cạnh việc chọn model, bạn còn có một nút chỉnh thứ hai rất quan trọng là **effort**. Nếu **model** quyết định năng lực nền của Claude, thì **effort** quyết định Claude sẽ dồn sức suy nghĩ và làm kỹ đến đâu trước khi trả lời bạn.

Trên claude.ai, bạn có thể chỉnh effort ngay tại chỗ chọn model: trên máy tính bạn bấm vào tên model cạnh nút gửi rồi chọn mục **Effort**; trên điện thoại bạn bấm vào tên model trong ô nhập rồi chọn **Effort**. Các mức gồm **Low**, **Medium**, **High**, **Extra high** và **Max** (tùy model mà menu sẽ hiện những mức phù hợp, và mỗi model đều có sẵn một mức khuyến nghị được đánh dấu **Default**).

Tăng hay giảm effort sẽ đổi trải nghiệm của bạn khá trực tiếp:

- **Effort cao hơn** (như High, Extra high, Max): Claude xử lý kỹ lưỡng hơn, nhưng sẽ mất nhiều thời gian chờ hơn, dùng nhiều token hơn và tốn hạn mức hơn.
- **Effort thấp hơn** (như Low, Medium): câu trả lời gọn hơn, nhanh hơn và ít tốn hạn mức hơn (thường đủ cho các việc đơn giản, nhưng bạn vẫn nên kiểm tra lại vì việc hạ effort có thể làm giảm bớt năng lực xử lý).

Làm sao biết mình đang để effort bị lệch? Nếu effort **quá thấp**, Claude dễ bỏ sót chỉ dẫn của bạn hoặc kết thúc sớm khi công việc dài chưa hoàn tất. Nếu effort **quá cao**, câu trả lời dễ trở nên dài dòng mà chất lượng lại không tăng thêm. Khi effort khớp đúng với công việc, việc sẽ xong gọn trong một vài lượt và thời gian chờ tương xứng với độ khó của bài toán.

Một chi tiết dễ gây nhầm lẫn là công tắc **Thinking** (hoặc **Extended**) nằm ngay dưới mục Effort trong menu. Đây là thiết lập riêng, không phải nút effort. Với hai model thuộc nhóm luôn suy nghĩ là **Fable 5.2** và **Opus 5.5**, công tắc này sẽ không hiện ra vì bạn không thể tắt thinking; nếu muốn Claude suy nghĩ gọn lại ở hai model này, bạn chỉ cần hạ mức effort xuống. Còn với **Sonnet 5.5** và **Haiku 5.5**, thinking hoạt động ở chế độ thích ứng. (Ngoài ra, nếu bạn dùng tài khoản Enterprise, quản trị viên có thể tắt bớt một số model hoặc mức effort tùy theo vai trò.)

::: callout note Effort trong claude.ai (tra ngày 13/12/2026)
Bấm tên model cạnh nút gửi, rồi chọn "Effort" (tên mục có thể khác). Các mức: Low và Medium cho việc thường ngày, giúp dùng được lâu hơn trong hạn mức; High là mức cân bằng tốt giữa chất lượng và tốc độ; Extra high dành cho việc lập trình và tác vụ dài, chỉ hiện ở một số model; Max là kỹ lưỡng nhất. Mỗi model có một mức khuyến nghị được đánh dấu "Default" trong menu, và danh sách mức hiện ra có thể khác nhau tùy model. Anthropic gợi ý dùng mức mặc định cho phần lớn việc, thử thêm một mức thấp hơn trên việc quen thuộc rồi so tốc độ, độ đầy đủ và lượng bạn phải sửa. Dấu hiệu effort quá thấp: Claude bỏ sót chỉ dẫn hoặc dừng sớm. Dấu hiệu effort quá cao: câu trả lời dài hơn mà chất lượng không tăng. Công tắc "Thinking" là thiết lập riêng; trên Fable 5.2 và Opus 5.5, Claude luôn suy nghĩ nên không có công tắc, và muốn giảm thì hạ effort.
:::

Tin vui là bạn không bị khóa cứng lựa chọn từ đầu đến cuối: bạn có thể đổi model hoặc đổi effort ngay giữa cuộc trò chuyện, và thay đổi sẽ được áp dụng ngay từ câu trả lời kế tiếp của Claude.

## Nên bắt đầu từ model nào

Nếu từng tìm hiểu về Claude, có thể bạn đã thấy chỗ khuyên nên bắt đầu từ Sonnet, chỗ lại khuyên bắt đầu từ Opus. Thực ra hai lời khuyên này không mâu thuẫn nhau, mà phụ thuộc vào gói bạn đang dùng, mặc định của tài khoản và ưu tiên công việc của bạn.

Theo tài liệu chính thức tra ngày 13/12/2026, bạn chỉ cần nhớ quy tắc bắt đầu gọn trong bốn trường hợp sau:

1. **Menu của bạn có Opus và đang đặt Opus làm mặc định** (theo Claude Academy, Opus là mặc định trên gói Pro, Max, Ultra và Team — tuy nhiên bạn hãy nhìn thẳng vào menu tài khoản của mình để kiểm tra): bắt đầu với **Opus 5.5** ở effort mặc định.
2. **Mặc định trong menu của bạn là Sonnet, hoặc bạn đang dùng gói Free** (chỉ có Sonnet 5.5 và Haiku 5.5): bắt đầu với **Sonnet 5.5** ở effort mặc định.
3. **Việc của bạn đơn giản, khối lượng lớn và cần tốc độ nhanh** (như phân loại hay trích xuất): chọn **Haiku 5.5**.
4. **Bạn đã thử Opus 5.5 ở mức effort cao mà kết quả vẫn chưa đạt**: hãy thử chuyển sang **Fable 5.2** nếu gói của bạn cho phép. (Nếu bạn dùng gói Free và không có Opus hay Fable, phương án của bạn là tăng mức effort của Sonnet 5.5 lên cao hơn.)

Khi kết quả chưa vừa ý, thứ tự chỉnh tốt nhất là: **ở mức mặc định trước → đổi mức effort → rồi mới đổi model**. Tài liệu chính thức nhấn mạnh việc chỉnh effort thường hiệu quả hơn là vội chuyển sang model khác. Cụ thể, bạn tăng effort lên nếu thấy Claude làm thiếu bước hoặc chưa kỹ; chỉ khi bạn đã đưa đủ ngữ cảnh và việc thật sự hóc búa mà vẫn sai thì mới lên model mạnh hơn. Ngược lại, nếu thấy model mặc định xử lý quá nhẹ nhàng, hoặc muốn tiết kiệm hạn mức, bạn hãy hạ effort trước rồi mới cân nhắc chuyển xuống model nhỏ hơn cho các việc mang tính cơ học, từng bước rõ ràng.

::: callout tip Bắt đầu từ model nào? Câu trả lời hiện hành, tra ngày 13/12/2026
Bạn có thể từng đọc nơi khuyên "bắt đầu từ Sonnet" và nơi khác khuyên "bắt đầu từ Opus". Hướng dẫn hiện hành của Anthropic không mâu thuẫn, nó phụ thuộc gói và mặc định của bạn:

- Nếu menu của bạn có Opus và Opus là model mặc định (theo Claude Academy, đó là mặc định trên Pro, Max, Ultra và Team; trang này không ghi ngày nên hãy nhìn menu của bạn): bắt đầu với Opus 5.5 ở effort mặc định.
- Nếu mặc định của bạn là Sonnet, hoặc bạn dùng gói Free (chỉ có Sonnet và Haiku): bắt đầu với Sonnet 5.5.
- Việc đơn giản, khối lượng lớn, cần nhanh (phân loại, trích xuất): Haiku 5.5.
- Đã chỉnh effort mà Opus vẫn chưa đạt ở việc khó: thử cùng việc đó trên Fable 5.2 nếu gói cho phép, rồi so kết quả.

Thứ tự chỉnh: giữ mặc định, đổi effort, rồi mới đổi model. Trên gói Free, thay "lên Opus" bằng "tăng effort và chia việc thành các bước nhỏ" vì gói Free không có Opus.
:::

Để dễ chọn điểm xuất phát trước khi bắt tay vào một việc cụ thể, bạn có thể tự trả lời hai câu hỏi gợi ý sau:

1. **Nếu không có AI, bạn tự làm việc này mất bao lâu?**
2. **Đầu ra đúng của việc này được xác định rõ ràng đến đâu** (đã có khuôn mẫu cụ thể hay còn mở và cần nhiều suy xét)?

Nói ngắn gọn, công việc càng mất nhiều thời gian và đầu ra càng mở, càng mơ hồ thì model lớn càng có giá trị, vì model lớn xử lý sự mơ hồ tốt hơn, còn model nhỏ làm tốt khi nhận được chỉ dẫn chính xác từng bước.

::: figure diagrams/ma-tran-chon-model.svg
Ma trận gợi ý khởi điểm: hàng là thời gian bạn mất nếu không có AI, cột là mức rõ ràng của đầu ra; mỗi ô là model nên thử trước. Đây là gợi ý của khóa học, không phải bảng chính thức của Anthropic.
:::

| Nếu không có AI bạn mất | Đầu ra rõ ràng (có khuôn, kiểm được) | Có vài hướng đi | Mở, cần phán đoán |
| --- | --- | --- | --- |
| Vài phút | Haiku 5.5 hoặc Sonnet 5.5 | Sonnet 5.5 | Opus 5.5 (Free: Sonnet 5.5, effort cao hơn) |
| Khoảng một giờ | Sonnet 5.5; Haiku 5.5 nếu làm hàng loạt | Opus 5.5 (Free: Sonnet 5.5) | Opus 5.5; chưa đạt thì thử Fable 5.2 (Free: Sonnet 5.5, chia nhỏ việc) |
| Nửa ngày trở lên | Sonnet 5.5 hoặc Opus 5.5 | Opus 5.5 (Free: Sonnet 5.5, chia nhỏ việc) | Opus 5.5, rồi Fable 5.2 nếu chưa đạt (Free: Sonnet 5.5, chia nhỏ việc) |

Ví dụ cho từng ô: tách 40 địa chỉ email khỏi một đoạn văn (vài phút, rõ ràng); phân loại 300 email theo ba nhóm (một giờ, rõ ràng, hàng loạt); soạn bản tóm tắt một trang từ ba báo cáo (một giờ, vài hướng đi); phân tích một thị trường mới chưa có khuôn (nửa ngày, mở). Đây là ví dụ của người soạn, không phải số đo.

Mình muốn nói rõ để bạn khỏi hiểu nhầm: ma trận 3×3 ở trên là gợi ý khởi điểm do khóa học xây dựng để bạn dễ hình dung, không phải bảng quy định chính thức. Cách đáng tin nhất để chọn đúng model vẫn là tự chạy thử trên việc của chính bạn như ở phần "Thử ngay" bên dưới.

## Hạn mức sử dụng và chi phí trên mỗi tác vụ

Dù không phải lập trình viên hay không trả tiền theo từng dòng chữ, bạn vẫn nên hiểu cách Claude tính hạn mức để không bị gián đoạn giữa chừng khi đang làm việc. Theo tài liệu chính thức tra ngày 13/12/2026, hạn mức trên các gói hoạt động như sau:

- **Giới hạn phiên 5 giờ**: đồng hồ 5 giờ bắt đầu đếm từ tin nhắn đầu tiên của bạn trong phiên và sẽ đặt lại sau 5 giờ (riêng gói Ultra không có giới hạn 5 giờ với tài khoản đã xác minh). Bạn có thể xem mức đã dùng tại **Settings > Usage**, mục **Current session**.
- **Giới hạn tuần chung**: áp dụng chung cho mọi model và đặt lại vào một giờ cố định của tài khoản. Một số gói (Max, Ultra, ghế premium của Team/Enterprise) còn có giới hạn tuần riêng cho Fable là tối đa 50% tổng hạn mức tuần. Về độ rộng của hạn mức giữa các gói: Pro nhiều hơn Free, Max gấp 5 lần mức dùng của Pro, và Ultra gấp 10 lần mức dùng tuần của Pro (tài liệu chính thức không đưa con số tin nhắn cụ thể cho từng gói).
- **Dùng chung giữa các ứng dụng**: nếu bạn dùng cả **claude.ai**, **Claude Code** và **Claude Desktop** trên cùng một tài khoản, tất cả đều trừ vào chung một hạn mức. Khi cần làm tiếp lúc gần hết hạn mức, người dùng gói trả phí có thể dùng usage credits thay vì dừng lại.

::: callout note Hạn mức theo gói (tra ngày 13/12/2026)
Theo trang giá và Help Center của Claude, hạn mức gồm giới hạn phiên đặt lại sau mỗi 5 giờ và giới hạn tuần; claude.ai, Claude Code và Claude Desktop dùng chung một hạn mức. Gói Free: chỉ có Sonnet và Haiku (không có Opus và Fable), hạn mức giới hạn theo 5 giờ và theo tuần. Gói Pro: có thêm Opus, hạn mức nhiều hơn Free; Fable chạy bằng usage credits (không nằm trong hạn mức gói). Gói Max: có cả bốn model, trang giá ghi mức dùng gấp 5 lần Pro, và Fable dùng được tới 50% hạn mức tuần. Gói Ultra: có cả bốn model, mức dùng tuần gấp 10 lần Pro, tài khoản đã xác minh không có giới hạn 5 giờ, Fable cũng tới 50% hạn mức tuần. Một số gói có thêm giới hạn tuần riêng cho Fable. Các trang chính thức không đưa số tin nhắn cụ thể; xem mức dùng của bạn ở Settings > Usage (tên mục có thể khác). Gói Team và Enterprise tính theo loại ghế: ghế standard dùng Fable bằng usage credits như Pro; ghế premium dùng được tới 50% hạn mức tuần như Max và Ultra (Enterprise theo lượng dùng tính giá API). Giá tiền các gói đổi thường xuyên nên bài không nêu.
:::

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

::: callout note Hai lớp chi phí: trên mỗi token và trên mỗi tác vụ
Đơn giá API tham khảo (mỗi triệu token output, tra ngày 13/12/2026): Fable 5.2 là 40 đô la, Opus 5.5 là 20 đô la, Sonnet 5.5 là 10 đô la, Haiku 5.5 từ 0,50 đô la. Nghĩa là mỗi token của Fable đắt gấp đôi Opus và gấp bốn Sonnet. Bạn dùng claude.ai nên không trả theo token, nhưng tỉ lệ này phản ánh model nào "ngốn" hạn mức nhanh hơn trên cùng một khối lượng. Mình tính thử cho ví dụ chạy thật ở việc B: nhân số token output với đơn giá thì ra khoảng 0,0005 đô la cho Haiku (1053 token), 0,0055 cho Sonnet (553 token), 0,0144 cho Opus (718 token) và 0,0286 cho Fable (714 token). Đây là phép tính của mình từ giá công bố, chưa tính token input, không phải hóa đơn. Điều nó cho thấy: ở một việc đơn giản, model nhỏ dùng nhiều token hơn vẫn rẻ hơn. Còn câu "model mạnh có thể rẻ hơn trên mỗi tác vụ" của Anthropic chỉ đúng khi model mạnh hơn xong việc khó trong ít lượt hơn; ví dụ chỉ một lượt này không chứng minh được điều đó. Bạn tự kiểm bằng cách đếm số lượt chỉnh ở mục "Thử ngay".
:::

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

Ví dụ chạy thật (ngày 13/12/2026, qua dòng lệnh Claude Code với `--tools ""`, prompt kiểu chat, không đặt effort nên mỗi model ở mức mặc định của công cụ). Mỗi cấu hình chạy một lần, riêng Haiku ở việc A chạy ba lần. Thời gian là con số công cụ báo cho đúng lần chạy đó.

**Việc A: đầu ra rõ ràng.** Prompt:

```
Phân loại 6 email sau vào đúng một nhóm: "Hóa đơn", "Khiếu nại", "Hỏi thông tin". Chỉ trả về danh sách theo dạng "số thứ tự: nhóm", không giải thích.

1. Anh chị cho em xin bản scan hóa đơn tháng 10 để bên em làm quyết toán.
2. Hàng giao tuần trước bị móp thùng và thiếu 2 bộ, bên mình yêu cầu đổi.
3. Cho mình hỏi cửa hàng có nhận in theo mẫu riêng không, tối thiểu bao nhiêu bộ?
4. Hóa đơn số 0048 ghi sai mã số thuế, nhờ bên chị xuất lại.
5. Đơn hàng của tôi đã trễ 10 ngày mà chưa ai trả lời, tôi rất không hài lòng.
6. Bên anh có làm việc vào thứ Bảy không ạ?
```

Haiku 5.5, lần 1 (1,1 giây):

```
1: Hỏi thông tin
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

Haiku 5.5, lần 2 (2,0 giây) và lần 3 (2,0 giây) cho cùng một kết quả:

```
1: Hóa đơn
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

Sonnet 5.5 (1,1 giây) và Opus 5.5 (1,5 giây), mỗi model một lần, cũng cho đúng kết quả như lần 2 của Haiku.

Email số 1 hơi mơ hồ vì vừa là xin thông tin vừa nói về hóa đơn, và mình xếp nó vào "Hóa đơn". Ở lần đầu, Haiku xếp nó vào "Hỏi thông tin"; hai lần sau thì khác. Mình không kết luận Haiku "kém" hay "tốt" từ ba lần thử: đây chỉ là biến thiên giữa các lần chạy, và lý do để bạn luôn kiểm lại một mẫu kết quả khi làm hàng loạt.

**Việc B: cần đặt giả định.** Prompt:

```
Mình cần chọn một trong hai báo giá để in 500 bộ tài liệu đào tạo nội bộ.
Báo giá A: 48.000 đồng/bộ, đã bao gồm VAT 8%, phí giao hàng 300.000 đồng, giao trong 7 ngày.
Báo giá B: 44.000 đồng/bộ, chưa bao gồm VAT 10%, miễn phí giao hàng, giao trong 5 ngày.
Tính tổng chi phí của mỗi báo giá, nêu rõ giả định nào bạn phải đặt ra, và cho biết mình nên chọn báo giá nào. Trả lời dưới 150 từ.
```

Đáp án chuẩn mình tính: A là 24.300.000 đồng, B là 24.200.000 đồng. Cả bốn model tính đúng hai con số này và cùng khuyên chọn B. Dưới đây là hai câu trả lời nguyên văn để bạn thấy chỗ khác nhau.

Haiku 5.5 (5,3 giây; 1053 token output, trong đó khoảng 600 token là phần suy nghĩ):

```
**Tổng chi phí (500 bộ):**

- **Báo giá A:** 48.000 × 500 = 24.000.000 đồng (đã gồm VAT) + phí giao 300.000 = **24.300.000 đồng**
- **Báo giá B:** 44.000 × 500 = 22.000.000 đồng + VAT 10% (2.200.000) = **24.200.000 đồng**, miễn phí giao hàng

**Giả định:**
1. Giá A đã gồm VAT 8%, và phí giao 300.000 không chịu thêm thuế.
2. VAT 10% của B tính trên toàn bộ 22.000.000 đồng.
3. Không có phát sinh khác (phí thiết kế, giao nhiều điểm, chi phí tăng giá).
4. Chất lượng in hai bên tương đương.

**Nên chọn báo giá B.** Tổng chi phí thấp hơn 100.000 đồng và giao nhanh hơn 2 ngày. Nếu phí giao của A chưa gồm VAT, khoản chênh lệch còn lớn hơn một chút.

Trước khi chốt, bạn nên xác nhận với nhà cung cấp B rằng giá 44.000 chưa gồm VAT và không có phí phát sinh nào khác.
```

Opus 5.5 (7,0 giây; 718 token output, trong đó khoảng 255 token là phần suy nghĩ):

```
# Chọn báo giá B: rẻ hơn 100.000 đồng và giao sớm hơn 2 ngày

**Tổng chi phí cho 500 bộ**
- **A:** 500 × 48.000 + 300.000 = **24.300.000 đồng**
- **B:** 500 × 44.000 × 1,1 = **24.200.000 đồng**

**Giả định mình đặt ra**
1. Phí giao 300.000 đồng của A là số tiền cuối cùng phải trả, không cộng thêm VAT.
2. Hai bên in cùng quy cách: giấy, số trang, màu, đóng gáy.
3. Không có phí ẩn như thiết kế hay phí làm bản in.
4. Hai bên đều xuất hóa đơn VAT.
5. Công ty bạn không khấu trừ VAT đầu vào. Nếu có khấu trừ thì so giá chưa VAT: A khoảng 22,5 triệu, B 22 triệu. B vẫn rẻ hơn.

**Lưu ý:** Chênh lệch chỉ 100.000 đồng, nên hãy kiểm tra giả định 2 và 3 với cả hai nhà in trước khi chốt. Nếu chất lượng A tốt hơn rõ rệt thì khoản chênh này không đáng kể.
```

Sonnet 5.5 (4,4 giây; 553 token output) và Fable 5.2 (6,9 giây; 714 token output) cũng đều nêu trường hợp công ty được khấu trừ VAT; Haiku 5.5 thì không. Ở lần chạy này sự khác biệt giữa các model nằm ở độ đầy đủ của giả định chứ không phải ở phép tính, và đó là một lần chạy cho mỗi model.

Bảng tóm tắt (một lần chạy mỗi cấu hình, riêng việc A của Haiku là ba lần):

| Model | Việc A: thời gian | Việc B: thời gian | Việc B: token output (suy nghĩ) | Việc B: có nêu trường hợp khấu trừ VAT |
| --- | --- | --- | --- | --- |
| Haiku 5.5 | 1,1 / 2,0 / 2,0 giây | 5,3 giây | 1053 (603) | Không |
| Sonnet 5.5 | 1,1 giây | 4,4 giây | 553 (0) | Có |
| Opus 5.5 | 1,5 giây | 7,0 giây | 718 (255) | Có |
| Fable 5.2 | không chạy | 6,9 giây | 714 (330) | Có |

Đừng đọc bảng này như bảng xếp hạng. Tài liệu của Anthropic xếp Haiku nhanh nhất, nhưng ở lần chạy việc B này Sonnet lại xong trước Haiku, và Haiku dùng 603 token suy nghĩ; với một lần chạy, bài chưa kết luận nguyên nhân. Tài liệu cũng nói độ trễ thật phụ thuộc độ dài prompt, độ dài câu trả lời và effort.

Khi đọc bảng so sánh này, bạn cần giữ thái độ thật thận trọng:

- Ở lần chạy Việc B này, **Sonnet 5.5** (4,4 giây) xong trước **Haiku 5.5** (5,3 giây, với 603 token thinking), còn **Opus 5.5** (7,0 giây) và **Fable 5.2** (6,9 giây) chênh nhau rất ít. Vì đây chỉ là **một lần chạy duy nhất** cho mỗi cấu hình, chúng ta không kết luận nguyên nhân và càng không lấy thời gian hay độ dài câu trả lời ở đây để xếp hạng model.
- Như tài liệu chính thức đã lưu ý, độ trễ thực tế luôn phụ thuộc vào độ dài prompt, độ dài câu trả lời và mức effort tại thời điểm bạn chạy.

::: widget predict-reveal
Câu hỏi dự đoán: mỗi tuần bạn phân loại 300 email khách hàng vào ba nhóm cố định; bạn chọn model nào để bắt đầu?
{"question": "Mỗi tuần bạn phải phân loại khoảng 300 email khách hàng vào ba nhóm cố định (Hóa đơn, Khiếu nại, Hỏi thông tin). Bạn bắt đầu với model nào?", "choices": ["Fable 5.2, vì việc nào quan trọng cũng nên dùng model mạnh nhất", "Haiku 5.5 hoặc Sonnet 5.5, rồi kiểm tra một mẫu kết quả", "Opus 5.5 ở effort Max cho chắc"], "answerIndex": 1, "explain": "Việc có ba nhóm cố định, đầu ra rõ ràng và làm hàng loạt đúng là chỗ Anthropic mô tả cho Haiku 5.5 (phân loại, trích xuất, định tuyến), còn Sonnet 5.5 là lựa chọn an toàn nếu bạn muốn chắc hơn. Fable và Opus ở effort cao tốn nhiều hạn mức hơn mà việc có khuôn cố định thường chưa cần đến chúng; hãy kiểm tra một mẫu để biết chắc. Ví dụ chạy thật ở bài cho thấy vì sao vẫn phải kiểm tra một mẫu: ở một trong ba lần thử, Haiku xếp sai email mơ hồ số 1 so với đáp án của mình, còn hai lần sau thì đúng. Nếu mẫu kiểm tra có nhiều lỗi, hãy tăng effort trước, rồi mới lên model lớn hơn."}
:::

## Thử ngay

Cách nhanh nhất để hiểu model nào hợp với công việc của bạn là chạy thử ngay trên hai việc thật trong tuần này:

1. **Chọn hai việc có thật của bạn**: một việc gọn gàng, yêu cầu và đầu ra đã rõ ràng (như phân loại hoặc trích xuất thông tin theo mẫu); và một việc dài hơn hoặc còn nhiều điểm mở, cần đặt giả định.
2. **Chạy cả hai ở mức effort mặc định trên hai model có trong menu của bạn**:
   - Nếu bạn dùng gói **Free**: thử trên **Haiku 5.5** và **Sonnet 5.5**.
   - Nếu bạn dùng gói **trả phí** (Pro, Max, Ultra, Team...): thử trên **Opus 5.5** và **Sonnet 5.5** (nếu gói có Fable 5.2 và bạn muốn thử thêm cho việc khó số 2 thì có thể chạy thêm, nhớ để ý hạn mức hoặc usage credits).
3. **Ghi lại vào bảng theo dõi**: tên việc, model, mức effort, số lượt bạn phải chỉnh sửa thêm để ra được kết quả dùng được, thời gian bạn cảm nhận, và vài dòng ghi chú xem mình ưng phương án nào hơn.

**Việc cần chuẩn bị.** Chọn hai việc thật của bạn (hoặc dùng việc B ở trên làm việc gọn, và một việc dài do bạn tự chọn). Trước khi chạy, viết một dòng "thế nào là đạt" cho mỗi việc.

**Cách chạy.** Mở chat mới cho từng lần chạy, cùng prompt, cùng file, ở effort mặc định. Gói Free: so Haiku 5.5 với Sonnet 5.5. Gói trả phí: so Opus 5.5 với Sonnet 5.5 (muốn thêm Fable 5.2 thì cân nhắc hạn mức của bạn trước). Chọn model ở tên model cạnh nút gửi (tên mục có thể khác).

**Prompt mẫu cho việc gọn** (dán nguyên):

```
Mình cần chọn một trong hai báo giá để in 500 bộ tài liệu đào tạo nội bộ.
Báo giá A: 48.000 đồng/bộ, đã bao gồm VAT 8%, phí giao hàng 300.000 đồng, giao trong 7 ngày.
Báo giá B: 44.000 đồng/bộ, chưa bao gồm VAT 10%, miễn phí giao hàng, giao trong 5 ngày.
Tính tổng chi phí của mỗi báo giá, nêu rõ giả định nào bạn phải đặt ra, và cho biết mình nên chọn báo giá nào. Trả lời dưới 150 từ.
```

**Bảng ghi chép** (chép vào ghi chú của bạn):

```
| Việc | Model | Effort | Số lượt chỉnh để dùng được | Mất khoảng bao lâu | Ghi chú: sót gì, thừa gì |
| ---- | ----- | ------ | -------------------------- | ------------------ | ------------------------ |
```

**Cách đọc kết quả.** Nếu hai model đi tới đích với số lượt tương đương, giữ model nào bạn thấy tiết kiệm hơn cho dạng việc đó. Nếu một bên cần ít lượt hơn hoặc phát hiện ra chi tiết quan trọng hơn, chọn model đó cho dạng việc tương tự. Nhớ rằng lần chạy của bạn có thể khác mình, và mỗi lần chạy lại cũng có thể khác. Sau đó thử thêm: giữ nguyên model, hạ effort một mức, xem chất lượng có giữ được không. Mỗi lần chỉ đổi một thiết lập.

## Kiểm tra nhanh

::: quickcheck
- id: q1
  prompt: "Bạn dùng gói Free và cần soạn một email trả lời khách hàng, việc vài phút. Theo hướng dẫn hiện hành (tra ngày 13/12/2026), bạn nên bắt đầu thế nào?"
  options:
    - { text: "Bắt đầu với Sonnet 5.5 ở mức effort mặc định; nếu chưa đạt thì tăng effort trước, và nếu việc đơn giản khối lượng lớn thì Haiku 5.5 cũng hợp.", correct: true, explain: "Gói Free chỉ có Sonnet và Haiku, và hướng dẫn nói nếu mặc định của bạn là Sonnet thì cứ bắt đầu từ đó." }
    - { text: "Chọn Fable 5.2 vì là model mạnh nhất.", correct: false, explain: "Theo trang giá và Help Center, Fable không có trên gói Free." }
    - { text: "Chọn Opus 5.5 vì tài liệu luôn khuyên bắt đầu từ Opus.", correct: false, explain: "Opus cũng không có ở gói Free; và lời khuyên bắt đầu từ Opus áp dụng khi Opus có trong menu và là mặc định của bạn." }
- id: q2
  prompt: "Claude có đủ tài liệu nhưng bỏ sót vài chỉ dẫn và dừng sớm ở một việc dài. Bước đầu tiên hợp lý theo Anthropic là gì?"
  options:
    - { text: "Tăng effort, giữ nguyên model, rồi kiểm tra lại.", correct: true, explain: "Bỏ sót chỉ dẫn hoặc kết thúc sớm là dấu hiệu effort thấp; chỉnh effort trước, đổi model sau." }
    - { text: "Giảm effort cho Claude làm gọn hơn.", correct: false, explain: "Giảm effort dành cho lúc câu trả lời dài dòng mà chất lượng không tăng." }
    - { text: "Đổi ngay sang Haiku 5.5 để chạy nhanh hơn.", correct: false, explain: "Đổi sang model nhỏ hơn không giải quyết việc bỏ sót chỉ dẫn ở một việc dài." }
- id: q3
  prompt: "Vì sao Anthropic nói model mạnh hơn có thể có chi phí trên mỗi tác vụ thấp hơn dù đơn giá trên mỗi token cao hơn?"
  options:
    - { text: "Ở việc khó, model mạnh thường xong trong ít lượt hơn, nên tổng token cả tác vụ có thể ít hơn; điều này cần tự kiểm trên việc của bạn.", correct: true, explain: "Ở việc đơn giản thì model nhỏ rẻ hơn mà không mất chất lượng, nên không có quy tắc chung." }
    - { text: "Vì model mạnh luôn dùng ít token hơn model nhỏ ở mọi việc.", correct: false, explain: "Ví dụ chạy thật của bài có trường hợp Haiku dùng nhiều token output hơn Sonnet, và cả ví dụ cũng chỉ là một lần chạy." }
    - { text: "Vì model mạnh miễn phí trên mọi gói.", correct: false, explain: "Fable và Opus tiêu hao hạn mức nhiều hơn, và Fable còn chạy bằng usage credits trên một số gói." }
- id: q4
  prompt: "Theo Help Center (tra ngày 13/12/2026), điều nào đúng về Fable 5.2 trên gói Pro?"
  options:
    - { text: "Có, nhưng không nằm trong hạn mức gói; dùng bằng usage credits.", correct: true, explain: "Max và Ultra được dùng Fable tới 50% hạn mức tuần, còn Pro dùng usage credits." }
    - { text: "Không có Fable trên mọi gói trả phí.", correct: false, explain: "Fable có trên Pro, Max, Ultra, Team và Enterprise, chỉ không có trên Free." }
    - { text: "Pro được dùng Fable tới 50% hạn mức tuần như Max.", correct: false, explain: "Quyền 50% hạn mức tuần áp dụng cho Max, Ultra và ghế premium của Team; Pro dùng usage credits." }
- id: q5
  prompt: "Ở ví dụ chạy thật phân loại 6 email, Haiku xếp sai email số 1 ở lần đầu, nhưng đúng ở hai lần sau. Rút ra nào hợp lý nhất?"
  options:
    - { text: "Kết quả có thể khác giữa các lần chạy, nên khi làm hàng loạt hãy kiểm tra một mẫu; ba lần thử chưa đủ để nói Haiku kém hay tốt.", correct: true, explain: "Đây là biến thiên giữa các lần chạy trên một email mơ hồ." }
    - { text: "Haiku không dùng được cho việc phân loại.", correct: false, explain: "Hai trong ba lần Haiku cho kết quả như đáp án, và tài liệu mô tả Haiku cho việc như phân loại." }
    - { text: "Chỉ cần chạy một lần là đủ vì máy tính luôn cho cùng kết quả.", correct: false, explain: "Chính ví dụ cho thấy cùng prompt có thể ra kết quả khác nhau giữa các lần chạy." }
:::
