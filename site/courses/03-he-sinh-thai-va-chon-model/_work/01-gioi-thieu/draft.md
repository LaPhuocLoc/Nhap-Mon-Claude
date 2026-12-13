## Học xong bài này bạn làm được gì

Chào mừng bạn đến với bài mở đầu của khóa 3. Ở hai khóa trước, mình đã cùng nhau tìm hiểu cách AI tạo văn bản và cách đặt câu hỏi; sang khóa này, mình sẽ đi thẳng vào công cụ bạn dùng hằng ngày là Claude.

Học xong bài này, bạn sẽ:
- Gọi tên đúng ba "cửa vào" của Claude (`claude.ai`, Claude Code, Claude API) và nói được mỗi cửa dùng cho việc gì.
- Biết cả ba cửa đều chạy trên cùng một họ model, nên cái tên "Claude" vừa chỉ model vừa chỉ sản phẩm (nhắc ngắn lại bài 02 của khóa 1).
- Nhận biết được mình đang ở gói tài khoản nào, gói Free có gì và khác gói Pro ở những tính năng nào mà khóa này sẽ dùng.
- Nắm lộ trình của khóa 3: bắt đầu từ các điểm vào trong `claude.ai` (Chat, Projects, Artifacts), sang tìm kiếm web và Research, rồi Memory, và cuối cùng là chọn model.

## Một Claude, nhiều cửa vào

Khi mới làm quen với Claude, bạn có thể hơi rối vì nghe tên này xuất hiện ở nhiều chỗ khác nhau: lúc là trang web để trò chuyện, lúc là công cụ sửa file trên máy tính, lúc lại là cổng kết nối cho phần mềm. Thực ra, cả ba đều dùng chung một họ model Claude, chỉ khác nơi bạn mở ra để sử dụng. Hãy hình dung giống như một dịch vụ có ứng dụng phổ thông cho người dùng bình thường, có công cụ riêng cho dân kỹ thuật, và có cổng cho lập trình viên.

Trong khóa học này, mình gọi đó là ba "cửa vào" của Claude:

- **Cửa 1 — `claude.ai`:** Bạn dùng hoàn toàn qua giao diện, không cần viết code. Cửa này gồm trang web `claude.ai`, ứng dụng Claude Desktop (trên Mac và Windows) và ứng dụng di động (trên iOS và Android). Toàn bộ khóa 3 sẽ đi qua cửa này.
- **Cửa 2 — Claude Code:** Đây là công cụ làm việc trực tiếp với file và code ngay trên máy của bạn, có khả năng đọc codebase, sửa file và chạy lệnh. Claude Code chạy ở nhiều nơi: Terminal (CLI), VS Code, JetBrains, tab `Code` (tên mục có thể khác) trong app Claude Desktop, và trên web tại `claude.ai/code` (cũng dùng được trong app Claude trên iOS và Android). Nếu đăng nhập bằng tài khoản `claude.ai`, bạn cần có gói trả phí mới dùng được. Mình sẽ học phần này ở khóa 4 và khóa 5 (sắp ra mắt).
- **Cửa 3 — Claude API (thuộc Claude Platform):** Đây là cổng để chương trình do bạn viết tự gọi vào model Claude, tính tiền theo token và có SDK cho nhiều ngôn ngữ lập trình (Python, TypeScript, C#, Go, Java, PHP, Ruby, CLI) cùng giao diện Claude Console. Nội dung này thuộc khóa 8 (sắp ra mắt).

{{BLOCK:fig-map}}

Ngoài ba cửa chính trên, Help Center của Claude còn nhắc tới **Claude Cowork** và **Claude in Chrome**. Khóa này chỉ nhắc tên để bạn nhận ra khi thấy trên giao diện hoặc tài liệu, chứ không đi sâu; riêng với Cowork, bạn chỉ cần biết là nó có ở Claude Desktop trên các gói trả phí, còn trên web và di động thì tùy gói.

## Cùng model, khác chỗ đứng

Ở khóa 1 (bài 02), mình đã nói model là cỗ máy viết văn bản, còn sản phẩm là lớp bao quanh nó gồm giao diện, bộ nhớ và các công cụ đi kèm. Bài này đặt tên cho các lớp bao quanh đó, còn ở tầng lõi bên dưới là bốn model Claude hiện hành:

- **Fable 5.2** (ID: `claude-fable-5-2`): dành cho các bài toán suy luận đòi hỏi cao và công việc dạng agent kéo dài; tốc độ phản hồi ở mức trung bình.
- **Opus 5.5** (ID: `claude-opus-5-5`): dành cho lập trình dạng agent chạy dài và công việc tri thức; tốc độ phản hồi ở mức trung bình.
- **Sonnet 5.5** (ID: `claude-sonnet-5-5`): kết hợp tốt nhất giữa tốc độ và trí tuệ; tốc độ phản hồi nhanh.
- **Haiku 5.5** (ID: `claude-haiku-5-5`): dành cho các tác vụ khối lượng lớn, nhạy cảm về độ trễ như phân loại, trích xuất và điều hướng; tốc độ phản hồi nhanh nhất.

Cả bốn model đều có context window 1M token và mốc kiến thức đáng tin cậy đến tháng 6/2026. Ở đây mình mới liệt kê tên gọi, ID và vai trò để bạn nhận mặt; còn cách chọn model nào cho việc nào sẽ học ở phần cuối khóa.

{{BLOCK:table-models}}

Vì sao chuyện phân biệt cửa vào lại quan trọng? Vì cùng một model nhưng đặt ở mỗi chỗ đứng lại có năng lực và công cụ đi kèm khác nhau. Khi dùng trong `claude.ai`, bạn có sẵn Projects, Artifacts và Memory; còn nếu gọi qua Claude API, những thứ đó không tự có mà bạn phải tự dựng. Ngược lại, Claude Code có quyền đọc và sửa trực tiếp file trên máy của bạn, điều mà khung chat thông thường trên `claude.ai` không có.

Một điểm nữa bạn nên lưu ý là giao diện của `claude.ai` đang thay đổi. Trải nghiệm mới gộp `Chat` và `Cowork` (tên mục có thể khác) thành một điểm vào duy nhất để Claude tự quyết định cần dùng công cụ nào, đồng thời trả về các việc lớn như nghiên cứu, báo cáo, bảng tính hay bài trình bày dưới dạng file chỉnh sửa được. Giao diện này đang triển khai theo đợt (trên các gói Pro, Max, Ultra và trên Team, Enterprise khi quản trị viên bật), nên nút bấm trên màn hình của bạn có thể khác với ảnh minh họa trong bài.

{{BLOCK:callout-ui-changes}}

## Gói tài khoản: Free dùng được những gì

Trên `claude.ai` hiện có sáu tên gói: **Free, Pro, Max, Ultra, Team và Enterprise**. Trong suốt khóa 1 đến khóa 3, bạn chỉ cần tài khoản `claude.ai` gói Free là học được; ở bài nào có tính năng chỉ mở trên gói trả phí, mình sẽ nói rõ ngay trong bài đó. Từ khóa 4 (học về Claude Code) mới cần gói trả phí từ Pro trở lên.

Với gói Free, bạn vẫn dùng được hầu hết tính năng cốt lõi của khóa này: tìm kiếm web, Memory, Artifacts, tạo file, chạy code, tối đa 5 project, cùng hai model Sonnet và Haiku (giới hạn lượt dùng tính theo mỗi 5 giờ và theo tuần). Hai thứ chính mà gói Free **không có** so với gói Pro là **Research** và **Claude Code**; ngoài ra, gói Pro mới mở thêm model Opus và model Fable (tính theo usage credit).

{{BLOCK:table-plans}}

Mình không ghi giá các gói trong bài vì giá và hạn mức dùng có thể thay đổi theo thời điểm; khi cần xem thông tin mới nhất, bạn kiểm tra trực tiếp trên trang giá chính thức của Claude.

Bạn cũng không cần tạo hay dùng API key từ khóa 1 đến khóa 3. Claude API không có gói miễn phí hay dùng thử tự phục vụ (tài khoản mới không kèm sẵn credit miễn phí, bạn phải tự nạp credit trên Claude Console hoặc nhận credit API hằng tháng nếu đang ở gói Max, Ultra hay Team), nên đây cũng là lý do khóa này chưa dùng tới nó.

{{BLOCK:callout-plan-verify}}

## Khóa này đi qua những gì

Để bạn dễ theo dõi từ đầu đến cuối, khóa 3 sẽ đi qua các chặng sau:

- **Bài 2:** Kỳ vọng đúng với AI tạo sinh trong công việc hằng ngày (ôn nhanh lại nền tảng từ khóa 1).
- **Bài 3:** Chat, Projects, Artifacts — cách chọn điểm bắt đầu phù hợp cho từng việc, có so sánh khi chạy thật.
- **Bài 4:** Tìm kiếm web và Research — khi nào dùng cái nào và cách kiểm tra lại nguồn.
- **Bài 5:** Memory — cách tính năng này hoạt động và cách bạn kiểm soát những gì Claude nhớ.
- **Các bài sau:** Chọn model theo từng công việc và hiểu về giới hạn dùng (khóa này kết thúc ở đó).

Nguyên tắc xuyên suốt cả khóa là: giao diện thay đổi rất nhanh, nên mình sẽ tập trung vào câu hỏi **việc này dùng công cụ nào và vì sao**, thay vì học thuộc vị trí từng nút bấm.

## Thử ngay: kiểm kê tài khoản của bạn

Trước khi sang bài 2, bạn hãy tự kiểm tra một lượt tài khoản `claude.ai` mình đang có:

1. Mở `claude.ai`, tìm **bộ chọn model** (tên mục có thể khác) và ghi lại những model bạn nhìn thấy (danh sách này phụ thuộc vào gói bạn đang dùng).
2. Mở phần **Settings** (tên mục có thể khác), tìm vào mục **Capabilities** (tên mục có thể khác) và ghi lại các công tắc tính năng đang hiển thị, ví dụ như tạo file hay Memory.
3. Hỏi Claude một câu nhỏ để làm quen bằng prompt mẫu ngay trong khung thực hành bên dưới.

{{BLOCK:try-inventory}}

Làm xong bước này, bạn sẽ có sẵn một "bản đồ tài khoản của mình" để tiện đối chiếu khi đi qua các bài tiếp theo.

## Kiểm tra nhanh

Bạn thử trả lời nhanh vài câu hỏi ngắn bên dưới để chốt lại những ý chính của bài mở đầu nhé.

{{BLOCK:quickcheck}}
