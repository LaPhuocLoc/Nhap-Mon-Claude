## Học xong bài này bạn làm được gì

Trong bài này, mình sẽ cùng bạn gỡ rối ba khái niệm dễ nhầm nhất khi mới mở Claude: Chat, Project và Artifact. Học xong bài này, bạn sẽ:

- Phân biệt được Chat, Project và Artifact: mỗi thứ dùng để giải quyết việc gì.
- Biết một Project gồm hai phần bạn tự đặt (`instructions` và `knowledge`) cộng thêm memory riêng của nó, và biết khi nào đáng tạo.
- Tự tạo được một Project và một Artifact trên `claude.ai`, đồng thời biết tính năng nào cần gói trả phí.
- Chọn đúng nơi bắt đầu cho một công việc cụ thể bằng ba câu hỏi đơn giản.

## Chat và Projects: hai nơi để bắt đầu một việc

Khi mở `claude.ai`, điểm bắt đầu mặc định luôn là **Chat**. Đây là một cuộc trò chuyện tự do, hợp với những câu hỏi lẻ, viết bản nháp nhanh hoặc thử một prompt mới. Các cuộc trò chuyện của bạn được lưu lại trong lịch sử (ví dụ dưới mục `Recents (tên mục có thể khác)`). Nếu dùng gói trả phí (Pro, Max, Ultra, Team, Enterprise), bạn có thêm tính năng `"Search and reference chats" (tên mục có thể khác)` để Claude tìm lại thông tin từ các chat cũ (riêng chat Incognito sẽ không bao giờ bị tìm). Ngoài ra, `Memory (tên mục có thể khác)` — được bật mặc định ở các gói Free, Pro, Max, Ultra — cũng giúp mang thông tin từ chat này sang chat khác (mình sẽ đi sâu phần này ở bài 05).

Dấu hiệu cho thấy Chat thông thường đã "hết sức" là khi tuần nào bạn cũng phải mở một chat mới rồi lại copy-paste đúng đoạn bối cảnh cũ vào từ đầu.

{{BLOCK:callout-chat-limit}}

Khi gặp cảnh đó, bạn nên chuyển sang **Project**. Project là một không gian làm việc khép kín, có lịch sử chat và kho tài liệu riêng. Bạn có thể tạo Project trên mọi gói, kể cả gói Free (tối đa 5 project). Để mở bản cổ điển (classic), bạn vào `Projects (tên mục có thể khác)` ở thanh bên trái (hoặc truy cập `claude.ai/projects`), bấm `"+ New Project" (tên mục có thể khác)`, đặt tên và mô tả (lưu ý là Claude không nhìn thấy tên và mô tả này). Nếu thấy tùy chọn `"Project coordinator" (tên mục có thể khác)`, bạn hãy tắt đi để tạo Project kiểu cổ điển.

Trong một Project, có hai phần bạn tự thiết lập một lần để dùng cho mọi cuộc trò chuyện bên trong:

- **Instructions (hướng dẫn):** Bạn bấm `"Set project instructions" (tên mục có thể khác)`, viết quy tắc về cách bạn muốn Claude trả lời, rồi bấm `"Save instructions" (tên mục có thể khác)`. Thiết lập này áp dụng cho mọi chat trong Project.
- **Knowledge (kiến thức nền):** Ở phía bên phải trang chính của Project, bạn bấm nút `+ (tên mục có thể khác)` để tải lên tài liệu, file văn bản hoặc đoạn code. Claude sẽ dùng các file này làm bối cảnh chung cho mọi chat trong Project.

{{BLOCK:table-project-parts}}

Một điều quan trọng bạn cần biết là **Project không tự động mang context từ chat này sang chat khác** nếu bạn không đưa thông tin đó vào `knowledge`. Mỗi cuộc trò chuyện mới trong Project vẫn bắt đầu mới, chỉ có `instructions` và `knowledge` là luôn đi theo cùng (bạn sẽ thấy rõ điều này qua ví dụ chạy thử ở phần sau).

Với các gói trả phí, khi lượng `knowledge` tải lên nhiều gần chạm giới hạn context window, Claude sẽ tự động bật chế độ RAG để mở rộng sức chứa của Project (có thể tới 10 lần). Gói Free thì không có tính năng RAG này.

{{BLOCK:callout-project-plan}}

Ngoài ra, mỗi Project có `Memory (tên mục có thể khác)` riêng và Claude không lấy memory của Project này sang Project khác. Nếu muốn tách hẳn Project khỏi memory chung của tài khoản, bạn chỉ cần tắt tùy chọn `"Use account memory" (tên mục có thể khác)` nằm dưới mục Memory trên trang Project (chi tiết về Memory sẽ có ở bài 05).

*Lưu ý nhỏ:* Hiện Anthropic cũng có phiên bản Project mới (đang ở giai đoạn beta, có `"coordinator"`, chạy thread trên cloud và đang triển khai hạn chế), nhưng trong bài này mình chỉ dạy bản Project cổ điển (classic) vì đây là bản ổn định và dùng được trên mọi gói.

## Artifacts: khi kết quả là một sản phẩm

Khác với Chat và Project là nơi bạn bắt đầu một cuộc trò chuyện, **Artifact** là một dạng **đầu ra** được tạo ngay bên trong chat (kể cả chat nằm trong một Project).

Theo Help Center của Anthropic, bạn có thể hiểu Artifact là *bất cứ thứ gì Claude làm ra mà bạn sẽ đưa cho người khác xem*: chẳng hạn một tài liệu hoàn chỉnh, bộ slide, thiết kế, dashboard hay một công cụ tương tác nhỏ. Thay vì trôi tuột trong dòng tin nhắn, Artifact hiện ra ở một khung riêng ngay cạnh cuộc trò chuyện để bạn dễ xem lại, chỉnh sửa và chia sẻ.

Artifact có mặt trên mọi gói (Free, Pro, Max, Ultra, Team, Enterprise). Tuy nhiên, để Claude tạo hoặc sửa được Artifact trong chat, bạn cần bật `"Create and edit files" (tên mục có thể khác)` trong `Settings (tên mục có thể khác)` > `Capabilities (tên mục có thể khác)`.

{{BLOCK:callout-artifact-setting}}

Hai kiểu Artifact bạn sẽ gặp nhiều nhất là:

- **Chat artifact:** Claude tự động tạo ra khi phần nội dung đủ đáng kể (thường hơn 15 dòng), tách biệt và dùng lại được.
- **Template artifact:** Tạo bắt đầu từ các mẫu có sẵn như `Docs (tên mục có thể khác)`, `Slides (tên mục có thể khác)`, `Design (tên mục có thể khác)` (ba loại này có trên mọi gói, kể cả Free); `Data (tên mục có thể khác)` (chỉ có ở gói trả phí); và `Motion (tên mục có thể khác)` (đang beta, chỉ có ở Team/Enterprise).

{{BLOCK:table-artifact-types}}

Khi muốn chỉnh sửa Artifact, bạn có thể nhắn yêu cầu cho Claude ngay trong chat, hoặc bôi đen trực tiếp một đoạn trong tài liệu rồi bấm `"Edit with Claude" (tên mục có thể khác)`. Mỗi lần Claude sửa sẽ được lưu thành một phiên bản mới. Nếu bạn thấy nút `"Undo" (tên mục có thể khác)`, đó là một phần của tính năng `"inline beta"` nên tùy tài khoản có thể chưa xuất hiện.

Mặc định, mọi Artifact bạn tạo ra đều ở chế độ riêng tư. Khi cần xuất file ra ngoài, định dạng xuất sẽ tùy theo từng loại Artifact:

- **Docs:** Xuất được ra Word, PDF, Markdown, HTML hoặc Google Docs.
- **Slides (bộ slide):** Xuất được ra PowerPoint hoặc PDF.
- **MP4:** Chỉ dùng để xuất cho animation (`Motion`).

Ngược lại, bạn **không cần** đến Artifact khi chỉ muốn một câu trả lời ngắn gọn để trao đổi tiếp ngay trong khung chat.

## So sánh chạy thật: cùng một tin nhắn, Chat và Project

Để bạn dễ hình dung tác dụng của việc thiết lập sẵn `instructions` và `knowledge`, mình đã chạy thử cùng một tin nhắn ngắn hỏi về tiến độ của ba công việc giả định: Việc A đã xong, Việc B đang làm nhưng trễ 3 ngày, và Việc C chưa bắt đầu.

Mình chia làm hai điều kiện: một bên không cấu hình gì (giống như mở Chat trống rồi hỏi ngay), bên kia giả lập một "Project" có sẵn `instructions` (yêu cầu trả lời tiếng Việt, đúng 3 mục *Đã xong*, *Đang làm*, *Rủi ro*, mỗi mục tối đa 2 gạch đầu dòng, không lời mở đầu hay kết luận) và một quy ước rủi ro (ba nhãn Thấp, Vừa, Cao; việc trễ quá 2 ngày so với kế hoạch tính là rủi ro Cao). Mỗi bên được chạy thử nhiều lần, và bảng đối chiếu dưới đây trích 2 lần chạy của mỗi bên.

**Lưu ý quan trọng trước khi xem:** Đây là kết quả mô phỏng chạy bằng công cụ dòng lệnh Claude Code (`claude -p`) thông qua system prompt, **không phải** chạy trực tiếp trên giao diện `claude.ai`. Hệ thống `claude.ai` nạp Project theo cơ chế riêng của nó, nên ví dụ này chỉ minh họa ý tưởng *"thiết lập một lần, dùng cho mọi lần"*, chứ không chứng minh cơ chế hoạt động bên trong của `claude.ai`.

{{BLOCK:run-compare}}

Nhìn vào các lần chạy thử này, bạn sẽ thấy hai điểm khác biệt rất rõ:

- **Bên Chat:** Dù chỉ nhận một tin nhắn ngắn, Claude tự thêm nhiều mục ngoài yêu cầu (4 đến 5 mục có tiêu đề), kẻ bảng kèm biểu tượng, tự viết thêm phần kế hoạch tuần tới, phần đề xuất hỗ trợ và kết thúc bằng lời mời bạn bổ sung thông tin. Bố cục giữa các lần chạy cũng thay đổi.
- **Bên Project:** Trong các lần chạy này, đầu ra giữ đúng 3 mục, không mở đầu hay kết luận, mỗi mục tối đa 2 gạch đầu dòng, và Việc B (trễ 3 ngày) đều được gắn mức rủi ro **Cao** theo đúng quy ước đã đặt trước.

Từ ví dụ này, có hai điều bạn **không nên** rút ra:

1. Project không làm Claude "thông minh hơn" — Claude vẫn thế, chỉ là bạn đã dặn trước cách làm để không phải nhắc lại mỗi lần mở chat.
2. Mô phỏng này không đo lượng thời gian tiết kiệm được; bạn sẽ tự đo và cảm nhận trên công việc thật của mình ở mục thực hành bên dưới.

{{BLOCK:callout-run-caveat}}

## Chọn nơi bắt đầu bằng ba câu hỏi

Mỗi khi sắp giao một việc mới cho Claude, bạn chỉ cần tự hỏi nhanh ba câu sau:

1. **Việc này làm một lần hay lặp lại?** Nếu chỉ làm một lần cho xong, hãy bắt đầu ngay bằng **Chat**.
2. **Nếu việc lặp lại, bối cảnh nền có giống nhau và định dạng đầu ra có cố định không?** Theo **quy tắc của khóa học** (đây là kinh nghiệm hướng dẫn của khóa học, không phải quy tắc chính thức của Anthropic), nếu đúng từ **2 trong 3 điều** — *công việc lặp lại, bối cảnh nền ổn định, định dạng đầu ra nhất quán* — thì bạn rất nên lập một **Project**.
3. **Kết quả cuối cùng có cần mở ra dùng ngay như một sản phẩm (trang tài liệu, bảng, slide...) để xem hoặc gửi cho người khác không?** Nếu có, hãy nhờ Claude tạo một **Artifact** ngay trong cuộc trò chuyện đó, dù là Chat thường hay chat bên trong Project.

{{BLOCK:fig-choose}}

Hãy nhớ rằng bạn luôn có thể kết hợp cả hai: dùng **Project** để giữ bối cảnh và quy tắc lâu dài, còn dùng **Artifact** để cho ra sản phẩm cuối cùng.

{{BLOCK:callout-rule}}

## Thử ngay: dựng một Project và một Artifact cho việc của bạn

Phần giao diện trên `claude.ai` là phần bạn tự tay làm thử trên tài khoản của mình. Bạn làm lần lượt theo hai phần dưới đây nhé.

**Phần A — Dựng một Project (gói Free làm được):**

1. Chọn một việc bạn hay lặp lại hằng tuần.
2. Vào mục `Projects (tên mục có thể khác)` trên `claude.ai`, bấm `"+ New Project" (tên mục có thể khác)` (nhớ tắt `"Project coordinator" (tên mục có thể khác)` nếu thấy để dùng bản cổ điển).
3. Bấm `"Set project instructions" (tên mục có thể khác)`, điền hướng dẫn theo mẫu phù hợp với việc của bạn rồi bấm `"Save instructions" (tên mục có thể khác)`.
4. Bấm nút `+ (tên mục có thể khác)` để tải lên một file knowledge ngắn.
5. Gửi cùng một tin nhắn yêu cầu ở hai nơi: một lần trong Project vừa tạo, và một lần trong một Chat thường mới. Ghi lại số lần bạn phải nhắn nhắc thêm để Claude ra đúng ý.

{{BLOCK:try-project}}

**Phần B — Tạo và sửa một Artifact:**

1. Kiểm tra `Settings (tên mục có thể khác)` > `Capabilities (tên mục có thể khác)` và bật `"Create and edit files" (tên mục có thể khác)` nếu bạn chưa bật.
2. Nhờ Claude tạo một Artifact dạng bảng theo dõi cho công việc bạn vừa chọn.
3. Sửa Artifact đó hai lần (bằng cách nhắn trong chat hoặc bôi đen một đoạn rồi bấm `"Edit with Claude" (tên mục có thể khác)`), và thử bấm `"Undo" (tên mục có thể khác)` nếu tài khoản của bạn đã có nút này (đây là tính năng beta nên có thể chưa hiện ở mọi người).

{{BLOCK:try-artifact}}

Sau khi làm xong cả hai phần, bạn hãy ghi lại nhanh ba ý cho riêng mình: **việc bạn đã chọn**, **số lượt bạn phải chỉnh sửa ở Chat thường so với ở Project** (kèm thời gian thực tế bạn thấy), và **bạn có muốn giữ lại Project này để dùng cho các tuần sau không**.

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
