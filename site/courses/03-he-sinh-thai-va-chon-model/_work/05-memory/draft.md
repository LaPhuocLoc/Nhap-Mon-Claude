## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ có thể:

- Giải thích cách Memory lưu và dùng lại thông tin hiện nay (lưu theo từng topic, không phải tóm tắt cuối chat) và phân biệt rõ Memory với tính năng tìm lại chat cũ (chat search).
- Xác định đúng Memory đang có ở gói nào và ai là người nắm quyền bật/tắt.
- Phân biệt memory của Project với memory của tài khoản, và biết cách tách hẳn hai phần này khi cần.
- Tự xem, sửa, xóa, tạm dừng Memory, tắt Memory cho riêng một cuộc trò chuyện, dùng chat ẩn danh, đồng thời hiểu rõ giới hạn của việc xóa dữ liệu.
- Tự kiểm toán lại Memory trên chính tài khoản của bạn.

## Memory hoạt động thế nào hiện nay

Ở khóa 1, mình và bạn đã làm quen với một nguyên tắc cơ bản: mỗi cuộc trò chuyện mới bắt đầu như một trang giấy trắng, và Memory là cách chủ động mang thông tin sang các cuộc trò chuyện sau. Bài này sẽ đi sâu vào cách cơ chế này thực sự vận hành bên dưới.

Trước hết là cách lưu. Claude lưu memory thành từng "topic" riêng ngay trong lúc bạn đang trò chuyện, chứ không phải đợi đến cuối cuộc trò chuyện mới viết một bản tóm tắt chung. Nếu có một chi tiết bạn muốn giữ lại ngay, bạn cũng có thể chủ động nhờ Claude nhớ điều đó ngay trong lúc chat (chẳng hạn nói "hãy nhớ điều này").

Tiếp theo là cách dùng lại. Claude có thể tự động lấy ra những memory liên quan khi trả lời bạn. Theo Help Center, tra ngày 13/12/2026, tính năng tự lấy lại memory này đang được triển khai dần trên các gói Pro, Max, Ultra, và không áp dụng trong project, Cowork task, chat được chia sẻ, chat ẩn danh, hay những chat đã tắt memory.

Ngoài ra, tính năng này còn có bước dọn nền. Trên các gói Pro, Max, Ultra (theo Help Center, tra ngày 13/12/2026), Claude định kỳ liên kết các ghi chú có liên quan, gộp những mục trùng lặp và chuyển các thông tin đã cũ xuống dưới mục "History" trong cùng ghi chú, mà không tự thêm sự kiện mới vào. Những dòng bị gỡ ra được giữ tối đa 30 ngày; nếu cần khôi phục, bạn phải liên hệ bộ phận hỗ trợ trong vòng 14 ngày.

{{BLOCK:callout-how-it-works}}

Bạn cũng cần phân biệt Memory với **chat search** — đây là hai cơ chế khác nhau. Chat search giúp Claude tìm lại nội dung từ các cuộc trò chuyện cũ (cả chat ngoài project lẫn chat trong từng project), nhưng không tìm những chat có sử dụng tài khoản tài chính cá nhân được liên kết. Theo Help Center, tra ngày 13/12/2026, tính năng tìm lại chat này có trên các gói trả phí (Pro, Max, Ultra, Team, Enterprise) ở cả web, Claude Desktop và ứng dụng di động. Nó có công tắc riêng là **"Search and reference chats"** nằm ở **Settings > Your Claude** (tên mục có thể khác; ở giao diện cũ là **Settings > Memory**, tên mục có thể khác). Riêng chat ẩn danh (Incognito, có biểu tượng bóng ma) thì không bao giờ bị tìm lại.

{{BLOCK:table-memory-vs-search}}

## Ai có Memory, ai kiểm soát

Không phải tài khoản nào cũng có sẵn Memory theo cùng một cách:

- **Free, Pro, Max, Ultra** (theo Help Center, tra ngày 13/12/2026): Memory mặc định được bật trên web, Claude Desktop và Claude Mobile.
- **Team và Enterprise** (theo Help Center, tra ngày 13/12/2026): Owner của tổ chức là người quyết định. Hầu hết các tổ chức tạo từ ngày 31/10/2026 trở đi có Memory mặc định bật cho thành viên (trừ những người đã tắt trước đó), còn các tổ chức tạo trước mốc này mặc định tắt. Một số loại tổ chức như tổ chức bật HIPAA, nền tảng chính phủ hay Claude for Teachers sẽ không tự động bật.

Ở gói Team và Enterprise (theo Help Center, tra ngày 13/12/2026), owner có thể tắt Memory cho cả tổ chức tại **Organization settings > Capabilities** (tên mục có thể khác). Việc tắt ở cấp tổ chức không làm mất các memory đã có sẵn, và owner không thể xem hay chỉnh sửa memory của từng thành viên.

{{BLOCK:table-memory-plans}}

Nếu bạn từng dùng một công cụ AI khác và muốn chuyển dữ liệu sang Claude (hoặc xuất memory từ Claude ra), hiện đã có tính năng nhập và xuất memory. Đây đang là tính năng thử nghiệm — theo Help Center, tra ngày 13/12/2026, phần nhập memory dành cho các gói Free, Pro, Max, Ultra — nên trong bài này mình chỉ điểm qua để bạn biết là nó tồn tại, không đi vào hướng dẫn từng bước.

{{BLOCK:callout-plan-verify}}

## Project và tài khoản: memory của ai, dùng ở đâu

Mỗi project trong Claude có một phần memory riêng. Khi bạn làm việc trong một project, Claude sẽ dùng memory của chính project đó **cùng với** memory của tài khoản bạn, nhưng không dùng memory của bất kỳ project nào khác.

Nếu bạn muốn tách hẳn một project khỏi memory tài khoản, hãy vào mục **Memory** trên trang project đó và tắt công tắc **"Use account memory"** (tên mục có thể khác).

{{BLOCK:fig-memory-scope}}

Chỗ này có một hiểu lầm rất phổ biến — và chính bản cũ của khóa học này cũng từng viết nhầm như vậy. Nhiều người nghĩ rằng chỉ cần tạo Project riêng cho khách hàng A và khách hàng B là dữ liệu của hai bên đã tự động cô lập với nhau, bối cảnh bên này không thể chạm sang bên kia. Sự thật là: đúng là hai project không dùng memory của nhau, nhưng mặc định **memory tài khoản vẫn được dùng trong mọi project**, trừ khi bạn chủ động tắt công tắc **"Use account memory"** (tên mục có thể khác).

{{BLOCK:callout-project-correction}}

Áp dụng vào thực tế rất đơn giản:

- Với những công việc nhạy cảm theo từng khách hàng hoặc dự án cần giữ ranh giới chặt chẽ, bạn hãy tạo project riêng và tắt **"Use account memory"** (tên mục có thể khác).
- Với các công việc chung thường ngày mà bạn muốn tận dụng thói quen, sở thích đã lưu ở cấp tài khoản, bạn cứ để cài đặt mặc định.

Cũng cần nhắc lại một điểm quan trọng: cơ chế tự động lấy lại memory (automatic retrieval) không áp dụng bên trong project. Vì vậy, nếu có những thông tin nền cố định mà Claude luôn cần nắm khi làm việc trong project đó, bạn hãy đưa thẳng vào knowledge (dưới dạng file hoặc tài liệu nền) hoặc instructions như mình đã hướng dẫn ở bài 03.

## Quyền riêng tư và kiểm soát

Bạn có khá nhiều công cụ để kiểm soát những gì Claude nhớ về mình:

- **Xem, sửa và xóa từng mục:** Vào **Settings > Your Claude**, bấm **"Manage"** cạnh mục **"Your memory"** (tên mục có thể khác). Toàn bộ các topic đang được lưu sẽ hiện ra ở đó để bạn đọc lại, sửa hoặc xóa từng mục. Bạn cũng có thể nói trực tiếp với Claude ngay trong cuộc trò chuyện để nhờ ghi nhớ thêm, đổi lại hoặc quên một thông tin nào đó. (Một số ít tổ chức Team/Enterprise cũ có thể vẫn thấy giao diện "Memory summary" cũ.)
- **Tạm dừng hoặc xóa toàn bộ:** Trong **Settings > Your Claude** (tên mục có thể khác), bên cạnh công tắc **"Generate memory from chats"**, bạn có hai lựa chọn mạnh tay hơn. **"Pause memory"** giúp giữ nguyên memory đang có nhưng Claude sẽ ngừng sử dụng và ngừng ghi thêm mục mới; mọi cuộc trò chuyện diễn ra trong lúc tạm dừng sẽ không được đưa vào memory kể cả khi bạn bật lại sau đó. Còn **"Reset memory"** sẽ xóa vĩnh viễn toàn bộ memory — bao gồm cả memory trong các project — và không thể hoàn tác.
- **Tắt cho một cuộc trò chuyện hoặc dùng chat ẩn danh:** Khi mở một chat mới trên web hoặc Claude Desktop, bạn có thể bấm vào dấu **"+"** (tên mục có thể khác) và tắt Memory **trước khi gửi tin nhắn đầu tiên**; cài đặt này sẽ khóa lại ngay khi cuộc trò chuyện bắt đầu. Chat tắt memory vẫn được lưu vào lịch sử và vẫn có thể tìm lại được. Nếu bạn không muốn cuộc trò chuyện vào cả memory lẫn lịch sử, và không muốn Claude tìm lại sau này, hãy dùng chat ẩn danh (Incognito, biểu tượng bóng ma). Tuy nhiên, riêng ở gói Team và Enterprise (theo Help Center, tra ngày 13/12/2026), các chat Incognito vẫn nằm trong dữ liệu xuất chuẩn và vẫn tuân theo chính sách lưu giữ của tổ chức.
- **Chủ đề nhạy cảm:** Mặc định, Claude không lưu các chủ đề nhạy cảm như sức khỏe, tôn giáo, chính trị, bản dạng giới... Nếu muốn bật, bạn vào **Settings > Your Claude** và bật **"Include sensitive topics in memory"** (tên mục có thể khác) — lựa chọn này chỉ áp dụng từ thời điểm bạn bật trở đi. Ngoài ra, có những thông tin không bao giờ được lưu vào memory: số giấy tờ định danh nhà nước, tiền án, số tài khoản tài chính và tình trạng nhập cư.
- **Giới hạn của việc xóa:** Xóa một cuộc trò chuyện không tự động xóa các mục memory đã được tạo ra từ cuộc trò chuyện đó. Ngược lại, khi bạn xóa hoặc sửa một mục memory, những đoạn chữ đã dùng memory đó trong các cuộc trò chuyện trước đây cũng không bị xóa theo. Ngoài ra, bản sao của dữ liệu đã xóa có thể vẫn tồn tại trong hệ thống của Anthropic tối đa 30 ngày nữa, hoặc lâu hơn nếu luật pháp hay chính sách an toàn của Anthropic yêu cầu. Cũng lưu ý là memory nằm trong file dữ liệu xuất (export) của tài khoản khi bạn tải dữ liệu về.

{{BLOCK:callout-privacy}}

Một thói quen nhỏ mà khóa học khuyến nghị cho bạn (đây là gợi ý thực hành, không phải quy định bắt buộc): thỉnh thoảng bạn nên mở mục Memory ra xem lại một lượt, sửa hoặc xóa những mục đã sai hoặc lỗi thời, vì thông tin cũ dễ làm lệch các câu trả lời sau này.

## Thử ngay: kiểm toán Memory của bạn

Trong phần thực hành này, mục tiêu của bạn là nhìn tận mắt xem Claude đang nhớ những gì về bạn, thử thêm một mục mới, thử tắt memory cho một cuộc trò chuyện, rồi dọn dẹp lại cho gọn gàng.

Lưu ý nhỏ trước khi làm: phần này không có đáp án mẫu hay ảnh chụp câu trả lời cố định của Claude, vì kết quả hoàn toàn phụ thuộc vào cài đặt và dữ liệu thực tế trên tài khoản của bạn. Trong lúc kiểm tra, bạn hãy tự ghi chú lại trạng thái hiện tại các công tắc cài đặt của mình.

{{BLOCK:try-memory-audit}}

Nếu tài khoản của bạn có dùng Project, bạn hãy làm thêm bước mở rộng sau để kiểm tra công tắc **"Use account memory"** (tên mục có thể khác) và thử áp dụng cho một tình huống công việc nhạy cảm theo từng khách hàng.

{{BLOCK:try-project-memory}}

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
