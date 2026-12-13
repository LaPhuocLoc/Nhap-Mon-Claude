<!-- BLOCK:fig-map -->
::: figure diagrams/ban-do-he-sinh-thai.svg
Ba cửa vào của Claude: claude.ai (khóa 1–3, bạn đang ở đây), Claude Code (khóa 4–5, sắp ra mắt) và Claude API (khóa 8, sắp ra mắt). Cả ba cùng dùng họ model Claude: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-models -->
| Model | API ID | Docs mô tả (tóm tắt) |
| --- | --- | --- |
| Claude Fable 5.2 | `claude-fable-5-2` | Suy luận khó, việc agent kéo dài |
| Claude Opus 5.5 | `claude-opus-5-5` | Coding agent chạy lâu, công việc tri thức |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | Cân bằng giữa tốc độ và trí tuệ |
| Claude Haiku 5.5 | `claude-haiku-5-5` | Việc khối lượng lớn, cần phản hồi nhanh: phân loại, trích xuất, định tuyến |

Cả bốn model đều có context window 1 triệu token và mốc kiến thức đáng tin đến tháng 6/2026 (theo Models overview, tra ngày 13/12/2026).
<!-- /BLOCK -->

<!-- BLOCK:callout-ui-changes -->
::: callout note Giao diện có thể khác ảnh trong bài
Theo Help Center (tra ngày 13/12/2026), Anthropic đang triển khai theo đợt một trải nghiệm mới gộp Chat và Cowork thành một điểm vào, nên hai tài khoản cùng gói vẫn có thể thấy hai giao diện khác nhau. Vì vậy khi bài nhắc tên một nút hay một mục cài đặt, hãy tìm theo ý nghĩa của nó (tên mục có thể khác).
:::
<!-- /BLOCK -->

<!-- BLOCK:table-plans -->
| | Free | Pro trở lên (Pro, Max, Ultra) |
| --- | --- | --- |
| Web search, Memory, Artifacts | Có | Có |
| Projects | Có, tối đa 5 project | Có (trang giá không nêu giới hạn số project) |
| Model trong claude.ai | Sonnet và Haiku | Thêm Opus; Fable tính theo usage credit (Pro) |
| Research | Không | Có |
| Claude Code | Không | Có |

Team và Enterprise có các tính năng trên kèm quản trị theo tổ chức. Nguồn: trang giá claude.com/pricing, tra ngày 13/12/2026. Giá và hạn mức thay đổi, nên bài không nêu.
<!-- /BLOCK -->

<!-- BLOCK:callout-plan-verify -->
::: callout verify Xem lại gói của bạn trước khi học tiếp
Bảng gói chỉ đúng tại ngày tra (13/12/2026). Hạn mức dùng, model có trong từng gói và tên gói đều có thể đổi, nên khi một bài bảo "tính năng này cần gói trả phí" mà bạn thấy khác, hãy tin vào trang giá chính thức hơn là bảng trong bài.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-inventory -->
Bước 1. Mở claude.ai và đăng nhập. Tìm bộ chọn model (thường ở gần ô nhập; tên mục có thể khác). Ghi lại tên các model bạn thấy.

Bước 2. Mở Settings, tìm mục Capabilities. Ghi lại bốn công tắc đầu tiên bạn thấy và trạng thái bật hay tắt.

Bước 3. Dán prompt dưới đây vào một chat mới và đọc câu trả lời:

```
Mình mới học về hệ sinh thái Claude. Hãy giải thích ngắn gọn, trong tối đa 5 câu, sự khác nhau giữa dùng Claude trên claude.ai và dùng Claude qua API dành cho người đi làm không biết lập trình.
```

Bước 4. Đối chiếu câu trả lời với bản đồ trong bài. Có chỗ nào Claude nói khác bản đồ không? Nếu có, bạn tin nguồn nào hơn và vì sao?
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn là nhân viên văn phòng, không biết lập trình, muốn nhờ Claude soạn báo cáo và tóm tắt tài liệu bằng giao diện có sẵn. Cửa vào nào phù hợp nhất để bắt đầu?"
  options:
    - { text: "claude.ai (web, Desktop hoặc ứng dụng di động)", correct: true, explain: "Claude.ai dùng bằng giao diện, không cần viết code, và là cửa vào của khóa 1 đến 3." }
    - { text: "Claude API, vì đó là cách duy nhất để dùng model mạnh nhất", correct: false, explain: "API dành cho chương trình tự gọi model và tính tiền theo token. Các model đều có mặt ở nhiều cửa vào, không phải chỉ qua API." }
    - { text: "Claude Code, vì nó là bản đầy đủ nhất của Claude", correct: false, explain: "Claude Code hướng tới làm việc với file và code trên máy, cần gói trả phí. Không có \"bản đầy đủ nhất\"; mỗi cửa vào hợp một kiểu việc." }
- id: q2
  prompt: "Điều nào đúng về mối quan hệ giữa claude.ai, Claude Code và Claude API?"
  options:
    - { text: "Cả ba dùng chung một họ model Claude, khác nhau ở cách bạn tiếp cận và tính năng bao quanh", correct: true, explain: "Docs của Claude Platform nói API cho truy cập vào cùng các model dùng trong claude.ai và Claude Code." }
    - { text: "Mỗi cửa vào dùng một model riêng, không liên quan nhau", correct: false, explain: "Cùng họ model, khác sản phẩm bao quanh." }
    - { text: "claude.ai và Claude Code là một, chỉ API mới khác", correct: false, explain: "Claude Code là sản phẩm riêng, chạy ở terminal, IDE, app Desktop (tab Code) và web, cho việc làm việc với file và code." }
- id: q3
  prompt: "Bạn dùng gói Free và muốn thử tính năng Research. Điều gì đúng theo trang giá tại ngày 13/12/2026?"
  options:
    - { text: "Gói Free không có Research; cần gói trả phí (Pro trở lên)", correct: true, explain: "Trang giá ghi gói Free không có Research và Claude Code." }
    - { text: "Gói Free có Research nhưng ít lượt hơn", correct: false, explain: "Theo trang giá, Free không có Research." }
    - { text: "Research chỉ có khi bạn có API key", correct: false, explain: "Research là tính năng của claude.ai trên gói trả phí, không liên quan API key." }
:::
<!-- /BLOCK -->
