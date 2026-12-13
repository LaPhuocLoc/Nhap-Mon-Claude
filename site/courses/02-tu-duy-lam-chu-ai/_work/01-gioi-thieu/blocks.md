<!-- BLOCK:note-index-artifact -->
::: callout note Một quan sát từ dữ liệu của Anthropic
Anthropic phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai trong một tuần (20 đến 26/1/2026). Trong những cuộc trò chuyện tạo ra sản phẩm cụ thể như code, tài liệu hay công cụ, người dùng chỉ dẫn nhiều hơn nhưng lại ít kiểm tra lại hơn: ít nhận ra Claude thiếu ngữ cảnh hơn (giảm 5,2 điểm phần trăm), ít kiểm chứng sự kiện hơn (giảm 3,7 điểm), ít chất vấn lập luận hơn (giảm 3,1 điểm). Các tác giả lưu ý mẫu nghiêng về người dùng sớm, chỉ trong một tuần, chỉ trên Claude.ai, và đây là tương quan chứ không phải nhân quả.
:::
<!-- /BLOCK -->

<!-- BLOCK:note-nguon-4d -->
::: callout note Ghi nguồn
Khung 4D (Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm)) nằm trong "AI Fluency Framework" do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển; Anthropic hợp tác với hai tác giả để dạy khung này trên Anthropic Academy, và có khóa riêng cho người xây sản phẩm là "AI Fluency for builders" (làm cùng CodePath). Tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0. Khóa này là bản tự soạn bằng tiếng Việt dựa trên cùng khung 4D; thuật ngữ tiếng Việt, ví dụ và bài tập là của khóa này. Bạn nên đọc bản gốc tại academy.claude.com.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-lo-trinh -->
| Khóa | Tên | Trạng thái | Liên quan tới Pocket Ledger |
| --- | --- | --- | --- |
| 1 | Bản chất và giới hạn của AI | Đã có | Nền để hiểu Claude mạnh và yếu ở đâu |
| 2 | Tư duy làm chủ AI khi xây sản phẩm (khóa này) | Đang học | Viết brief cho Pocket Ledger, chưa code |
| 3 | Hệ sinh thái Claude và chọn model | Sắp ra mắt | Chưa có |
| 4 | Claude Code nhập môn | Sắp ra mắt | Dựng Pocket Ledger (cần gói Pro trở lên) |
| 5 | Claude Code thực chiến | Sắp ra mắt | Chưa có |
| 6 | MCP | Sắp ra mắt | Chưa có |
| 7 | Agent Skills | Sắp ra mắt | Chưa có |
| 8 | Xây ứng dụng với Claude API | Sắp ra mắt | Mở rộng Pocket Ledger |
| 9 | Triển khai Claude trong doanh nghiệp | Sắp ra mắt | Chưa có |
<!-- /BLOCK -->

<!-- BLOCK:tip-tai-khoan -->
::: callout tip Chỉ cần claude.ai, gói Free là đủ
Từ khóa 1 đến khóa 3 bạn chỉ cần tài khoản claude.ai thông thường. Ở thời điểm soạn bài (13/12/2026), trang giá của Anthropic ghi gói Free có model Sonnet và Haiku, Artifacts, Projects (tối đa 5) và tìm kiếm web, với giới hạn sử dụng theo mỗi 5 giờ và theo tuần. Claude Code không có trong gói Free; từ khóa 4, với tài khoản cá nhân, bạn cần gói Pro trở lên (Claude Code cũng dùng được với tài khoản Team, Enterprise hoặc Console/API). Bạn không cần API key để học khóa 1 đến 3. Tên gói và tính năng có thể thay đổi, nên hãy xem trang giá hiện hành của Anthropic.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-y-tuong -->
Dán nguyên văn vào một cuộc trò chuyện mới trên claude.ai (bạn có thể sửa "web app ghi lại chi tiêu" thành ý tưởng của riêng bạn nếu muốn):

```text
Mình muốn làm một web app ghi lại chi tiêu cá nhân bằng VND. Hãy hỏi mình tối đa 5 câu để hiểu ý tưởng trước khi mình bắt đầu. Chỉ hỏi, chưa đưa giải pháp.
```
<!-- /BLOCK -->

<!-- BLOCK:run-y-tuong -->
Một lần chạy thật (Claude Sonnet 5.5, 13/12/2026, chạy qua dòng lệnh chứ không phải giao diện claude.ai nên văn phong có thể khác khi bạn thử). Câu hỏi của bạn có thể khác, vì mỗi lần Claude hỏi một kiểu:

```text
Mình có 5 câu hỏi để hiểu rõ ý tưởng của bạn:

1. **Ai sẽ dùng và dùng ở đâu?** Chỉ mình bạn hay cả gia đình/nhóm? Chủ yếu dùng trên điện thoại hay máy tính, và có cần đăng nhập/tài khoản không?

2. **Bạn muốn ghi lại những gì cho mỗi khoản chi?** Ví dụ: số tiền, danh mục (ăn uống, đi lại…), ghi chú, ngày giờ, phương thức thanh toán (tiền mặt, thẻ, ví điện tử), hoặc ảnh hóa đơn. Có cần ghi cả khoản thu không?

3. **Bạn muốn xem lại dữ liệu như thế nào?** Chỉ danh sách đơn giản, hay cần tổng kết theo tuần/tháng, biểu đồ theo danh mục, ngân sách giới hạn và cảnh báo khi vượt mức?

4. **Dữ liệu lưu ở đâu và cần đồng bộ không?** Chỉ lưu trên trình duyệt/thiết bị của bạn, hay cần lưu trên máy chủ để dùng được trên nhiều thiết bị? Có cần xuất ra Excel/CSV không?

5. **Bạn đã có ưu tiên về công nghệ hoặc mức độ phức tạp nào chưa?** Ví dụ: ngôn ngữ/framework bạn quen dùng (React, Vue, Next.js…), hay muốn bản đơn giản, nhanh làm trước (MVP) rồi mở rộng sau?
```
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Trong khóa này, \"người xây sản phẩm với AI\" (builder) mô tả đúng nhất ai?"
  options:
    - { text: "Bất kỳ ai đưa một thứ chạy được đến tay người dùng, kể cả người chưa biết lập trình, miễn là họ chịu trách nhiệm cả chuyện cần gì lẫn chuyện kết quả có ổn không.", correct: true, explain: "Khóa này nhìn builder qua việc họ làm (xác định cần gì, kiểm kết quả, đưa ra người dùng), không qua chức danh hay việc đã biết code." }
    - { text: "Chỉ kỹ sư phần mềm có kinh nghiệm viết code.", correct: false, explain: "Khóa này không đòi hỏi biết lập trình, và chưa viết code nào. Code sẽ đến ở khóa 4." }
    - { text: "Người giỏi viết prompt nhất, vì phần còn lại AI làm hết.", correct: false, explain: "Khóa này nhấn mạnh phần ngoài prompt: biết mình cần gì và kiểm được kết quả. Mẹo prompt đổi theo phiên bản model." }
- id: q2
  prompt: "Bạn mới có tài khoản claude.ai gói Free. Bạn làm được gì trong lộ trình?"
  options:
    - { text: "Học khóa 1 đến khóa 3 (khóa này nằm trong đó); từ khóa 4 (Claude Code) mới cần gói Pro trở lên.", correct: true, explain: "Theo thiết kế của lộ trình. Tính năng cụ thể có thể khác theo gói, và bạn không cần API key." }
    - { text: "Chưa học được gì, vì khóa nào cũng cần gói trả phí.", correct: false, explain: "Khóa 1 đến 3 chỉ cần tài khoản claude.ai, gói Free đủ dùng." }
    - { text: "Học hết 9 khóa mà không cần nâng cấp.", correct: false, explain: "Claude Code không có trong gói Free, nên từ khóa 4, với tài khoản cá nhân, bạn cần gói Pro trở lên." }
- id: q3
  prompt: "Khung 4D (Delegation, Description, Discernment, Diligence; tức giao việc, mô tả, thẩm định, chịu trách nhiệm) do ai phát triển?"
  options:
    - { text: "Rick Dakan và Joseph Feller; Anthropic hợp tác để dạy khung này trên Anthropic Academy.", correct: true, explain: "Hai tác giả là giáo sư ở Ringling College of Art and Design và University College Cork. Tài liệu và video của khóa AI Fluency theo giấy phép CC BY-NC-SA 4.0." }
    - { text: "Do khóa học này tự nghĩ ra.", correct: false, explain: "Khóa này chỉ dùng lại khung với thuật ngữ tiếng Việt và ví dụ riêng, và ghi nguồn gốc." }
    - { text: "Anthropic tự phát triển một mình, không có tác giả bên ngoài.", correct: false, explain: "Khung do hai giáo sư phát triển, Anthropic là bên hợp tác để xây khóa học." }
- id: q4
  prompt: "Ở khóa 2 này, bạn làm gì với Pocket Ledger?"
  options:
    - { text: "Viết bản brief mô tả app và nhờ Claude phản biện; việc dựng app bằng Claude Code là của khóa 4.", correct: true, explain: "Khóa 2 chỉ dừng ở phần mô tả, chưa viết code." }
    - { text: "Dựng app hoàn chỉnh ngay bằng code do Claude viết.", correct: false, explain: "Việc dựng app bắt đầu ở khóa 4 với Claude Code." }
    - { text: "Chỉ đọc lý thuyết, không làm gì cụ thể với app.", correct: false, explain: "Bạn có sản phẩm cụ thể ở cuối khóa: brief Pocket Ledger đã qua phản biện." }
:::
<!-- /BLOCK -->
