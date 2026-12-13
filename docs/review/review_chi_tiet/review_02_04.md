# Review chất lượng: Khóa 02 và Khóa 04 (bộ "Làm chủ Claude thực chiến")

Phạm vi đã đọc: toàn bộ 10 bài .md của khóa 02, bài .md duy nhất của khóa 04, README + index.html của hai khóa, bài 09 của khóa 03 (để so), một phần README/bài 01-02 của khóa 01 và 03 (để kiểm tra trùng lặp). Đã mở bản HTML của bài 06, 07 (khóa 02) và bài 01 (khóa 04) trong trình duyệt để xem render thật; các bài còn lại kiểm tra bằng đếm thẻ và so nội dung. Không sửa file nào trong repo.

Ghi chú về "cần kiểm chứng": tôi không có nguồn trực tuyến để đối chiếu các tính năng/giá/tên model cuối 2026, nên mọi nhận định về model/plan/tính năng mới đều đánh dấu "cần kiểm chứng". Bài 09 của khóa 03 và bài 01 của khóa 04 đều coi Fable là model có thật (khóa 03: "Claude Fable 5, phát hành chính thức ngày 09-06-2026"), nên tôi không coi "Fable" là lỗi.

---

## 0. Xác nhận lỗi "interactive không có script"

Cả hai khóa: 0 thẻ `<script>` trong mọi file HTML (kiểm tra bằng grep). Mức ảnh hưởng thực tế:

**Khóa 02**
- Không có bài nào dựa vào JS để mất ý nghĩa hoàn toàn, nhưng 3 widget bị hỏng:
  - `01_welcome...html`: khối `sb-roadmap` ("Lộ trình khóa học") không có CSS đi kèm, render thành 5 đoạn chữ rời rạc ("4D Framework cho AI Fluency / Delegation, Description... / Khả năng và giới hạn của AI..."), mất hình thức "5 thẻ nối bằng mũi tên".
  - `06_discernment_for_code.html`: widget "Năm lăng kính" (`sb-lt5`) chỉ có 5 nhãn tab (`<label for="lt0..lt4">`) nhưng KHÔNG có `<input>` nào, KHÔNG có CSS (style block chỉ 4.633 ký tự, chung với toàn site, không chứa `lt-tab`/`lt-panel`), và trong HTML chỉ có đúng 1 panel (Lăng kính 1) trên 5. Nội dung "lỗi AI thường gặp / dấu hiệu kiểm tra" của Lăng kính 2-5 bị mất hẳn khỏi cả .md lẫn .html. Trình duyệt hiển thị: "Lăng kính 1Tính toàn vẹn chức năng Lăng kính 2Mức độ sẵn sàng cho Production..." dính liền chữ. Đã xác nhận bằng ảnh chụp.
  - `07_discernment_for_user_experience.html`: widget "UX Lab" (`sb-ux4`) chỉ giữ panel 1/4 (Tính rõ ràng), 3 panel còn lại mất; còn sót 4 thẻ `<span class="custom checkbox">` rỗng; nút "Xem cách sửa" là `<label for="ux4t0">` trỏ tới input không tồn tại; lời dẫn "Hãy di chuột lên từng thành phần... nhấn Xem cách sửa" mô tả thao tác không thực hiện được. Phần "màn hình đặt đồ ăn" thành "Burger12.00 / Khoai tây chiên4.50 / Tổng cộng16.50 / [Gửi]" (một `<button>` chết). Đã xác nhận bằng ảnh chụp.
- Quiz bài 10: xem mục "Quiz" bên dưới (rỗng hoàn toàn).

**Khóa 04**
- File HTML 71 KB là bản chụp lại từ trang web gốc (đầy class Tailwind/CDS như `cds-reset cds-text-link`, `data-living-embed="How would you describe the work?"`, thẻ slider Base UI) nhưng chỉ có 4.633 ký tự CSS tối giản của site -> các thanh trượt không kéo được. Trong trình duyệt, widget "Bạn mô tả công việc của mình như thế nào?" hiện thành: 2 dòng câu hỏi + giá trị mặc định + danh sách "Các model có thể phù hợp: Fable, Opus, Sonnet, Haiku" (liệt kê CẢ BỐN model, ngược với ý nghĩa của widget là lọc ra model phù hợp) + dòng chữ rời "FableSonnetHaiku". Hai sơ đồ minh họa (trục Model/Effort; "Tác vụ được định nghĩa rõ ràng" vs "Tác vụ dài hoặc mơ hồ: 1 lượt / 6 lượt / 2 lượt") bị phẳng thành "Modelnăng lực xử lý CaoFableThấpSonnetOpusBắt đầu" và "Model nhẹ hơn6 lượtModel mạnh hơn2 lượt...". Đây là những chỗ không đọc ra được ý.
- Điểm cộng: người làm repo đã bù bằng "Ma trận tương tác (toàn bộ 16 trạng thái thanh trượt)" ở cuối bài. Đây là phần giá trị nhất của bản offline, nhưng không được giải thích là thay cho widget, và 3 hàng có ô "—" khiến người đọc không rõ là "không có ví dụ" hay "không có model phụ".

---

## 1. KHÓA 02: Tư duy làm chủ AI cho người xây dựng sản phẩm

Cấu trúc: 10 bài (8 bài nội dung + 1 bài quiz rỗng; bài 01 mở đầu). Ảnh: 0 (không có thư mục assets). Quiz: bài 10 chỉ có câu "Mục này là bài Quiz / Khảo sát tương tác trực tuyến (không có nội dung văn bản offline)".

### Điểm theo từng mặt (/10)

| Mặt | Điểm | Tóm tắt lý do |
|---|---|---|
| Kiến thức | 7 | Khung 4D, Description Chain, 6 năng lực builder, 5 lăng kính: đúng tinh thần và có giá trị. Trừ điểm vì: ví dụ knowledge cutoff tự mâu thuẫn, tên model cũ ("Sonnet 4.6"), vài chi tiết kỹ thuật cần cập nhật (FIFO, extended thinking, temperature), bài 03 trùng khóa 01, bài 08 dùng ví dụ code nội bộ khó hiểu. |
| Cấu trúc và mạch bài | 7 | Mạch 4D -> project xuyên suốt (phòng khám) rất tốt. Trừ điểm vì thời lượng ghi sai, project đánh số không đều, bài 03 chen ngang mạch, 3 bài cuối thiên về "bài giảng" hơn thực hành. |
| Tiếng Việt | 7 | Phần lớn tự nhiên, giọng "chúng mình/bạn" nhất quán. Trừ điểm vì thuật ngữ Judgment/Discernment/Description không nhất quán, một số câu dịch word-by-word, lỗi chính tả ("rành rỗi"), ví dụ song ngữ trùng lặp. |
| Ảnh và minh họa | 2 | Không có ảnh; 4D được vẽ bằng 4 sơ đồ ASCII khác nhau; 3 widget hỏng; bảng và công thức "ASCII" là hình minh họa duy nhất. |
| Hands-on | 6 | Project "Clinic Wait Time" xuyên 5 bài là thiết kế sư phạm tốt, nhưng thiếu dữ liệu/API mẫu, không nói dùng công cụ nào để build/deploy, yêu cầu người thật thử nghiệm, tổng khối lượng ~4,5 giờ. Làm offline được một phần (phần viết tài liệu), phần build/deploy thì mơ hồ. |
| Quiz/kiểm tra | 1 | Quiz rỗng; không có câu hỏi, không có đáp án; mỗi bài chỉ có "Suy ngẫm cuối bài" (câu hỏi mở, không đáp án). |
| Trải nghiệm người học | 5 | Điều hướng (trước/sau/mục lục) tốt, không có link gãy (đã kiểm tra mọi href nội bộ); dark mode; nhưng widget hỏng, "chứng chỉ" không có, độ dài thực tế 4,5 giờ nhưng README ghi 45 phút. |

### Dẫn chứng chi tiết

**Kiến thức**
- `03_ai_capabilities_limitations.md`, mục giới hạn 1: "nếu kho dữ liệu huấn luyện khả dụng dừng lại ở tháng 10/2024 (...), một mô hình có mốc cutoff vào tháng 11/2024 sẽ không được học bất kỳ dữ liệu nào từ November 2024..." Tự mâu thuẫn (dữ liệu dừng tháng 10 nhưng cutoff lại là tháng 11); có vẻ dịch lệch ví dụ gốc. Ngoài ra ví dụ 2024 đã quá cũ so với thời điểm cuối 2026. Đề xuất: viết lại thành "Nếu mô hình có mốc cutoff là tháng X, nó không biết gì về sự kiện sau tháng X" và dùng ví dụ trung tính, hoặc bỏ năm cụ thể.
- `02_the_4d_framework.md` và `03_ai_capabilities...md`: nêu `Sonnet 4.6` như model đang dùng. Khóa 04 và khóa 03 (bài 09) đã nói tới Fable/Opus mới hơn -> tên model trong khóa 02 lỗi thời hoặc ít nhất lệch với khóa 04. Cần kiểm chứng model hiện hành; đề xuất bỏ số phiên bản ("Claude Sonnet") hoặc chú thích "ví dụ tại thời điểm biên soạn".
- `03...md` mục 3: cơ chế "first-in, first-out" cho context window: là cách mô tả đơn giản hóa/cũ; các sản phẩm Claude hiện nay có thể nén (compaction) hoặc báo lỗi tùy kênh. Cần kiểm chứng; đề xuất thêm câu "tùy sản phẩm có thể tự động tóm tắt/nén hoặc báo đã đầy".
- `03...md` mục 5: "mô hình có khả năng extended thinking" và mục 4 "tham số temperature": tên gọi/khả dụng của các tham số này có thể đã đổi ở model mới (adaptive thinking, hạn chế tham số lấy mẫu). Cần kiểm chứng; đề xuất nói ở mức khái niệm ("chế độ suy luận mở rộng", "tham số điều chỉnh độ ngẫu nhiên nếu sản phẩm cho phép").
- `02...md`, bảng "Behavioral indicator prevalence" (85.7%, 51.1%, 41.1%, ...): số liệu từ nghiên cứu của Anthropic; cần kiểm chứng nguồn và nêu rõ mẫu/thời điểm. Bảng gộp "Clarifies goal before asking for help" vào Delegation (51.1%) trong khi đoạn văn ngay trước đó nói Description là nhóm "tự nhiên nhất"; người đọc dễ hiểu nhầm khi bảng không sắp theo nhóm. Đề xuất thêm 1 dòng chú thích nguồn + sắp theo nhóm D.
- Mâu thuẫn nội bộ về Diligence: `02...md` nói "ba khía cạnh thực hành (Diligence practices)"; `08...md` nói "năm khía cạnh thiết thực" và sau đó lại có "ba thói quen", "ba lớp lưới an toàn", "ba trụ cột". Đề xuất thống nhất (hoặc đặt tên phân biệt: "3 thói quen kỹ thuật", "3 lớp lưới an toàn", bỏ "ba trụ cột").
- `08...md`: "Tóm lại... ba trụ cột: kiểm chứng, minh bạch và thấu hiểu — một đầu là kiểm thử, đầu kia là khả năng quan sát hệ thống" rời rạc, không khớp với ba lớp vừa nêu (Tests/Observability/Feature flag).
- `08...md` ví dụ rà soát chia sẻ tài liệu: `documents/route.ts`, `[id]/share`, `Zustand`, "CDS components", token `bg-bg-100`, `text-text-000`, "prefix /web-api/ thay /api/ vì load balancer chặn": đây là chi tiết từ codebase nội bộ của sản phẩm gốc, người học Việt Nam không có ngữ cảnh. Làm bài nặng và khó hiểu. Đề xuất thay bằng ví dụ ngắn, tự chứa (ví dụ lỗi phân quyền "thu hồi share link").
- `04...md`: bảng "AI mạnh ở giữa, yếu ở hai đầu" cho Judgment và Shipping là "AI yếu": là khái quát hóa mang tính sư phạm, ổn nhưng nên thêm một câu "đây là xu hướng, không phải luật" vì AI agent hiện nay đã tham gia nhiều ở khâu review và triển khai (cần kiểm chứng nếu muốn giữ "quy luật cốt lõi").
- Trùng lặp liên khóa: `03_ai_capabilities_limitations.md` (pre-training, fine-tuning, next-token, context window, hallucination, knowledge cutoff) lặp lại gần hết nội dung khóa 01 ("Next Token Prediction", "Kiến thức", "Bộ nhớ làm việc") và một phần khóa 03 bài 02. Người học đi tuần tự 01 -> 02 -> 03 sẽ đọc ba lần. Đề xuất rút bài 03 xuống ~1/3, trỏ về khóa 01.
- `09...md` nhắc "phần tài liệu tham khảo của khóa học... các bản mẫu (blueprint)" và "nhận chứng chỉ hoàn thành": các thứ này không có trong repo (lessons chỉ có 10 file; README ghi "0 file").

**Cấu trúc**
- README/index: "Khoảng 45 phút". Tổng thời lượng ghi trong bài: 20 + 25 + 45 + 45 + 30 + 45 + 45 + 15 = 270 phút, chưa tính bài 01 và thời gian build thật. Sai lệch gấp ~6 lần. Đề xuất sửa README thành "khoảng 4-5 giờ" hoặc tách "đọc" và "làm".
- Project phòng khám có tên gọi không nhất quán: "Dự án Tra cứu Thời gian Chờ tại Phòng khám, Phần 1" (bài 04), "Dự án Tra cứu... Phần 2" (bài 05), bài 06 không đánh số "Phần", bài 07 "Dự án Clinic Wait Time, Phần 3", bài 08 "Phát hành ứng dụng Phòng khám", "Clinic Wait Time Checker". Đề xuất chốt 1 tên + đánh số Phần 1-5.
- Bài 06 (`Bài tập thực hành`) chỉ 1 đoạn: "Ghi lại ba điểm bạn muốn thay đổi và xác định xem mỗi điểm thuộc về lăng kính nào." Quá mỏng so với 5 lăng kính ở phần lý thuyết; nên có checklist 5 câu hỏi (như bài 07 và 08 đã làm).
- Bài 04, 05 đều dài 45 phút nhưng chỉ phần thực hành nặng; bài 09 chỉ 15 phút. Ổn nếu sửa lại README.

**Tiếng Việt**
- Câu tệ nhất (dịch song ngữ trùng lặp) ở `02...md`: "thay vì chỉ gõ chung chung `"Write a summary of the report."` / `"Write a summary of this report"` (Hãy tóm tắt báo cáo này)" -> hai câu tiếng Anh gần giống nhau xếp cạnh nhau như bản nháp chưa dọn. Sửa: giữ 1 cặp ví dụ yếu/mạnh, có bản dịch tiếng Việt ngay bên dưới.
- `03...md`: "Kết thúc pre-training, mô hình giống như một "cỗ máy hoàn thiện văn bản theo đúng nghĩa đen" cực kỳ thành thạo." (dịch `literal document completer`) -> "...mô hình trở thành một cỗ máy viết tiếp văn bản, giỏi nhưng chưa biết làm theo chỉ dẫn."
- `03...md`: "Thay vì chỉ chọn token có xác suất nối tiếp thuần túy cao nhất từ dữ liệu thô, tín hiệu ưu tiên từ con người (`human preference`) giúp mô hình ưu tiên lựa chọn token phản hồi phù hợp hơn." (lặp "ưu tiên" 2 lần) -> "Thay vì chọn token có xác suất cao nhất trong dữ liệu thô, mô hình được điều chỉnh theo đánh giá của con người để ưu tiên câu trả lời phù hợp hơn."
- `03...md` bài tập: "bạn có phát hiện ra nó nếu đây không phải là mảng bạn **rành rỗi** không?" -> "rành rẽ" / "thông thạo".
- `05...md`: "cập nhật **mỗi năm phút một lần**" (dễ đọc nhầm "năm" là năm tháng) -> "mỗi 5 phút". Cùng bài: "khi dịch vụ gặp sự cố hoặc AI ngưng hoạt động?" khó hiểu (có vẻ dịch từ "service goes down or AI is unavailable"); nên sửa "khi API phòng khám bị lỗi hoặc dịch vụ AI không phản hồi".
- `08...md`: "Tiếc nuối công sức đã bỏ ra là một trong những rào cản..."; "gạt bỏ (veto)" ổn; nhưng "đẻ ra những rắc rối mới" (bài 01) hơi suồng sã so với văn phong chung.
- Thuật ngữ không nhất quán:
  - Judgment = "Phán đoán" (bài 04, 09) nhưng "Judgment (đánh giá)" (bài 05); trong khi Discernment = "Đánh giá và chắt lọc" (bài 02) / "Đánh giá và thẩm định" (bài 01) -> hai khái niệm khác nhau cùng dùng từ "đánh giá". Đề xuất: Discernment = "Thẩm định", Judgment = "Phán đoán", dùng cố định.
  - Description = "Mô tả yêu cầu" (bài 02) vs "Mô tả và truyền đạt bối cảnh" (bài 01); bài 08 dùng "phần mô tả (Description)" cho mô tả của Pull Request, dễ nhầm với năng lực Description.
  - Builder: lúc "người xây dựng sản phẩm", lúc "builder".
- Quá nhiều tiếng Anh giữ nguyên trong ngoặc/code (`Is the task routine?`, `Iterates and refines`...) trong bảng/danh sách có sẵn dịch; chấp nhận được cho thuật ngữ nhưng bảng ở bài 02 có 2 cột song ngữ lặp ý, nặng.

**Ảnh và minh họa**
- Không có ảnh, không có thư mục assets (ls xác nhận), trong khi README gốc của bộ ghi "kèm hình minh họa". 4D diagram được vẽ bằng ASCII ở bài 01, 02, 07, 09, mỗi chỗ một kiểu và không khớp nhau (bài 01 có `^ v` lệch hàng; bài 02 vẽ khung; bài 07 và 09 mũi tên khác nhau). Lệch chéo giữa "vòng tròn" và "hai trục" gây khó hiểu.
- Bài 05 sơ đồ "Defining the user need" bằng ASCII có đường nét hộp nhưng chuỗi 6 bước tràn ra ngoài khung (dòng `[ Empathy ] ──▶ ...` dài hơn cạnh trên), hiển thị sai.
- Bài 03 khung "AI CONTEXT WINDOW" dùng emoji 🔒 và ký tự khung -> lệch cột với font không phải monospace/chữ có dấu; sơ đồ fine-tuning dài ~130 ký tự -> phải cuộn ngang (`pre` có overflow-x).
- Chỗ cần ảnh nhất (đề xuất): (1) 1 SVG duy nhất cho 4D với inner/outer loop, dùng lại ở bài 01, 02, 07, 09; (2) Description Chain 4 mắt xích (bài 05); (3) phổ 6 năng lực builder "mạnh ở giữa, yếu hai đầu" (bài 04); (4) 5 lăng kính dạng 5 thẻ (bài 06, thay widget hỏng); (5) mockup 4 cặp "xấu/tốt" cho 4 nguyên tắc UX (bài 07, thay widget hỏng); (6) wireframe mẫu cho app phòng khám để bài tập có mốc so sánh.

**Hands-on**
- Điểm mạnh: project xuyên suốt, yêu cầu viết problem brief -> delegation plan -> acceptance test -> spec -> prompt -> test với người thật -> release; chuẩn bài tập builder. Ví dụ acceptance test tốt/xấu rất rõ ("xem thời gian chờ trong chưa đầy 30 giây mà không cần tạo tài khoản" vs "Hệ thống dễ sử dụng").
- Điểm yếu cho tự học offline:
  - Bài 05 Bước 2: "Một ứng dụng web gọi tới API của phòng khám" nhưng không có API/dữ liệu mẫu; người học không biết phải mock (JSON tĩnh? hàm giả?). Cần file `mock_wait_times.json` hoặc hướng dẫn tạo dữ liệu giả.
  - Không nói dùng công cụ nào để build (Claude.ai + Artifacts? Claude Code? khóa 06 mới dạy Claude Code, thứ tự khóa làm khó). Bước "triển khai" ở bài 08 ("triển khai ứng dụng hoặc đưa lên dưới dạng bản thử nghiệm, chia sẻ cho ba người dùng thực tế") không có hướng dẫn hosting nào.
  - Yêu cầu "tìm một người đồng hành đóng vai bệnh nhân" ở bài 05, 06, 08 -> phụ thuộc người thứ hai; nên có phương án thay thế (tự đóng vai + checklist, hoặc nhờ Claude đóng vai persona để phản biện, ghi chú rõ là kém hơn).
  - Bài 03 yêu cầu có "một mảng lập trình bạn rành" -> chỉ hợp với dev; PM/designer (đối tượng ghi ở bài 01) làm được ít hơn. Nên có biến thể không-code.
  - Không có đáp án mẫu/ví dụ tham chiếu cho bất kỳ deliverable nào (problem brief mẫu, delegation plan mẫu); người tự học không có thước đo. Đề xuất thêm 1 bản mẫu rút gọn ở cuối mỗi bài.

**Quiz**
- `10_course_quiz.md/html`: toàn bộ nội dung là một câu thông báo. Không có câu hỏi/đáp án offline. Bài 09 kết thúc bằng "hoàn thành bài kiểm tra ngắn cuối khóa để nhận chứng chỉ" -> lời hứa không thực hiện được -> gây thất vọng.
- Đề xuất: viết 10-12 câu hỏi tình huống (ví dụ "test pass hết nhưng người dùng vẫn không hài lòng: truy ngược mắt xích nào?", "đưa dữ liệu mật vào AI trước khi hỏi gì?", "chọn lăng kính cho lỗi X"), có đáp án giải thích, đặt trong .md và .html thuần (dùng `<details>` để ẩn đáp án, không cần JS). Bỏ chữ "nhận chứng chỉ" hoặc thay bằng bảng tự đánh giá.
- Các câu "Suy ngẫm cuối bài" tốt về chất lượng (câu hỏi mở, kiểm tra hiểu thật), nhưng không phải thay thế quiz.

**Trải nghiệm người học**
- HTML: có breadcrumb, nút Trước/Sau, mục lục, dark mode, `pre` cuộn ngang; không link gãy.
- Thẻ lạ `sjwc-lesson-content-item` còn sót từ bản gốc (vô hại).
- Widget hỏng như mục 0; hướng dẫn "di chuột/nhấn" vẫn còn trong chữ -> gây hoang mang.
- Độ dài: mỗi bài 20-30 phút đọc thật + thực hành; khối chữ dày, ít khoảng nghỉ trực quan. Đề xuất thêm hộp "Tóm tắt 3 dòng" đầu bài và "Việc cần làm" cuối bài.

### Vấn đề theo mức độ (Khóa 02)

**NGHIÊM TRỌNG**
1. `10_course_quiz.md/.html`: quiz rỗng, trong khi bài 09 hứa "nhận chứng chỉ". Sửa: viết quiz offline có đáp án (mục trên) hoặc xóa lời hứa chứng chỉ; sửa mô tả trong index.
2. `06_discernment_for_code.html/.md` và `07_discernment_for_user_experience.html/.md`: widget hỏng và MẤT nội dung (Lăng kính 2-5; Nguyên tắc UX 2-4 trong phiên bản "lab"). Phần lý thuyết bên dưới vẫn đủ (h3 1-5 và 1-4), nên nội dung không thiếu hẳn nhưng phần chữ "Lỗi AI thường gặp" của từng lăng kính (chỉ có ở panel gốc) bị mất. Sửa: thay widget bằng bảng tĩnh 5 dòng (lăng kính / câu hỏi / dấu hiệu OK / lỗi AI thường gặp) và danh sách 4 nguyên tắc "xấu -> tốt"; xóa các câu hướng dẫn di chuột/nhấn.
3. README/index: "Khoảng 45 phút" so với ~270 phút thực tế (tổng ghi trong từng bài) -> sai kỳ vọng người học. Sửa số liệu.
4. `03_ai_capabilities_limitations.md`: ví dụ knowledge cutoff tự mâu thuẫn (dữ liệu tới tháng 10/2024 nhưng cutoff tháng 11/2024) -> dạy sai khái niệm cốt lõi.

**TRUNG BÌNH**
5. Bài 03 trùng khóa 01 (và một phần khóa 03 bài 02): rút gọn và trỏ link.
6. Bài tập phòng khám thiếu dữ liệu/API mẫu, thiếu công cụ khuyến nghị, thiếu hướng dẫn deploy, phụ thuộc người thật; không có bài mẫu.
7. `08_stand_behind_what_you_build.md`: ví dụ codebase nội bộ (`documents/route.ts`, `Zustand`, CDS, `/web-api/`) khó hiểu, 1 đoạn dài nhất bài; số "ba thói quen/ba lớp/ba trụ cột/năm khía cạnh" gây rối.
8. Bốn sơ đồ ASCII 4D không nhất quán; không có ảnh nào trong cả khóa.
9. Tên model và tính năng có thể lỗi thời: `Sonnet 4.6`, FIFO, extended thinking, temperature -> cần kiểm chứng và dùng ngôn ngữ ít gắn phiên bản.
10. Thuật ngữ không nhất quán: Judgment (Phán đoán/đánh giá), Discernment (đánh giá/chắt lọc/thẩm định), Description (mô tả vs "Description của PR").
11. Bài 06 thực hành quá mỏng; bài 09 nhắc "phần tài liệu tham khảo/blueprint" không tồn tại.

**NHỎ**
12. "mỗi năm phút một lần" (bài 05), "rành rỗi" (bài 03), "AI ngưng hoạt động" (bài 05), "đẻ ra rắc rối" (bài 01).
13. Sơ đồ ASCII bài 05 tràn khung; bài 03 emoji 🔒 lệch cột; bảng bài 02 song ngữ dài.
14. Tên dự án phòng khám không nhất quán (VN/EN, "Phần 1-3" thiếu Phần 4-5).
15. Thẻ `sjwc-lesson-content-item` còn sót; 4 thẻ `span.custom.checkbox` rỗng ở bài 07.
16. Các bài giữ cả "Bạn sẽ học được gì" in nghiêng toàn bộ (`<em>` quanh từng gạch đầu dòng), mất tương phản.

### Kết luận Khóa 02
**Chưa ok để phát hành.** Nội dung cốt lõi tốt (đây là khung 4D chính chủ, mạch project rõ), nhưng quiz rỗng, 2 widget hỏng, thời lượng ghi sai, và một lỗi khái niệm ở bài 03.

**3 việc nên làm đầu tiên**
1. Viết quiz offline (10-12 câu tình huống có đáp án giải thích, dùng `<details>` không cần JS) và bỏ/đổi lời hứa chứng chỉ; sửa README/index thời lượng (~4-5 giờ).
2. Thay 3 widget hỏng (roadmap bài 01, 5 lăng kính bài 06, UX Lab bài 07) bằng nội dung tĩnh/SVG; thống nhất 1 sơ đồ 4D dạng SVG dùng cho cả khóa.
3. Sửa ví dụ knowledge cutoff + bỏ số phiên bản model + rút gọn bài 03 (trùng khóa 01); thêm bộ mẫu cho project phòng khám (dữ liệu mock JSON, deliverable mẫu, hướng dẫn công cụ build).

---

## 2. KHÓA 04: Cách chọn đúng model Claude cho từng đầu việc

Cấu trúc: 1 bài (bài viết ~7 phút đọc, README ghi "10 phút"), không ảnh, không quiz. 

### Điểm theo từng mặt (/10)

| Mặt | Điểm | Tóm tắt lý do |
|---|---|---|
| Kiến thức | 6 | Nguyên tắc chọn model/effort/chi phí theo tác vụ rất thiết thực và được viết gọn. Nhưng: mâu thuẫn với bài 09 khóa 03 (bắt đầu từ Sonnet vs Opus), nhiều khẳng định về gói/mặc định/giá cần kiểm chứng, không có thông tin định lượng nào (giá, context, tên model/ID API). |
| Cấu trúc và mạch bài | 7 | Mạch tốt: 4 model -> khi nào chỉnh -> áp dụng -> thử nghiệm -> theo thời gian. Nhưng chỉ là 1 bài, không đủ làm "một khóa". |
| Tiếng Việt | 8 | Tự nhiên, ít dịch máy, thuật ngữ nhất quán (model, effort, hạn mức). Vài chỗ: "mình khuyên bạn" xen "chúng mình", tiêu đề mục TOC trỏ anchor tiếng Anh. |
| Ảnh và minh họa | 2 | Không có ảnh; 2 sơ đồ và 1 widget bị phẳng thành chữ dính liền; ma trận 16 trạng thái là nội dung bù tốt nhưng là bảng chữ. |
| Hands-on | 6 | Bài thử nghiệm "so Opus vs Sonnet trên 2 tác vụ của chính bạn" thiết kế tốt, làm offline được nếu có tài khoản. Thiếu tệp mẫu, thiếu mẫu ghi chép/chấm điểm, và cần gói có cả Opus lẫn Sonnet. |
| Quiz/kiểm tra | 0 | Không có. |
| Trải nghiệm người học | 5 | HTML là bản chụp web gốc đầy class Tailwind/CDS, widget chết (liệt kê cả 4 model), phần "Tìm hiểu thêm" chỉ là chữ in đậm không có link, TOC md trỏ anchor không khớp heading. |

### Dẫn chứng chi tiết

**Kiến thức (cần kiểm chứng nhiều)**
- Mâu thuẫn với khóa 03: `04/lessons/01...md` nói "Với hầu hết công việc tri thức, mình khuyên bạn nên bắt đầu với Opus", "Claude Opus là model mặc định trên các gói Pro, Max, Ultra và Team"; còn `03/lessons/09_haiku_sonnet_opus.md` nói "Đối với phần lớn công việc của nhân sự tri thức, Sonnet là điểm khởi đầu phù hợp nhất" và bảng "Phần lớn công việc soạn thảo, tổng hợp và phân tích chuyên môn -> Sonnet". Bài 11 khóa 03 (bảng đáp án bài tập) gán Sonnet cho 4/6 kịch bản; quiz bài 12 Q3 (phân loại 500 hợp đồng theo tiêu chí rõ) có lựa chọn Haiku, trong khi ma trận khóa 04 xếp việc rà soát hợp đồng vào nhóm Opus (lưu ý: file quiz .md của khóa 03 không hiển thị đáp án đúng nên tôi không khẳng định được đáp án). Người học xong khóa 03 sang khóa 04 sẽ gặp hướng dẫn mặc định ngược nhau. Phải chọn một quan điểm hoặc ghi rõ "khóa 03 giảng theo khung chứng chỉ 3 bậc, khóa 04 là hướng dẫn cập nhật".
- Bài 09 khóa 03 ghi "độ trễ của phân khúc Opus hiện tại được đánh giá ở mức trung bình chứ không còn chậm" và có Fable 5 (09-06-2026); khóa 04 không nêu số phiên bản nào, không nêu độ trễ -> người học không biết "Opus", "Fable" đang là phiên bản nào. Đề xuất thêm bảng "tại thời điểm biên soạn: Fable 5, Opus x, Sonnet y, Haiku z" (cần kiểm chứng) kèm ngày cập nhật.
- Các khẳng định về gói/giá cần kiểm chứng:
  - "Gói Free có Haiku và Sonnet. Các gói trả phí bổ sung thêm Opus..."
  - "Ở một số gói, Fable tính phí theo usage credit."
  - "Opus là model mặc định trên các gói Pro, Max, Ultra và Team." (tên gói "Ultra" cần kiểm chứng)
  - "Haiku... không được khuyến khích dùng làm lựa chọn mặc định" và "Model này hướng chủ yếu đến những người tự phát triển sản phẩm tích hợp Claude" (nhưng bài vừa nói Free có Haiku).
- Khẳng định tổng quát hóa: "Nếu muốn tiết kiệm hạn mức, hãy giảm effort trước... giảm effort giúp giảm chi phí mà vẫn giữ nguyên được độ nhạy bén và khả năng suy luận của model" -> thực tế effort thấp có thể giảm chất lượng ở tác vụ khó; câu này nên nói "thường" và nhắc kiểm tra kết quả. Cần kiểm chứng.
- Khuyên dùng Opus làm mặc định nhưng nói "Opus tiêu hao hạn mức nhiều" -> với gói Pro, người học có thể hết hạn mức nhanh. Thiếu cảnh báo/cách theo dõi hạn mức. Đề xuất thêm 2-3 dòng "nếu bạn hay chạm hạn mức...".
- Sơ đồ "1 lượt / 6 lượt / 2 lượt" là minh họa, có gắn nhãn "Minh họa", nhưng số liệu có thể bị hiểu là đo thật. Nên nói rõ "số lượt giả định".
- Thiếu hoàn toàn các thông tin mà tên khóa "Chọn đúng model Claude cho từng đầu việc" và người học dev/builder (đối tượng của các khóa 05-07) cần: tên model/ID trong API, giá/1M token, context window, khả năng (vision, tool use, extended/adaptive thinking), cách chọn trong Claude Code (`/model`, `/effort` chỉ được nhắc 1 dòng), batch/caching, fallback giữa model, độ trễ. Không có nội dung nào về API/agent.
- Phần "Tìm hiểu thêm" (3 bài) và câu "bài Cách mọi người kiểm tra kết quả của Claude": đều là tên bài ngoài, không có đường link/không có trong repo -> người học offline không đọc được. Đề xuất xóa hoặc thay bằng link nội bộ (khóa 03 bài 09-10, khóa 06 bài về Claude Code).
- Ma trận 16 trạng thái: hàng "Vài phút / Câu hỏi mở -> Opus, có thể Fable, ví dụ —" và "Vài phút / Đầu ra được định nghĩa rõ ràng -> Opus, Sonnet, Haiku" thêm Opus vào "phù hợp nhất" cùng Haiku: ngược với nguyên tắc "Haiku không nên mặc định" và "tiết kiệm" -> nên giải thích vì sao Opus vẫn "phù hợp nhất" khi tác vụ chỉ vài phút (do mặc định?). Đề xuất đổi nhãn cột thành "Phù hợp" / "Có thể cân nhắc" kèm 1 câu giải thích, và điền ví dụ cho ô "—".

**Cấu trúc và mức đủ "một khóa"**
- Chỉ 1 bài đọc (~7 phút theo bài; README: 10 phút), 0 file, 0 quiz, 0 ảnh; dung lượng 95,9 KB do bản chụp HTML phình, thực chất .md chỉ ~20 KB. Một "khóa" trong bộ này thường có 6-14 bài (khóa 01: 14, 03: 14, 05: 14, 09: 6). Khóa 04 không đủ tầm một khóa độc lập: nên coi là bài bổ sung.
- Trùng lặp với khóa 03:
  - Trùng: cùng chủ đề 3-4 bậc model, cùng thông điệp "chọn bậc theo độ phức tạp, đánh đổi tốc độ/chất lượng/hạn mức"; khóa 03 bài 09 cũng có đoạn về chi phí/hạn mức và nhắc Fable (nhưng gói trong "lưu ý" ngoài phạm vi thi).
  - Khác (giá trị riêng của 04): khái niệm effort, quy trình "chỉnh 1 thiết lập mỗi lần, effort trước model sau", "chi phí trên mỗi tác vụ", ma trận thời gian x độ rõ đầu ra, bài thử nghiệm so sánh.
  - Hệ quả: khóa 03 bài 09 (3 bậc, Sonnet mặc định, ghi chú Fable "không thuộc phạm vi thi") và khóa 04 (4 bậc, Opus mặc định) mâu thuẫn trực tiếp. Học viên không biết tin bên nào.
- Đề xuất cấu trúc: (A, tốt nhất) hợp nhất vào khóa 03 thay cho bài 09, cập nhật cho nhất quán (4 bậc + effort + ma trận), rồi sửa quiz khóa 03 cho khớp; (B) giữ khóa 04 nhưng mở rộng thành 4-6 bài: 1) Bản đồ model (tên, giá, context, API ID, cần kiểm chứng) 2) Effort và hạn mức 3) Chọn model trong Claude.ai/Claude Code/API 4) Thực hành so sánh có bảng chấm 5) Quiz + tóm tắt; kèm tệp mẫu (báo cáo giả, bảng chấm).

**Tiếng Việt**
- Chất lượng tốt. Một số điểm:
  - Câu hơi dài: "Việc chọn model sẽ quyết định mức năng lực bạn có trong tay — tức là nền tảng kiến thức, khả năng suy luận và độ nhạy bén khi đánh giá vấn đề mà Claude mang vào tác vụ của bạn." -> tách hai câu: "Model quyết định năng lực nền Claude mang vào tác vụ: kiến thức, khả năng suy luận và độ nhạy khi đánh giá vấn đề."
  - Xưng hô: "mình khuyên bạn" (giọng cá nhân hóa của nhân vật Anthropic gốc, dịch từ "we recommend") và khóa 02 dùng "chúng mình" -> chấp nhận được, nhưng nên thống nhất toàn bộ bộ tài liệu (khóa 03 dùng văn phong trung tính "bạn nên").
  - Heading mục lục: `[Tìm hiểu 4 model của Claude](#1-meet-the-four-models)` trỏ anchor tiếng Anh; trong HTML id vẫn tồn tại nên chạy, nhưng trong .md (GitHub/VS Code) anchor này không khớp heading "1. Làm quen với 4 model" -> link mục lục .md gãy.
  - "Tín hiệu cho biết bạn muốn model 'dồn sức'" ok; "mức độ tiêu hao hạn mức" ok.
  - README: "tối ưu hạn mức sử dụng (rate limit)" -> sai thuật ngữ: bài nói về hạn mức sử dụng của gói (usage limit), không phải rate limit của API. Sửa: "tối ưu hạn mức sử dụng (usage limit)".
  - Còn sót bản dịch tên ví dụ: "redlining", "FP&A", "M&A", "one-pager" giữ tiếng Anh trong ma trận; cần chú giải cho người không làm tài chính/pháp lý ("redlining" = rà soát, đánh dấu chỉnh sửa hợp đồng; có sẵn một chỗ chú giải, nhưng không đủ).
  - Nhãn rời "Minh họa" xuất hiện 2 lần như dòng thừa ở nguồn gốc widget.

**Ảnh và minh họa**
- 0 ảnh. Chỗ cần: (1) sơ đồ 2 trục (Model theo năng lực x Effort theo độ kỹ lưỡng), với điểm "Bắt đầu" ở Opus mức mặc định, mũi tên tăng/giảm; (2) sơ đồ chi phí trên mỗi tác vụ (hai cột: tác vụ rõ ràng vs dài/mơ hồ; số lượt giả định); (3) heatmap 16 ô thay cho bảng ma trận; (4) bảng so 4 model 1 trang (độ mạnh, tốc độ, hạn mức, dùng khi nào) làm "cheat sheet" in ra.
- Sơ đồ hiện tại bị phẳng thành chữ dính liền: "Modelnăng lực xử lý CaoFableThấpSonnetOpusBắt đầu" - không hiểu được.

**Hands-on**
- Điểm mạnh: 4 bước rõ ("xác định trước thế nào là đạt", "cùng prompt cùng tệp trong cuộc trò chuyện mới ở effort mặc định", "đếm số lượt chỉnh", "so sánh"), tiêu chí quyết định rõ ("nếu số lượt tương đương -> giữ model quen dùng").
- Hạn chế khi tự học offline: cần tài khoản có cả Opus và Sonnet (gói Free không có Opus theo chính bài) -> chưa nêu phương án cho người dùng Free (so Sonnet vs Haiku, hoặc Sonnet ở hai mức effort). Không cung cấp báo cáo mẫu cho prompt "Tóm tắt báo cáo đính kèm..."; người học tự tìm. Không có bảng ghi chép (tác vụ, model, effort, số lượt, nhận xét, chi phí/hạn mức). Đề xuất thêm 1 file `bang_ghi_chep.md` và 1 báo cáo giả 2 trang làm assets.

**Quiz**
- Không có. Với 1 bài chọn model, cần ít nhất 6-8 câu tình huống: "Phân loại 5.000 ticket, chọn gì?", "Opus ở effort mặc định vẫn bỏ sót hướng dẫn: làm gì trước, tăng effort hay đổi Fable?", "Tại sao model mạnh có thể rẻ hơn trên mỗi tác vụ?" kèm đáp án giải thích.

**Trải nghiệm người học**
- HTML: bản chụp từ web gốc, 71 KB, class Tailwind/CDS vô dụng trong file offline; không lỗi hiển thị nặng ở phần chữ, đọc được tốt (đã xem ảnh chụp), phần định dạng "Thế mạnh / Lưu ý thêm" hiển thị đúng dạng danh sách định nghĩa. Nhưng widget thanh trượt chết như đã nêu.
- Điều hướng: breadcrumb + nút về mục lục có; không nút Trước/Sau (hợp lý vì 1 bài).
- Độ dài hợp lý (7 phút), có TOC đầu bài.

### Vấn đề theo mức độ (Khóa 04)

**NGHIÊM TRỌNG**
1. Mâu thuẫn trực tiếp với khóa 03 bài 09/11/12: bắt đầu từ Opus (04) vs Sonnet (03), 4 bậc vs 3 bậc ("Chương trình chứng chỉ giữ cố định khung ba phân khúc"). Sửa: hợp nhất hoặc ghi rõ phạm vi và cập nhật câu trả lời quiz khóa 03.
2. Không đủ tầm "một khóa": 1 bài, 0 quiz, 0 ảnh, 0 file; chủ đề trùng khóa 03 bài 09. Sửa: gộp vào khóa 03 hoặc mở rộng thành khóa thật (xem mục cấu trúc).
3. Các thông tin gói/mặc định/giá cần kiểm chứng (Free có Haiku+Sonnet; Opus mặc định cho Pro/Max/Ultra/Team; Fable dùng usage credit; "Ultra"), và không có phiên bản model/ngày cập nhật -> dễ lỗi thời ngay sau khi phát hành. Sửa: thêm "Cập nhật ngày ..." và bảng phiên bản; đánh dấu rõ phần phụ thuộc gói.
4. Widget slider và 2 sơ đồ bị hỏng ở HTML (liệt kê cả 4 model, chữ dính liền). Sửa: thay bằng ảnh/SVG + giữ ma trận 16 ô, thêm câu "Ma trận này thay cho thanh trượt tương tác".

**TRUNG BÌNH**
5. Phần "Tìm hiểu thêm" và câu "đọc bài Cách mọi người kiểm tra kết quả của Claude" không có link/không có trong repo -> dead reference. Sửa: xóa hoặc trỏ link nội bộ.
6. Không có thông tin định lượng/API/Claude Code (giá/token, context, ID model, `/model`, `/effort`); không nối với khóa 05-07. Sửa: thêm mục "Chọn model khi dùng API/Claude Code" hoặc link sang khóa đó.
7. Hands-on thiếu tệp mẫu và bảng ghi chép; không có phương án cho gói Free.
8. Không có quiz.
9. Khuyến nghị "bắt đầu Opus" nhưng thiếu cảnh báo hạn mức với gói thấp; khẳng định "giảm effort vẫn giữ nguyên độ nhạy bén" quá tuyệt đối.

**NHỎ**
10. README ghi "rate limit" nhưng bài nói "usage limit/hạn mức sử dụng"; README ghi 10 phút, bài ghi 7 phút.
11. TOC trong .md trỏ anchor tiếng Anh (`#1-meet-the-four-models`...) không khớp heading tiếng Việt; trong .md có `# Chọn model...` H1 lặp sau `# 01...`.
12. Ma trận: ô "—" không rõ nghĩa; nhãn "Minh họa" thừa; "redlining/FP&A/M&A/one-pager" cần chú giải.
13. File HTML chứa class Tailwind/CDS thừa (nặng 71 KB trong khi nội dung ~20 KB).

### Kết luận Khóa 04
**Chưa ok để phát hành như một khóa riêng.** Nội dung bài hay, đáng giữ (effort, chi phí trên mỗi tác vụ, ma trận), nhưng mâu thuẫn với khóa 03, quá mỏng để gọi là "khóa", và HTML có widget chết.

**3 việc nên làm đầu tiên**
1. Quyết định cấu trúc: khuyến nghị hợp nhất vào khóa 03 làm bài 09 mới (4 bậc + effort + ma trận), rồi cập nhật bài 11, 12, 13 của khóa 03 cho khớp (đặc biệt "bắt đầu từ model nào"). Nếu giữ thành khóa riêng thì mở rộng lên 4-6 bài (xem mục cấu trúc).
2. Thay widget/sơ đồ chết bằng SVG/ảnh tĩnh + giữ ma trận; xóa hoặc gắn link nội bộ cho phần "Tìm hiểu thêm"; làm sạch HTML (bỏ class Tailwind, thêm CSS tối thiểu cho dl/dt).
3. Kiểm chứng và ghi ngày cho mọi thông tin về gói/mặc định/giá/phiên bản (Free, Pro/Max/Ultra, Fable usage credit...), thêm bảng phiên bản hiện hành, và thêm quiz + bảng ghi chép + báo cáo mẫu cho phần thực hành.

---

## 3. Vấn đề chung hai khóa (ảnh hưởng tới cả bộ)

- README gốc của bộ hứa "kèm hình minh họa và file thực hành"; hai khóa này không có hình nào, không có file thực hành nào.
- Cùng một lỗi pipeline: widget CSS-only (radio/label) bị mất `<input>`, mất panel, mất CSS khi chuyển đổi -> nên kiểm tra các khóa còn lại (khóa 01, 03 dùng "Lật thẻ", "tab"). Có thể rà bằng grep `for="` không có `id=` tương ứng và các class `sb-*`.
- Một số trang đã có sẵn "Ma trận tương tác (toàn bộ 16 trạng thái)" cho khóa 04 -> mẫu tốt để áp dụng khi chuyển widget thành bảng tĩnh cho các bài khác.
- Thứ tự học: khóa 02 yêu cầu build/deploy ứng dụng khi chưa học Claude Code (khóa 06) hoặc API (khóa 05); cần ghi rõ cách làm bằng Claude.ai + Artifacts hoặc đổi thứ tự khuyến nghị.
