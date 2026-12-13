<!-- BLOCK:callout-how-it-works -->
::: callout note Memory không phải là một bản tóm tắt cuối chat
Theo Help Center (tra ngày 13/12/2026), Claude lưu memory thành từng topic riêng ngay trong lúc bạn trò chuyện, chứ không phải tóm tắt sau khi cuộc trò chuyện kết thúc. Nếu bạn từng nghe "Claude tóm tắt mỗi chat rồi nhớ", đó là cách mô tả cũ.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-memory-vs-search -->
| | Memory | Chat search ("Search and reference chats") |
| --- | --- | --- |
| Làm gì | Lưu các topic về bạn và dùng lại | Tìm lại nội dung các chat cũ khi cần |
| Có ở gói | Free, Pro, Max, Ultra (mặc định bật); Team, Enterprise do owner quyết định | Gói trả phí: Pro, Max, Ultra, Team, Enterprise |
| Tắt ở đâu | Công tắc "Generate memory from chats" (Settings, mục Your Claude) | Công tắc "Search and reference chats" |
| Chat ẩn danh | Không lưu | Không bao giờ bị tìm |

Theo Help Center, tra ngày 13/12/2026. Tên mục có thể khác trên giao diện của bạn.
<!-- /BLOCK -->

<!-- BLOCK:table-memory-plans -->
| Gói | Memory (theo Help Center, 13/12/2026) |
| --- | --- |
| Free, Pro, Max, Ultra | Mặc định bật trên web, Claude Desktop và Claude Mobile |
| Team, Enterprise | Do owner tổ chức quyết định; hầu hết tổ chức tạo từ 31/10/2026 trở đi mặc định bật cho thành viên (trừ ai đã tắt trước), tổ chức cũ hơn mặc định tắt; tổ chức bật HIPAA, nền tảng chính phủ và Claude for Teachers không tự bật |
<!-- /BLOCK -->

<!-- BLOCK:callout-plan-verify -->
::: callout verify Memory đổi nhanh
Cách Memory hoạt động và tên các mục cài đặt đã đổi nhiều lần: trước đây là bản tóm tắt cuối chat, nay là các topic lưu ngay khi trò chuyện, và tính năng tự lấy lại memory đang triển khai dần nên tài khoản của bạn có thể chưa có. Mọi điều trong bài đúng theo Help Center ngày 13/12/2026. Nếu giao diện của bạn khác, hãy tin vào những gì bạn thấy và trang Help Center hiện hành.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-memory-scope -->
::: figure diagrams/memory-pham-vi.svg
Mỗi project có memory riêng và mặc định dùng thêm memory tài khoản (từ các chat ngoài project). Hai project không dùng memory của nhau. Muốn tách hẳn một project khỏi memory tài khoản, tắt "Use account memory" trên trang project.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-project-correction -->
::: callout warning Đính chính hiểu lầm về Memory của Project
Có tài liệu (kể cả bản cũ của khóa này) viết rằng Memory của Project "tách biệt hoàn toàn" và thông tin từ khách hàng A "không bao giờ" lẫn sang khách hàng B. Theo Help Center (tra ngày 13/12/2026), điều đúng là: mỗi project có memory riêng, Claude không dùng memory của project khác, nhưng trong một project Claude vẫn dùng cả memory của tài khoản (từ các chat ngoài project). Muốn tách hẳn, bạn phải tắt "Use account memory" trên trang project.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-privacy -->
::: callout security Dữ liệu nhạy cảm và việc xóa
Đừng nhờ Claude nhớ thông tin nhạy cảm của người khác hoặc dữ liệu mật của công ty khi bạn chưa chắc quy định nơi làm việc cho phép; nếu cần dùng, tắt Memory cho chat đó hoặc dùng chat ẩn danh. Hãy nhớ rằng xóa một cuộc trò chuyện không xóa các mục memory sinh ra từ nó, xóa một memory không xóa chữ trong các chat đã dùng nó, và bản sao dữ liệu đã xóa có thể còn trong hệ thống của Anthropic tối đa 30 ngày nữa, hoặc lâu hơn nếu luật hoặc chính sách an toàn yêu cầu (Help Center, tra ngày 13/12/2026). Nếu bạn dùng gói Team hoặc Enterprise, hãy hỏi bộ phận công nghệ thông tin về cài đặt Memory của tổ chức, và lưu ý rằng chat Incognito ở hai gói này vẫn nằm trong dữ liệu xuất chuẩn và theo chính sách lưu giữ của tổ chức (Help Center, tra ngày 13/12/2026), nên Incognito không phải là cách giấu việc khỏi quản trị viên.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-memory-audit -->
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
<!-- /BLOCK -->

<!-- BLOCK:try-project-memory -->
Làm phần này nếu bạn có ít nhất một Project (Free có thể tạo tối đa 5).

Bước 1. Mở trang một project, tìm mục Memory và công tắc "Use account memory" (tên mục có thể khác). Ghi lại trạng thái hiện tại.

Bước 2. Trong project đó, gõ cùng câu hỏi ở Bước 3 của bài tập trên. Ghi lại Claude có biết sở thích bạn đã lưu ở chat ngoài project không.

Bước 3. Tắt "Use account memory", mở chat mới trong project và hỏi lại. So sánh.

Bước 4. Kết luận cho bạn: với việc nào bạn muốn tách hẳn khỏi memory tài khoản? Ghi hai ví dụ trong công việc của bạn.
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Theo Help Center ngày 13/12/2026, Claude lưu memory thế nào?"
  options:
    - { text: "Lưu thành từng topic riêng ngay trong lúc bạn trò chuyện; bạn cũng có thể nhờ Claude nhớ một điều", correct: true, explain: "Đây không còn là bản tóm tắt cuối mỗi cuộc trò chuyện." }
    - { text: "Chỉ lưu một bản tóm tắt sau khi chat kết thúc", correct: false, explain: "Đó là cách mô tả cũ." }
    - { text: "Lưu toàn bộ nội dung mọi chat để Claude đọc lại nguyên văn", correct: false, explain: "Memory lưu các topic; còn tìm lại chat cũ là chức năng chat search riêng." }
- id: q2
  prompt: "Bạn tạo hai project cho hai khách hàng khác nhau và để mọi cài đặt mặc định. Điều nào đúng?"
  options:
    - { text: "Hai project không dùng memory của nhau, nhưng trong mỗi project Claude vẫn dùng cả memory của tài khoản", correct: true, explain: "Muốn tách hẳn một project khỏi memory tài khoản thì tắt Use account memory trên trang project." }
    - { text: "Project hoàn toàn tách biệt, thông tin của bất kỳ nơi nào cũng không bao giờ lẫn sang", correct: false, explain: "Mặc định memory tài khoản vẫn được dùng trong project." }
    - { text: "Hai project dùng chung một memory duy nhất", correct: false, explain: "Mỗi project có memory riêng." }
- id: q3
  prompt: "Bạn xóa một cuộc trò chuyện có chứa một chi tiết bạn không muốn Claude giữ. Điều gì cần nhớ?"
  options:
    - { text: "Xóa chat không xóa memory sinh từ chat đó; bạn cần vào Manage để sửa hoặc xóa topic tương ứng", correct: true, explain: "Theo Help Center ngày 13/12/2026, xóa chat không xóa memory sinh ra từ chat đó." }
    - { text: "Xóa chat là đủ vì memory bị xóa theo", correct: false, explain: "Memory sinh từ chat không tự bị xóa." }
    - { text: "Chỉ cần tắt Memory là mọi thứ đã lưu biến mất", correct: false, explain: "Tạm dừng hay tắt không xóa dữ liệu sẵn có; muốn xóa hết thì dùng Reset memory (không hoàn tác được)." }
- id: q4
  prompt: "Bạn muốn hỏi một việc nhạy cảm mà không để nó vào Memory lẫn lịch sử chat. Cách nào đúng?"
  options:
    - { text: "Dùng chat ẩn danh (Incognito)", correct: true, explain: "Chat ẩn danh không được lưu vào memory lẫn lịch sử và không bị tìm lại." }
    - { text: "Tắt Memory cho chat trước tin đầu tiên", correct: false, explain: "Chưa đủ ý. Cách này ngăn dùng và ghi memory, nhưng chat vẫn nằm trong lịch sử và vẫn tìm lại được." }
    - { text: "Xóa chat sau khi hỏi xong", correct: false, explain: "Xóa chat không xóa memory đã sinh ra từ nó." }
:::
<!-- /BLOCK -->
