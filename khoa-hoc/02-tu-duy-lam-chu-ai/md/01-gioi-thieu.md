# Giới thiệu khóa học: Tư duy làm chủ AI khi xây sản phẩm

## Học xong bài này bạn làm được gì

Sau bài mở đầu này, bạn sẽ nắm được ba điều rõ ràng:

- Bạn giải thích được "người xây sản phẩm với AI" là ai, và khóa học này dạy gì cũng như cố ý không dạy gì.
- Bạn biết mình sẽ mang theo thứ gì khi rời khóa: một bản **brief** (bản mô tả sản phẩm) hoàn chỉnh cho **Pocket Ledger** — ứng dụng quản lý chi tiêu cá nhân bằng VND mà bạn sẽ tự tay dựng ở khóa 4.
- Bạn tự làm được lượt "thử ngay" đầu tiên: nói ý tưởng ứng dụng với Claude và để Claude hỏi ngược lại bạn.

Mình nói trước ngay từ đầu để bạn yên tâm: trong suốt khóa 2 này, bạn và mình chưa viết một dòng code nào cả.

## "Người xây sản phẩm với AI" là ai

Trong khóa này, mình dùng từ **người xây sản phẩm** (builder) để chỉ bất kỳ ai đưa được một thứ chạy được đến tay người dùng — từ người làm sản phẩm, thiết kế, kỹ sư cho tới dân văn phòng tự làm công cụ phục vụ công việc của mình. Điểm chung là bạn không cần biết lập trình từ trước mới bắt đầu được.

Viết ra phần chạy được thật ra chỉ là một phần của công việc. Bạn vẫn phải chọn đúng vấn đề đáng giải, tự quyết hàng trăm chi tiết nhỏ, đưa sản phẩm ra cho người dùng thật và học từ phản hồi của họ.

Vì AI có thể viết ra phần sản phẩm rất nhanh, phần khó nhất của công việc dịch chuyển sang hai chỗ: **biết rõ mình cần gì**, và **biết kiểm tra xem kết quả AI làm ra có ổn không**. Trong báo cáo *The AI Fluency Index* (phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai trong một tuần), Anthropic quan sát thấy ở nhóm cuộc trò chuyện có tạo ra "artifact" như code, tài liệu hay công cụ (chiếm 12,3%), người dùng chỉ dẫn nhiều hơn — như làm rõ mục tiêu, nêu định dạng hay đưa ví dụ — nhưng lại đánh giá kết quả ít hơn, chẳng hạn ít nhận ra chỗ thiếu ngữ cảnh, ít kiểm chứng sự kiện hay chất vấn lập luận hơn. Lưu ý đây là tương quan quan sát được trong một tuần trên một nhóm người dùng, chưa phải kết luận nhân quả, nhưng nó gợi ý một cái bẫy dễ gặp khi AI làm giúp phần tạo sản phẩm.

> [!NOTE]
> **Một quan sát từ dữ liệu của Anthropic**
>
> Anthropic phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai trong một tuần (20 đến 26/1/2026). Trong những cuộc trò chuyện tạo ra sản phẩm cụ thể như code, tài liệu hay công cụ, người dùng chỉ dẫn nhiều hơn nhưng lại ít kiểm tra lại hơn: ít nhận ra Claude thiếu ngữ cảnh hơn (giảm 5,2 điểm phần trăm), ít kiểm chứng sự kiện hơn (giảm 3,7 điểm), ít chất vấn lập luận hơn (giảm 3,1 điểm). Các tác giả lưu ý mẫu nghiêng về người dùng sớm, chỉ trong một tuần, chỉ trên Claude.ai, và đây là tương quan chứ không phải nhân quả.

Khóa này luyện đúng hai kỹ năng đó cho bạn. Thay vì học thuộc các mẹo viết prompt, bạn sẽ làm việc qua một khung tư duy gồm 4 năng lực liên kết với nhau gọi là **4D**: *Delegation* (giao việc), *Description* (mô tả), *Discernment* (thẩm định) và *Diligence* (chịu trách nhiệm). Khung này hướng tới khả năng làm việc với AI một cách hiệu quả, hiệu suất, có đạo đức và an toàn.

## Khóa này hứa gì và dựa trên đâu

Nếu đi hết khóa học này, bạn sẽ rời đi với ba thứ cụ thể:

1. Khung tư duy **4D** bằng tiếng Việt để áp dụng vào việc xây sản phẩm.
2. Thói quen quyết định rõ ràng phần nào nên giao cho AI, phần nào bạn phải tự giữ.
3. Bản **brief** của **Pocket Ledger** đã qua vòng phản biện với Claude và được chính bạn chỉnh sửa lại.

Ngược lại, khóa này không hứa những thứ sau:

- Không dạy mẹo prompt gắn với một model cụ thể, vì mẹo thường đổi theo từng phiên bản mới.
- Không dạy lập trình.
- Không lặp lại phần cơ chế hoạt động của AI đã nói ở khóa 1, chỉ nhắc lại ngắn gọn khi thật sự cần.

Về nguồn gốc, khung **4D** nằm trong **AI Fluency Framework** do **Rick Dakan** (Ringling College of Art and Design) và **Joseph Feller** (University College Cork) phát triển từ năm 2023 đến 2024. Anthropic sau đó hợp tác với hai tác giả để xây dựng các khóa học trên Anthropic Academy, trong đó có *AI Fluency: Framework & Foundations* và *AI Fluency for builders* (phối hợp cùng tổ chức phi lợi nhuận CodePath; các ví dụ dùng Claude.ai nhưng bạn có thể áp dụng với bất kỳ trợ lý AI nào). Khóa tiếng Việt bạn đang đọc là bản tự soạn dựa trên cùng khung 4D đó, không phải bản dịch chính thức từ Anthropic.

> [!NOTE]
> **Ghi nguồn**
>
> Khung 4D (Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm)) nằm trong "AI Fluency Framework" do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển; Anthropic hợp tác với hai tác giả để dạy khung này trên Anthropic Academy, và có khóa riêng cho người xây sản phẩm là "AI Fluency for builders" (làm cùng CodePath). Tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0. Khóa này là bản tự soạn bằng tiếng Việt dựa trên cùng khung 4D; thuật ngữ tiếng Việt, ví dụ và bài tập là của khóa này. Bạn nên đọc bản gốc tại academy.claude.com.

Nếu muốn đọc bản gốc bằng tiếng Anh, bạn có thể xem trực tiếp tại:

- Trang tổng quan khung 4D: `https://aifluencyframework.org/`
- Khóa nền tảng của Anthropic Academy: `https://academy.claude.com/courses/ai-fluency-framework-foundations`
- Khóa dành cho builder của Anthropic Academy: `https://academy.claude.com/courses/ai-fluency-for-builders`

## Khóa này nằm đâu trong lộ trình 9 khóa, và bạn cần chuẩn bị gì

Khóa học này là **khóa 2** (*Tư duy làm chủ AI khi xây sản phẩm*) trong lộ trình gồm 9 khóa. Hiện tại khóa 1 (*Bản chất và giới hạn của AI*) và khóa 3 (*Hệ sinh thái Claude và chọn model*) đã phát hành, còn từ khóa 4 trở đi đang ở trạng thái "sắp ra mắt".

| Khóa | Tên | Trạng thái | Liên quan tới Pocket Ledger |
| --- | --- | --- | --- |
| 1 | Bản chất và giới hạn của AI | Đã có | Nền để hiểu Claude mạnh và yếu ở đâu |
| 2 | Tư duy làm chủ AI khi xây sản phẩm (khóa này) | Đang học | Viết brief cho Pocket Ledger, chưa code |
| 3 | Hệ sinh thái Claude và chọn model | Đã có | Chưa có |
| 4 | Claude Code nhập môn | Sắp ra mắt | Dựng Pocket Ledger (cần gói Pro trở lên) |
| 5 | Claude Code thực chiến | Sắp ra mắt | Chưa có |
| 6 | MCP | Sắp ra mắt | Chưa có |
| 7 | Agent Skills | Sắp ra mắt | Chưa có |
| 8 | Xây ứng dụng với Claude API | Sắp ra mắt | Mở rộng Pocket Ledger |
| 9 | Triển khai Claude trong doanh nghiệp | Sắp ra mắt | Chưa có |

Trong lộ trình đó, **Pocket Ledger** là ứng dụng thực hành đi xuyên suốt nhiều khóa: ở khóa 2 này bạn chỉ viết bản brief; sang khóa 4 (*Claude Code nhập môn*) bạn mới bắt đầu dựng ứng dụng, rồi tiếp tục mở rộng dần cho tới khóa 8 (*Xây ứng dụng với Claude API*).

Để học từ khóa 1 đến khóa 3, bạn chỉ cần chuẩn bị rất nhẹ:

- Một tài khoản trên **claude.ai**. Gói **Free** là đủ.
- Không cần API key.
- Chưa cần cài thêm phần mềm nào lên máy.

> [!TIP]
> **Chỉ cần claude.ai, gói Free là đủ**
>
> Từ khóa 1 đến khóa 3 bạn chỉ cần tài khoản claude.ai thông thường. Ở thời điểm soạn bài (13/12/2026), trang giá của Anthropic ghi gói Free có model Sonnet và Haiku, Artifacts, Projects (tối đa 5) và tìm kiếm web, với giới hạn sử dụng theo mỗi 5 giờ và theo tuần. Claude Code không có trong gói Free; từ khóa 4, với tài khoản cá nhân, bạn cần gói Pro trở lên (Claude Code cũng dùng được với tài khoản Team, Enterprise hoặc Console/API). Bạn không cần API key để học khóa 1 đến 3. Tên gói và tính năng có thể thay đổi, nên hãy xem trang giá hiện hành của Anthropic.

Sau này, khi bước sang khóa 4 để dùng **Claude Code**, gói Free sẽ không hỗ trợ nữa. Với tài khoản cá nhân, bạn cần từ gói trả phí **Pro** trở lên (Pro, Max hoặc Ultra); ngoài ra Claude Code cũng dùng được với tài khoản **Team**, **Enterprise** hoặc **Console/API** (tài khoản Console tính phí theo mức dùng API, không cần gói Pro). Mình không ghi mức giá cụ thể ở đây vì giá có thể thay đổi, và lưu ý thêm là tên gói cùng danh sách tính năng của Anthropic cũng có thể thay đổi theo thời gian.

## Thử ngay: để Claude hỏi ngược lại về ý tưởng của bạn

Mục tiêu của bài thử nhỏ này rất đơn giản: giúp bạn tự thấy một ý tưởng dài một câu là chưa đủ để bắt tay làm bất cứ thứ gì, và quan sát xem Claude thường hỏi ngược lại những gì. Đây chính là hạt giống cho bài học về **Description** (mô tả) ở các bài sau.

Bạn mở `claude.ai`, tạo một cuộc trò chuyện mới và dán nguyên văn đoạn prompt dưới đây vào:

Dán nguyên văn vào một cuộc trò chuyện mới trên claude.ai (bạn có thể sửa "web app ghi lại chi tiêu" thành ý tưởng của riêng bạn nếu muốn):

```text
Mình muốn làm một web app ghi lại chi tiêu cá nhân bằng VND. Hãy hỏi mình tối đa 5 câu để hiểu ý tưởng trước khi mình bắt đầu. Chỉ hỏi, chưa đưa giải pháp.
```

Sau khi xem câu trả lời của Claude trên máy bạn, hãy đối chiếu thử với một lần chạy thật dưới đây:

Một lần chạy thật (Claude Sonnet 5.5, 13/12/2026, chạy qua dòng lệnh chứ không phải giao diện claude.ai nên văn phong có thể khác khi bạn thử). Câu hỏi của bạn có thể khác, vì mỗi lần Claude hỏi một kiểu:

```text
Mình có 5 câu hỏi để hiểu rõ ý tưởng của bạn:

1. **Ai sẽ dùng và dùng ở đâu?** Chỉ mình bạn hay cả gia đình/nhóm? Chủ yếu dùng trên điện thoại hay máy tính, và có cần đăng nhập/tài khoản không?

2. **Bạn muốn ghi lại những gì cho mỗi khoản chi?** Ví dụ: số tiền, danh mục (ăn uống, đi lại…), ghi chú, ngày giờ, phương thức thanh toán (tiền mặt, thẻ, ví điện tử), hoặc ảnh hóa đơn. Có cần ghi cả khoản thu không?

3. **Bạn muốn xem lại dữ liệu như thế nào?** Chỉ danh sách đơn giản, hay cần tổng kết theo tuần/tháng, biểu đồ theo danh mục, ngân sách giới hạn và cảnh báo khi vượt mức?

4. **Dữ liệu lưu ở đâu và cần đồng bộ không?** Chỉ lưu trên trình duyệt/thiết bị của bạn, hay cần lưu trên máy chủ để dùng được trên nhiều thiết bị? Có cần xuất ra Excel/CSV không?

5. **Bạn đã có ưu tiên về công nghệ hoặc mức độ phức tạp nào chưa?** Ví dụ: ngôn ngữ/framework bạn quen dùng (React, Vue, Next.js…), hay muốn bản đơn giản, nhanh làm trước (MVP) rồi mở rộng sau?
```

Mình đã chạy thử đúng prompt này 3 lần độc lập. Ở cả 3 lần, Claude đều hỏi đúng 5 câu và đều chạm vào 4 nhóm vấn đề dưới đây, dù câu chữ và thứ tự hỏi có khác nhau giữa các lần (chi tiết trong mỗi nhóm thì không lần nào giống hệt):

- **Người dùng và phạm vi:** chỉ mình bạn dùng hay cả gia đình/nhóm, dùng trên điện thoại hay máy tính, có cần tài khoản đăng nhập không.
- **Tính năng cốt lõi:** ngoài ghi khoản chi, có cần ghi cả khoản thu, đặt ngân sách, xem biểu đồ hay xuất file không (có lần hỏi thêm đâu là thứ bắt buộc có ở bản đầu tiên).
- **Nơi lưu dữ liệu và đồng bộ:** lưu cục bộ ngay trên trình duyệt/máy hay lưu trên máy chủ để dùng nhiều thiết bị, có lần còn hỏi có cần dùng lúc mất mạng không.
- **Công nghệ hoặc kinh nghiệm của bạn:** bạn có ưu tiên công nghệ nào không, hay muốn một bản đơn giản làm trước rồi mở rộng sau.

Bây giờ tới phần của bạn: từ 5 câu Claude vừa hỏi lại bạn trên `claude.ai`, hãy chọn **2 câu** và tự trả lời bằng chính lời của bạn, rồi lưu lại để dùng cho bài sau. Bạn không cần trả lời hết cả 5 câu, cũng không cần trả lời "đúng" về mặt kỹ thuật — nếu có chỗ nào chưa hình dung ra, bạn cứ ghi **"chưa biết"**, đó cũng là một câu trả lời rất có ích.

## Kiểm tra nhanh

1. Trong khóa này, "người xây sản phẩm với AI" (builder) mô tả đúng nhất ai?
   - Bất kỳ ai đưa một thứ chạy được đến tay người dùng, kể cả người chưa biết lập trình, miễn là họ chịu trách nhiệm cả chuyện cần gì lẫn chuyện kết quả có ổn không.
   - Chỉ kỹ sư phần mềm có kinh nghiệm viết code.
   - Người giỏi viết prompt nhất, vì phần còn lại AI làm hết.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Bất kỳ ai đưa một thứ chạy được đến tay người dùng, kể cả người chưa biết lập trình, miễn là họ chịu trách nhiệm cả chuyện cần gì lẫn chuyện kết quả có ổn không.

   - Bất kỳ ai đưa một thứ chạy được đến tay người dùng, kể cả người chưa biết lập trình, miễn là họ chịu trách nhiệm cả chuyện cần gì lẫn chuyện kết quả có ổn không.
     - **Đúng.** Khóa này nhìn builder qua việc họ làm (xác định cần gì, kiểm kết quả, đưa ra người dùng), không qua chức danh hay việc đã biết code.
   - Chỉ kỹ sư phần mềm có kinh nghiệm viết code.
     - **Sai.** Khóa này không đòi hỏi biết lập trình, và chưa viết code nào. Code sẽ đến ở khóa 4.
   - Người giỏi viết prompt nhất, vì phần còn lại AI làm hết.
     - **Sai.** Khóa này nhấn mạnh phần ngoài prompt: biết mình cần gì và kiểm được kết quả. Mẹo prompt đổi theo phiên bản model.

   </details>

2. Bạn mới có tài khoản claude.ai gói Free. Bạn làm được gì trong lộ trình?
   - Học khóa 1 đến khóa 3 (khóa này nằm trong đó); từ khóa 4 (Claude Code) mới cần gói Pro trở lên.
   - Chưa học được gì, vì khóa nào cũng cần gói trả phí.
   - Học hết 9 khóa mà không cần nâng cấp.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Học khóa 1 đến khóa 3 (khóa này nằm trong đó); từ khóa 4 (Claude Code) mới cần gói Pro trở lên.

   - Học khóa 1 đến khóa 3 (khóa này nằm trong đó); từ khóa 4 (Claude Code) mới cần gói Pro trở lên.
     - **Đúng.** Theo thiết kế của lộ trình. Tính năng cụ thể có thể khác theo gói, và bạn không cần API key.
   - Chưa học được gì, vì khóa nào cũng cần gói trả phí.
     - **Sai.** Khóa 1 đến 3 chỉ cần tài khoản claude.ai, gói Free đủ dùng.
   - Học hết 9 khóa mà không cần nâng cấp.
     - **Sai.** Claude Code không có trong gói Free, nên từ khóa 4, với tài khoản cá nhân, bạn cần gói Pro trở lên.

   </details>

3. Khung 4D (Delegation, Description, Discernment, Diligence; tức giao việc, mô tả, thẩm định, chịu trách nhiệm) do ai phát triển?
   - Rick Dakan và Joseph Feller; Anthropic hợp tác để dạy khung này trên Anthropic Academy.
   - Do khóa học này tự nghĩ ra.
   - Anthropic tự phát triển một mình, không có tác giả bên ngoài.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Rick Dakan và Joseph Feller; Anthropic hợp tác để dạy khung này trên Anthropic Academy.

   - Rick Dakan và Joseph Feller; Anthropic hợp tác để dạy khung này trên Anthropic Academy.
     - **Đúng.** Hai tác giả là giáo sư ở Ringling College of Art and Design và University College Cork. Tài liệu và video của khóa AI Fluency theo giấy phép CC BY-NC-SA 4.0.
   - Do khóa học này tự nghĩ ra.
     - **Sai.** Khóa này chỉ dùng lại khung với thuật ngữ tiếng Việt và ví dụ riêng, và ghi nguồn gốc.
   - Anthropic tự phát triển một mình, không có tác giả bên ngoài.
     - **Sai.** Khung do hai giáo sư phát triển, Anthropic là bên hợp tác để xây khóa học.

   </details>

4. Ở khóa 2 này, bạn làm gì với Pocket Ledger?
   - Viết bản brief mô tả app và nhờ Claude phản biện; việc dựng app bằng Claude Code là của khóa 4.
   - Dựng app hoàn chỉnh ngay bằng code do Claude viết.
   - Chỉ đọc lý thuyết, không làm gì cụ thể với app.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Viết bản brief mô tả app và nhờ Claude phản biện; việc dựng app bằng Claude Code là của khóa 4.

   - Viết bản brief mô tả app và nhờ Claude phản biện; việc dựng app bằng Claude Code là của khóa 4.
     - **Đúng.** Khóa 2 chỉ dừng ở phần mô tả, chưa viết code.
   - Dựng app hoàn chỉnh ngay bằng code do Claude viết.
     - **Sai.** Việc dựng app bắt đầu ở khóa 4 với Claude Code.
   - Chỉ đọc lý thuyết, không làm gì cụ thể với app.
     - **Sai.** Bạn có sản phẩm cụ thể ở cuối khóa: brief Pocket Ledger đã qua phản biện.

   </details>
