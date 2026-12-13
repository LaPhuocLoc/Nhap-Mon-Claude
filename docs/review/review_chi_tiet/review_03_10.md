# Báo cáo review khóa 03 và khóa 10 (Làm chủ Claude thực chiến)

Ngày review: 13/12/2026. Người review chỉ đọc, không sửa file nào trong repo.

Phạm vi đã đọc:
- Khóa 03: README + 14/14 file `lessons/*.md` (đọc hết), mở đối chiếu `.html` của bài 02, 03, 06, 08, 10, 11, 12, 14.
- Khóa 10: README + 7/7 file `lessons/*.md` (đọc hết), mở đối chiếu `.html` của bài 01, 05, 06, 07.
- Đối chiếu kiến thức bằng tài liệu chính thức (tra ngày 13/12/2026): trang Models overview (platform.claude.com), trang Permission modes của Claude Code, Help Center về Memory và về Usage limits. Khóa 04 trong cùng repo cũng được đọc để kiểm tra mâu thuẫn chéo.
- Phần nào không tra được thì ghi "cần kiểm chứng".

---

## 0. Phát hiện chung cho cả hai khóa (ảnh hưởng nặng nhất)

### 0.1 Widget tương tác đã chết hoàn toàn, và còn không có CSS
Đã xác nhận:
- Không file nào trong 2 khóa có thẻ `<script>` (khóa 03: 0/15 file html kể cả index; khóa 10: 0/8).
- Hai khóa cũng không có CSS cho các class của widget. Thẻ `<style>` chỉ chứa CSS khung trang chung (topbar, content-card...). Không tìm thấy `.flip-card`, `.flip-inner`, `.tab-panel`, `.bucket`, `.mc-opt`, `.cs-choice`, `.cs-sort-row`... Cũng không có `<link>` ngoài.
- Hậu quả: widget không chỉ "không bấm được" mà còn hiện thành các khối chữ thô, không có hình dạng.

Mức ảnh hưởng theo từng loại widget:

| Bài | Widget | Tình trạng khi mở offline |
|---|---|---|
| 03/02 | 5 thẻ lật "Lật thẻ ↻" | Chữ "Lật thẻ ↻" vẫn hiện nhưng không lật được. Mặt trước và mặt sau hiện lẫn nhau thành chữ rời. Nội dung đọc được, nhưng gợi ý thao tác gây hiểu nhầm. |
| 03/03 | Tab Chat/Projects/Artifacts/Research | 4 nút tab không bấm được. Chỉ panel "Projects" hiện trong khung tab. 3 tab còn lại được lặp ở mục "Tất cả các tab tương tác" bên dưới. Nội dung không mất nhưng bị lặp và lộn xộn. |
| 03/05, 03/09 | Tab Skills/Code Execution, Haiku/Sonnet/Opus | Cùng kiểu: nút tab chết, nội dung nằm ở phần "Tất cả các tab". |
| 03/08 | Kéo thả 5 thẻ vào 4 nhóm, nút "Gửi đáp án" | Nút `disabled`. Không làm được. Không có đáp án nào trong md lẫn html. |
| 03/11 | Ghép 6 tình huống với 6 thẻ, rồi Phần 2 nhập văn bản + "Xem đáp án mẫu" | Hai khối feedback bị đóng băng ở trạng thái "Đã bỏ qua". "Hãy hoàn thành Phần 2 bên dưới..." và "Điểm kiểm tra S11 của bạn chưa được tính là hoàn thành trọn vẹn". Ô nhập và nút "Xem đáp án mẫu" không dùng được. Đáp án mẫu không tồn tại trong file. |
| 03/12 | Quiz 5 câu, nút "Nộp bài" | `disabled`. File không chứa dấu hiệu đáp án đúng (không có `data-correct`, không có giải thích). Người học không có cách biết đáp án. |
| 03/14 | Bộ đếm "0 trên 3 điểm kiểm tra đã vượt qua" | Luôn là 0, không bao giờ đổi. |
| 10/01-04 | Mô phỏng quyết định 3 bước, tính điểm "Điểm 0/6" | Bộ đếm "0/6" cố định. Cả 3 phương án A/B/C đều hiện sẵn kèm lời giải thích "đúng/sai" (ví dụ phương án B bài 01: "Đáp ứng trọn vẹn cả bốn tiêu chí thẩm định"). Người học đọc xong là biết đáp án, bài tập mất tác dụng. Điểm số nằm trong `data-points="0/1/2"` nhưng không có cách tính. Điểm từng phương án chỉ còn trong html (B=2, C=1, A=0), md không có. |
| 10/05 | Đúng/Sai 3 nhận định | Các nút bấm chết. Đáp án nằm trong `data-correct` (cả 3 đều "false" tức đều Sai). md không có đáp án, cũng không có giải thích. |
| 10/06 | "Chọn 3 hạng mục có nguy cơ" | Nhãn CAO/THẤP in sẵn trên từng dòng nên lộ đáp án. Không có tương tác. |
| 10/07 | Không có widget. Chỉ có "Hãy thử áp dụng" bằng chữ. | Không bị ảnh hưởng. |

Kết luận: các phần "kiểm tra hiểu biết" của cả hai khóa gần như không dùng được khi offline. Đây là lỗi NGHIÊM TRỌNG số 1 chung.

### 0.2 Dấu vết "biên tập chưa xong" và tham chiếu chéo sai
Hai khóa dịch từ chương trình gốc có nhiều module (có "Lộ trình Associate", M1-M8, "Khóa 3/4/5"). Các tham chiếu sang module gốc không khớp với cấu trúc repo này:
- Khóa 03 nhắc "Module 3" (Đánh giá đầu ra), "Học phần 6" (quy trình đánh giá Skill), "Bài học 6", "Bài 4", "kỳ thi", "chương trình chứng chỉ". Các module này không có trong repo (khóa 06 trong repo là "Nhập môn Claude Code").
- Khóa 10 nhắc "Khóa 3" (cấu hình triển khai đã phê duyệt) và "Khóa 4 và Khóa 5" (CLAUDE.md, skill). Trong repo, Khóa 3 là chính khóa Hệ sinh thái, Khóa 4 là chọn model, Khóa 5 là Claude API. Claude Code nằm ở khóa 06/07 và Skill ở khóa 09.

### 0.3 Hai khóa này mâu thuẫn trực tiếp với khóa 04 về model
- Khóa 04 (bài đã đọc đầu): "Claude có bốn model: Fable, Opus, Sonnet và Haiku" và "khuyên bạn nên bắt đầu với Opus".
- Khóa 03/09: khung 3 bậc Haiku/Sonnet/Opus và "Sonnet là điểm khởi đầu phù hợp nhất".
- Hai lời khuyên đối nghịch nhau trong cùng một bộ tài liệu.

---

# PHẦN A. KHÓA 03 - Hệ sinh thái Claude và nền tảng Model

## A1. Chấm điểm theo mặt (thang 10)

| Mặt | Điểm | Nhận xét ngắn |
|---|---|---|
| Kiến thức | 5,5 | Đa số mô tả tính năng claude.ai khớp tài liệu hiện hành, nhưng phần model đã lỗi thời và một số nội dung thiếu hoặc rò từ bản gốc. |
| Cấu trúc & mạch bài | 6,5 | Khung "4 quyết định" rõ, bài 04 và 07 là tình huống tốt. Nhưng bài 06 và 10 bị vỡ định dạng, bài 11 và 14 lệ thuộc script. |
| Tiếng Việt | 6,5 | Đọc được, không dịch máy tệ, nhưng văn phong hành chính và còn vài câu sai nghĩa. |
| Ảnh & minh họa | 2 | Không có ảnh, không có sơ đồ. Nhiều chỗ rất cần. |
| Hands-on | 3,5 | Bài tập 11 và checkpoint 08 hỏng khi offline. Không có việc nào để làm thật bằng tay. |
| Quiz | 3 | Không có đáp án nào trong file. Câu hỏi tình huống thiết kế tốt hơn mức trung bình nhưng có điểm yếu. |
| Trải nghiệm người học | 4 | Widget chết, text rác ("." trơ trọi, tiêu đề rỗng), ghi chú nội bộ lọt vào nội dung. |

## A2. Dẫn chứng chi tiết

### Kiến thức (đúng/lỗi thời)

Đã kiểm chứng đúng hoặc phù hợp với tài liệu hiện hành:
- Project-scoped Memory, Incognito, import memory từ AI khác là tính năng "thử nghiệm" (03/06). Khớp Help Center: Memory import/export vẫn đánh dấu "experimental".
- Auto-summarize khi gần đầy context trên gói có Code Execution (03/02, 03/10). Khớp Help Center ("Automatic context management applies when code execution is enabled").
- Giới hạn dùng: phiên cuốn chiếu + tuần, kèm hạn mức tuần riêng cho cấp model cao nhất (03/10). Khớp (5-hour session + weekly, có weekly riêng cho Fable).

Lỗi thời hoặc sai (đối chiếu với trang Models overview, tra 13/12/2026):
1. **Khung model.** 03/09 nói "tính đến tháng 6/2026 ... bổ sung phân khúc thứ tư nằm trên Opus (Claude Fable 5, phát hành chính thức ngày 09-06-2026)". Hiện tại lineup là Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 (Fable 5 đã có 5.1 và 5.2 kế tiếp). Bài vẫn dạy "ba bậc" cả ở bài 09, bài 13 ("Haiku... Sonnet... Opus..."), bài 11 (thẻ A-F không có Fable), bài 12. Lời chú "Chương trình chứng chỉ giữ cố định khung ba phân khúc" là ghi chú nội bộ của nhà biên soạn, không phải kiến thức cho người học.
2. **Độ trễ Opus.** Bài 09: "Opus ... đổi lại tốc độ chạy sẽ chậm hơn" trong phần thân; cuối bài lại ghi chú "độ trễ ... Opus hiện tại ở mức trung bình chứ không còn chậm". Hai đoạn mâu thuẫn nhau trong cùng bài. Docs hiện nay: Fable và Opus "Moderate", Sonnet "Fast", Haiku "Fastest".
3. **Mô tả Opus là mạnh nhất** (03/09 tab Opus, "phân khúc có năng lực cao hơn", 13 điểm 3). Hiện Fable mới là bậc trên cùng.
4. **Không có con số context nào.** Bài 10 "Giới hạn context" không nói hiện tại cửa sổ là bao nhiêu (Help Center: gói trả phí tối đa 1M token, một số model 500K hoặc 200K), không giải thích "token", không nói "organizing its thoughts" khi đang tự tóm tắt. Một bài về giới hạn ngữ cảnh mà không nêu độ lớn thì khó giúp người học tự ước lượng.
5. **Memory đã đổi cách hoạt động** (Help Center): Memory giờ lưu theo chủ đề riêng thay vì tóm tắt cuối chat, có tự truy xuất, có "background memory review" gộp trùng và đẩy mục cũ vào History, chủ đề nhạy cảm bị loại mặc định, có thể tắt Memory cho một chat trước khi gửi tin đầu. Bài 06 chỉ dạy rà soát thủ công "tối thiểu mỗi tháng một lần", không nhắc các thay đổi trên. Vì sản phẩm đổi nhanh, cần kiểm chứng lại toàn bộ bài này.
6. **"Memory tách biệt hoàn toàn... Bối cảnh từ khách hàng A sẽ không bao giờ lẫn sang khách hàng B"** (03/06) và đáp án gợi ý của Q5 (03/12). Help Center: trong Project, Claude dùng memory của Project cộng với memory tài khoản không thuộc Project; muốn tách hẳn phải tắt "Use account memory" trên trang Project. Câu "hoàn toàn" và "không bao giờ" là nói quá. Bài cũng không dạy bước tắt này, trong khi chính đó là bước làm Q5 thành đúng.
7. **Gói dịch vụ.** Bài nhắc Free/Pro/Max/Team/Enterprise, không nhắc gói Ultra (đã có trong Help Center). Gói và quyền thay đổi theo thời điểm nên cần kiểm chứng. Câu "tìm kiếm web có mặt trên mọi gói... Tài liệu chính thức không nêu rõ nút bật/tắt này mặc định đang bật hay tắt" (03/03) là ghi chú của người biên soạn lọt vào bài.
8. **Research "có sẵn trên các gói trả phí"** (03/03): cần kiểm chứng. Tôi không tra được trang Research.
9. **Bài 05 thiếu nội dung quan trọng.** Skills chỉ nói "tạo, chỉnh sửa Excel/Word/PPT/PDF" và "Custom Skills trong phần cài đặt". Không có hướng dẫn tạo skill, không nêu định dạng (SKILL.md), không liên kết sang khóa 09 trong repo (khóa 09 chính là phần này).
10. **Lỗi logic nhỏ trong 03/05**: mô hình "Bốn lớp" gồm Projects, Skills, Code Execution, Memory, nhưng đoạn mở đầu nói "ba tính năng": Skills, Code Execution, Memory. Số đếm không khớp (3 so với 4).
11. **Số liệu ví dụ có vẻ bịa tiện lợi.** Bài 04: "40 phút, trong đó 12 phút nạp lại bối cảnh; còn 25 phút" (40 - 12 = 28, nhưng bài nói 25). Bài 07: "65 phút xuống 30 phút", "không còn lỗi nào từ tháng 3 đến tháng 8" (6 tháng không lỗi dùng để nêu tính "chính xác hơn" là suy luận yếu, và còn mâu thuẫn với thông điệp "biến thiên đầu ra là bản chất vốn có" ở bài 13). Hai ví dụ này nên gắn nhãn "minh họa" rõ hơn (bài 07 có ghi "(Tình huống minh họa)", bài 04 không).

### Chỗ sai/thiếu/mâu thuẫn nội dung
- **Bài 11, thẻ E** "Chat + Artifact · Sonnet — không cần thêm lớp tính năng hỗ trợ nào". Tên cấu hình có "+ Artifact" nhưng lý do ghi "không cần thêm lớp nào". S6 chỉ là email trả lời nhà cung cấp, không cần Artifact (bài 03 tự nói Artifact dành cho sản phẩm bàn giao hoàn chỉnh). Đáp án E vẫn chọn được nhưng thẻ E thiết kế lệch.
- **Bài 11, S2 và S5**: S2 (biên bản họp định dạng cố định) khớp thẻ A, S5 (chênh lệch ngân sách, gắn cờ >10%) khớp F. Nhưng S2 "cùng một mẫu" có thể bị người học hiểu là F. Không có đáp án chính thức để đối chiếu.
- **Bài 11 Phần 2**: yêu cầu nhập "model sẽ chọn cho S3" nhưng chưa nói gì về Fable (hiện là lựa chọn hiển nhiên cho "phân tích 15 trang trình hội đồng quản trị").
- **Bài 12, Q3**: đề nêu "rà soát 500 hợp đồng ... trong một phiên duy nhất" và đáp án gợi ý Haiku. Chính khóa này dạy context hữu hạn và nên chia nhỏ tác vụ lớn, nên "500 hợp đồng, một phiên, một lần" tự mâu thuẫn với bài 10. Ngoài ra, phương án D ("không thể điều chỉnh lựa chọn model") là distractor quá lộ.
- **Bài 12, Q4**: B ("nhắc lại khung phân tích") là phương án thực tế và hợp lý trong nhiều tình huống, nên đáp án C (mở chat mới + dán tóm tắt) không "duy nhất đúng" một cách rõ ràng. Cần giải thích vì sao C tốt hơn B.
- **Bài 02**: nói "Module 3 sẽ giúp bạn rèn thói quen kiểm chứng" và "Bài học 6 sẽ đi sâu vào các chiến lược xử lý... mở phiên mới, tóm tắt, lưu trữ" (đó là bài 10 của khóa này).
- **Bài 05**: "Học phần 6 sẽ đi sâu vào quy trình đánh giá này" (đánh giá Skill bên thứ ba). Học phần 6 trong repo là Claude Code, không phải chủ đề này.
- **Bài 13**: danh mục "Nguồn tham khảo" chứa ghi chú xác minh nội bộ chưa xử lý: "xác nhận trạng thái phát hành chính thức (GA)... trước khi hoàn thiện nội dung Bài 4", "xác nhận các định dạng tệp đầu ra hiện tại và cơ chế kiểm soát kết nối ra ngoài của sandbox trước khi hoàn thiện nội dung Bài 4". Đây là to-do của người soạn.
- **Bài 14**: "Lộ trình Associate", cột mốc M1-M8 (Kỹ thuật viết Prompt, Đánh giá Đầu ra, ...), "chuẩn bị cho kỳ thi và nhận diện ranh giới chuyển tiếp lên các lộ trình Developer và Architect". Không có bài nào trong repo tương ứng; người học sẽ tìm không thấy. "Xem lại học phần / Làm lại từ đầu" là nút chết.
- **Phạm vi tên gọi**: README mô tả "Khoảng 60 phút. Bốn quyết định..." nhưng tổng thời lượng các bài cộng lại khoảng 85 phút (5+6+10+10+12+12+?+5+8+8+5+5+3+2). Chỉ là chênh lệch nhỏ, nhưng bài 06 ghi "12 phút" trong khi nội dung chỉ khoảng 300 chữ.

### Cấu trúc & mạch bài
Điểm mạnh:
- Khung "4 quyết định" (điểm bắt đầu - lớp tính năng - model - context) rõ, lặp lại ở bài 01, 11, 13, 14 nên dễ nhớ.
- Cặp bài 03 -> 04 (bảng chọn rồi ví dụ trước/sau) và 05 -> 07 -> 08 (lớp tính năng, tình huống, checkpoint) là mạch dạy tốt.
- Bài 13 "Năm điểm cốt lõi" tóm gọn và hữu ích.

Điểm yếu:
- **Bài 06 (Memory) hỏng định dạng nặng.** md: tiêu đề "## Memory phạm vi theo Project (Project-scoped Memory) giữ cho ngữ cảnh..." nuốt cả 3-4 đoạn văn thân bài vào một tiêu đề H2; kết thúc bằng `## ` rỗng, một dòng chỉ có `.`, rồi `##` rỗng. Trong html, toàn bộ phần thân nằm trong một thẻ `<h2 class="section-h">` (cỡ chữ ép 17px), kèm `<h2></h2>` rỗng và `<p>.</p>`. Mục lục sẽ hiển thị một "tiêu đề" dài cả đoạn. Người học thấy ngay đây là bản nháp chưa dọn. Bài 06 cũng là bài ngắn nhất (3 KB) dù ghi 12 phút.
- **Bài 10 hỏng tương tự**: "## Ba cách xử lý khi ngữ cảnh bị suy giảm Khởi tạo lại (Restart). Bắt đầu một cuộc hội thoại mới..." cả ba cách (Restart, Summarize, Persist) bị gộp vào một H2 và một đoạn dài. Ba cách xử lý là nội dung then chốt, đáng lẽ phải là ba mục có đầu dòng.
- **Bài 11 có phần "Phần 2" cũng bị gộp vào H2** (cùng kiểu lỗi: tiêu đề "Phần 2 · Giải thích một cấu hình" + cả đoạn mô tả).
- Nhãn module trong bài lẫn lộn: "Module 1", "Học phần 1", "học phần này", "module này", thân bài lại gọi "khóa".
- Thứ tự README: "Context Management" nằm sau "Lựa chọn Model" nhưng bài 02 đã giới thiệu context từ sớm và hứa "Bài học 6" sẽ nói sâu (thực tế là bài 10).
- Bài 01 chỉ có "Tổng quan", chưa nói người học cần biết gì trước, và không nêu rằng đây là module 1 của chương trình lớn.

### Tiếng Việt
Chung: văn phong đọc được, không phải dịch máy thô; thuật ngữ giữ nguyên tiếng Anh có chú thích ("kho tri thức (knowledge base)", "chỉ dẫn cố định (Standing instructions)"). Nhưng còn khá nhiều câu cứng, và vài chỗ sai nghĩa.

Câu tệ nhất kèm đề xuất:
1. 03/02: "sẽ giúp bạn tránh được những nguyên nhân gây **ức chế** phổ biến nhất".
   "Ức chế" trong tiếng Việt nghĩa là kìm hãm; không phải "frustration". Sửa: "tránh được những điều dễ gây bực bội nhất".
2. 03/01: "Bốn quyết định này sẽ **phân định** xem các phiên làm việc có kế thừa được thành quả trước đó hay lại phải mất công thiết lập lại từ đầu."
   Sửa: "Bốn quyết định này quyết định việc các phiên làm việc sau có tận dụng được kết quả của phiên trước, hay lại phải thiết lập lại từ đầu."
3. 03/01: "Có bốn quyết định **ấn định mức chất lượng tối đa** cho mọi phiên làm việc". Sửa: "Bốn quyết định này đặt ra trần chất lượng cho mọi phiên làm việc."
4. 03/04: "thiết lập một lần, **dùng nhàn** cho mọi phiên". "Dùng nhàn" không tự nhiên. Sửa: "thiết lập một lần, dùng cho mọi phiên".
5. 03/09: "nơi tốc độ là yếu tố ưu tiên và **rủi ro từ một kết quả chưa hoàn hảo ở mức thấp**". Cú pháp lủng củng. Sửa: "nơi tốc độ được ưu tiên và một kết quả chưa hoàn hảo ít gây hậu quả".
6. 03/10: "thay vì **vác theo** một context window đã bị **nhiễu loãng** sang phiên tiếp theo". Giọng khẩu ngữ lẫn vào. Sửa: "thay vì mang sang phiên mới một context window đã nhiễu thông tin".
7. 03/10: "ngữ cảnh ... **suy giảm**" nhưng ở chỗ khác "bị hụt", "nén gọn", "nhiễu loãng", "mờ nhạt" xen kẽ; một khái niệm có 4-5 cách gọi. Nên thống nhất: "ngữ cảnh bị suy giảm / bị nén".
8. 03/05: "Skills đòi hỏi **quá trình đánh giá độ tin cậy**" -> "Skill cần được đánh giá độ tin cậy trước khi dùng."
9. 03/07 và 03/04: dùng "cô ấy", "cô" cho vai chuyên viên (phù hợp), nhưng 03/12 Q2-Q5 lại dùng "cô ấy", "chuyên gia tư vấn" xen "chuyên viên". Nên đa dạng giới tính hoặc dùng "bạn A".
10. 03/10: "Mỗi cuộc hội thoại đều có một **dung lượng bộ nhớ làm việc hữu hạn**" mô tả context window; chưa từng gắn với từ "token".

Xưng hô: bài giảng gọi "bạn", phần tuyên bố miễn trừ bài 01 dùng "chúng mình" (thân thiện), bài 04 có "tôi/mình" (khóa 04 "mình khuyên bạn"). Khóa 03 không dùng "mình" nên nhất quán nội bộ, nhưng khác khóa 04.

Thuật ngữ không nhất quán:
- "Hướng dẫn cố định" / "Chỉ dẫn cố định" / "Project instructions" (bài 04) / "hướng dẫn của Project".
- "Kho tri thức" / "cơ sở tri thức" (bài 10 dùng "cơ sở tri thức"; bài 03 dùng "kho tri thức").
- "điểm bắt đầu" / "điểm truy cập" (bài 14) / "entry point" (bài 11) / "điểm khởi đầu" (bài 13).
- "phân khúc model" / "bậc model" / "cấp model".
- "Module" / "học phần" / "khóa".

Sót tiếng Anh/không cần thiết: "Lật thẻ ↻" (nút chết), "Delegation (ủy thác công việc)" ở bài 14 không cần ngoặc; nhiều cụm giữ nguyên tiếng Anh hợp lý (Projects, Artifacts, Skills, Memory, Code Execution).

Lỗi chính tả/đánh máy: không phát hiện lỗi chính tả rõ rệt. Lỗi định dạng (dấu "." đơn lẻ, tiêu đề rỗng) đã nêu ở bài 06.

### Ảnh & minh họa
Khóa không có ảnh nào (xác nhận). Chỗ cần minh họa nhất, theo mức ưu tiên:
1. **Sơ đồ "bốn quyết định"** (điểm bắt đầu, lớp năng lực, model, context) ở bài 01 và 13: một hình quyết định dạng cây hoặc lưới.
2. **Sơ đồ bốn lớp Projects/Skills/Code Execution/Memory** (bài 05): bốn khối xếp chồng, chỉ rõ ai nằm trong ai (Skill ở cấp tài khoản, Project ở cấp không gian).
3. **Bảng so sánh/ma trận chọn điểm bắt đầu** (bài 03): có thể vẽ lại thành lưu đồ "một lần hay lặp lại? cần nhiều nguồn? cần sản phẩm hoàn chỉnh?".
4. **Ảnh chụp màn hình claude.ai** ở những chỗ người học phải tự tìm: nút tìm kiếm web trong ô nhập, trang Project (Instructions + Knowledge), chọn model, biểu tượng Incognito, Settings > Memory, Settings > Usage. Offline thì không thể "mở trang trợ giúp" nên ảnh là bắt buộc.
5. **Thanh trực quan context window** (bài 10): biểu đồ context đầy dần và điểm tóm tắt, minh họa vì sao chỉ dẫn đầu phiên "mờ" dần.
6. **Sơ đồ so sánh ba cách xử lý** (Restart / Summarize / Persist) ở bài 10.
7. **Bảng/biểu đồ model** (bài 09): tốc độ - năng lực - tiêu hao hạn mức, và bản đồ bốn bậc hiện tại.
8. **Dòng thời gian trước/sau** cho ví dụ bài 04 và 07 (hai thanh thời gian 40/25 phút, 65/30 phút).

### Hands-on / bài thực hành
- Bài 11 là bài thực hành duy nhất, và offline nó chạy không được (nút chết, đáp án không tồn tại). Phần 2 yêu cầu viết lập luận rồi "xem đáp án mẫu" nhưng đáp án mẫu không có trong file.
- Không có bài thực hành mở (open-ended) nào để người học tự làm trên Claude thật: ví dụ "Tạo một Project cho việc lặp lại của bạn; so sánh cùng một prompt trên Sonnet và Opus; thử Code Execution để tính một bảng".
- Gợi ý: biến bài 11 thành bài thực hành giấy (bảng 6 tình huống, người học điền, bảng đáp án ở cuối bài kèm lý do), và bổ sung 2-3 "thử ngay" ở bài 03, 05, 06, 10 (ví dụ "mở Settings > Memory và xóa một mục cũ").

### Quiz
- Bài 08 (checkpoint kéo thả, 5 mục): không có đáp án. Nội dung 5 thẻ: (1) chỉ dẫn "Đánh dấu mọi điều khoản..." (2) quy trình định dạng báo cáo (3) bộ quy tắc chuẩn (4) phép tính rủi ro tài chính (5) tài liệu hợp đồng tải lên mỗi phiên. Thẻ 1->Hướng dẫn cố định, 2->Skill, 3->Kho tri thức, 4->Thực thi code. Thẻ 5 ("tài liệu hợp đồng tải lên vào đầu mỗi phiên") nhiều khả năng thuộc kho tri thức, nhưng về nguyên tắc nó khác "tài liệu tham chiếu lặp lại" vì nó thay đổi mỗi phiên; đề bài nói "Mỗi lớp được dùng ít nhất một lần", nên thẻ 5 gây mơ hồ (tải vào chat hay vào Project?). Cần kiểm chứng đáp án gốc.
- Bài 11 (6 tình huống): đáp án tôi suy ra là S1-B, S2-A, S3-D, S4-C, S5-F, S6-E. Hợp lý, nhưng không có đáp án chính thức trong file và thẻ E có mâu thuẫn như đã nêu.
- Bài 12 (5 câu): đáp án tôi suy ra là Q1-B, Q2-C, Q3-C, Q4-C, Q5-C. Không có đáp án trong file. Mức đo hiểu biết: Q1, Q2, Q5 là tình huống áp dụng tốt, không cần nhớ máy móc. Q3 có vấn đề "500 hợp đồng, một phiên" như trên. Q4 có hai đáp án khả thi. Hầu hết đáp án nhiễu quá lộ ("Dùng Research để tìm kịch bản danh mục tương đương", "Dùng bậc model khác nhau để giữ ngữ cảnh tách biệt").
- Không có giải thích cho từng đáp án, nên người học tự học không biết vì sao đúng hoặc sai.
- Không có câu nào về việc sản phẩm nay có bốn bậc model hoặc về các thay đổi Memory.

### Trải nghiệm người học
Ba trở ngại lớn khi tự học offline: (1) bài kiểm tra không phản hồi, (2) text rác ở bài 06, 10, 11, (3) ghi chú soạn thảo lọt vào ("Nội dung này không nằm trong phạm vi thi", "trước khi hoàn thiện nội dung Bài 4"). Nội dung lý thuyết đọc được và hữu ích, nhưng người học sẽ nghĩ khóa chưa xong. Bài 14 còn làm người học hy vọng có chứng chỉ/kỳ thi mà không có.

## A3. Vấn đề theo mức độ

### NGHIÊM TRỌNG
1. **Mọi widget và bài kiểm tra offline không dùng được, và đáp án không tồn tại trong file** (03/08, 03/11, 03/12, 03/14). Đề xuất: viết lại thành bài có đáp án in sẵn: bảng "đáp án và lý do" ở cuối mỗi bài (md và html), thay "Nộp bài" bằng `<details>` hoặc một script nhỏ nhúng vào mỗi trang (một file js dùng chung cho cả bộ).
2. **Bài 09 và 13 lỗi thời về model.** Cần viết lại theo lineup hiện tại (Fable/Opus/Sonnet/Haiku), bỏ mâu thuẫn "Opus chậm/trung bình", bỏ ghi chú "Nội dung này không nằm trong phạm vi thi" và "Chương trình chứng chỉ giữ cố định khung ba phân khúc". Mâu thuẫn với khóa 04 (bắt đầu từ Opus) phải được xử lý đồng bộ. Tên model nên để ở một bảng duy nhất có ngày cập nhật, bài khác chỉ tham chiếu.
3. **Bài 06 (Memory) và bài 10 (ba cách xử lý) bị vỡ cấu trúc** (tiêu đề nuốt thân bài, `##` rỗng, dấu "." đơn). Cần dựng lại thành mục có đầu dòng; thêm nội dung Memory hiện hành (Memory theo chủ đề, tự truy xuất, tắt cho một chat, "Use account memory").
4. **Ghi chú nội bộ và tham chiếu module gốc lọt vào nội dung học** (03/09, 03/13 "Nguồn tham khảo", 03/02 "Module 3", 03/05 "Học phần 6", 03/14 toàn bộ lộ trình M1-M8 và "kỳ thi"). Cần xóa hoặc thay bằng liên kết đến khóa tương ứng trong repo (khóa 01-02 về kiểm chứng/4D, khóa 09 về Skills, khóa 11 về quản trị).

### TRUNG BÌNH
5. Q3 bài 12 mâu thuẫn với bài 10 (500 hợp đồng một phiên); Q4 có hai đáp án khả thi; Q5 phụ thuộc bước "tắt Use account memory" chưa dạy. Đề xuất sửa đề và thêm giải thích.
6. Thẻ E bài 11 mâu thuẫn "+ Artifact" vs "không cần thêm lớp nào".
7. Không có số liệu context window, không giải thích token (bài 10), và bài 05 không dẫn đến cách tạo Skill (khóa 09).
8. Ví dụ số liệu không nhất quán: bài 04 (40 phút, 12 phút nạp lại, còn 25 phút), bài 07 ("không còn lỗi nào" vs bài 13 "kiểm tra lại là bắt buộc").
9. Thiếu toàn bộ ảnh minh họa (liệt kê ở mục A2).
10. Thuật ngữ lẫn lộn (hướng dẫn/chỉ dẫn cố định; kho/cơ sở tri thức; module/học phần/khóa; điểm bắt đầu/truy cập/khởi đầu).
11. README mô tả "Khoảng 60 phút" nhưng tổng thời lượng bài vượt 80 phút; bài 06 ghi 12 phút nhưng nội dung ngắn.
12. Không có bài thực hành mở trên Claude thật.

### NHỎ
13. "ức chế" dùng sai nghĩa (03/02), "dùng nhàn" (03/04), "vác theo", "nhiễu loãng" (03/10), vài câu hành chính cứng.
14. Bài 05: "ba tính năng" nhưng liệt kê bốn lớp.
15. Bài 03: "Chat có thể tìm kiếm web... Tài liệu chính thức không nêu rõ nút bật/tắt này mặc định bật hay tắt" là ghi chú của người soạn, nên thay bằng hướng dẫn "hãy kiểm tra trong ô nhập của bạn".
16. Không nhắc gói Ultra và các thay đổi gói gần đây.
17. Nút chết "Lật thẻ ↻", "Bạn đang ở đây", "Xem lại học phần", "Làm lại từ đầu".

## A4. Kết luận khóa 03
**Chưa ok để phát hành.** Nội dung khái niệm có giá trị (khung 4 quyết định tốt), nhưng phần model đã lỗi thời, hai bài bị vỡ định dạng, bài kiểm tra không dùng được và không có đáp án, và còn nhiều ghi chú nội bộ.

3 việc nên làm đầu tiên:
1. Dựng lại toàn bộ phần kiểm tra thành dạng tĩnh có đáp án và lời giải thích (bài 08, 11, 12), kèm bảng đáp án in sẵn; sửa Q3, Q4 và thẻ E. Thay cụm "Nộp bài/Lật thẻ" bằng nội dung tĩnh hoặc một file script chung.
2. Cập nhật bài 09 và 13 theo lineup 4 bậc hiện hành (và đồng bộ với khóa 04), xóa mọi ghi chú nội bộ và tham chiếu "Module 3/Học phần 6/kỳ thi/Bài 4"; viết lại bài 14 thành "bước tiếp theo trong repo".
3. Sửa vỡ định dạng bài 06, 10, 11; cập nhật bài 06 theo Memory hiện hành; thêm 5-6 hình (sơ đồ bốn lớp, sơ đồ chọn điểm bắt đầu, ảnh claude.ai cho Project/Memory/Incognito/Usage).

---

# PHẦN B. KHÓA 10 - Lộ trình triển khai thử nghiệm AI bài bản

## B0. Định vị khóa này (quan trọng)

- **Tên và mô tả** ("Lộ trình triển khai thử nghiệm AI bài bản"; README/index: "Đánh giá mức độ phù hợp của bài toán ứng dụng, thiết kế chương trình chạy thử (pilot), thiết lập chỉ số nền, đo lường ROI và kiểm soát rủi ro") nghe như khóa chung về pilot AI cho doanh nghiệp.
- **Nội dung thực tế** là một cẩm nang kích hoạt 30 ngày cho **Claude Code** dành cho **đội lập trình**, viết từ góc nhìn **nhà cung cấp/chuyên gia tư vấn** triển khai cho "khách hàng" ("chuyên gia tư vấn chủ trì", "khách hàng", "gia hạn hợp đồng", "trước khi bạn rời dự án", "khi không còn bạn đồng hành"). Bài nào cũng dùng Claude Code, CLAUDE.md, PR, Jira, OpenTelemetry.
- Hệ quả: người học là nhân sự doanh nghiệp Việt (đội CNTT, trưởng nhóm kỹ thuật, quản lý) sẽ đọc thấy vai trò "bạn" lúc thì là CTO/CIO của khách (bài 01 "buổi báo cáo với CIO"), lúc thì là consultant phía Anthropic (bài 04, 05, 06, 07). Đây là vấn đề lớn về định vị.
- Phần "kiểm soát rủi ro" trong mô tả chỉ có 7 lỗi triển khai (bài 06); không có rủi ro bảo mật, dữ liệu, tuân thủ.

**Về câu hỏi bài 07 "07_30_day_claude_code_activation" có lạc chủ đề không:**
- Về chủ đề nội dung: **không lạc**. Đây là bài tổng hợp (capstone): năm giai đoạn 30 ngày, nhịp họp CoE ngày 8 và 15, office hours, buổi trình diễn ngày 30, nối các bài 01-06 lại với nhau.
- Về khung và lời hứa: **có lạc nhẹ ở hai chỗ.** (a) Nó làm lộ rõ rằng cả khóa thực chất là "Claude Code activation" chứ không phải "triển khai thử nghiệm AI" nói chung, nên tên khóa và mô tả README/index đang gây hiểu lầm. (b) Bài 06 hứa bài 07 sẽ có "bàn giao plugin" và "Toàn bộ Delivery Plan Pack sẽ được ghép nối hoàn chỉnh tại đây"; thực tế bài 07 không có phần plugin nào và không ghép Delivery Plan Pack (chỉ có một đoạn "Hãy thử áp dụng").
- Bài 07 cũng không có widget nào; chỉ là bài đọc cộng một checklist 3 mục.

## B1. Chấm điểm theo mặt (thang 10)

| Mặt | Điểm | Nhận xét ngắn |
|---|---|---|
| Kiến thức | 6,5 | Mô tả Claude Code khớp tài liệu hiện hành; phương pháp pilot hợp lý. Nhưng ROI thiếu hẳn vế chi phí, có số liệu không kiểm chứng, nhiều tham chiếu chéo sai. |
| Cấu trúc & mạch bài | 7 | Mạch 7 bài tốt (chọn use case -> thiết kế -> đo -> tiếp nhận -> champion -> lỗi -> 30 ngày). Nhưng định nghĩa "Giai đoạn" không nhất quán và vài bài vỡ định dạng. |
| Tiếng Việt | 7 | Trôi chảy hơn khóa 03, ít chỗ gượng. Nhiều thuật ngữ nội bộ không giải thích (CoE, Code 201, Activation Summary). |
| Ảnh & minh họa | 2 | Không có ảnh; khóa nói nhiều về "đường cong", "30 ngày", "khung chỉ số" nên thiếu hình là đáng tiếc nhất. |
| Hands-on | 4 (3 cho bối cảnh doanh nghiệp VN) | Delivery Plan Pack là ý tưởng tốt nhưng không có mẫu, không có ví dụ đã điền, và cần team/repo thật. Gần như không có ngữ cảnh Việt Nam. |
| Quiz | 4,5 | Có phần chấm điểm và lý do cho mỗi phương án, nhưng đáp án bị lộ sẵn, không tính điểm được, câu đúng/sai toàn "Sai". |
| Trải nghiệm người học | 4,5 | Đọc được, nhưng tương tác chết, giọng văn nhắm vào vai trò không phải của người học, và không có điểm kết thúc rõ (bộ hồ sơ không được ghép). |

## B2. Dẫn chứng chi tiết

### Kiến thức

Đã kiểm chứng đúng:
- Bài 04: "Các phiên bản hiện tại khởi đầu ở auto mode tại những nơi tính năng này khả dụng, và một bộ phân loại sẽ rà soát từng hành động. Ở Manual mode, lập trình viên tự phê duyệt..." Khớp tài liệu Claude Code: từ v2.1.283 phiên tương tác mặc định là `auto` (với `claude -p` và Agent SDK là `default`/Manual), `acceptEdits`, `plan` đều là chế độ có thật. Nội dung này đúng và hiện hành.
- Bài 03: Rakuten "24 ngày làm việc xuống 5 ngày" khớp case study do Anthropic công bố (79%). Đây là số liệu do nhà cung cấp công bố, chưa có kiểm chứng độc lập; bài đã khéo ghi "Các kết quả công bố bên ngoài chỉ đóng vai trò minh họa".
- OpenTelemetry/bảng điều khiển dữ liệu đo lường của Claude Code, hooks, subagent, plan mode: đều là tính năng có thật.

Cần kiểm chứng: số liệu "League báo cáo giảm một nửa thời gian từ ý tưởng đến PR" (03) chưa tra được; câu "Bốn nhóm chỉ số này xuất phát từ cẩm nang enablement của Claude Code" không có đường dẫn.

Vấn đề kiến thức/logic:
1. **"Đo lường ROI" không có vế chi phí.** Bài 03 chỉ bàn năng suất (PR cycle time, time to market, NPS), không có công thức ROI, không có chi phí license/token/giờ đào tạo/giờ champion, không có cách quy đổi giờ tiết kiệm ra tiền (VND). Người học học "bảng ROI" mà không bao giờ tính được ROI. Câu duy nhất liên quan tới chi phí là yêu cầu viết "liên hệ thế nào đến tốc độ thực thi roadmap, năng lực đội ngũ kỹ thuật hoặc chi phí?" (Delivery Plan Pack bài 3 mục 2). Đây là khoảng trống nội dung lớn nhất của khóa.
2. **"Time to market" mâu thuẫn với pilot 30 ngày.** Bài 03 chọn time to market làm chỉ số tiêu điểm cho pilot 30 ngày và dẫn Rakuten baseline 24 ngày làm việc; trong khi bài 02 yêu cầu mỗi dev hoàn thành "ít nhất hai chu kỳ tác vụ trọn vẹn" và pilot chỉ "25-30 ngày". 2 x 24 ngày làm việc không nằm trong 30 ngày. Đáp án A của quyết định Voxfield ("time to market") vì vậy khó đo được ở Ngày 28. Cũng nên cảnh báo: một nguồn thứ cấp cho rằng thành quả Rakuten đến sau khoảng một năm (cần kiểm chứng).
3. **"Thời gian chu kỳ PR (từ lúc mở ticket đến khi merge)"** (03): đó là ticket-to-merge/lead time chứ không phải PR cycle time (thường tính từ lúc mở PR). Cách định nghĩa chỉ số cần nhất quán vì đó là thứ baseline phải dựa vào.
4. **"Dữ liệu có ý nghĩa thống kê trong 30 ngày"** (01, tiêu chí Volume) và ngưỡng "ít nhất 15 người" (02): quy tắc ngón tay cái được trình bày như chuẩn thống kê. Một đội 15 người chạy 30 ngày không đủ để nói "có ý nghĩa thống kê" theo nghĩa chặt. Nên đổi thành "đủ mẫu để so sánh trước/sau" và nêu rõ đây là heuristic.
5. **Mâu thuẫn "CLAUDE.md hoàn thiện" vs "tài sản sống".** Bài 05 vừa nói "CLAUDE.md ... không phải một sản phẩm bàn giao làm một lần rồi bỏ đó" (tài sản sống) vừa yêu cầu "Một tệp CLAUDE.md đã được hoàn thiện đầy đủ nội dung" và "một tệp CLAUDE.md quy định các quy ước chung ở cấp doanh nghiệp đã điền đầy đủ thông tin" (bài 06). Câu đúng/sai thứ 2 của bài 05 ("CLAUDE.md cần được chốt hoàn chỉnh trước khi kết thúc triển khai" -> Sai) chính vì vậy gây bối rối cho người vừa đọc đoạn bàn giao "hoàn thiện".
6. **Số lượng tài liệu bàn giao không nhất quán.** Bài 05: ba tài liệu cho champion (CLAUDE.md, danh mục skill, lộ trình báo cáo) và "gói bàn giao... ba thành phần". Bài 06: "bốn tài liệu" (Delivery Plan Pack, CLAUDE.md + skill, báo cáo Ngày 30, champion + lộ trình). Bài 07: "hoàn thiện bốn tài liệu bàn giao". Người học dễ nhầm đâu là "ba" và đâu là "bốn".
7. **Giai đoạn đánh số theo ba cách khác nhau.** Bài 04: 4 giai đoạn theo tuần (Tuần 1, 2-3, 3-4, 30+). Bài 07: 5 giai đoạn (Khảo sát, Tuần 1, Tuần 2-3, Tuần 4, Ngày 30). Các bài 02, 05, 06 dùng "Giai đoạn 2" và "Giai đoạn 3" với nghĩa khác: bài 02 "ghi nhận cho Giai đoạn 2" (giai đoạn sau pilot), bài 05 "Giai đoạn 2 ... champion tự lộ diện", "Giai đoạn 3 và buổi bàn giao", bài 06 "Giai đoạn 2" như một giai đoạn trong pilot (rất dễ hiểu là giai đoạn 2 của bài 07 = Tuần 1). Người học không thể dựng lại timeline duy nhất.
8. **Hạn chỉ định champion lệch.** Bài 06 "chỉ định rõ champion chậm nhất vào Ngày 15"; bài 07 "Xác định ứng viên champion vào tuần thứ ba" (Ngày 15-21); bài 07 checklist họp CoE ngày 8 và 15. Cần một mốc duy nhất.
9. **Bài 01: "Java sang Spring Boot"** (và bài 02 "module auth service từ Java sang Spring Boot"): Spring Boot là framework của Java, không phải ngôn ngữ đích; "chuyển đổi từ Java sang Spring Boot" nghe như chuyển ngôn ngữ. Thường sẽ là "từ Java EE/Struts/Spring MVC cũ sang Spring Boot". Sửa để người có chuyên môn không bị mất tin tưởng. Bài 02 có thêm C++ sang Rust, bài 04 Java sang Kotlin: ba ví dụ migration tốt nhưng chỉ ví dụ đầu gượng.
10. **Bốn mô hình ứng dụng chồng lấn.** Bài 01: "Hiện đại hóa mã nguồn" (nâng cấp thư viện, chuyển ngữ) và "Di trú và chuyển đổi mã nguồn" (chuyển framework/cloud) gần như là một. Nên gộp hoặc phân biệt rõ.
11. **"Dữ liệu... đầu vào tốt nhất ... số dòng code"** (quyết định 1 bài 03 phương án C): đúng khi cảnh báo số dòng code, nhưng bài chưa bao giờ giải thích vì sao (trong thân bài không có đoạn nào nói về "số dòng code"). Lời giải thích chỉ nằm trong tuỳ chọn.
12. **Chủ đề bảo mật, dữ liệu và tuân thủ bị bỏ trống.** Khóa đưa Claude Code vào repo thật của doanh nghiệp nhưng chỉ nhắc "kiểm tra quyền truy cập, proxy, chứng chỉ" (bài 06 Lỗi 7). Không có: phân loại dữ liệu/mã nguồn được phép gửi, hợp đồng với khách của công ty gia công (NDA), phê duyệt của bảo mật thông tin, quyền hạn mặc định ở auto mode, quản lý secret, audit log. Với môi trường doanh nghiệp, đây là điều kiện tiên quyết để pilot được duyệt, và là lý do pilot hay bị chặn (Lỗi 7 chỉ chạm một phần rất nhỏ). Tương tự, auto mode được giới thiệu ở bài 04 như một tiến trình tự nhiên mà không có cảnh báo rủi ro.
13. **Auto mode có đúng "mặc định" cho mọi nơi không?** Tài liệu: v2.1.283+ mặc định `auto` cho phiên tương tác, nhưng có điều kiện (gói, model, quản trị viên có thể tắt bằng `permissions.disableAutoMode`). Bài nói "tại những nơi tính năng này khả dụng" là đủ cẩn trọng; nên thêm một câu cho quản trị viên.

### Cấu trúc & mạch bài
Điểm mạnh: mạch 7 bài logic và lặp cấu trúc nhất quán (mở bài "Sau bài học này...", khái niệm, tình huống mô phỏng 3 quyết định, Delivery Plan Pack, "Tiếp theo · Bài N"). "Delivery Plan Pack" xuyên suốt tạo cảm giác có sản phẩm cuối.

Điểm yếu:
- **Delivery Plan Pack không bao giờ được ghép.** Bài 06 nói "Hoàn thành cả bốn phần" nhưng hồ sơ chỉ gồm các đoạn gợi ý riêng lẻ; bài 07 hứa ghép nhưng không có. Không có mẫu trình bày, không có ví dụ đã điền.
- Bài 06 (md và html) và bài 07 có đoạn bị dính: "bốn tài liệu" của bài 06 và "Buổi trao đổi với CoE / Giờ giải đáp trực tiếp - Office hours" của bài 07 bị gộp vào một đoạn văn, tiêu đề bold đứng liền sau dấu chấm của câu trước ("...đã nêu ở trên.**Delivery Plan Pack (hoàn chỉnh).** Gồm..."). Đây là danh sách 4 mục và 2 mục cần là bullet.
- Tên nhãn tình huống khác nhau cho cùng một loại widget: "Tình huống giả lập" (01), "Tình huống mô phỏng · Đưa ra quyết định" (02, 03), "Mô phỏng · Đưa ra quyết định" (04), "Tình huống thực tế" (06) và "Tình huống thực tế" dùng cho cả phần mô phỏng.
- "Bài 3" nói về "Thu thập baseline và đo lường ROI" nhưng bài 2 lại đã đòi baseline và phương pháp đo lường; ranh giới hai bài chồng nhau (baseline xuất hiện ở 01 criterion, 02, 03, 06 Lỗi 1).
- Phần "Tiếp theo · Bài N" cuối mỗi bài nói tên bài không khớp tên thật (bài 02 nói "Thu thập baseline và đo lường ROI", tên thật "Đo lường ROI"; bài 03 nói "Đường cong tiếp nhận công cụ", tên thật "Triển khai theo từng giai đoạn và quản lý thay đổi"; bài 05 nói "Các lỗi triển khai phổ biến và cách phòng ngừa từ sớm"; bài 06 nói "Lộ trình kích hoạt Claude Code trong 30 ngày diễn ra như thế nào"). Chỉ là lệch nhẹ.

### Tiếng Việt
Chung: dịch khá tốt, nhịp văn tự nhiên hơn khóa 03; nhiều câu hay ("Baseline ước lượng chỉ là cuộc mặc cả", "Một pilot không thể đánh giá được thì không phải là pilot"). Vấn đề chính là thuật ngữ nội bộ không giải thích và một số câu cứng.

Câu tệ nhất kèm đề xuất:
1. 10/01: "**Hai kiểu giá trị mang lại.** Chỉ một kiểu **trụ vững** trong buổi báo cáo với CIO." / "Cải thiện **nhỏ giọt**" (dịch "incremental"). "Nhỏ giọt" gợi chảy từng giọt, không đúng nghĩa. Sửa: "cải thiện từng phần/tăng dần", "thay đổi mang tính cấu trúc" -> "thay đổi căn bản".
2. 10/01: "Một đầu việc trước đây cần nhóm bốn người làm trong sáu tuần thì nay chỉ cần hai lập trình viên làm trong hai tuần. Chỉ số ROI có thể đo lường được ngay trước Ngày 30 và đủ sức thuyết phục..." Câu dài, "ngay trước Ngày 30" mơ hồ. Sửa: "ROI có thể đo được trước Ngày 30 và đủ sức thuyết phục trong buổi báo cáo."
3. 10/01: "Đây chính là nền tảng vững chắc cho các cuộc **trao đổi gia hạn hợp đồng**." (lặp lại khắp khóa: 01, 02, 06). Sửa theo hướng doanh nghiệp tự dùng: "cho quyết định mở rộng/đầu tư tiếp".
4. 10/04: "đào sâu về **khả năng quan sát hệ thống**" (observability) và "kiểm tra quyền truy cập, **mạng lưới** cùng cấu hình cài đặt". Sửa: "đào sâu về observability" hoặc "giám sát hệ thống"; "kiểm tra quyền truy cập, kết nối mạng và cấu hình cài đặt".
5. 10/04: "đừng thúc ép tiến độ trong Tuần 1" + "bạn không thể ép nó đạt được sớm hơn **quy luật tự nhiên**". Sửa: "không thể rút ngắn giai đoạn này".
6. 10/05: "Đưa các vướng mắc ... **vượt quá phạm vi xử lý** lên chuyên gia tư vấn" (lặp "vượt quá phạm vi/thẩm quyền" nhiều lần). Sửa: "chuyển lên chuyên gia hỗ trợ những vấn đề champion không tự xử lý được".
7. 10/06: "**Giậm chân tại chỗ** ở chế độ giám sát từng bước" -> "Mắc kẹt ở chế độ giám sát từng bước" (giọng văn tự nhiên hơn).
8. 10/06: "...chuyên gia tư vấn cho những **sự cố vượt quá thẩm quyền** của champion" / "lộ trình xử lý **vấn đề vượt cấp**". Sửa: "quy trình báo cáo leo thang (escalation)".
9. 10/07: "**Chạy nước rút làm quen (Onboarding sprint)**" -> "Tuần làm quen (onboarding sprint)". "Giờ giải đáp trực tiếp — Office hours" hợp lý.
10. 10/02: "Hãy ưu tiên chọn **theo trách nhiệm công việc trước**, sau đó kiểm tra xem nhóm có ít nhất 15 người hay không" -> "Hãy chọn theo phần việc phụ trách trước, sau đó kiểm tra xem nhóm có đủ ít nhất 15 người hay không".

Nhất quán thuật ngữ: "baseline" vs "chỉ số nền" (README dùng "chỉ số nền", bài dùng "baseline"); "bảng chấm điểm ROI" (06) vs "bảng đánh giá ROI" (03) vs "scorecard" vs "Activation Summary" cho cùng một tài liệu; "use case" / "bài toán ứng dụng" / "bài toán"; "lập trình viên" / "developer" / "kỹ sư"; "chuyên gia tư vấn" xuất hiện nhiều nhưng không ai được định nghĩa là ai; "người bảo trợ dự án" / "CIO" / "sponsor".

Thuật ngữ chưa giải thích hoặc chưa định nghĩa:
- **CoE** (nhắc 3 bài, dùng như một nhóm cụ thể "nhóm CoE", "họp với CoE"): không định nghĩa (Center of Excellence?). Ai là CoE: nội bộ hay nhà cung cấp? Bài 07: "Buổi trao đổi với CoE (30 phút, chuyên gia tư vấn chủ trì)".
- **Code 201** (bài 04, hai lần): là buổi chia sẻ nào? Không có giải thích hoặc nội dung.
- **Activation Summary** (bài 03), **Delivery Plan Pack** (là tên riêng của chương trình gốc).
- **Ngày 60**: bài 03 nói "mục tiêu đề xuất cho Ngày 60" nhưng không có kế hoạch cho Ngày 60 và 90 ngoài một câu ở bài 05/06.

Chính tả: không thấy lỗi chính tả rõ. Có vài chỗ trộn dấu: "BÀI 7/7" (07) so với "BÀI 1 / 7" (01-06) không nhất quán khoảng trắng.

### Ảnh & minh họa
Không có ảnh (xác nhận). Chỗ cần nhất:
1. **Đồ thị đường cong tiếp nhận 4 giai đoạn** (bài 04): trục tuần, đường "nhịp chững tuần 1", "plateau", có và không có can thiệp của champion.
2. **Dòng thời gian 30 ngày** (bài 07): khảo sát, Tuần 1, 2-3, 4, Ngày 30, đánh dấu họp CoE ngày 8/15, office hours, mốc chỉ định champion, gửi báo cáo 48 giờ trước. Đây là bài cần sơ đồ nhất.
3. **Sơ đồ ma trận "cấu trúc vs nhỏ giọt" × "đo được vs không đo được"** (bài 01) để người học "định vị" use case.
4. **Khung bốn nhóm chỉ số** (bài 03): bảng hoặc hình với nguồn dữ liệu (git/JIRA/OTel/khảo sát) tương ứng.
5. **Trước/sau của pilot** (baseline Ngày 1 và Ngày 30): biểu đồ mẫu có số liệu mẫu cho một trang "bảng đánh giá Ngày 30".
6. **Mẫu một trang "Delivery Plan Pack"** hoặc bảng khung 4 phần (ảnh hoặc template).
7. **Ảnh chụp** màn hình dashboard sử dụng/ OpenTelemetry của Claude Code, hoặc ví dụ CLAUDE.md thật.
8. **Sơ đồ chuyển giao office hours** (consultant dẫn -> cùng điều phối -> champion tự chạy).

### Hands-on / thực hành
- Bài tập chính là Delivery Plan Pack (4 phần). Ý tưởng tốt, có thể kéo ra thực tế.
- **Vấn đề khi tự học offline:** (a) cần một đội lập trình, một repo, một sponsor thật hoặc người học phải tự bịa số liệu; (b) không có mẫu (template) hoặc ví dụ đã điền cho từng phần; (c) khóa này không có file đính kèm (0 file, trong khi README gốc nói bộ có 3 file thực hành ở khóa khác); (d) kiểm tra "hãy lấy một bản mô tả yêu cầu mẫu của khách hàng" (bài 07) nhưng không cung cấp bản mô tả mẫu nào; (e) không có tiêu chí tự chấm.
- Bài 01-04: mô phỏng 3 quyết định/bài là dạng bài tập hay (nhập vai), nhưng offline chỉ còn đọc đáp án; không có cơ chế tự thử.
- **Phù hợp bối cảnh doanh nghiệp Việt Nam:**
  - Điểm cộng: tên công ty ví dụ Việt hóa một phần (Minh Việt, An Phát), lập luận "baseline trước, đo khách quan" là phổ quát.
  - Điểm trừ nhiều: (1) không có tiền tệ/ngân sách bằng VND, không có ví dụ chi phí license hoặc token so với lương kỹ sư Việt Nam; (2) ngưỡng "ít nhất 15 dev" và "1-2 champion cho mỗi 50 dev" không phù hợp phần lớn công ty Việt (đội 5-15 người, đa số là công ty gia công hoặc SME), bài không đưa phương án cho đội nhỏ; (3) không có yếu tố pháp lý/dữ liệu cho Việt Nam (ví dụ Nghị định 13/2023 về bảo vệ dữ liệu cá nhân, điều khoản bảo mật với khách hàng nước ngoài của công ty gia công, yêu cầu lưu trữ dữ liệu) - tôi không thấy có từ nào trong khóa; (4) khung "gia hạn hợp đồng/mua sắm/CIO" của nhà cung cấp SaaS không khớp cách một doanh nghiệp Việt tự đánh giá pilot nội bộ (thường qua sếp trực tiếp/Ban giám đốc, ngân sách theo quý); (5) ví dụ SaaS lớn (Rakuten, League, Voxfield) xa với thực tế doanh nghiệp Việt, chưa có đối trọng địa phương.
  - Giả định hạ tầng: Jira, GitHub/PR analytics, proxy công ty, OpenTelemetry. Đa số đội nhỏ ở VN chỉ có GitHub/GitLab và Trello hoặc Jira Cloud; bài chưa nói cách đo baseline bằng công cụ tối thiểu (ví dụ xuất lịch sử PR bằng `gh`/script).

### Quiz / kiểm tra
Có đáp án? Có trong HTML (thuộc tính `data-points` và `data-correct`), nhưng không có trong md và không hiển thị được khi không có script.

Đáp án và lời giải (đã kiểm tra trong HTML):
- Bài 01 (Arvana): A=0, B=2, C=1. B (Java -> Spring Boot) đúng; C (làm cả hai) được 1 điểm. Hợp lý. Tuy nhiên đề nêu "cả nhóm đã khảo sát phạm vi suốt tám tháng" - chi tiết gây nhiễu: tám tháng khảo sát có thể là dấu hiệu rủi ro (phạm vi chưa chốt) chứ không phải điểm cộng. Không có phần giải thích về chi tiết này.
- Bài 02 (Minh Việt): A=2 (16 dev trực tiếp phụ trách), B=1 hoặc 0, C=0. Đúng. Nhưng chỉ có 16 dev vừa đủ ngưỡng 15, nên tình huống quá "may" khớp quy tắc.
- Bài 03 (Voxfield): A (time to market) đúng. Như đã nói ở trên, time to market khó đo trong 30 ngày với baseline 24 ngày làm việc. Câu hỏi nên đổi sang chỉ số khả thi (ví dụ thời gian chu kỳ PR hoặc ticket-to-merge).
- Bài 04 (An Phát): B (plateau, cần Code 201) đúng; lời giải thích "Ngày thứ 16 không hề quá sớm" hợp lý, nhưng "Code 201" là buổi chưa có định nghĩa.
- Bài 05 Đúng/Sai: cả 3 nhận định đều có đáp án Sai (tôi trích từ `data-correct="false"` ở cả ba). Một bộ câu hỏi toàn đáp án giống nhau dễ đoán. Ngoài ra nhận định 2 mâu thuẫn với phần thân bài (xem ở mục "Kiến thức" số 5).
- Bài 06 (chọn 3 trong 6): 1, 3, 5 là đúng (nhãn CAO); nhưng nhãn CAO/THẤP in sẵn nên lộ đáp án.
- Đo hiểu thật hay nhớ máy: phần mô phỏng tốt hơn quiz ghi nhớ, đòi hỏi phân tích (đọc số liệu plateau, chọn chỉ số tiêu điểm). Nhưng vì lời giải hiện sẵn nên mất giá trị. Mỗi lựa chọn đều có một câu giải thích, là điểm hay để giữ lại ở dạng đáp án in sẵn.

### Trải nghiệm người học
Phù hợp với một consultant triển khai nhiều hơn là người học tự học. Người học sẽ thấy: tương tác chết, "bạn" đổi vai, thuật ngữ nội bộ không giải thích, hồ sơ bài tập không có mẫu, và không có điểm kết thúc ("Hoàn thành bài 6/7" nhưng bài 07 không có nút hay phần đóng). Điểm mạnh là cách dạy theo tình huống và kết nối từ bài 01 đến 07 chặt.

## B3. Vấn đề theo mức độ

### NGHIÊM TRỌNG
1. **Khóa không phù hợp với tiêu đề/đối tượng**: tên và mô tả nói "triển khai thử nghiệm AI" chung nhưng nội dung là cẩm nang 30 ngày cho Claude Code do consultant nhà cung cấp dẫn dắt. Đề xuất: đổi tên và mô tả (ví dụ "Lộ trình pilot Claude Code cho đội lập trình trong 30 ngày"); thêm bài mở đầu xác định "bạn" là ai; chuẩn hóa vai (người phụ trách triển khai nội bộ) và đổi cụm "khách hàng/gia hạn hợp đồng/chuyên gia tư vấn" thành "sponsor/duyệt đầu tư tiếp/đội hỗ trợ".
2. **Bài "Đo lường ROI" thiếu vế chi phí và công thức ROI** (10/03). Đề xuất: thêm một mục "Từ năng suất sang ROI": chi phí (license/API, giờ champion, đào tạo, thời gian cài đặt), lợi ích (giờ tiết kiệm x chi phí giờ, rút ngắn thời gian giao), ví dụ tính bằng VND, và cách trình bày dưới dạng khoảng (thận trọng/lạc quan).
3. **Tương tác và đáp án không dùng được offline** (10/01-06): mọi phương án hiện sẵn lời giải, bộ đếm điểm cố định "0/6", nhãn CAO/THẤP in sẵn. Đề xuất: giữ nguyên các lời giải nhưng đưa vào mục "Đáp án và giải thích" cuối bài, che nội dung gợi ý trong phần đề (dùng `<details>`), in điểm của từng phương án vào md.
4. **Tham chiếu chéo sai sang các khóa khác** (10/05 "Khóa 4 và Khóa 5", 10/07 "Khóa 3"). Đề xuất: thay bằng liên kết đến khóa 06/07 (Claude Code), 09 (Skills), 03 (nếu đúng là cấu hình triển khai thì cần xác định lại).
5. **Thiếu hoàn toàn bảo mật, dữ liệu và tuân thủ** trong một khóa đưa AI vào mã nguồn thật, mà mô tả README hứa "kiểm soát rủi ro". Đề xuất: thêm một bài hoặc ít nhất một mục trong bài 06: phân loại mã nguồn/dữ liệu được phép, phê duyệt của bảo mật thông tin, NDA khách hàng (đặc biệt công ty gia công), pháp lý dữ liệu Việt Nam (cần kiểm chứng với bộ phận pháp chế), cấu hình quyền và auto mode cho quản trị viên.

### TRUNG BÌNH
6. Bốn tuyên bố số liệu và quy tắc ngón tay cái được trình bày như chuẩn (15 dev, "ý nghĩa thống kê", 1-2 champion cho mỗi 50 dev, 25-30 ngày): cần ghi rõ "heuristic" và có phương án cho đội nhỏ 5-10 người.
7. Time to market không đo được trong 30 ngày (bài 03 + mô phỏng Voxfield). Đổi chỉ số hoặc đổi baseline.
8. Giai đoạn đánh số không nhất quán (bài 04 vs 07 vs 02/05/06); số tài liệu bàn giao "ba" vs "bốn"; mốc champion Ngày 15 vs "tuần thứ ba". Đề xuất: một bảng timeline duy nhất ở đầu khóa.
9. Mâu thuẫn "CLAUDE.md hoàn thiện" vs "tài sản sống" (bài 05, kèm câu Đúng/Sai).
10. Thuật ngữ không giải thích: CoE, Code 201, Activation Summary, Ngày 60; nên có bảng thuật ngữ đầu khóa.
11. Delivery Plan Pack: không có template và không có ví dụ đã điền; bài 07 hứa ghép nhưng không ghép, hứa "bàn giao plugin" nhưng không có. Đề xuất: thêm file mẫu (md hoặc xlsx) và một Delivery Plan Pack mẫu hoàn chỉnh cho công ty "Minh Việt".
12. Không có nội dung bối cảnh Việt Nam (VND, quy mô đội, công ty gia công, pháp lý). Đề xuất: thêm 1-2 case Việt (có thể hư cấu, đánh dấu rõ) và một khung chi phí bằng VND.
13. Ví dụ kỹ thuật chưa chuẩn: "Java sang Spring Boot"; hai mô hình "Hiện đại hóa" và "Di trú" chồng nhau.
14. Danh sách bị dính thành đoạn văn (bài 06 "bốn tài liệu", bài 07 "CoE" và "Office hours"); cần dựng lại.
15. Thiếu toàn bộ hình minh họa (mục B2).

### NHỎ
16. Nhãn "Tình huống giả lập/mô phỏng/thực tế" không thống nhất; "BÀI 7/7" vs "BÀI 1 / 7".
17. Chuỗi từ vựng "nhỏ giọt", "trụ vững", "giậm chân tại chỗ", "khả năng quan sát hệ thống", "mạng lưới" (xem phần Tiếng Việt).
18. Tên bài "Tiếp theo" ở cuối vài bài không khớp tên bài thật.
19. Số liệu "League giảm một nửa" không có nguồn, cần kiểm chứng.
20. Câu Đúng/Sai bài 05 cả 3 đều "Sai".
21. Chưa nêu rõ "Ngày 30" tính từ kickoff hay từ cài đặt.

## B4. Kết luận khóa 10
**Chưa ok để phát hành.** Mạch sư phạm tốt và nội dung về Claude Code khớp tài liệu hiện hành, nhưng khóa bị định vị sai (tên nói pilot AI, ruột là Claude Code activation dành cho consultant), thiếu vế chi phí của ROI, thiếu bảo mật và tuân thủ, tham chiếu chéo sai, và phần tương tác/đáp án không dùng được offline.

3 việc nên làm đầu tiên:
1. Định vị lại: đổi tên và mô tả khóa, thêm bài giới thiệu nói rõ đối tượng, và đổi giọng "consultant - khách hàng" thành vai nội bộ doanh nghiệp (sponsor, người phụ trách triển khai, champion).
2. Bổ sung nội dung còn thiếu: mục chi phí/công thức ROI bằng VND ở bài 03, mục bảo mật/dữ liệu/tuân thủ ở bài 06, phương án cho đội nhỏ ở bài 02; sửa tham chiếu "Khóa 3/4/5", thống nhất timeline và số tài liệu bàn giao.
3. Sửa phần thực hành và kiểm tra: dựng template Delivery Plan Pack kèm một bản mẫu đã điền, chuyển các lời giải sang mục "Đáp án và giải thích" in sẵn (kèm điểm), thêm 3-4 sơ đồ (timeline 30 ngày, đường cong tiếp nhận, khung chỉ số, ma trận use case).

---

## Phụ lục: bằng chứng kỹ thuật đã dùng
- Đếm `<script>`: khóa 03 và 10 đều 0 (tất cả html).
- Tìm CSS widget: không có lớp `.flip-*`, `.tab-*`, `.bucket*`, `.mc-opt`, `.cs-*` trong `<style>` của các trang.
- Đáp án ẩn trong html khóa 10: `data-points` 0/1/2 ở bài 01-04, `data-correct` ở bài 05 (cả ba "false") và bài 06 (true, false, true, false, true, false). Khóa 03: không có thuộc tính đáp án nào ở bài 08, 11, 12.
- Hỏng định dạng khóa 03: `lessons/06_memory.html` có `<h2 class="section-h">` chứa cả thân bài, `<h2></h2>` rỗng, `<p>.</p>`; `lessons/10_context_limits_...html` có `<h2>` chứa "Khởi tạo lại (Restart). ..."; `lessons/11_exercise_...html` có `<h2>` chứa đoạn "Phần 2".
- Tài liệu đối chiếu: platform.claude.com/docs/en/about-claude/models/overview (lineup Fable 5.2/Opus 5.5/Sonnet 5.5/Haiku 5.5, context 1M); code.claude.com/docs/en/permission-modes (6 chế độ, auto mặc định từ v2.1.283); support.claude.com (Memory và chat search, usage and length limits); trang case study Rakuten của Anthropic (24 -> 5 ngày làm việc).
