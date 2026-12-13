## Học xong bài này bạn làm được gì

Sau bài mở đầu này, bạn sẽ nắm được ba điều rõ ràng:

- Bạn giải thích được "người xây sản phẩm với AI" là ai, và khóa học này dạy gì cũng như cố ý không dạy gì.
- Bạn biết mình sẽ mang theo thứ gì khi rời khóa: một bản **brief** (bản mô tả sản phẩm) hoàn chỉnh cho **Pocket Ledger** — ứng dụng quản lý chi tiêu cá nhân bằng VND mà bạn sẽ tự tay dựng ở khóa 4.
- Bạn tự làm được lượt "thử ngay" đầu tiên: nói ý tưởng ứng dụng với Claude và để Claude hỏi ngược lại bạn.

Mình nói trước ngay từ đầu để bạn yên tâm: trong suốt khóa 2 này, chúng ta chưa viết một dòng code nào cả.

## "Người xây sản phẩm với AI" là ai

Trong khóa này, mình dùng từ **người xây sản phẩm** (builder) để chỉ bất kỳ ai đưa được một thứ chạy được đến tay người dùng — từ người làm sản phẩm, thiết kế, kỹ sư cho tới dân văn phòng tự làm công cụ phục vụ công việc của mình. Điểm chung là bạn không cần biết lập trình từ trước mới bắt đầu được.

Viết ra phần chạy được thật ra chỉ là một phần của công việc. Bạn vẫn phải chọn đúng vấn đề đáng giải, tự quyết hàng trăm chi tiết nhỏ, đưa sản phẩm ra cho người dùng thật và học từ phản hồi của họ.

Vì AI có thể viết ra phần sản phẩm rất nhanh, phần khó nhất của công việc dịch chuyển sang hai chỗ: **biết rõ mình cần gì**, và **biết kiểm tra xem kết quả AI làm ra có ổn không**. Trong báo cáo *The AI Fluency Index* (phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai trong một tuần), Anthropic quan sát thấy ở nhóm cuộc trò chuyện có tạo ra "artifact" như code, tài liệu hay công cụ (chiếm 12,3%), người dùng chỉ dẫn nhiều hơn rõ rệt — như làm rõ mục tiêu, nêu định dạng hay đưa ví dụ — nhưng lại đánh giá kết quả ít hơn, chẳng hạn ít nhận ra chỗ thiếu ngữ cảnh, ít kiểm chứng sự kiện hay chất vấn lập luận hơn. Lưu ý đây là tương quan quan sát được trong một tuần trên một nhóm người dùng, chưa phải kết luận nhân quả, nhưng nó cho thấy rất rõ cái bẫy dễ gặp khi AI làm giúp phần tạo sản phẩm.

{{BLOCK:note-index-artifact}}

Khóa này luyện đúng hai kỹ năng đó cho bạn. Thay vì học thuộc các mẹo viết prompt, bạn sẽ làm việc qua một khung tư duy gồm 4 năng lực liên kết với nhau gọi là **4D** (*Delegation, Description, Discernment, Diligence*), hướng tới khả năng làm việc với AI một cách hiệu quả, hiệu suất, có đạo đức và an toàn.

## Khóa này hứa gì và dựa trên đâu

Nếu đi hết khóa học này, bạn sẽ rời đi với ba thứ cụ thể:

1. Khung tư duy **4D** bằng tiếng Việt để áp dụng vào việc xây sản phẩm.
2. Thói quen quyết định rõ ràng phần nào nên giao cho AI, phần nào bạn phải tự giữ.
3. Bản **brief** của **Pocket Ledger** đã qua vòng phản biện với Claude và được chính bạn chỉnh sửa lại.

Ngược lại, khóa này không hứa những thứ sau:

- Không dạy mẹo prompt gắn với một model cụ thể, vì mẹo thường đổi theo từng phiên bản mới.
- Không dạy lập trình.
- Không lặp lại phần cơ chế hoạt động của AI đã nói ở khóa 1, chỉ nhắc lại ngắn gọn khi thật sự cần.

Về nguồn gốc, khung **4D** nằm trong **AI Fluency Framework** do **Rick Dakan** (Ringling College of Art and Design) và **Joseph Feller** (University College Cork) phát triển từ năm 2023 đến 2024. Anthropic sau đó hợp tác với hai tác giả để xây dựng các khóa học trên Anthropic Academy, trong đó có *AI Fluency: Framework & Foundations* và *AI Fluency for builders* (phối hợp cùng tổ chức phi lợi nhuận CodePath; các ví dụ dùng Claude.ai nhưng bạn có thể áp dụng với trợ lý AI nào cũng được). Khóa tiếng Việt bạn đang đọc là bản tự soạn dựa trên cùng khung 4D đó, không phải bản dịch chính thức từ Anthropic.

{{BLOCK:note-nguon-4d}}

Nếu muốn đọc bản gốc bằng tiếng Anh, bạn có thể xem trực tiếp tại:

- Trang tổng quan khung 4D: `https://aifluencyframework.org/`
- Khóa nền tảng của Anthropic Academy: `https://academy.claude.com/courses/ai-fluency-framework-foundations`
- Khóa dành cho builder của Anthropic Academy: `https://academy.claude.com/courses/ai-fluency-for-builders`

## Khóa này nằm đâu trong lộ trình 9 khóa, và bạn cần chuẩn bị gì

Khóa học này là **khóa 2** (*Tư duy làm chủ AI khi xây sản phẩm*) trong lộ trình gồm 9 khóa. Hiện tại khóa 1 (*Bản chất và giới hạn của AI*) đã phát hành, còn từ khóa 3 trở đi đang ở trạng thái "sắp ra mắt".

{{BLOCK:table-lo-trinh}}

Trong lộ trình đó, **Pocket Ledger** là ứng dụng thực hành đi xuyên suốt nhiều khóa: ở khóa 2 này bạn chỉ viết bản brief; sang khóa 4 (*Claude Code nhập môn*) bạn mới bắt đầu dựng ứng dụng, rồi tiếp tục mở rộng dần cho tới khóa 8 (*Xây ứng dụng với Claude API*).

Để học từ khóa 1 đến khóa 3, bạn chỉ cần chuẩn bị rất nhẹ:

- Một tài khoản trên **claude.ai**. Gói **Free** là đủ (gói này có model Sonnet và Haiku, dùng được Artifacts, tối đa 5 Projects và tìm kiếm web, với giới hạn sử dụng theo mỗi 5 giờ và theo tuần; không có Opus và Fable).
- Không cần API key.
- Chưa cần cài thêm phần mềm nào lên máy.

{{BLOCK:tip-tai-khoan}}

Sau này, khi bước sang khóa 4 để dùng **Claude Code**, gói Free sẽ không hỗ trợ nữa. Với tài khoản cá nhân, bạn cần từ gói trả phí **Pro** trở lên (Pro, Max hoặc Ultra); ngoài ra Claude Code cũng dùng được với tài khoản **Team**, **Enterprise** hoặc **Console/API** (tài khoản Console tính phí theo mức dùng API, không cần gói Pro). Mình không ghi mức giá cụ thể ở đây vì giá có thể thay đổi, và lưu ý thêm là tên gói cùng danh sách tính năng của Anthropic cũng có thể thay đổi theo thời gian.

## Thử ngay: để Claude hỏi ngược lại về ý tưởng của bạn

Mục tiêu của bài thử nhỏ này rất đơn giản: giúp bạn tự thấy một ý tưởng dài một câu là chưa đủ để bắt tay làm bất cứ thứ gì, và quan sát xem Claude thường hỏi ngược lại những gì. Đây chính là hạt giống cho bài học về **Description** (mô tả) ngay phía trước.

Bạn mở `claude.ai`, tạo một cuộc trò chuyện mới và dán nguyên văn đoạn prompt dưới đây vào:

{{BLOCK:try-y-tuong}}

Sau khi xem câu trả lời của mình trên máy bạn, hãy đối chiếu thử với một lần chạy thật dưới đây (kết quả nguyên văn khi mình chạy thử trên Claude Sonnet 5.5 qua công cụ dòng lệnh của Claude, không phải trên giao diện web `claude.ai`):

{{BLOCK:run-y-tuong}}

Mình đã chạy thử đúng prompt này 3 lần độc lập. Ở cả 3 lần, Claude đều hỏi đúng 5 câu và đều chạm vào 4 nhóm vấn đề giống nhau, dù câu chữ và thứ tự hỏi có khác nhau giữa các lần:

- **Người dùng và phạm vi:** chỉ mình bạn dùng hay cả gia đình/nhóm, dùng trên điện thoại hay máy tính, có cần tài khoản đăng nhập không.
- **Tính năng cốt lõi:** ngoài ghi khoản chi, có cần ghi cả khoản thu, đặt ngân sách, xem biểu đồ hay xuất file không — và đâu là thứ bắt buộc có ở bản đầu tiên.
- **Nơi lưu dữ liệu và đồng bộ:** lưu cục bộ ngay trên trình duyệt/máy hay lưu trên máy chủ để dùng nhiều thiết bị, có cần dùng lúc mất mạng không.
- **Công nghệ hoặc kinh nghiệm của bạn:** bạn có ưu tiên công nghệ nào không, hay muốn một bản đơn giản làm trước rồi mở rộng sau.

Bây giờ tới phần của bạn: từ 5 câu Claude vừa hỏi lại bạn trên `claude.ai`, hãy chọn **2 câu** và tự trả lời bằng chính lời của bạn, rồi lưu lại để dùng cho bài sau. Bạn không cần trả lời hết cả 5 câu, cũng không cần trả lời "đúng" về mặt kỹ thuật — nếu có chỗ nào chưa hình dung ra, bạn cứ ghi **"chưa biết"**, đó cũng là một câu trả lời rất có ích.

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
