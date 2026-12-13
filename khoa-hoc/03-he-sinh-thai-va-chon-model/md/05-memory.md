# Memory trên claude.ai: hoạt động thế nào và bạn kiểm soát ra sao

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

> [!NOTE]
> **Memory không phải là một bản tóm tắt cuối chat**
>
> Theo Help Center (tra ngày 13/12/2026), Claude lưu memory thành từng topic riêng ngay trong lúc bạn trò chuyện, chứ không phải tóm tắt sau khi cuộc trò chuyện kết thúc. Nếu bạn từng nghe "Claude tóm tắt mỗi chat rồi nhớ", đó là cách mô tả cũ.

Bạn cũng cần phân biệt Memory với **chat search** — đây là hai cơ chế khác nhau. Chat search giúp Claude tìm lại nội dung từ các cuộc trò chuyện cũ (cả chat ngoài project lẫn chat trong từng project), nhưng không tìm những chat có sử dụng tài khoản tài chính cá nhân được liên kết. Theo Help Center, tra ngày 13/12/2026, tính năng tìm lại chat này có trên các gói trả phí (Pro, Max, Ultra, Team, Enterprise) ở cả web, Claude Desktop và ứng dụng di động. Nó có công tắc riêng là **"Search and reference chats"** nằm ở **Settings > Your Claude** (ở giao diện cũ là **Settings > Memory**; tên mục có thể khác). Riêng chat ẩn danh (Incognito, có biểu tượng bóng ma) thì không bao giờ bị tìm lại.

| | Memory | Chat search ("Search and reference chats") |
| --- | --- | --- |
| Làm gì | Lưu các topic về bạn và dùng lại | Tìm lại nội dung các chat cũ khi cần |
| Có ở gói | Free, Pro, Max, Ultra (mặc định bật); Team, Enterprise do owner quyết định | Gói trả phí: Pro, Max, Ultra, Team, Enterprise |
| Tắt ở đâu | Công tắc "Generate memory from chats" (Settings, mục Your Claude) | Công tắc "Search and reference chats" |
| Chat ẩn danh | Không lưu | Không bao giờ bị tìm |

Theo Help Center, tra ngày 13/12/2026. Tên mục có thể khác trên giao diện của bạn.

## Ai có Memory, ai kiểm soát

Không phải tài khoản nào cũng có sẵn Memory theo cùng một cách:

- **Free, Pro, Max, Ultra** (theo Help Center, tra ngày 13/12/2026): Memory mặc định được bật trên web, Claude Desktop và Claude Mobile.
- **Team và Enterprise** (theo Help Center, tra ngày 13/12/2026): Owner của tổ chức là người quyết định. Hầu hết các tổ chức tạo từ ngày 31/10/2026 trở đi có Memory mặc định bật cho thành viên (trừ những người đã tắt trước đó), còn các tổ chức tạo trước mốc này mặc định tắt. Một số loại tổ chức như tổ chức bật HIPAA, nền tảng chính phủ hay Claude for Teachers sẽ không tự động bật.

Ở gói Team và Enterprise (theo Help Center, tra ngày 13/12/2026), owner có thể tắt Memory cho cả tổ chức tại **Organization settings > Capabilities** (tên mục có thể khác). Việc tắt ở cấp tổ chức không làm mất các memory đã có sẵn, và owner không thể xem hay chỉnh sửa memory của từng thành viên.

| Gói | Memory (theo Help Center, 13/12/2026) |
| --- | --- |
| Free, Pro, Max, Ultra | Mặc định bật trên web, Claude Desktop và Claude Mobile |
| Team, Enterprise | Do owner tổ chức quyết định; hầu hết tổ chức tạo từ 31/10/2026 trở đi mặc định bật cho thành viên (trừ ai đã tắt trước), tổ chức cũ hơn mặc định tắt; tổ chức bật HIPAA, nền tảng chính phủ và Claude for Teachers không tự bật |

Nếu bạn từng dùng một công cụ AI khác và muốn chuyển dữ liệu sang Claude (hoặc xuất memory từ Claude ra), hiện đã có tính năng nhập và xuất memory. Đây đang là tính năng thử nghiệm — theo Help Center, tra ngày 13/12/2026, phần nhập memory dành cho các gói Free, Pro, Max, Ultra — nên trong bài này mình chỉ điểm qua để bạn biết là nó tồn tại, không đi vào hướng dẫn từng bước.

> [!IMPORTANT]
> **Memory đổi nhanh**
>
> Cách Memory hoạt động và tên các mục cài đặt đã đổi nhiều lần: trước đây là bản tóm tắt cuối chat, nay là các topic lưu ngay khi trò chuyện, và tính năng tự lấy lại memory đang triển khai dần nên tài khoản của bạn có thể chưa có. Mọi điều trong bài đúng theo Help Center ngày 13/12/2026. Nếu giao diện của bạn khác, hãy tin vào những gì bạn thấy và trang Help Center hiện hành.

## Project và tài khoản: memory của ai, dùng ở đâu

Mỗi project trong Claude có một phần memory riêng. Khi bạn làm việc trong một project, Claude sẽ dùng memory của chính project đó **cùng với** memory của tài khoản bạn, nhưng không dùng memory của bất kỳ project nào khác.

Nếu bạn muốn tách hẳn một project khỏi memory tài khoản, hãy vào mục **Memory** trên trang project đó và tắt công tắc **"Use account memory"** (tên mục có thể khác).

![Mỗi project có memory riêng và mặc định dùng thêm memory tài khoản (từ các chat ngoài project). Hai project không dùng memory của nhau. Muốn tách hẳn một project khỏi memory tài khoản, tắt "Use account memory" trên trang project.](diagrams/memory-pham-vi.svg)

Chỗ này có một hiểu lầm hay gặp — và chính bản cũ của khóa học này cũng từng viết nhầm như vậy. Nhiều người nghĩ rằng chỉ cần tạo Project riêng cho khách hàng A và khách hàng B là dữ liệu của hai bên đã tự động cô lập với nhau, bối cảnh bên này không thể chạm sang bên kia. Sự thật là: đúng là hai project không dùng memory của nhau, nhưng mặc định **memory tài khoản vẫn được dùng trong mọi project**, trừ khi bạn chủ động tắt công tắc **"Use account memory"** (tên mục có thể khác).

> [!WARNING]
> **Đính chính hiểu lầm về Memory của Project**
>
> Có tài liệu (kể cả bản cũ của khóa này) viết rằng Memory của Project "tách biệt hoàn toàn" và thông tin từ khách hàng A "không bao giờ" lẫn sang khách hàng B. Theo Help Center (tra ngày 13/12/2026), điều đúng là: mỗi project có memory riêng, Claude không dùng memory của project khác, nhưng trong một project Claude vẫn dùng cả memory của tài khoản (từ các chat ngoài project). Muốn tách hẳn, bạn phải tắt "Use account memory" trên trang project.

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

> [!CAUTION]
> **Dữ liệu nhạy cảm và việc xóa**
>
> Đừng nhờ Claude nhớ thông tin nhạy cảm của người khác hoặc dữ liệu mật của công ty khi bạn chưa chắc quy định nơi làm việc cho phép; nếu cần dùng, tắt Memory cho chat đó hoặc dùng chat ẩn danh. Hãy nhớ rằng xóa một cuộc trò chuyện không xóa các mục memory sinh ra từ nó, xóa một memory không xóa chữ trong các chat đã dùng nó, và bản sao dữ liệu đã xóa có thể còn trong hệ thống của Anthropic tối đa 30 ngày nữa, hoặc lâu hơn nếu luật hoặc chính sách an toàn yêu cầu (Help Center, tra ngày 13/12/2026). Nếu bạn dùng gói Team hoặc Enterprise, hãy hỏi bộ phận công nghệ thông tin về cài đặt Memory của tổ chức, và lưu ý rằng chat Incognito ở hai gói này vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức (Help Center, tra ngày 13/12/2026), nên đừng coi Incognito là chỗ riêng tư tách khỏi tổ chức.

Một thói quen nhỏ mà khóa học khuyến nghị cho bạn (đây là gợi ý thực hành, không phải quy định bắt buộc): thỉnh thoảng bạn nên mở mục Memory ra xem lại một lượt, sửa hoặc xóa những mục đã sai hoặc lỗi thời, vì thông tin cũ dễ làm lệch các câu trả lời sau này.

## Thử ngay: kiểm toán Memory của bạn

Trong phần thực hành này, mục tiêu của bạn là nhìn tận mắt xem Claude đang nhớ những gì về bạn, thử thêm một mục mới, thử tắt memory cho một cuộc trò chuyện, rồi dọn dẹp lại cho gọn gàng.

Lưu ý nhỏ trước khi làm: phần này không có đáp án mẫu hay ảnh chụp câu trả lời cố định của Claude, vì kết quả hoàn toàn phụ thuộc vào cài đặt và dữ liệu thực tế trên tài khoản của bạn. Trong lúc kiểm tra, bạn hãy tự ghi chú lại trạng thái hiện tại các công tắc cài đặt của mình.

Trước khi bắt đầu, ghi lại: gói bạn đang dùng, và Memory đang bật hay tắt (tên mục có thể khác).

Bước 1. Mở Settings, mục Your Claude (bản cũ: Settings, mục Memory). Bấm "Manage" cạnh "Your memory". Đọc danh sách topic. Với mỗi topic, đánh dấu: đúng, cũ, sai, hay bạn không muốn Claude giữ. Sửa hoặc xóa ít nhất một topic.

Bước 2. Mở một chat mới và gõ một sở thích vô hại, không chứa thông tin cá nhân nhạy cảm:

```
Hãy nhớ giúp mình: mình thích bản tóm tắt dạng 3 gạch đầu dòng, mỗi gạch tối đa 15 từ.
```

Sau đó quay lại "Manage" và xem có topic mới không. Ghi lại những gì bạn thấy; nếu chưa thấy ngay, ghi lại điều đó thay vì đoán lý do.

Bước 3. Mở một chat mới khác và hỏi:

```
Mình thích nhận bản tóm tắt theo kiểu nào?
```

Ghi lại Claude trả lời gì.

Bước 4. Mở thêm một chat mới. Trước khi gửi tin đầu tiên, bấm "+" và tắt Memory. Hỏi lại đúng câu ở Bước 3. So sánh với Bước 3.

Bước 5. Thử chat ẩn danh (biểu tượng bóng ma, nếu có trên giao diện của bạn) với cùng câu hỏi và so sánh lần nữa.

Bước 6. Dọn dẹp: xóa topic bạn tạo ở Bước 2 nếu không muốn giữ.

Bảng ghi lại (kết quả của bạn có thể khác ví dụ của người khác vì phụ thuộc cài đặt và dữ liệu tài khoản):

| Tình huống | Claude có dùng sở thích đã nhớ không? | Ghi chú |
| --- | --- | --- |
| Chat mới, Memory bật | | |
| Chat mới, Memory tắt trước tin đầu | | |
| Chat ẩn danh | | |

Nếu tài khoản của bạn có dùng Project, bạn hãy làm thêm bước mở rộng sau để kiểm tra công tắc **"Use account memory"** (tên mục có thể khác) và thử áp dụng cho một tình huống công việc nhạy cảm theo từng khách hàng.

Làm phần này nếu bạn có ít nhất một Project (Free có thể tạo tối đa 5).

Bước 1. Mở trang một project, tìm mục Memory và công tắc "Use account memory" (tên mục có thể khác). Ghi lại trạng thái hiện tại.

Bước 2. Trong project đó, gõ cùng câu hỏi ở Bước 3 của bài tập trên. Ghi lại Claude có biết sở thích bạn đã lưu ở chat ngoài project không.

Bước 3. Tắt "Use account memory", mở chat mới trong project và hỏi lại. So sánh.

Bước 4. Kết luận cho bạn: với việc nào bạn muốn tách hẳn khỏi memory tài khoản? Ghi hai ví dụ trong công việc của bạn.

## Kiểm tra nhanh

1. Theo Help Center ngày 13/12/2026, Claude lưu memory thế nào?
   - Lưu thành từng topic riêng ngay trong lúc bạn trò chuyện; bạn cũng có thể nhờ Claude nhớ một điều
   - Chỉ lưu một bản tóm tắt sau khi chat kết thúc
   - Lưu toàn bộ nội dung mọi chat để Claude đọc lại nguyên văn

   <details><summary>Đáp án</summary>

   Đáp án đúng: Lưu thành từng topic riêng ngay trong lúc bạn trò chuyện; bạn cũng có thể nhờ Claude nhớ một điều

   - Lưu thành từng topic riêng ngay trong lúc bạn trò chuyện; bạn cũng có thể nhờ Claude nhớ một điều
     - **Đúng.** Đây không còn là bản tóm tắt cuối mỗi cuộc trò chuyện.
   - Chỉ lưu một bản tóm tắt sau khi chat kết thúc
     - **Sai.** Đó là cách mô tả cũ.
   - Lưu toàn bộ nội dung mọi chat để Claude đọc lại nguyên văn
     - **Sai.** Memory lưu các topic; còn tìm lại chat cũ là chức năng chat search riêng.

   </details>

2. Bạn tạo hai project cho hai khách hàng khác nhau và để mọi cài đặt mặc định. Điều nào đúng?
   - Hai project không dùng memory của nhau, nhưng trong mỗi project Claude vẫn dùng cả memory của tài khoản
   - Project hoàn toàn tách biệt, thông tin của bất kỳ nơi nào cũng không bao giờ lẫn sang
   - Hai project dùng chung một memory duy nhất

   <details><summary>Đáp án</summary>

   Đáp án đúng: Hai project không dùng memory của nhau, nhưng trong mỗi project Claude vẫn dùng cả memory của tài khoản

   - Hai project không dùng memory của nhau, nhưng trong mỗi project Claude vẫn dùng cả memory của tài khoản
     - **Đúng.** Muốn tách hẳn một project khỏi memory tài khoản thì tắt Use account memory trên trang project.
   - Project hoàn toàn tách biệt, thông tin của bất kỳ nơi nào cũng không bao giờ lẫn sang
     - **Sai.** Mặc định memory tài khoản vẫn được dùng trong project.
   - Hai project dùng chung một memory duy nhất
     - **Sai.** Mỗi project có memory riêng.

   </details>

3. Bạn xóa một cuộc trò chuyện có chứa một chi tiết bạn không muốn Claude giữ. Điều gì cần nhớ?
   - Xóa chat không xóa memory sinh từ chat đó; bạn cần vào Manage để sửa hoặc xóa topic tương ứng
   - Xóa chat là đủ vì memory bị xóa theo
   - Chỉ cần tắt Memory là mọi thứ đã lưu biến mất

   <details><summary>Đáp án</summary>

   Đáp án đúng: Xóa chat không xóa memory sinh từ chat đó; bạn cần vào Manage để sửa hoặc xóa topic tương ứng

   - Xóa chat không xóa memory sinh từ chat đó; bạn cần vào Manage để sửa hoặc xóa topic tương ứng
     - **Đúng.** Theo Help Center ngày 13/12/2026, xóa chat không xóa memory sinh ra từ chat đó.
   - Xóa chat là đủ vì memory bị xóa theo
     - **Sai.** Memory sinh từ chat không tự bị xóa.
   - Chỉ cần tắt Memory là mọi thứ đã lưu biến mất
     - **Sai.** Tạm dừng hay tắt không xóa dữ liệu sẵn có; muốn xóa hết thì dùng Reset memory (không hoàn tác được).

   </details>

4. Bạn muốn hỏi một việc nhạy cảm mà không để nó vào Memory lẫn lịch sử chat. Cách nào đúng?
   - Dùng chat ẩn danh (Incognito)
   - Tắt Memory cho chat trước tin đầu tiên
   - Xóa chat sau khi hỏi xong

   <details><summary>Đáp án</summary>

   Đáp án đúng: Dùng chat ẩn danh (Incognito)

   - Dùng chat ẩn danh (Incognito)
     - **Đúng.** Chat ẩn danh không được lưu vào memory lẫn lịch sử và không bị tìm lại.
   - Tắt Memory cho chat trước tin đầu tiên
     - **Sai.** Chưa đủ ý. Cách này ngăn dùng và ghi memory, nhưng chat vẫn nằm trong lịch sử và vẫn tìm lại được.
   - Xóa chat sau khi hỏi xong
     - **Sai.** Xóa chat không xóa memory đã sinh ra từ nó.

   </details>
