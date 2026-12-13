# Tổng hợp review — "Làm chủ Claude thực chiến" (11 khóa)

Ngày review: 13/12/2026 · Repo: LaPhuocLoc/Nhap-Mon-Claude (commit d625e6c, private)
Người review: 9 agent Sonnet 5.5 (effort high), mỗi agent đọc toàn bộ bài của 1–2 khóa. Opus tổng hợp và tự kiểm tra lại các kết luận quan trọng.
Báo cáo chi tiết từng khóa (có dẫn chứng file và trích dẫn): thư mục `review_chi_tiet/`.

## 1. Kết luận một dòng

**Chưa khóa nào đủ chuẩn phát hành.** Phần chữ (tiếng Việt, mạch bài) đạt khoảng 7/10. Các phần làm khóa học khác với bài viết thì gần như đều hỏng hoặc thiếu: quiz, tương tác, thực hành, hình ảnh. Nhiều lỗi lặp lại ở mọi khóa, nên nguyên nhân nằm ở **quy trình chuyển đổi** chứ không ở từng bài.

## 2. Bảng điểm (/10)

| Khóa | Kiến thức | Cấu trúc | Tiếng Việt | Ảnh | Hands-on | Quiz | UX | **TB** |
|---|---|---|---|---|---|---|---|---|
| 01 Bản chất & giới hạn AI | 7 | 5 | 7 | 3 | 4 | 1 | 4 | **4.4** |
| 02 Tư duy cho người xây SP | 7 | 7 | 7 | 2 | 6 | 1 | 5 | **5.0** |
| 03 Hệ sinh thái & Model | 5.5 | 6.5 | 6.5 | 2 | 3.5 | 3 | 4 | **4.4** |
| 04 Chọn model | 6 | 7 | 8 | 2 | 6 | 0 | 5 | **4.9** |
| 05 Claude API | 6 | 7.5 | 7.5 | 6 | 4.5 | 1 | 5.5 | **5.4** |
| 06 Nhập môn Claude Code | 6.5 | 7.5 | 7 | 6.5 | 4 | 1 | 5.5 | **5.4** |
| 07 Claude Code thực chiến | 7 | 6.5 | 6.5 | 3 | 4 | 1 | 5 | **4.7** |
| 08 MCP | 7 | 7 | 7 | 6 | 6 | 1 | 6 | **5.7** |
| 09 Agent Skills | 6.5 | 7.5 | 7 | 6 | 4.5 | 1 | 5.5 | **5.4** |
| 10 Lộ trình pilot AI | 6.5 | 7 | 7 | 2 | 4 | 4.5 | 4.5 | **5.1** |
| 11 Claude toàn doanh nghiệp | 5 | 4.5 | 6.5 | 3.5 | 5 | 1 | 4.5 | **4.3** |
| **Trung bình** | **6.4** | **6.7** | **7.0** | **3.8** | **4.7** | **1.4** | **5.0** | |

Điểm mạnh: tiếng Việt tự nhiên, không phải dịch máy. Mạch bài đa số hợp lý. Không có link ảnh gãy (đã kiểm 1.619 tham chiếu). Không lộ API key. Có những bài sâu, chính xác, như bài hooks của khóa 07 và phần cốt lõi MCP của khóa 08.

## 3. Mười vấn đề hệ thống (gặp ở nhiều khóa)

1. **Quiz rỗng ở 7/11 khóa**: 01, 02, 05, 06, 07, 08 chỉ còn câu "không có nội dung offline" (54–66 chữ). Khóa 04, 09, 11 không có quiz. Khóa 03 và 10 có quiz nhưng không có đáp án, hoặc lộ sẵn đáp án, và có câu sai hoặc mơ hồ. Khóa 02 còn hứa "nhận chứng chỉ".
2. **Mất toàn bộ tương tác**: 0 thẻ `<script>`, CSS của widget cũng mất. Nặng nhất ở khóa 01 (bài 05 Markov, 07, 09, 11, 12 mất nội dung thật; phần temperature/sampling mất hẳn), 02 (3 widget), 03 (bài 08, 11, 12) và 04 (slider, sơ đồ thành chữ dính liền).
3. **Dấu vết nền tảng gốc còn sót**: 84 file HTML còn thẻ `sjwc-*` hoặc `csrfmiddlewaretoken`. Còn ghi chú nội bộ như "không nằm trong phạm vi thi", "Module 3", "Lộ trình Associate", và tên, đường dẫn của giảng viên gốc (`Lewis Menelaws`, `C:/Users/lewis`).
4. **Nguồn gốc và bản quyền**: toàn bộ là bản dịch hoặc phóng tác khóa Anthropic Academy nhưng **không ghi nguồn ở đâu cả**. 7 ảnh khóa 11 là slide Anthropic có chữ **"CONFIDENTIAL"** (đã tự xác nhận).
5. **Model và tính năng lỗi thời, lẫn lộn**: cùng một bài có ID từ 4-5, 4-6, 4-7 đến 5-5. Có ID không hợp lệ (`claude-sonnet-5`). Khóa 03 dạy 3 bậc model, trong khi hiện tại có 4 bậc (thêm Fable). Gói Premium Seats ở khóa 11 có thể đã cũ. Bài 03 của khóa 08 vẫn liệt kê WebSockets là transport của MCP.
6. **Không có môi trường thực hành**: khóa 05, 06, 07, 09 không có starter hay repo mẫu, ví dụ dựa vào project riêng của giảng viên. Zip của khóa 08 thiếu `import Field`, người học sẽ lỗi ngay bài 05. Zip của khóa 11 chỉ có 3 file emoji Slack.
7. **Code mẫu hỏng hoặc sai**:
   - TypeScript bị cắt dở ở khóa 05 bài 06 và 09.
   - Hook mẫu khóa 06 có JSON hỏng và regex bỏ lọt `--force` đặt ở cuối lệnh.
   - Đường dẫn `.CLAUDE.md` sai ở khóa 06.
   - Workflow CI "Daily Report" khóa 07 không có quyền chạy Bash.
   - Khóa 09 có `rm` thiếu `-r` và hướng dẫn `chmod` trên PowerShell.
8. **Mâu thuẫn giữa các khóa và giữa các bài**:
   - Khóa 03 nói "bắt đầu với Sonnet", khóa 04 nói "bắt đầu với Opus".
   - Mode mặc định là auto hay manual, mỗi bài nói một kiểu (khóa 06, 07).
   - Thứ tự ưu tiên skill có 3 phiên bản khác nhau (khóa 09).
   - Số thứ tự khóa được tham chiếu sai (khóa 10).
   - Khóa 01 và 02 tham chiếu vòng nhau.
   - Khóa 10 và 11 trùng nhau khoảng 25–30%.
9. **Metadata sai**:
   - Thời lượng ghi trong README thấp hơn thực tế 3–6 lần (khóa 02 ghi 45 phút, thực tế khoảng 270 phút; khóa 05 ghi 90 phút, thực tế 5–8 giờ).
   - Mọi bài đều gắn nhãn "Bài học tương tác" dù không còn tương tác.
   - Nhãn "offline" nhưng thực tế cần API key và Internet.
10. **Hình ảnh**:
   - 6/11 khóa không có ảnh nào. Khóa 01 chỉ có 4 icon trang trí.
   - Ảnh còn lại 100% chữ tiếng Anh, một số là khung hình cắt từ video, bị mờ hoặc đang tải dở.
   - Khóa 06 dùng 32 ảnh JPG 4K, nặng 26 MB; nén lại sẽ còn khoảng 4–5 MB.

Phụ: thuật ngữ chưa thống nhất (file/tệp, subagent/tác nhân, thinking/suy luận/tư duy, Judgment/Discernment). Văn hơi dài, giọng "quảng cáo" (chữ "ngay" lặp 36 lần trong một khóa). Còn sót khối tiếng Anh chưa dịch. Gần như không có bối cảnh Việt Nam (VND, pháp lý dữ liệu, đội nhỏ).

## 4. Lỗi chặn phát hành (P0) theo khóa

| Khóa | P0 |
|---|---|
| 01 | Quiz rỗng. Bài 05/07/09/11/12 mất nội dung do widget. |
| 02 | Quiz rỗng. 3 widget mất nội dung. Ví dụ knowledge cutoff tự mâu thuẫn. |
| 03 | Model 3 bậc lỗi thời. Quiz/bài 08/11 không có đáp án. Vỡ định dạng bài 06/10/11. Ghi chú nội bộ lọt vào bài. |
| 04 | Chỉ có 1 bài, mâu thuẫn với khóa 03. Nên gộp vào khóa 03. |
| 05 | Quiz rỗng. TS bị cắt (bài 06, 09). ID model lẫn lộn. `.env.local` và `dotenv` không khớp nhau. Không có starter. |
| 06 | Quiz rỗng. Sai đường dẫn CLAUDE.md. Hook mẫu có bug. Widget bài 07 chết. |
| 07 | Quiz rỗng. Workflow CI không chạy được. Không có repo mẫu. Mâu thuẫn `manual`/`default`. |
| 08 | Quiz rỗng, bài 07 là khảo sát rỗng. Zip thiếu import. Model trong `.env` cũ. Sai danh sách transport. |
| 09 | Không có quiz. Sai đường dẫn skill trong plugin. 3 kiểu thứ tự ưu tiên. Lệnh sai. Không có skill mẫu. |
| 10 | Định vị sai: tên là "pilot AI" nhưng nội dung là cẩm nang kích hoạt Claude Code theo giọng vendor. ROI không tính chi phí. Thiếu bảo mật. |
| 11 | Ảnh CONFIDENTIAL. Khuyên làm khảo sát baseline sau khi triển khai (sai logic). Mô hình seat có thể đã cũ. Checklist mất link. Bài 08–13 quá mỏng. |

## 5. Mục cần kiểm chứng (agent không chắc, chưa xác nhận)

- Spec MCP mới đã bỏ handshake `initialize` hay chưa.
- SDK MCP v2 đổi FastMCP thành MCPServer.
- Mô hình seat Enterprise hiện tại.
- `budget_tokens` trên dòng 5.x.
- Tên beta header và tool có ngày trong khóa 05.
- Các số liệu nghiên cứu (Deloitte 44%, "tụt hơn 30%"…).

Danh sách đầy đủ nằm trong từng file chi tiết.

## 6. Brainstorm: làm gì tiếp

### Câu hỏi gốc cần trả lời trước: khóa này là gì?
Khóa gốc của Anthropic Academy miễn phí, bằng tiếng Anh. Người Việt cũng có thể nhờ chính Claude dịch tại chỗ. Vì vậy **chỉ dịch thì không đủ giá trị**. Giá trị phải đến từ những thứ bản gốc không có: bối cảnh Việt Nam, project thực hành xuyên suốt, nội dung luôn cập nhật, quiz và lab chạy được.

| Hướng | Mô tả | Công sức | Rủi ro bản quyền | Giá trị khác biệt |
|---|---|---|---|---|
| A. Bản dịch sửa lỗi | Giữ sát bản gốc, chỉ sửa lỗi chuyển đổi, ghi nguồn, dùng nội bộ hoặc private | Thấp | Còn (cần xin phép nếu chia sẻ) | Thấp |
| B. Viết lại thành khóa của riêng mình | Lấy Academy làm khung kiến thức, tự viết, tự vẽ, ví dụ Việt Nam | Cao | Thấp | Cao |
| **C. Lai (đề xuất)** | Làm lại sâu 5 khóa kỹ thuật (05–09) quanh 1 project Việt; gộp các khóa nền tảng và doanh nghiệp, viết lại gọn | Trung bình | Thấp | Cao |

### Tái cấu trúc đề xuất: từ 11 khóa xuống 8
- Gộp **03 + 04**: một bài chọn model duy nhất, lineup 4 bậc, ghi ngày cập nhật.
- **01 và 02**: bỏ phần trùng nhau, bỏ tham chiếu vòng.
- **06 → 07**: thành lộ trình 2 cấp, ghi rõ khóa tiên quyết.
- Gộp **10 + 11**: "Triển khai AI trong doanh nghiệp Việt" với 2 nhánh (đội dev / toàn công ty), có VND, pháp lý dữ liệu Việt Nam và phương án cho đội nhỏ.

### Sửa một lần, áp dụng cho mọi khóa (đòn bẩy lớn nhất)
1. **Pipeline md → html**: lấy markdown làm nguồn duy nhất, sinh HTML từ một template chung (mục lục, nút trước/sau, khối quiz, callout). Cách này dọn sạch rác `sjwc`/csrf và giữ md với html luôn đồng bộ.
2. **Nguồn chân lý chung**: `models.md` (ID và lineup model), `glossary.md` (thuật ngữ), ghi "cập nhật lần cuối" ở từng bài.
3. **Ngân hàng quiz**: mỗi khóa 10–20 câu tình huống có giải thích. Mỗi bài thêm vài câu kiểm tra nhanh. Dùng một engine JS nhỏ chạy được offline, hoặc `<details>` tĩnh.
4. **Widget**: chỉ dựng lại 4–6 widget đáng giá (Markov/sampling, embeddings, steerability, kéo thả chọn tính năng) bằng JS tự chứa. Các widget còn lại chuyển thành nội dung tĩnh.
5. **Project xuyên suốt**: khóa 02 đã có dự án "phòng khám", tận dụng luôn.
   - 05: dựng backend gọi API.
   - 06–07: phát triển tiếp bằng Claude Code.
   - 08: MCP server tra lịch hẹn.
   - 09: skill đóng gói quy trình.
   - Mỗi khóa có nhánh `starter` và `solution`.
6. **QA tự động**:
   - Script kiểm link, metadata và thời lượng.
   - Lint ID model và thuật ngữ.
   - CI chạy code mẫu trên máy sạch.
   - Mỗi lần có model hay tính năng mới, chạy lại vòng agent review.
7. **Hình ảnh**:
   - Thay slide gốc bằng sơ đồ tiếng Việt tự vẽ (SVG/Mermaid).
   - Chụp lại màn hình UI mới.
   - Nén ảnh: khóa 06 từ 26 MB xuống còn khoảng 5 MB.

### Lộ trình gợi ý
- **GĐ0 (ngay)**: chốt hướng. Gỡ 7 ảnh CONFIDENTIAL. Thêm ghi nguồn. Giữ repo private đến khi xử lý xong bản quyền.
- **GĐ1 "hết hỏng"**: làm pipeline, quiz, sửa các lỗi P0 về code và kiến thức, chuẩn hóa model, sửa metadata.
- **GĐ2 "đáng học"**: tái cấu trúc, làm project xuyên suốt và starter.
- **GĐ3 "khác biệt"**: thêm bối cảnh Việt Nam, sơ đồ, widget.
- **GĐ4 "kiểm chứng thật"**: cho 5–10 người học thật học thử, đo tỷ lệ hoàn thành, điểm quiz và chỗ bị kẹt. Review bằng AI không thay được bước này.

## 7. Phân tích lần 2 theo 4 ý của tác giả (13/12/2026)

Đã chốt: đi theo hướng C. Dữ liệu kiểm kê chi tiết nằm trong thư mục `kiem_ke/` (các file CSV ảnh, lệnh theo hệ điều hành, ví dụ công ty/nhân vật).

### Ý 1: Gỡ hết ảnh, vẽ lại bằng code
Kết quả kiểm kê 131 ảnh:

| Cách thay | Số ảnh | Ghi chú |
|---|---|---|
| Bỏ đi | 16 | Toàn bộ thuộc khóa 01: 4 icon trang trí bị nhân bản thành 16 file |
| Chuyển thành code block | 13 | Dễ, gần như không tốn công |
| Vẽ lại sơ đồ (SVG) | 25 | Vài sơ đồ trùng nhau (khóa 08) nên dựng component dùng chung |
| Slide → card/bảng/callout HTML | 22 | Gồm 7 slide CONFIDENTIAL của khóa 11 |
| Chạy lệnh thật → khối terminal HTML | 30 | Cần project mẫu để có output thật |
| Chụp app thật | 8 | VS Code, JetBrains, MCP Inspector, Claude Code app |
| Mockup UI | 17 | **16/17 thuộc khóa 05**: app demo riêng của giảng viên (Meridian, Managed Agents) |

- Có 18 ảnh chứa thông tin mà phần chữ của bài không có. Phải chuyển thông tin đó vào nội dung bài, không chỉ vẽ lại ảnh.
- **Không có ảnh nào cần tài khoản Enterprise hay Team.**
- Lưu ý về design system: hai file tokens trích từ anthropic.com. Dùng nguyên bản thì khóa học sẽ trông như tài liệu chính thức của Anthropic. Font Anthropic Serif/Sans không được phép dùng, còn font thay thế (Georgia/Inter) hỗ trợ dấu tiếng Việt chưa chắc ổn. Đề xuất giữ tinh thần "editorial ấm" nhưng có nhận diện riêng:
  - một màu nhấn khác;
  - cặp font hỗ trợ đầy đủ tiếng Việt, tự host để chạy offline.
- shadcn là thư viện React. Trang tĩnh offline thì HTML/CSS cùng tokens và Lucide nhúng trực tiếp dạng SVG là đủ, không cần bước build.
- Bản `.md` không hiển thị được component HTML. Nên vẽ sơ đồ thành file SVG độc lập để dùng được ở cả md, html và GitHub.
- Ảnh terminal và app chụp thật sẽ lộ username, đường dẫn, email. Cần một bước che thông tin. Ghi phiên bản và ngày chụp để biết khi nào lỗi thời.

### Ý 2: Giao phần viết content cho agy
- `agy -p` chạy được ở chế độ không tương tác (Gemini, khoảng 8 giây mỗi lượt), nên Claude điều phối được.
- Đã làm bài A/B mù với cùng một đề: thư mục `ab_test_van_phong/`. Hai bản có chất lượng ngang nhau, và cả hai cùng chọn phép so sánh "mặt bàn làm việc".
- Lỗi tiếng Việt tìm được ở lần review 1 (văn dài dòng, cấu trúc câu dịch, thuật ngữ lệch nhau) là lỗi quy trình. Một style guide cùng glossary sẽ xử lý được, model nào viết cũng vậy.
- Rủi ro thật nằm ở **độ chính xác kỹ thuật**. Người viết văn dễ "sửa cho hay" và vô tình làm sai lệnh hoặc tên tính năng.
- Đề xuất pipeline:
  1. Claude soạn fact sheet, khung bài và code đã chạy thật.
  2. agy chỉ viết phần văn xuôi dựa trên fact sheet. Code block và lệnh bị khóa, có kiểm tra diff để chắc không bị đổi.
  3. Claude kiểm chứng lại với docs.
  4. Chạy lint thuật ngữ.

### Ý 3: Lệnh viết cho macOS, có ghi chú Windows
- Kiểm kê 129 chỗ có lệnh:
  - 75 chỗ giống nhau trên mọi hệ điều hành;
  - 36 chỗ chỉ có lệnh macOS;
  - 9 chỗ đã có cả hai;
  - 4 chỗ chỉ có Windows, đều mang đường dẫn `C:\Users\lewis` của giảng viên gốc;
  - 2 chỗ gán sai hệ điều hành.
- Chỉ khóa 05–09 có lệnh. Các khóa 01–04, 10, 11 hầu như không có.
- Còn thiếu: lệnh cài Node, Python, uv, jq cho cả hai hệ điều hành; các script hook viết bằng bash/jq chưa có bản Windows.
- Đề xuất: dùng một component tab "macOS / Windows (PowerShell)". Phần Windows không chạy thử được trên MacBook, nên chạy kiểm chứng bằng runner `windows-latest` của GitHub Actions. Chỗ nào chưa chạy thử thì ghi rõ.

### Ý 4: Chỉ dùng công ty/bối cảnh khi cần cho thực hành, đặt tên tiếng Anh
- Kiểm kê 43 thực thể:
  - chỉ có 2 "công ty ma" tiếng Việt (Minh Việt, An Phát, cùng ở khóa 10);
  - thực thể bịa lớn nhất là hệ sinh thái **Meridian** (khóa 05), vốn đã đặt tên tiếng Anh;
  - 11 công ty thật được nhắc tới nhưng không có nguồn; chỉ Deloitte có nguồn.
- Nhìn từ dữ liệu, vấn đề không nằm ở chuyện tên tiếng Việt hay tiếng Anh. Nó nằm ở 2 chỗ:
  - **chiều sâu giả**: nhân viên giả, số liệu giả kể như thật;
  - **người học không chạm được vào ví dụ**: app Meridian chỉ có trong ảnh.
- Đề xuất quy tắc: một ví dụ chỉ được dùng nếu thỏa một trong ba điều kiện:
  - (a) có thật và công khai: case study có nguồn, repo open-source, dataset mẫu công khai;
  - (b) do chính người học tự dựng ra trong bài;
  - (c) chỉ là nhãn tối thiểu trong đề bài thực hành, tên tiếng Anh, không kèm câu chuyện.
- Áp dụng quy tắc trên thì 16 mockup Meridian không cần vẽ lại nữa. Làm lại phần hands-on của khóa 05 để người học tự dựng app, ảnh sẽ là output thật của chính app đó. Ý 1 nhờ vậy cũng nhẹ đi.
- Ví dụ xuyên suốt chỉ thật sự cần ở khóa 02 (Clinic Wait Time) và khóa 08 (chatbot MCP, đã có zip). Khóa 06, 07, 09 nên dùng một repo open-source thật. Khóa 01, 03, 04, 10, 11 không cần.
- Bối cảnh Việt Nam nên đến từ những thứ có thật, không bịa: giá quy ra VND, luật bảo vệ dữ liệu cá nhân của Việt Nam, xử lý văn bản tiếng Việt (ví dụ đo số token của tiếng Việt so với tiếng Anh bằng API đếm token).

### Đề xuất pilot
Làm trọn **khóa 09** (6 bài, 12 ảnh) trước để chốt quy trình. Khóa này chạm đủ cả 4 ý:
- có sơ đồ, code, terminal và IDE;
- có lỗi lệnh sai hệ điều hành;
- cần một repo mẫu;
- có bài viết lại.

Xong pilot thì nhân quy trình ra 10 khóa còn lại.
