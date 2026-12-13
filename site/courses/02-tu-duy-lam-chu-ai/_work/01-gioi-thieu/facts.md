# facts.md — 01-gioi-thieu

Ngày tra: 2026-12-13. Ví dụ "Claude trả lời" duy nhất trong bài (F6) là output chạy thật. Ý tưởng app (Pocket Ledger) là sản phẩm xuyên suốt do lộ trình đặt ra, không phải công ty hay người có thật.

[F1] Khung AI Fluency (4D: Delegation, Description, Discernment, Diligence) do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển năm 2023 đến 2024; Anthropic hợp tác với hai tác giả để làm khóa học. Tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0 (bản quyền 2025 Dakan, Feller và Anthropic); không nên nói chung rằng mọi tài liệu của khung đều theo giấy phép này, vì bản tóm tắt Practical Summary đăng ở Ringling ghi CC BY-NC-ND 4.0.
Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations ; https://aifluencyframework.org/ ; https://ringling.libguides.com/ai/framework (Framework for AI Fluency, Practical Summary Document, v1.1). Tra 2026-12-13.

[F2] Theo aifluencyframework.org, AI Fluency là khả năng làm việc với AI "một cách hiệu quả, hiệu suất, có đạo đức và an toàn" (effectively, efficiently, ethically, safely). Đã đối chiếu: các trang của Anthropic Academy ghi bốn năng lực 4D "liên kết với nhau".
Nguồn: https://aifluencyframework.org/ . Tra 2026-12-13.

[F3] Anthropic Academy có khóa "AI Fluency for builders": dành cho builder (người làm sản phẩm, kỹ sư, maker), làm cùng CodePath (tổ chức phi lợi nhuận), khuyến nghị học "AI Fluency: Framework & Foundations" trước; ví dụ dùng Claude.ai nhưng trợ lý AI nào cũng làm theo được. Thời lượng ghi khác nhau giữa hai nguồn (khoảng 3 giờ trên academy.claude.com, khoảng 5 giờ trên Coursera), nên bài không nêu thời lượng.
Nguồn: https://academy.claude.com/courses/ai-fluency-for-builders ; https://www.coursera.org/learn/ai-fluency-for-builders . Tra 2026-12-13.
Trang khóa không nêu mức độ (level), nên bài không gọi khóa này là "nhập môn".
Ghi chú: định nghĩa "builder" trong bài là cách diễn đạt của khóa này, rút từ mô tả đối tượng của khóa trên; "dân văn phòng tự làm công cụ" là phần mở rộng của khóa này, không phải lời của Anthropic.

[F4] Gói và tính năng (trang giá của Anthropic, tra 2026-12-13): gói Free có model Sonnet và Haiku (không có Opus và Fable), Artifacts, Projects tối đa 5, tìm kiếm web, giới hạn sử dụng theo mỗi 5 giờ và theo tuần. Claude Code không có ở gói Free (bảng so sánh ghi "No"). Theo code.claude.com/docs/en/setup (tra 2026-12-13), Claude Code cần tài khoản Pro, Max, Ultra, Team, Enterprise hoặc Console (hoặc qua Bedrock, Vertex, Foundry): với cá nhân là từ gói Pro; Team, Enterprise và Console/API cũng dùng được (Console tính phí theo API, không cần gói Pro). Bài hỗ trợ "Use Claude Code with your Pro or Max plan" ghi Claude Code dành cho người dùng cá nhân có gói Pro, Max hoặc Ultra; không nhắc gói Free. Bài không nêu giá vì giá hay đổi.
Nguồn: https://claude.com/pricing ; https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-or-max-plan . Tra 2026-12-13.
Ghi chú cho người viết: nhắc "tên gói và tính năng có thể đổi".

[F5] Anthropic Education Report "The AI Fluency Index" (công bố 23/2/2026): 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai, một tuần (20 đến 26/1/2026). Cuộc trò chuyện có tạo ra "artifact" (code, tài liệu, công cụ) chiếm 12,3% (n=1.209); ở nhóm này người dùng chỉ dẫn nhiều hơn (làm rõ mục tiêu +14,7 điểm phần trăm, nêu định dạng +14,5, đưa ví dụ +13,4) nhưng đánh giá ít hơn (nhận ra thiếu ngữ cảnh −5,2; kiểm chứng sự kiện −3,7; chất vấn lập luận −3,1). Hạn chế do tác giả nêu: mẫu có khả năng nghiêng về người dùng sớm, chỉ một tuần, chỉ Claude.ai; mới quan sát được 11 trên 24 hành vi trong khung; tương quan chứ không phải nhân quả.
Nguồn: https://academy.claude.com/tutorials/the-ai-fluency-index (trang gốc anthropic.com/research/AI-fluency-index chuyển hướng về đây). Tra 2026-12-13.

[F6] Ví dụ chạy thật: Claude Sonnet 5.5 (`claude-sonnet-5-5`), Claude Code 2.1.339, ngày 2026-12-13. Chạy 3 lần, mỗi lần trong một thư mục tạm mới.
Lệnh: `cd "$(mktemp -d)" && claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --strict-mcp-config --system-prompt "Bạn là Claude, một trợ lý AI trò chuyện bằng tiếng Việt." "<prompt>" < /dev/null`
Prompt nguyên văn:
```text
Mình muốn làm một web app ghi lại chi tiêu cá nhân bằng VND. Hãy hỏi mình tối đa 5 câu để hiểu ý tưởng trước khi mình bắt đầu. Chỉ hỏi, chưa đưa giải pháp.
```
Output lần 1 (dùng trong bài), nguyên văn:
```text
Mình có 5 câu hỏi để hiểu rõ ý tưởng của bạn:

1. **Ai sẽ dùng và dùng ở đâu?** Chỉ mình bạn hay cả gia đình/nhóm? Chủ yếu dùng trên điện thoại hay máy tính, và có cần đăng nhập/tài khoản không?

2. **Bạn muốn ghi lại những gì cho mỗi khoản chi?** Ví dụ: số tiền, danh mục (ăn uống, đi lại…), ghi chú, ngày giờ, phương thức thanh toán (tiền mặt, thẻ, ví điện tử), hoặc ảnh hóa đơn. Có cần ghi cả khoản thu không?

3. **Bạn muốn xem lại dữ liệu như thế nào?** Chỉ danh sách đơn giản, hay cần tổng kết theo tuần/tháng, biểu đồ theo danh mục, ngân sách giới hạn và cảnh báo khi vượt mức?

4. **Dữ liệu lưu ở đâu và cần đồng bộ không?** Chỉ lưu trên trình duyệt/thiết bị của bạn, hay cần lưu trên máy chủ để dùng được trên nhiều thiết bị? Có cần xuất ra Excel/CSV không?

5. **Bạn đã có ưu tiên về công nghệ hoặc mức độ phức tạp nào chưa?** Ví dụ: ngôn ngữ/framework bạn quen dùng (React, Vue, Next.js…), hay muốn bản đơn giản, nhanh làm trước (MVP) rồi mở rộng sau?
```
Output lần 2, nguyên văn:
```text
Đây là 5 câu hỏi để mình hiểu rõ ý tưởng của bạn:

1. **Người dùng và phạm vi:** App chỉ dành cho riêng bạn, hay nhiều người (gia đình, bạn bè) cùng dùng với tài khoản đăng nhập riêng?

2. **Tính năng cốt lõi:** Ngoài việc nhập khoản chi (số tiền, danh mục, ngày, ghi chú), bạn có cần thêm thu nhập, ngân sách theo tháng, báo cáo/biểu đồ, hay chi tiêu định kỳ không? Đâu là những thứ bắt buộc có ở bản đầu tiên?

3. **Cách nhập liệu:** Bạn muốn nhập nhanh như thế nào (form đơn giản, gõ câu tự nhiên như "cà phê 45k", chụp hóa đơn, import sao kê ngân hàng/CSV)? Bạn chủ yếu dùng trên điện thoại hay máy tính?

4. **Lưu trữ và đồng bộ:** Dữ liệu nên lưu cục bộ trên trình duyệt (đơn giản, riêng tư) hay lưu trên server/cloud để truy cập từ nhiều thiết bị? Có cần dùng offline không?

5. **Công nghệ và kinh nghiệm:** Bạn có ưu tiên ngôn ngữ/framework nào (React, Vue, Next.js, Python, v.v.) không, và trình độ lập trình của bạn ở mức nào để mình điều chỉnh độ phức tạp cho phù hợp?
```
Output lần 3, nguyên văn:
```text
Mình có 5 câu hỏi để hiểu rõ ý tưởng của bạn:

1. **Người dùng và phạm vi:** App chỉ dành cho riêng bạn, hay nhiều người (ví dụ gia đình, bạn bè) cùng dùng? Có cần đăng nhập và tài khoản riêng không?

2. **Tính năng cốt lõi:** Ngoài ghi khoản chi (số tiền, danh mục, ngày, ghi chú), bạn có muốn ghi cả khoản thu, đặt ngân sách theo tháng, xem biểu đồ/báo cáo, hoặc xuất file Excel/CSV không? Tính năng nào là bắt buộc ở bản đầu tiên?

3. **Cách nhập liệu:** Bạn muốn nhập thủ công nhanh trên điện thoại hay máy tính, hay có nhu cầu khác như nhập bằng câu tự nhiên ("cà phê 45k"), quét hóa đơn, hoặc đồng bộ với ngân hàng/ví điện tử?

4. **Lưu trữ dữ liệu và thiết bị:** Bạn muốn dữ liệu lưu trên máy (offline, không cần server) hay lưu trên cloud để dùng nhiều thiết bị? Bạn có cần app hoạt động khi mất mạng không?

5. **Công nghệ và kinh nghiệm:** Bạn có ưu tiên ngôn ngữ/framework nào (React, Vue, Next.js, Python...) không, và mức kinh nghiệm lập trình của bạn đang ở đâu? Bạn dự định triển khai (deploy) ở đâu, hay chỉ chạy trên máy cá nhân?
```
Quan sát (3 lần chạy): cả ba lần đều hỏi đúng 5 câu và đều chạm bốn nhóm: người dùng/phạm vi (một mình hay nhiều người, có đăng nhập không), tính năng cốt lõi (khoản thu, ngân sách, biểu đồ, xuất file; lần 2 và 3 hỏi bản đầu cần gì bắt buộc), nơi lưu dữ liệu/đồng bộ, và công nghệ hoặc kinh nghiệm lập trình của bạn. Câu chữ và thứ tự khác nhau giữa các lần. Môi trường là `claude -p` chứ không phải giao diện claude.ai.

[F7] Dữ kiện nội bộ của lộ trình (từ brief): 9 khóa theo thứ tự: 1 Bản chất và giới hạn của AI; 2 Tư duy làm chủ AI khi xây sản phẩm; 3 Hệ sinh thái Claude và chọn model; 4 Claude Code nhập môn; 5 Claude Code thực chiến; 6 MCP; 7 Agent Skills; 8 Xây ứng dụng với Claude API; 9 Triển khai Claude trong doanh nghiệp. Khóa 1 đã phát hành; các khóa còn lại ghi "sắp ra mắt". Web app thực hành là `pocket-ledger` (quản lý chi tiêu cá nhân bằng VND), người học dựng ở khóa 4 và mở rộng tới khóa 8. Khóa 2 chỉ viết brief, chưa code.
Nguồn: BRIEF.md của dự án. Không phải dữ kiện bên ngoài.

## Dữ kiện đã bỏ
- Mọi nhận định chung kiểu "AI đang thay đổi gần như mọi công đoạn xây sản phẩm" trong bài cũ: không có nguồn nên bỏ.
- Số "khoảng 45 phút" cho cả khóa ở bản cũ: sai, bỏ.
- Thời lượng khóa gốc của Anthropic: hai nguồn ghi khác nhau (3 giờ / 5 giờ), bỏ.
