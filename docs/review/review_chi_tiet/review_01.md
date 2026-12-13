# Review khóa 01 — "Hiểu đúng bản chất và giới hạn của AI"

Phạm vi: đọc toàn bộ 14 file `lessons/*.md` (~31.000 từ), đối chiếu với `.html` ở các bài 01, 04, 05, 07, 09, 11, 12, 14 (và kiểm tra cấu trúc các bài còn lại bằng grep), xem cả 4 ảnh duy nhất trong `assets/images`, kiểm tra mọi `src` ảnh, và render thử bài 05 + 12 trên trình duyệt. Không sửa file nào trong repo.

Đường dẫn gốc: `.../Nhap-Mon-Claude/01_Ban_chat_va_gioi_han_cua_AI/`

---

## 0. Tóm tắt điểm số

| Mặt | Điểm /10 | Ghi chú ngắn |
|---|---|---|
| Kiến thức | 7 | Khung khái niệm đúng và bền; sai lệch nhỏ ở mô tả huấn luyện, vài khẳng định cần kiểm chứng, ví dụ model/UI đã cũ |
| Cấu trúc & mạch bài | 5 | Mạch sư phạm tốt (4 đặc tính -> va chạm -> tổng kết) nhưng bài 01 phình to và trùng lặp, 5/14 bài thực chất rỗng hoặc cụt |
| Tiếng Việt | 7 | Tự nhiên, xưng hô nhất quán "mình–bạn"; thuật ngữ 4D và vài thuật ngữ khác dịch lộn xộn; nhiều đoạn dài dòng |
| Ảnh & minh họa | 3 | Chỉ 4 icon trang trí 200x200 (dùng lại 16 lần), không có sơ đồ thật; link không gãy |
| Hands-on / thực hành | 4 | 8 bài tập "chạy với AI" viết tốt; 4 lab tương tác hỏng; thiếu nội dung sampling; không có file mẫu |
| Quiz / kiểm tra | 1 | Bài 14 rỗng, không có quiz thay thế nào, không có đáp án ở đâu cả |
| Trải nghiệm người học (UX HTML) | 4 | Điều hướng ổn, offline sạch (không CDN); nhưng widget không CSS/JS, nút chết, `[!NOTE]` lộ, 4 bài trùng tên |

**Kết luận: CHƯA ok để phát hành.** Phần chữ (bài 02, 03, 04, 06, 08, 10, 13) dùng được; phần "tương tác" (05, 07, 09, 11, 12-widget, 14) mất gần hết giá trị.

---

## 1. Xác nhận mức độ ảnh hưởng của việc mất widget (không có `<script>`)

Xác nhận: 0/14 file HTML có `<script>`; CSS riêng của widget cũng không được nhúng (grep `.phone-frame`, `.stop-dot`, `.prediction-btn` trong HTML = 0). Hậu quả theo từng bài:

| Bài | Widget gốc | Trạng thái hiện tại | Nội dung bị MẤT thực sự |
|---|---|---|---|
| 04 | thanh "Chốt dự đoán" | Chỉ còn chữ; nút `disabled`. Nội dung bài KHÔNG bị khóa phía sau nút (đọc được hết) | Gần như không mất kiến thức; chỉ mất trò "đoán trước". Tương tự 06, 08, 10 |
| 05 | Mô phỏng Markov (điện thoại, thêm tin nhắn, ma trận, sampling, scale 222 tin, quiz "thông số") | Chỉ còn khung HTML tĩnh ở trạng thái đầu. Ma trận chuyển tiếp rỗng ("Hãy thêm các tin nhắn...", nút `+ Thêm tin nhắn 1` không làm gì). Chữ rời rạc kiểu `wethethat`, `5tin nhắn`, `17từ riêng biệt` | NGHIÊM TRỌNG: bảng tần suất/ma trận không bao giờ hiện; 222 tin nhắn mẫu không có trong file; phần "Các thông số điều chỉnh" (đáp án quiz, tức temperature/top-p/top-k) không tồn tại ở đâu — grep `temperature|top-k|top-p` = 0 kết quả trong cả khóa. Câu "Bức tường tăng trưởng theo hàm mũ trước đây..." tham chiếu một phần đã mất |
| 07 | Đồ thị 2D đặt tài liệu, thanh trượt k, xoay 3D, so cosine | Chỉ còn nhãn trục, emoji, số cosine tĩnh `0.2894`; không đặt/kéo được gì | Mất trải nghiệm "nhấp đặt điểm -> thấy tài liệu gần nhất". Phần giải thích bằng chữ vẫn hiểu được nhưng "Tính năng thêm: dùng thanh trượt" vô nghĩa |
| 09 | Trò nhớ 15 từ (1,5 giây/từ) + đồ thị chữ U | Chỉ còn nút "Bắt đầu hiển thị từ" (chết); danh sách 15 từ không có trong file | NGHIÊM TRỌNG cho bài này: cả bài xây trên câu "Trải nghiệm bạn vừa gặp..." và "Chính bài kiểm tra trí nhớ lúc nãy của bạn đã chứng minh...", nhưng người học không hề trải nghiệm gì |
| 11 | 3 kịch bản email (Viết ngắn lại / Viết chuyên nghiệp hơn / Thêm chi tiết) + màn tổng kết | Chỉ còn email gốc của kịch bản 1 và nút `Xem kết quả bám sát câu chữ →` có `onclick="advanceStep(0)"` gọi hàm không tồn tại | NGHIÊM TRỌNG: bài chỉ 252 từ; toàn bộ kết quả "đúng chữ nhưng sai tinh thần" và 2 kịch bản còn lại biến mất. Đây là bài thực hành cốt lõi của mục Steerability |
| 12 | Widget "va chạm" 4 đặc tính, bấm cặp để xem lỗi + cách xử lý | Chỉ còn đúng cặp mặc định NTP+Knowledge; render trên trình duyệt thấy nút/nhãn trần, 1 đường nét đứt lạc | NGHIÊM TRỌNG: mục tiêu bài nêu 4 lỗi ("bịa trích dẫn, lệch hướng, tính toán sai nhưng chắc nịch, hùa theo tiền đề sai") nhưng chỉ có 2 tình huống được viết ra; 2 cái còn lại (tính toán sai = NTP+Steerability; hùa theo = sycophancy+NTP) không có mô tả/cách xử lý nào. Điểm cốt lõi lại nhắc "chuyển phần tính toán sang chạy code, chủ động mời AI phản biện" — hai cách xử lý của tình huống đã mất |
| 14 | Quiz | Một câu: "Mục này là bài Quiz... không có nội dung văn bản offline." | Mất toàn bộ |

Điểm cộng: không có tài nguyên ngoài (không CDN, không font web) nên chạy offline đúng; mọi link ảnh trỏ tới file tồn tại.

---

## 2. Đánh giá chi tiết từng mặt

### 2.1 Kiến thức — 7/10

Đúng và bền:
- Khung "4 đặc tính: Next Token Prediction / Knowledge / Working Memory / Steerability" + "dải phổ liên tục" + "điểm mạnh và điểm yếu cùng một cơ chế" là nhất quán, đúng hướng, ít lỗi thời. Ví dụ `01`: "AI có thể viết mạch lạc... vì nó là một cỗ máy hoàn thiện mẫu câu... Nó bị ảo giác cũng chính vì..." — tốt.
- Lịch sử trong `05`: Markov 1906, SwiftKey/QuickType, RNN ~2015, Transformer 2017 — khớp hiểu biết chung.
- `07`: mô tả cosine similarity, embedding cố định độ dài, chiều không gán nhãn — đúng.
- Trích dẫn "Framework for AI Fluency (Dakan & Feller, 2025)" — tên tác giả/năm khớp.

Vấn đề kiến thức / cần kiểm chứng:
1. (TRUNG BÌNH) `08_working_memory.md`: "Cắt bỏ dữ liệu cũ một cách âm thầm... mô hình không dừng lại để thông báo rằng nó vừa bỏ qua ba tin nhắn đầu tiên". Với API của Claude, vượt context thường trả lỗi chứ không tự cắt ngầm; trong ứng dụng chat có thể có nén/cắt tự động và thông báo. Khẳng định "luôn âm thầm" quá chắc, cần kiểm chứng và nên nói rõ "tùy sản phẩm". Cũng làm yếu khái niệm "cliff" vì `12` lại mô tả suy giảm dần ("khoảng 20 tin nhắn sau, Claude phớt lờ một nửa yêu cầu") — mâu thuẫn nhẹ giữa "đứt gãy đột ngột" và "mờ dần".
2. (TRUNG BÌNH) `09_try_it_out.md`: "Năm 2023, nhóm nghiên cứu tại Stanford... tụt hơn 30% khi bị chôn ở khúc giữa" — nghiên cứu "Lost in the Middle" (Liu et al., 2023) có thật; con số "hơn 30%" cần kiểm chứng (nhiều nguồn trích "trên 20%" với GPT-3.5 ở một cấu hình). Câu "các LLM cũng lặp lại y hệt quy luật này" và "cơ chế attention vốn dĩ phân bổ trọng số cao hơn cho hai đầu rìa" nói như chân lý; nghiên cứu đó trên model đời cũ, model dài-ngữ-cảnh mới cải thiện nhiều. Cần làm mềm ("có xu hướng", "ở nhiều model") và ghi "kiểm chứng trên model bạn dùng".
3. (TRUNG BÌNH) Mô tả huấn luyện chỉ có 2 giai đoạn (pretraining -> fine-tuning với "đánh giá của con người") — `03`, `01`, `13`. Thiếu: huấn luyện RL trên phần thưởng kiểm chứng được (nền tảng của reasoning model), phản hồi từ AI/Constitutional AI (`03` chỉ nhắc "hiến pháp của Claude" không đường dẫn). Là đơn giản hóa chấp nhận được cho người mới nhưng nên có chú thích "mô hình hóa đơn giản", đặc biệt vì `08/10` lại nhắc "hiển thị quá trình suy luận (visible reasoning)" mà không giải thích nó đến từ đâu.
4. (TRUNG BÌNH) `06_knowledge.md`: gộp "Truy xuất thông tin và MCP (RAG / Model Context Protocol)" thành một dòng. MCP là giao thức kết nối công cụ/dữ liệu, không đồng nghĩa RAG; khóa 08 mới dạy MCP. Ngoài ra mục "Công khai mốc chốt dữ liệu" được liệt kê là tính năng "mở rộng vốn kiến thức", rồi câu kết "Nếu có sử dụng các tính năng này, bạn đang mở rộng vốn kiến thức" — riêng mục này thì không mở rộng kiến thức.
5. (TRUNG BÌNH) Ví dụ "Sonnet 4.6" xuất hiện ở 04, 06, 08, 10, 12 (6 lần), giao diện chat (menu `+`: "Add files or photos / Add to project / Skills / Connectors / Plugins / Research / Web search / Use style"), dòng "Claude is AI and can make mistakes. Please double-check responses.", chế độ "Research", tệp `acme-style-guide.docx`. Dấu thời gian ảnh = 26/03/2026; tới cuối 2026 đây là model/giao diện đã cũ (cần kiểm chứng tên model và UI hiện hành; trong môi trường này đã có thế hệ mới hơn). Khóa chủ trương "bền vững" nhưng ví dụ lại gắn cứng phiên bản.
6. (TRUNG BÌNH — minh bạch) Các "kết quả chạy thực" ở `04`, `06`, `12` ("khi hỏi `Sonnet 4.6` với prompt... Claude trả lời...") nhưng ở `01` (phần dịch PDF) lại thừa nhận "Claude tự tạo ra các ví dụ 'câu trả lời sai' giả lập". Người học nên được báo "ví dụ minh họa/mô phỏng". Tên bài báo Jack Clark: các tiêu đề có thể bịa, nhưng Jack Clark và Gillian Hadfield có thật sự cộng tác ở bài khác (cần kiểm chứng); câu "những bài báo với tên gọi và sự kết hợp tác giả cụ thể như vậy không hề tồn tại" nên giữ nguyên chặt ý "các tiêu đề này", đừng gây hiểu là cặp tác giả chưa từng cộng tác.
7. (TRUNG BÌNH) `01` phần "Tuyên bố mức độ kiểm chứng AI": nói "cấu trúc 9 bài học mà bạn đang theo dõi", "bài học về Hallucinations, Bias, Safeguards", "14 nhóm dạng thức lỗi", "tháng 1 năm 2026". Khóa này có 8 bài nội dung + 5 bài thử nghiệm + quiz, không có bài Bias/Safeguards/Hallucination riêng. Đây là phần dịch nguyên của PDF thuộc một khóa khác -> gây hiểu sai về chính khóa đang học.
8. (NHỎ — cần kiểm chứng) `01` mục "Áp dụng Framework": "Tính toán sai nhưng nói cực kỳ tự tin = NTP gặp Steerability" và `10` xếp số học vào Steerability. Cách phân loại này của khung gốc hơi gượng (sai số học thường xếp vào NTP/knowledge); nếu giữ, cần một câu giải thích vì sao thuộc Steerability. `12` bảng "sycophancy" được gọi là "khuynh hướng huấn luyện" gặp NTP, nhưng sycophancy không thuộc 4 đặc tính (lệch khung nói "mọi lỗi = va chạm của 2 trong 4 đặc tính").
9. (NHỎ) `13`: bảng ghép "Diligence <-> Knowledge" không được giải thích ở đâu; trong `06` lại nói Knowledge liên quan Delegation + Discernment; `13` các gạch đầu dòng bên trên chỉ ghép 3/4 cặp. Mâu thuẫn nhẹ về ánh xạ 4D <-> 4 đặc tính (04: NTP -> Discernment + Delegation; 06: Knowledge -> Delegation + Discernment; 08: WM -> Description; 10: Steerability -> Description + Delegation; 13: 1–1 mapping).
10. (NHỎ) `04`: sơ đồ ASCII ghi cột "HUMAN PREFERENCE" như thể bước chọn từ tiếp theo là "phù hợp nhất với kỳ vọng con người" — thực tế là lấy mẫu từ phân phối xác suất (chính `05` dạy điều này). Nên sửa chú thích.
11. (NHỎ) `13` "AI sẽ vẫn là một trình dự đoán..., sẽ vẫn..." các khẳng định về tương lai quá chắc; nên dùng "trong các hệ thống LLM hiện nay".
12. (NHỎ) Lời khuyên vị trí: `08` "đưa thông tin quan trọng lên đầu"; `09` "đầu và nhắc lại cuối". Chỉ dẫn thực hành phổ biến cho tài liệu dài là đặt tài liệu ở trên, câu hỏi ở cuối; nên thống nhất một lời khuyên.

Thiếu kiến thức có giá trị:
- "Token là gì" không bao giờ được định nghĩa (chỉ "từng mảnh (token)" ở `02`); không có con số quy mô cho context window (hợp lý vì chống lỗi thời, nhưng người học không có "cảm giác" 1 trang ~ bao nhiêu token); không nói gì về tiếng Việt tốn token hơn/hiệu quả khác tiếng Anh.
- Temperature/top-p/top-k hoàn toàn vắng mặt (xem mục 1).

### 2.2 Cấu trúc & mạch bài — 5/10

Điểm tốt: mạch "bối cảnh -> huấn luyện -> 4 đặc tính (mỗi đặc tính: khái niệm + vùng năng lực/giới hạn + tính năng sản phẩm + liên hệ 4D + bài tập + suy ngẫm) -> va chạm -> tổng kết" rất rõ, lặp cấu trúc nhất quán, dễ học. Bài tập "danh sách đầu việc" xuyên suốt từ Bài 1 đến 13 là thiết kế sư phạm tốt.

Vấn đề:
- (NGHIÊM TRỌNG) 5/14 bài rỗng hoặc cụt: 05 (hỏng nửa sau), 07 (chỉ còn chữ), 09, 11 (252 từ), 14 (59 từ, rỗng). Chúng vẫn gắn nhãn "Bài học tương tác" trong README/index nên người học click vào sẽ thất vọng.
- (TRUNG BÌNH) Bài 01 dài 34KB/5.657 từ (gấp đôi bài dài tiếp theo) vì nhồi "Nội dung bản dịch file PDF đính kèm": lặp lại gần nguyên văn nội dung bài 02, 03, 04, 06, 08, 10, 12, kèm các dấu `## Trang 1/2/3` cắt ngang câu, hai khối `[!NOTE]` lộ nguyên chữ trong HTML (`<p>[!NOTE]`), và khối "trích dẫn bổ sung" ở cuối trang 2 lặp đoạn đã đọc. Người tự học bị "spoil" và đọc trùng. Không có file PDF gốc đính kèm (README: "0 file").
- (TRUNG BÌNH) Tham chiếu bài sai số: `12` bài tập ghi "nhãn đặc tính từ Bài 2, mức độ xác minh từ Bài 4, kiến thức từ Bài 5, ngữ cảnh từ Bài 6, mục tiêu từ Bài 7". Đây là đánh số theo bài nội dung (bỏ qua bài thử nghiệm) nhưng menu đánh số 01–14: Kiến thức là bài 06, Working Memory là 08, Steerability là 10. Người học sẽ không tìm ra "Bài 5/6/7".
- (TRUNG BÌNH) Bốn bài trùng tiêu đề "Thử nghiệm thực tế" (05, 07, 09, 11) không nói chủ đề; nên đổi thành "Thử nghiệm: Người bạn Markov", "Thử nghiệm: Không gian 1024D"...
- (TRUNG BÌNH) Thứ tự khóa: `01` mở bằng "Nếu bạn đã học qua Khóa 02 — 4D Framework" và `13` kết "nếu bạn chưa học Khóa 02, đó là bước tiếp theo" -> khóa 01 vừa là tiền đề vừa là hậu đề của khóa 02; nên chọn một chiều (khuyến nghị: nói rõ khóa 01 và 02 học độc lập, thứ tự nào cũng được).
- (NHỎ) Lệch thời lượng: README/index ghi "Khoảng 60 phút", cộng thời lượng ghi trong bài = 15+20+25+30+30+30+30+25+20 ≈ 225 phút (chưa tính bài thử nghiệm). Cần sửa một trong hai.
- (NHỎ) Bài 07 (embedding/retrieval 1024D) đứng trong mục "Kiến thức" nhưng không có chữ nào nối về Claude/RAG, và không nói embedding model (VoyageAI) là model khác với Claude; nên thêm đoạn cầu nối.
- (NHỎ) Bài 05 "Cầu nối" đột ngột ném "attention, embeddings, residual connections, layer norms..." mà chưa giải thích.

### 2.3 Tiếng Việt — 7/10

Tốt: giọng "mình – bạn" nhất quán, văn xuôi mạch lạc, ít lỗi chính tả, không thấy lỗi dấu rõ rệt; thích hợp tự học. Nhiều câu dịch phóng tác tốt ("Mô hình đã làm đúng hệt những gì mình nói, nhưng lại bỏ lỡ điều mình thực sự muốn", "Đường khâu").

Vấn đề:
1. (TRUNG BÌNH) Thuật ngữ 4D dịch không thống nhất, cả khóa dùng 4D làm trục:
   - Delegation: "giao việc" / "Ủy thác công việc" (01) / "Giao phó công việc" (04) / "Phân giao nhiệm vụ" (06) / "Giao việc & Phân bổ" (13) / "Phân giao công việc" (10)
   - Discernment: "Đánh giá đầu ra" / "Đánh giá & nhận định" / "Đánh giá & thẩm định" / "Thẩm định và đánh giá kết quả" / "Đánh giá & Phán đoán"
   - Diligence: "Kiểm chứng cẩn trọng" / "Kiểm chứng & chịu trách nhiệm" / để nguyên không dịch (bảng ở 13).
   Đề xuất: chọn 1 bản duy nhất, thống nhất với khóa 02 (cần đối chiếu), dạng "Delegation (Ủy thác)" lần đầu mỗi bài rồi dùng tiếng Anh in đậm.
2. (TRUNG BÌNH) "Cliff" có 5 cách gọi: "đứt gãy đột ngột", "điểm rơi đột ngột" (08), "ngưỡng đứt gãy trí nhớ" (02), "vực sâu mất ngữ cảnh" (13 — nghe như dịch máy), "vách dựng đột ngột" (01). Đề xuất: "ngưỡng sụp đột ngột (cliff)".
3. (TRUNG BÌNH) Hallucination: "ảo giác" (3) / "bịa thông tin" (8+) / "trích dẫn bịa" / giữ nguyên tiếng Anh. Pretraining: "Pre-training", "Pretraining", "tiền huấn luyện". "Next Token Prediction" / "next-token prediction" / "next token prediction" lẫn lộn hoa thường, có lúc `in code`. `08` bọc cả "Claude", "Memory", "Projects" bằng backtick (giống code) còn các bài khác thì không.
4. (TRUNG BÌNH) Tiêu đề chuyển bài lộn xộn: "Bài tiếp theo có gì?" / "Bài tiếp theo có gì" / "Tiếp theo sẽ là gì?" / "Tiếp theo là gì?" / "Bài học tiếp theo" / "Bước tiếp theo"; mục suy ngẫm: "Góc nhìn & tự chiêm nghiệm" / "Góc suy ngẫm cuối bài" / "Góc nhìn lại bài học" / "Nhìn lại bài học".
5. (TRUNG BÌNH) Rất nhiều thuật ngữ/ví dụ tiếng Anh không dịch, không chú thích, trong khi đối tượng là người học Việt: toàn bộ đầu ra mẫu trong ``` ``` của 04 (Virginia Woolf, Jack Clark), 06 (photosynthesis, Toledo), 10 (Meridian Financial), 12 (3 bài báo), đề bài ở 05 (tin nhắn "i think we should probably ship it"). Không có dòng dịch nghĩa hay giải thích. Thuật ngữ chưa giải: token, sampling, forward pass, RAG, MCP, system prompt, JSON schema, function calling, red-teaming, source grounding, checkpoint, compaction.
6. (NHỎ) Chuyển ngữ ví dụ chưa địa phương hóa: `07` "stemming nối 'running' với 'run'" và "căn hộ NYC / Manhattan" (stemming không áp dụng cho tiếng Việt; có thể thay bằng ví dụ "xe hơi/ô tô", "nhà cho thuê Quận 7"), nên nêu rằng tiếng Việt cũng rơi vào "vùng dữ liệu thưa" (ý nghĩa với `06` "ngôn ngữ ít phổ biến").
7. (NHỎ) Tông giọng lúc khẩu ngữ (`09`: "bay màu", "nhìn phát hiểu ngay", "chạy ngon lành"; `05`: "Tụi mình ... :)" ), lúc học thuật nặng ("tiệm cận ngưỡng giới hạn", "tín hiệu khen thưởng"). Cần đồng nhất độ trang trọng.
8. (NHỎ) Tên PDF dịch "Khung năng lực làm việc hiệu quả với AI: Bản chất & Giới hạn" (01) dịch lẫn với "AI Fluency"; nên là "Khung Năng lực & Giới hạn của AI".

Các câu tệ nhất + đề xuất:
- `05`: "Bộ sinh token tiếp theo có thể giải thích 100%" -> "Bộ sinh token kế tiếp mà bạn có thể giải thích trọn vẹn".
- `05`: "Bức tường tăng trưởng theo hàm mũ trước đây (với bộ từ vựngN hàng) không còn áp dụng nữa." -> "Cái 'bức tường' kích thước bảng tăng theo cấp số mũ (số hàng = số từ vựng^N) mà ta gặp ở ví dụ trước không còn áp dụng với LLM." (và sửa lỗi dính chữ `vựngN`).
- `13`: "vực sâu mất ngữ cảnh" -> "ngưỡng sụp mất ngữ cảnh".
- `01`: "Tính toán sai nhưng nói cực kỳ tự tin là khi NTP (sự trôi chảy tách rời khỏi tính đúng đắn) gặp Steerability (không có cảm nhận bẩm sinh về đại lượng số học, chỉ ghép nối quy luật trên các chữ số)" -> tách thành 2 câu, giải thích rõ vì sao thuộc Steerability, hoặc xếp lại thành NTP + Knowledge.
- `09`: "giúp Claude nhìn phát hiểu ngay bạn thực sự cần gì" -> "giúp Claude hiểu ngay điều bạn thực sự cần".
- `06`: "Nếu có sử dụng các tính năng này, bạn đang mở rộng vốn kiến thức cho mô hình..." -> bỏ "Công khai mốc chốt dữ liệu" khỏi danh sách hoặc viết lại câu.
- Dính chữ do convert: `Năng lựcGiới hạn`, `wethethat`, `5tin nhắn`, `17từ riêng biệt`, `Nguồn A ❓🦕🎢📚`, `0.420.81-0.12...` (không phải lỗi dịch nhưng làm văn bản khó đọc).

### 2.4 Ảnh & minh họa — 3/10

- Tổng 16 tham chiếu ảnh trong 6 bài (02, 04, 06, 08, 10, 12, 13), nhưng chỉ có 4 file khác nhau (md5): `13a54e22` (icon ngôi sao + dấu tick) dùng 7 lần, 3 icon còn lại (quả cầu có điểm, chip xử lý, tay chạm thanh trượt) dùng 3 lần mỗi cái. Tất cả PNG 200x200 (~10–18KB). Đây là icon trang trí cho 4 đặc tính, không phải sơ đồ giải thích.
- Phù hợp nội dung: có (Next Token = ngôi sao/tick, Knowledge = quả cầu, Working Memory = chip, Steerability = tay trượt), vô nghĩa/gãy: không. Ảnh không có chữ nên không còn tiếng Anh trong ảnh. Mọi `src` ảnh (md lẫn html) trỏ đến file có thật; chỉ có `src="pictoInference"` là thuộc tính `data-resource-src` thừa, vô hại.
- Cả khóa không có một sơ đồ thật nào: huấn luyện 2 giai đoạn, vòng 4D, hộp context window, đường cong chữ U, ma trận Markov... đều chỉ là chữ/ASCII. ASCII ở md (04 `INPUTS / CANDIDATES / HUMAN PREFERENCE`, 08 `AI context window`, `ADDITIONAL INFORMATION`, 12 sơ đồ 4D) có nhãn tiếng Anh trộn Việt.
- (NHỎ) `09` đồ thị chữ U (SVG trong HTML) còn nhãn tiếng Anh: `Position in list →`, `Recall probability →`, `Primacy`, `Lost in the middle`, `Recency` (không có trong md).
- (NHỎ) Không có ảnh chụp giao diện Claude dù các bài `04`, `06`, `08`, `10` mô tả rất chi tiết kết quả trên giao diện (menu `+`, khung xem trước `Acme newsletter q1 2026`); người học phải tin chữ.
- Đề xuất: vẽ 5–6 sơ đồ SVG/PNG có chữ Việt (huấn luyện 2 giai đoạn, trục năng lực–giới hạn cho từng đặc tính, hộp context window, đường cong chữ U, vòng 4D).

### 2.5 Hands-on / bài thực hành — 4/10

Tốt:
- 8 bài tập "Bài tập thực hành" ở 01, 02, 03, 04, 06, 08, 10, 12, 13 đều rõ bước, có "Vì sao cần làm", có phép thử A/B cụ thể (nhắc đến giả định sai để thử sycophancy, kiểm "5 sự kiện có thể kiểm chứng", giấu chỉ dẫn ở giữa tài liệu, mở chat mới để thấy "trang giấy trắng"), có thử thách nâng cao. Làm được trên bất kỳ chatbot nào, học theo danh sách công việc cá nhân nên giá trị thực dụng cao.

Vấn đề:
- (NGHIÊM TRỌNG) 4 lab tương tác hỏng như mục 1. Đáng tiếc nhất: Markov (05) và "đúng chữ vs đúng tinh thần" (11) vì chúng là chỗ "học bằng tay".
- (TRUNG BÌNH) "Học offline" nhưng mọi bài tập đều cần truy cập một AI online; README không nói yêu cầu này (cần tài khoản Claude/AI miễn phí, và lưu ý quyền riêng tư khi đưa dữ liệu công việc vào).
- (TRUNG BÌNH) Ví dụ không tái hiện được vì không có file đi kèm: PDF báo cáo Meridian (10), `acme-style-guide.docx` (08), tài liệu 20 trang (09), 222 tin nhắn Markov (05), danh sách 15 từ (09). README ghi 0 file.
- (TRUNG BÌNH) Không có "kết quả kỳ vọng / đáp án gợi ý" cho bài tập; người tự học không biết đã làm đúng chưa (ví dụ Phép thử 2 ở 04 nên có bảng chấm điểm mẫu).
- (NHỎ) `10` ví dụ "tóm tắt dưới 100 từ" nói rõ có "một phát hiện có điều kiện giới hạn" bị cắt, nhưng không cho người học biết đó là phát hiện nào (vì PDF không kèm) nên không tự kiểm chứng được.
- (NHỎ) Bài tập dồn tích (danh sách ở Bài 1 phải giữ qua 13 bài) không gợi ý mẫu bảng ghi chép (cột nào, ghi gì); nên có file mẫu (bảng Markdown) để điền.

### 2.6 Quiz / kiểm tra — 1/10

- `14_course_quiz.md/.html`: chỉ có "Mục này là bài Quiz / Khảo sát tương tác trực tuyến (không có nội dung văn bản offline)". README vẫn xếp là bài thứ 14 với nhãn "Quiz / Khảo sát".
- Không có câu hỏi trắc nghiệm hay đáp án ở bất kỳ bài nào. Duy nhất có tính "kiểm tra" là các widget "Trước khi đọc tiếp... chốt dự đoán" (04, 06, 08, 10) — vốn là tự đánh giá cảm tính (không có đáp án đúng/sai), nay lại thành chữ chết với nút `disabled`; và quiz "bạn nghĩ quy tắc nào..." ở 05 (6 lựa chọn, không đáp án, đáp án mất cùng widget).
- Các câu "Góc suy ngẫm" là câu hỏi mở tốt cho tư duy, nhưng không có gợi ý trả lời nên không tự chấm được.
- Đề xuất cụ thể: viết 15–20 câu tình huống (không chỉ nhớ thuật ngữ), mỗi câu có đáp án + giải thích, ví dụ: "AI trả một trích dẫn rất trôi chảy nhưng bạn không tìm ra bài báo -> cặp đặc tính nào? A. NTP+Knowledge ..."; "Chat 40 tin nhắn, AI bỏ quên quy tắc đầu -> ?"; "Yêu cầu 'viết ngắn lại' làm mất phát hiện quan trọng -> ?"; "Chọn thao tác xử lý đúng cho từng lỗi". Lưu thành trang tĩnh (md/html) + file đáp án, hoặc viết JS nhỏ chấm điểm offline.

### 2.7 Trải nghiệm người học (UX HTML) — 4/10

Tốt: bố cục sạch, tối đa 960px, có dark mode, topbar breadcrumb, nút Bài trước/Bài tiếp, mục lục khóa, link MD; không phụ thuộc mạng.

Vấn đề:
- (NGHIÊM TRỌNG) Widget hiện thành HTML trần: nút không CSS (`we | the | that`), hàng chọn radio của quiz Markov không hoạt động, nút `Chốt dự đoán`/`Cho mình xem các thông số` ở trạng thái `disabled` mãi mãi, `+ Thêm tin nhắn 1` không phản hồi, `onclick="goToTab(0)"`/`advanceStep(0)` ở bài 11 gọi hàm không tồn tại (lỗi console). Người học dễ tưởng mình làm sai.
- (TRUNG BÌNH) Bài 01 dài (5,6k từ) không có mục lục nội trang, lẫn `[!NOTE]`, `## Trang 1/2/3`; ở HTML các thẻ lạ `<sjwc-lesson-content-item>` thừa (vô hại).
- (TRUNG BÌNH) Chữ "Bài học tương tác" gắn cho tất cả bài trong index/README, kể cả bài chỉ còn chữ; người học kỳ vọng sai.
- (NHỎ) Không có theo dõi tiến độ/đánh dấu hoàn thành; không có trang tổng hợp "Thuật ngữ" dù khóa dùng ~40 thuật ngữ Anh–Việt.
- (NHỎ) Bài 14 có nút "Bài trước" nhưng nội dung chỉ một câu — kết thúc khóa đột ngột, không có màn tổng kết/chứng nhận/liên kết sang khóa 02.
- Tổng độ dài: ~31.000 từ ≈ 3–4 giờ đọc, hợp lý nếu bỏ phần PDF lặp ở bài 01 (giảm ~15%).

---

## 3. Danh sách vấn đề theo mức độ

### NGHIÊM TRỌNG
| # | File | Mô tả | Đề xuất |
|---|---|---|---|
| S1 | `14_course_quiz.*` | Quiz rỗng, không có phương án thay thế; khóa không có bài kiểm tra/đáp án nào | Viết quiz offline (15–20 câu tình huống có đáp án + giải thích), hoặc JS chấm điểm |
| S2 | `05_try_it_out.*` | Mô phỏng Markov hỏng; ma trận không hiện; 222 tin nhắn mẫu, đáp án quiz thông số (temperature/top-p/top-k) mất; chữ dính (`wethethat`) | Tái dựng: nhúng JS nhỏ vanilla + dữ liệu mẫu, hoặc viết lại tĩnh: bảng ma trận 5 tin nhắn đầy đủ, bảng xác suất sau "think", đoạn giải thích greedy/temperature/top-k/top-p + mapping sang tham số API Claude |
| S3 | `11_try_it_out.*` | Chỉ còn email gốc + nút chết; mất 3 kịch bản và kết quả "đúng chữ/sai tinh thần" | Viết lại tĩnh 3 kịch bản: email gốc -> bản "bám chữ" -> vì sao hỏng -> prompt viết lại theo mục tiêu -> kết quả; thêm bảng tổng kết |
| S4 | `12_when_properties_collide.*` | Chỉ có 2/4 tình huống lỗi; thiếu "tính toán sai nhưng chắc nịch" (NTP+Steerability) và "hùa theo tiền đề sai" (sycophancy+NTP) dù mục tiêu bài và phần cốt lõi nhắc tới | Viết bổ sung 2 tình huống (cơ chế lỗi + cách xử lý: chuyển phép tính sang code, mời AI phản biện) theo đúng khuôn của tình huống 1–2; thêm bảng 4 cặp |
| S5 | `09_try_it_out.*` | Bài xây trên trò nhớ 15 từ nhưng không có trò, không có danh sách từ; văn bản nói "bài kiểm tra trí nhớ lúc nãy của bạn đã chứng minh" | Thêm danh sách 15 từ để tự đọc/đếm giờ, hoặc JS đơn giản; hoặc viết lại bài thành bằng chứng nghiên cứu + thí nghiệm "tự làm với giấy bút" |
| S6 | `07_try_it_out.*` | Đồ thị 2D/3D, thanh trượt k, so cosine không chạy | Thay bằng hình tĩnh + bảng tọa độ ví dụ (3 tài liệu, 1 câu hỏi, tính khoảng cách/cosine) hoặc JS |

### TRUNG BÌNH
| # | File | Mô tả | Đề xuất |
|---|---|---|---|
| M1 | `01_intro...` | Bài 34KB: dịch PDF lặp lại gần hết nội dung 02–12; `[!NOTE]` lộ chữ; `## Trang N` cắt câu; tuyên bố "9 bài học/Hallucinations-Bias-Safeguards" không khớp khóa này | Rút bài 01 còn mục tiêu + lộ trình + bài tập (≈1.000 từ); chuyển PDF thành phụ lục tải về hoặc bỏ; sửa/ghi chú đoạn "Tuyên bố" |
| M2 | `04, 06, 08, 10, 12` | Gắn cứng "Sonnet 4.6", giao diện Claude (menu `+`, `Plugins`, `Research`), dòng cảnh báo tiếng Anh; tới cuối 2026 là cũ (cần kiểm chứng) | Ghi "ví dụ tại thời điểm 3/2026 với model đang dùng lúc đó"; dùng tên chung "model Claude hiện hành"; thêm ghi chú giao diện có thể khác |
| M3 | `04, 06, 12` | Ví dụ "kết quả thực" có thể là mô phỏng (xem 01) nhưng không ghi | Gắn nhãn "ví dụ minh họa mô phỏng" |
| M4 | `08` | "Cắt bỏ dữ liệu cũ một cách âm thầm" quá chắc (cần kiểm chứng; API thường báo lỗi) | Viết "tùy sản phẩm: có thể tự nén/cắt, có thể báo lỗi" |
| M5 | `09` | "tụt hơn 30%", "lặp lại y hệt", cơ chế attention nói chắc (cần kiểm chứng) | Làm mềm + trích nguồn (Liu et al., 2023) + khuyên tự kiểm chứng trên model đang dùng |
| M6 | `06` | Gộp RAG/MCP; "Công khai mốc chốt dữ liệu" bị coi là mở rộng kiến thức | Tách RAG và MCP, giải thích 1 câu; bỏ mục cutoff disclosure khỏi danh sách "mở rộng" |
| M7 | `03` | Mô hình huấn luyện 2 giai đoạn quá đơn giản, "hiến pháp Claude" không có link | Thêm chú thích về RL/reasoning, Constitutional AI + đường dẫn (hoặc bỏ câu) |
| M8 | `12` bài tập | Tham chiếu "Bài 5/6/7" không khớp số bài trong menu | Sửa thành tên bài hoặc số đúng (06, 08, 10) |
| M9 | toàn khóa | Dịch 4D, "cliff", hallucination, pretraining... không nhất quán; tiêu đề cuối bài lộn xộn | Lập bảng thuật ngữ + áp dụng hàng loạt (script thay thế); chuẩn hóa tiêu đề mục |
| M10 | toàn khóa | Đầu ra mẫu tiếng Anh không dịch; thuật ngữ (token, sampling, RAG, MCP, system prompt...) không giải thích | Thêm dòng dịch nghĩa dưới mỗi khối code tiếng Anh; thêm bảng thuật ngữ ở bài 02 hoặc phụ lục; định nghĩa token |
| M11 | README/index | Ghi "60 phút" vs ≈225 phút; mọi bài đều "Bài học tương tác" | Sửa thời lượng; đổi nhãn bài cụt thành "Đọc" hoặc sửa xong rồi giữ nhãn |
| M12 | khóa | Bài tập cần AI online, thiếu file mẫu (PDF, docx, danh sách từ, 222 tin nhắn) và không có đáp án gợi ý | Thêm yêu cầu tiên quyết ở README khóa; đính kèm file mẫu; thêm "kết quả kỳ vọng" |
| M13 | `01 / 13` | Thứ tự khóa 01–02 mâu thuẫn | Ghi rõ học độc lập, thứ tự nào cũng được |

### NHỎ
- `13` bảng 4D <-> 4 đặc tính: "Diligence <-> Knowledge" không giải thích, "Diligence" không có tiếng Việt; mâu thuẫn mapping với 04/06/08/10.
- `04` sơ đồ "HUMAN PREFERENCE" gây hiểu sai cơ chế chọn từ.
- `09` nhãn SVG tiếng Anh; slang "bay màu".
- `07` ví dụ stemming "running/run", "căn hộ NYC" chưa địa phương hóa; chưa nói embedding model khác Claude; chưa nối về RAG.
- `08` lời khuyên "đưa lên đầu" vs `09` "đầu + nhắc lại cuối".
- Chỉ 4 icon (dùng lại 16 lần), không có sơ đồ thật.
- Bốn bài đều tên "Thử nghiệm thực tế".
- `10` ví dụ Meridian không cho biết "phát hiện có điều kiện" bị cắt là gì.
- `13` khẳng định "AI sẽ vẫn..." về tương lai quá chắc.
- `08` ví dụ bản tin Acme liệt kê 7 phần khá dài mà ít giá trị học; có thể rút còn 2–3 dòng.

---

## 4. Kết luận

Khóa 01 CHƯA ok để phát hành. Phần nội dung chữ cốt lõi tốt, đúng hướng, nhiều bài tập thực hành hay; nhưng 5/14 bài mất giá trị chính (05, 07, 09, 11, 14), bài 12 thiếu một nửa nội dung, bài 01 trùng lặp và có phát biểu sai về chính khóa, và hoàn toàn không có quiz/đáp án.

3 việc nên làm đầu tiên:
1. Khôi phục nội dung của 05, 07, 09, 11, 12: hoặc nhúng JS + CSS offline (Markov, trò nhớ, kịch bản email, widget va chạm, đồ thị embedding), hoặc nhanh hơn là viết lại bản tĩnh đầy đủ (ma trận Markov + temperature/top-k/top-p; 3 kịch bản email; 15 từ nhớ; 2 tình huống va chạm còn thiếu). Ưu tiên theo thứ tự 05, 11, 12, 09, 07.
2. Viết quiz cuối khóa (15–20 câu tình huống có đáp án giải thích) vào bài 14, thêm vào mỗi mục "kiểm tra nhanh" 2–3 câu có đáp án.
3. Dọn bài 01 và chuẩn hóa toàn khóa: rút gọn bản dịch PDF (bỏ trùng, bỏ `[!NOTE]`, sửa/loại đoạn "9 bài học"), cập nhật/ghi chú ví dụ "Sonnet 4.6" + giao diện, thống nhất thuật ngữ (4D, cliff, hallucination), sửa tham chiếu "Bài 5/6/7", thời lượng 60 phút, và bổ sung vài sơ đồ thật + dịch các khối tiếng Anh.

Ghi chú về giới hạn của review: không kiểm chứng trực tuyến các số liệu nghiên cứu (hơn 30%, Jack Clark–Hadfield, dimension của VoyageAI, tên model hiện hành) nên đều đánh dấu "cần kiểm chứng". Không đọc khóa 02 để đối chiếu thuật ngữ 4D; nên đối chiếu khi chuẩn hóa. Việc render trên trình duyệt chỉ chạy dạng snapshot (ảnh tương đối có thể không hiển thị), nên nhận xét về ảnh dựa trên file thật trong `assets/images`, không dựa trên screenshot.
