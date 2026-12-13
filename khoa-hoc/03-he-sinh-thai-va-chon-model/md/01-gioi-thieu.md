# Bản đồ hệ sinh thái Claude và khóa học này đi qua những đâu

## Học xong bài này bạn làm được gì

Chào mừng bạn đến với bài mở đầu của khóa 3. Ở hai khóa trước, mình đã cùng nhau tìm hiểu bản chất và giới hạn của AI, rồi đến tư duy làm chủ AI; sang khóa này, mình sẽ đi thẳng vào công cụ bạn dùng hằng ngày là Claude.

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

![Ba cửa vào của Claude: claude.ai (khóa 1–3, bạn đang ở đây), Claude Code (khóa 4–5, sắp ra mắt) và Claude API (khóa 8, sắp ra mắt). Cả ba cùng dùng họ model Claude: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5.](diagrams/ban-do-he-sinh-thai.svg)

Ngoài ba cửa chính trên, Help Center của Claude còn nhắc tới **Claude Cowork** và **Claude in Chrome**. Khóa này chỉ nhắc tên để bạn nhận ra khi thấy trên giao diện hoặc tài liệu, chứ không đi sâu; riêng với Cowork, bạn chỉ cần biết là nó có ở Claude Desktop trên các gói trả phí, còn trên web và di động thì tùy gói.

## Cùng model, khác chỗ đứng

Ở khóa 1 (bài 02), mình đã nói model là cỗ máy viết văn bản, còn sản phẩm là lớp bao quanh nó gồm giao diện, bộ nhớ và các công cụ đi kèm. Bài này đặt tên cho các lớp bao quanh đó, còn ở tầng lõi bên dưới là bốn model Claude hiện hành:

- **Fable 5.2** (ID: `claude-fable-5-2`): dành cho các bài toán suy luận đòi hỏi cao và công việc dạng agent kéo dài; tốc độ phản hồi ở mức trung bình.
- **Opus 5.5** (ID: `claude-opus-5-5`): dành cho lập trình dạng agent chạy dài và công việc tri thức; tốc độ phản hồi ở mức trung bình.
- **Sonnet 5.5** (ID: `claude-sonnet-5-5`): kết hợp tốt nhất giữa tốc độ và trí tuệ; tốc độ phản hồi nhanh.
- **Haiku 5.5** (ID: `claude-haiku-5-5`): dành cho các tác vụ khối lượng lớn, nhạy cảm về độ trễ như phân loại, trích xuất và điều hướng; tốc độ phản hồi nhanh nhất.

Cả bốn model đều có chung hai thông số bạn sẽ hay gặp: context window (lượng nội dung model xem được cùng lúc trong một cuộc trò chuyện) và mốc kiến thức; con số cụ thể nằm ngay dưới bảng. Ở đây mình mới liệt kê tên gọi, ID và vai trò để bạn nhận mặt; còn cách chọn model nào cho việc nào sẽ học ở phần cuối khóa.

| Model | API ID | Docs mô tả (tóm tắt) |
| --- | --- | --- |
| Claude Fable 5.2 | `claude-fable-5-2` | Suy luận khó, việc agent kéo dài |
| Claude Opus 5.5 | `claude-opus-5-5` | Coding agent chạy lâu, công việc tri thức |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | Cân bằng giữa tốc độ và trí tuệ |
| Claude Haiku 5.5 | `claude-haiku-5-5` | Việc khối lượng lớn, cần phản hồi nhanh: phân loại, trích xuất, định tuyến |

Cả bốn model đều có context window 1 triệu token và mốc kiến thức đáng tin đến tháng 6/2026 (theo Models overview, tra ngày 13/12/2026).

Vì sao chuyện phân biệt cửa vào lại quan trọng? Vì cùng một model nhưng đặt ở mỗi chỗ đứng lại có năng lực và công cụ đi kèm khác nhau. Khi dùng trong `claude.ai`, bạn có sẵn Projects, Artifacts và Memory; còn nếu gọi qua Claude API, những thứ đó không tự có mà bạn phải tự dựng. Ngược lại, Claude Code có quyền đọc và sửa trực tiếp file trên máy của bạn, điều mà khung chat thông thường trên `claude.ai` không có.

Một điểm nữa bạn nên lưu ý là giao diện của `claude.ai` đang thay đổi. Trải nghiệm mới gộp `Chat` và `Cowork` (tên mục có thể khác) thành một điểm vào duy nhất để Claude tự quyết định cần dùng tool nào, đồng thời trả về các việc lớn như nghiên cứu, báo cáo, bảng tính hay bài trình bày dưới dạng file chỉnh sửa được. Giao diện này đang triển khai theo đợt (trên các gói Pro, Max, Ultra và trên Team, Enterprise khi quản trị viên bật), nên nút bấm trên màn hình của bạn có thể khác với ảnh minh họa trong bài.

> [!NOTE]
> **Giao diện có thể khác ảnh trong bài**
>
> Theo Help Center (tra ngày 13/12/2026), Anthropic đang triển khai theo đợt một trải nghiệm mới gộp Chat và Cowork thành một điểm vào, nên hai tài khoản cùng gói vẫn có thể thấy hai giao diện khác nhau. Vì vậy khi bài nhắc tên một nút hay một mục cài đặt, hãy tìm theo ý nghĩa của nó (tên mục có thể khác).

## Gói tài khoản: Free dùng được những gì

Trên `claude.ai` hiện có sáu tên gói: **Free, Pro, Max, Ultra, Team và Enterprise**. Trong suốt khóa 1 đến khóa 3, bạn chỉ cần tài khoản `claude.ai` gói Free là học được; ở bài nào có tính năng chỉ mở trên gói trả phí, mình sẽ nói rõ ngay trong bài đó. Từ khóa 4 (học về Claude Code) mới cần gói trả phí từ Pro trở lên.

Với gói Free, bạn vẫn dùng được hầu hết tính năng cốt lõi của khóa này: tìm kiếm web, Memory, Artifacts, tạo file, chạy code, tối đa 5 project, cùng hai model Sonnet và Haiku (giới hạn lượt dùng tính theo mỗi 5 giờ và theo tuần). Hai thứ chính mà gói Free **không có** so với gói Pro là **Research** và **Claude Code**; ngoài ra, gói Pro mới mở thêm model Opus, còn model Fable thì tính theo usage credit.

| | Free | Pro trở lên (Pro, Max, Ultra) |
| --- | --- | --- |
| Web search, Memory, Artifacts | Có | Có |
| Projects | Có, tối đa 5 project | Có (trang giá không nêu giới hạn số project) |
| Model trong claude.ai | Sonnet và Haiku | Thêm Opus; Fable tính theo usage credit (Pro) |
| Research | Không | Có |
| Claude Code | Không | Có |

Team và Enterprise có các tính năng trên kèm quản trị theo tổ chức. Nguồn: trang giá claude.com/pricing, tra ngày 13/12/2026. Giá và hạn mức thay đổi, nên bài không nêu.

Mình không ghi giá các gói trong bài vì giá và hạn mức dùng có thể thay đổi theo thời điểm; khi cần xem thông tin mới nhất, bạn kiểm tra trực tiếp trên trang giá chính thức của Claude.

Bạn cũng không cần tạo hay dùng API key từ khóa 1 đến khóa 3. Claude API không có gói miễn phí hay dùng thử tự phục vụ (tài khoản mới không kèm sẵn credit miễn phí, bạn phải tự nạp credit trên Claude Console hoặc nhận credit API hằng tháng nếu đang ở gói Max, Ultra hay Team), nên đây cũng là lý do khóa này chưa dùng tới nó.

> [!IMPORTANT]
> **Xem lại gói của bạn trước khi học tiếp**
>
> Bảng gói chỉ đúng tại ngày tra (13/12/2026). Hạn mức dùng, model có trong từng gói và tên gói đều có thể đổi, nên khi một bài bảo "tính năng này cần gói trả phí" mà bạn thấy khác, hãy tin vào trang giá chính thức hơn là bảng trong bài.

## Khóa này đi qua những gì

Để bạn dễ theo dõi từ đầu đến cuối, khóa 3 sẽ đi qua các chặng sau:

- **Bài 2:** Kỳ vọng đúng với AI tạo sinh trong công việc hằng ngày (ôn nhanh lại nền tảng từ khóa 1).
- **Bài 3:** Chat, Projects, Artifacts — cách chọn điểm bắt đầu phù hợp cho từng việc, có so sánh khi chạy thật.
- **Bài 4:** Tìm kiếm web và Research — khi nào dùng cái nào và cách kiểm tra lại nguồn.
- **Bài 5:** Memory — cách tính năng này hoạt động và cách bạn kiểm soát những gì Claude nhớ.
- **Các bài sau:** Chọn model theo từng công việc và hiểu về giới hạn dùng (khóa này kết thúc ở đó).

Nguyên tắc xuyên suốt cả khóa là: giao diện thay đổi rất nhanh, nên mình sẽ tập trung vào câu hỏi **việc này dùng công cụ nào và vì sao**, thay vì học thuộc vị trí từng nút bấm.

## Thử ngay: kiểm kê tài khoản của bạn

Trước khi sang bài 2, bạn hãy tự kiểm tra một lượt tài khoản `claude.ai` mình đang có theo bốn bước dưới đây. Danh sách model bạn thấy ở bước 1 sẽ phụ thuộc vào gói bạn đang dùng.

Bước 1. Mở claude.ai và đăng nhập. Tìm bộ chọn model (thường ở gần ô nhập; tên mục có thể khác). Ghi lại tên các model bạn thấy.

Bước 2. Mở Settings, tìm mục Capabilities. Ghi lại bốn công tắc đầu tiên bạn thấy và trạng thái bật hay tắt.

Bước 3. Dán prompt dưới đây vào một chat mới và đọc câu trả lời:

```
Mình mới học về hệ sinh thái Claude. Hãy giải thích ngắn gọn, trong tối đa 5 câu, sự khác nhau giữa dùng Claude trên claude.ai và dùng Claude qua API dành cho người đi làm không biết lập trình.
```

Bước 4. Đối chiếu câu trả lời với bản đồ trong bài. Có chỗ nào Claude nói khác bản đồ không? Nếu có, bạn tin nguồn nào hơn và vì sao?

Làm xong bốn bước trên, bạn sẽ có sẵn một "bản đồ tài khoản của mình" để tiện đối chiếu khi đi qua các bài tiếp theo.

## Kiểm tra nhanh

Bạn thử trả lời nhanh vài câu hỏi ngắn bên dưới để chốt lại những ý chính của bài mở đầu nhé.

1. Bạn là nhân viên văn phòng, không biết lập trình, muốn nhờ Claude soạn báo cáo và tóm tắt tài liệu bằng giao diện có sẵn. Cửa vào nào phù hợp nhất để bắt đầu?
   - claude.ai (web, Desktop hoặc ứng dụng di động)
   - Claude API, vì đó là cách duy nhất để dùng model mạnh nhất
   - Claude Code, vì nó là bản đầy đủ nhất của Claude

   <details><summary>Đáp án</summary>

   Đáp án đúng: claude.ai (web, Desktop hoặc ứng dụng di động)

   - claude.ai (web, Desktop hoặc ứng dụng di động)
     - **Đúng.** Claude.ai dùng bằng giao diện, không cần viết code, và là cửa vào của khóa 1 đến 3.
   - Claude API, vì đó là cách duy nhất để dùng model mạnh nhất
     - **Sai.** API dành cho chương trình tự gọi model và tính tiền theo token. Các model đều có mặt ở nhiều cửa vào, không phải chỉ qua API.
   - Claude Code, vì nó là bản đầy đủ nhất của Claude
     - **Sai.** Claude Code hướng tới làm việc với file và code trên máy, cần gói trả phí. Không có "bản đầy đủ nhất"; mỗi cửa vào hợp một kiểu việc.

   </details>

2. Điều nào đúng về mối quan hệ giữa claude.ai, Claude Code và Claude API?
   - Cả ba dùng chung một họ model Claude, khác nhau ở cách bạn tiếp cận và tính năng bao quanh
   - Mỗi cửa vào dùng một model riêng, không liên quan nhau
   - claude.ai và Claude Code là một, chỉ API mới khác

   <details><summary>Đáp án</summary>

   Đáp án đúng: Cả ba dùng chung một họ model Claude, khác nhau ở cách bạn tiếp cận và tính năng bao quanh

   - Cả ba dùng chung một họ model Claude, khác nhau ở cách bạn tiếp cận và tính năng bao quanh
     - **Đúng.** Docs của Claude Platform nói API cho truy cập vào cùng các model dùng trong claude.ai và Claude Code.
   - Mỗi cửa vào dùng một model riêng, không liên quan nhau
     - **Sai.** Cùng họ model, khác sản phẩm bao quanh.
   - claude.ai và Claude Code là một, chỉ API mới khác
     - **Sai.** Claude Code là sản phẩm riêng, chạy ở terminal, IDE, app Desktop (tab Code) và web, cho việc làm việc với file và code.

   </details>

3. Bạn dùng gói Free và muốn thử tính năng Research. Điều gì đúng theo trang giá tại ngày 13/12/2026?
   - Gói Free không có Research; cần gói trả phí (Pro trở lên)
   - Gói Free có Research nhưng ít lượt hơn
   - Research chỉ có khi bạn có API key

   <details><summary>Đáp án</summary>

   Đáp án đúng: Gói Free không có Research; cần gói trả phí (Pro trở lên)

   - Gói Free không có Research; cần gói trả phí (Pro trở lên)
     - **Đúng.** Trang giá ghi gói Free không có Research và Claude Code.
   - Gói Free có Research nhưng ít lượt hơn
     - **Sai.** Theo trang giá, Free không có Research.
   - Research chỉ có khi bạn có API key
     - **Sai.** Research là tính năng của claude.ai trên gói trả phí, không liên quan API key.

   </details>
