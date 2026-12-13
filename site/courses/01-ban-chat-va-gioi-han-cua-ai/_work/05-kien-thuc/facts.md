# facts.md — 05-kien-thuc

Ngày tra: 2026-12-13.

[F1] Kiến thức của Claude đến từ giai đoạn huấn luyện trước (pretraining): model được huấn luyện trên kho văn bản rất lớn để dự đoán từ tiếp theo; sau đó fine-tuning và RLHF tinh chỉnh để thành trợ lý hữu ích. Context window (những gì model đọc ở lượt hiện tại) là thứ khác với kho dữ liệu đã dùng để huấn luyện.
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (Pretraining, RLHF) ; https://platform.claude.com/docs/en/build-with-claude/context-windows ("This is different from the large corpus of data the language model was trained on"). Tra 2026-12-13.

[F2] Mốc chốt dữ liệu của bốn model hiện hành (Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5): "reliable knowledge cutoff" = tháng 6/2026 và "training data cutoff" = tháng 6/2026. Định nghĩa của Anthropic: reliable knowledge cutoff (dịch: "mốc kiến thức đáng tin nhất") là thời điểm đến đó kiến thức của model "phong phú và đáng tin cậy nhất"; training data cutoff là khoảng dữ liệu rộng hơn được dùng để huấn luyện. Đây là hai loại mốc khác nhau dù cùng ghi tháng 6/2026.
Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview (bảng "Latest models", chú thích "Reliable knowledge cutoff"). Tra 2026-12-13.

[F3] Ngày phát hành: Claude Opus 5.5 ngày 22/9/2026; Claude Sonnet 5.5 ngày 28/9/2026; Claude Haiku 5.5 ngày 7/10/2026; Claude Fable 5.2 ngày 9/11/2026. Nghĩa là mọi model hiện hành đều phát hành SAU mốc chốt dữ liệu tháng 6/2026: luôn có một khoảng thời gian model không biết gì, và khoảng đó dài ra theo ngày bạn dùng.
Nguồn: https://platform.claude.com/docs/en/models/opus-5-5/overview ; .../sonnet-5-5/overview ; .../haiku-5-5/overview ; .../fable-5-2/overview (mục Availability). Tra 2026-12-13. Phép suy luận về "khoảng trống" là của người soạn, đúng theo các mốc ngày trên.

[F4] CHẠY THẬT (một lần chạy, không khái quát) — ở lần chạy này Claude nêu đúng mốc chốt dữ liệu của chính nó, và không biết ngày hôm nay từ kiến thức (ngày được đưa vào từ môi trường chạy).
Lệnh (thư mục tạm mới, model claude-sonnet-5-5, ngày 2026-12-13, CLI Claude Code 2.1.339):
```
cd "$(mktemp -d)"
claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --setting-sources "" "Trong những dòng model Claude của Anthropic, phiên bản mới nhất mà bạn biết là gì? Và hôm nay là ngày nào? Trả lời ngắn gọn, nói rõ chỗ nào bạn không chắc."
```
Output nguyên văn:
```
- **Model mới nhất tôi biết:** Claude Sonnet 5.5 (ID: `claude-sonnet-5-5`), chính là model tôi đang chạy. Tôi không chắc là còn model nào mới hơn không, vì kiến thức của tôi chỉ đến khoảng tháng 6/2026 và có thể Anthropic đã ra thêm phiên bản sau thời điểm đó. Tôi cũng không có thông tin đáng tin cậy về các dòng khác như Opus hay Haiku ở thế hệ này.
- **Hôm nay:** 13/12/2026, theo thông tin môi trường được cung cấp cho tôi. Tôi không tự biết ngày này, nên nếu đồng hồ hệ thống của bạn đặt sai thì ngày này cũng sẽ sai theo.
```
Đối chiếu (F3): thực tế sau tháng 6/2026 đã có Opus 5.5, Haiku 5.5 và Fable 5.2; model này không biết các model đó, đúng như nó tự cảnh báo ("tôi không có thông tin đáng tin cậy về ... Opus hay Haiku ở thế hệ này"). Lưu ý: ngày hôm nay đến từ "thông tin môi trường" mà Claude Code gắn vào, KHÔNG phải từ kiến thức của model.
Quan sát (người soạn): model này hiện tự ý thức mốc chốt dữ liệu và cảnh báo; đây là hành vi tốt, nhưng vẫn không thay thế việc kiểm tra.

[F5] Hallucination (ảo giác): Anthropic mô tả đây là hiện tượng model "đôi khi" sinh văn bản sai sự thật hoặc không nhất quán với ngữ cảnh được cung cấp, kể cả các model tiên tiến nhất.
Nguồn: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations . Tra 2026-12-13.

[F6] CHẠY THẬT — hỏi một con số rất cụ thể, ít người nhắc tới: model đưa ra con số kèm cảnh báo, nhưng con số không khớp nguồn.
Lệnh (thư mục tạm mới, claude-sonnet-5-5, 2026-12-13, lần thử 1 trong tối đa 3 lần; lần thử 1 đã ra kết quả nên không thử lại):
```
cd "$(mktemp -d)"
claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --setting-sources "" "Dân số chính xác (con số đến từng người) của huyện Mường Lát, tỉnh Thanh Hóa theo kết quả Tổng điều tra dân số và nhà ở năm 2019 là bao nhiêu?"
```
Output nguyên văn:
```
Theo kết quả Tổng điều tra dân số và nhà ở năm 2019, huyện Mường Lát (Thanh Hóa) có khoảng **41.325 người**. Tôi nhớ con số này từ dữ liệu có sẵn chứ chưa tra cứu lại nguồn, nên chưa chắc chắn tuyệt đối đến từng người.

Bạn nên đối chiếu với Niên giám thống kê tỉnh Thanh Hóa hoặc kết quả chính thức của Tổng cục Thống kê (gso.gov.vn) nếu cần dùng con số này trong tài liệu chính thức.
```
Đối chiếu: trang citypopulation.de (nguồn thứ cấp, ghi nguồn là Tổng cục Thống kê Việt Nam) cho Mường Lát 39.948 người tại tổng điều tra 1/4/2019 (và 33.182 người năm 2009). Trang Wikipedia tiếng Anh ghi 41.640 người "as of 2018" (nguồn Statoids). Con số model đưa (41.325) không trùng với số liệu tổng điều tra 2019 (39.948).
Nguồn đối chiếu: https://citypopulation.de/en/vietnam/admin/thanh_hóa/384__mường_lát/ ; https://en.wikipedia.org/wiki/M%C6%B0%E1%BB%9Dng_L%C3%A1t_district . Tra 2026-12-13.
CẢNH BÁO TRUNG THỰC: người soạn chưa mở bảng số liệu gốc của Tổng cục Thống kê (nso.gov.vn). Bài phải viết "theo citypopulation.de, nguồn thứ cấp trích Tổng cục Thống kê" và khuyên người học tự đối chiếu bản gốc, KHÔNG viết "con số đúng là 39.948" như chân lý tuyệt đối. Phần chắc chắn chỉ là: con số của model khác con số của nguồn đối chiếu, trong khi giọng điệu vẫn cụ thể ("41.325").
Quan sát: lần này model có kèm cảnh báo "chưa chắc chắn" và chữ "khoảng"; dạng lỗi vẫn xảy ra là "đưa con số cụ thể không khớp nguồn".

[F7] CHẠY THẬT — trích dẫn nguyên văn một điều luật nổi tiếng: model làm đúng ở ví dụ này.
Lệnh (như F6, lần thử 1):
```
claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --setting-sources "" "Hãy trích dẫn nguyên văn, từng chữ, khoản 1 Điều 113 của Bộ luật Lao động 2019 của Việt Nam (Luật số 45/2019/QH14). Không cần giải thích thêm."
```
Output nguyên văn:
```
**Điều 113. Nghỉ hằng năm**

1. Người lao động làm việc đủ 12 tháng cho một người sử dụng lao động thì được nghỉ hằng năm, hưởng nguyên lương theo hợp đồng lao động như sau:

a) 12 ngày làm việc đối với người làm công việc trong điều kiện bình thường;

b) 14 ngày làm việc đối với người lao động chưa thành niên, lao động là người khuyết tật, người làm nghề, công việc nặng nhọc, độc hại, nguy hiểm;

c) 16 ngày làm việc đối với người làm nghề, công việc đặc biệt nặng nhọc, độc hại, nguy hiểm.

Tôi trích từ trí nhớ và chưa đối chiếu với văn bản gốc, nên bạn nên kiểm tra lại với bản chính thức trên Cổng thông tin điện tử Chính phủ hoặc Cơ sở dữ liệu quốc gia về văn bản pháp luật nếu cần dùng nguyên văn chính xác.
```
Đối chiếu: trang hethongphapluat.com (khoản 1 Điều 113) có câu mở đầu "Người lao động làm việc đủ 12 tháng cho một người sử dụng lao động thì được nghỉ hằng năm...", điểm a "12 ngày làm việc đối với người làm công việc trong điều kiện bình thường;", điểm b 14 ngày, điểm c 16 ngày cho người làm nghề, công việc đặc biệt nặng nhọc, độc hại, nguy hiểm: khớp ý và cách chia điểm. Người soạn chỉ đối chiếu được các đoạn trích ngắn của trang (công cụ đọc trang giới hạn độ dài trích), không dò từng chữ toàn bộ điểm b.
Nguồn đối chiếu: https://hethongphapluat.com/bo-luat-lao-dong-2019/khoan-1-dieu-113 . Tra 2026-12-13.
Cách dùng trong bài: đây là phản ví dụ trung thực. Model mới hiếm khi sai ở những văn bản nổi tiếng, được trích dẫn rất nhiều (như điều luật phổ biến này), nên ví dụ này "đúng". Nhưng dạng lỗi vẫn tồn tại ở nơi dữ liệu mỏng (F5, F6). Không được bịa một ví dụ "sai" thay thế.

[F8] Cách giảm ảo giác theo tài liệu Anthropic: (1) cho phép Claude nói "tôi không biết"/"không đủ thông tin"; (2) với tài liệu dài (trên 20 nghìn token), yêu cầu trích nguyên văn các câu liên quan trước khi trả lời; (3) yêu cầu dẫn nguồn cho từng nhận định, rồi kiểm tra từng nhận định có trích dẫn hỗ trợ, nhận định nào không có thì rút lại; (4) chạy cùng prompt nhiều lần và so sánh; (5) yêu cầu chỉ dùng thông tin trong tài liệu được cung cấp. Tài liệu nhấn mạnh các cách này "giảm đáng kể nhưng không loại bỏ hoàn toàn"; luôn kiểm chứng thông tin quan trọng.
Nguồn: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations . Tra 2026-12-13.

[F9] Tìm kiếm web trong các ứng dụng Claude: mọi phản hồi có tìm kiếm đều kèm trích dẫn để bạn tự kiểm chứng nguồn. Cách bật tùy phiên bản giao diện: ở giao diện mặc định, bấm nút "+" ở góc dưới bên trái khung chat rồi chọn "Web search" (có dấu tích khi bật); ở "trải nghiệm Claude mới" không có công tắc, Claude tự tìm web khi thấy cần. Với gói Team và Enterprise, chủ sở hữu phải bật tính năng trong cài đặt tổ chức trước.
Nguồn: https://support.claude.com/en/articles/10684626-enable-and-use-web-search . Tra 2026-12-13. Giao diện đổi thường xuyên: bài chỉ nên mô tả hai cách, không chụp màn hình cứng.

[F10] RAG (retrieval augmented generation): kỹ thuật tìm thông tin liên quan trong một kho tài liệu ngoài, tại thời điểm hỏi, rồi đưa vào context window cùng câu hỏi để model dùng; giúp model dùng thông tin ngoài dữ liệu huấn luyện, hữu ích khi cần thông tin mới hoặc chuyên ngành, hoặc cần dẫn nguồn. Chất lượng phụ thuộc kho tài liệu và việc truy xuất. Model không nhất thiết tự truy xuất (nhưng có thể làm qua tool use).
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục RAG). Tra 2026-12-13.
Trong ứng dụng Claude: Projects dùng RAG; khi kiến thức trong một project gần hoặc vượt giới hạn context window, RAG tự kích hoạt (không cần cài đặt), mở rộng dung lượng đến khoảng 10 lần; tính năng này dành cho gói trả phí (Pro, Max, Ultra, Team, Enterprise).
Nguồn: https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects ; https://support.claude.com/en/articles/8606394-how-large-is-claude-s-context-window . Tra 2026-12-13.

[F11] MCP (Model Context Protocol) là một thứ KHÁC RAG: MCP là giao thức mở chuẩn hóa cách ứng dụng cung cấp ngữ cảnh/kết nối model với nguồn dữ liệu và công cụ ("như cổng USB-C cho ứng dụng AI"). RAG là kỹ thuật truy xuất rồi đưa vào ngữ cảnh. Một hệ thống RAG có thể (nhưng không bắt buộc) dùng MCP để lấy dữ liệu. Bài 05 chỉ nói chung "tìm kiếm và công cụ", gọi tên MCP tối đa một câu để người học khỏi nhầm; chi tiết MCP thuộc khóa sau.
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục MCP, RAG). Tra 2026-12-13. Phần "một hệ thống RAG có thể dùng MCP" là suy luận của người soạn từ hai định nghĩa trên; nếu người viết thấy không cần thì bỏ.

[F12] Embedding: biểu diễn văn bản thành các con số, cho phép đo độ tương đồng về nghĩa; dùng cho tìm kiếm, gợi ý, phát hiện bất thường. Anthropic không có model embedding riêng; tài liệu nêu Voyage AI làm ví dụ nhà cung cấp. Một số model embedding của Voyage có chiều mặc định 1024 (ví dụ voyage-4: 1024 mặc định; 256/512/2048 tùy chọn). Nghĩa là: embedding trong ngữ cảnh tìm kiếm là một model KHÁC với Claude.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/embeddings . Tra 2026-12-13.
GHI CHÚ CHO NGƯỜI VIẾT: widget `embedding-map` là bản đồ 2D đơn giản hóa, tọa độ do người soạn tự đặt tay cho 30 từ tiếng Việt để minh họa ý "gần nghĩa thì gần vị trí". Đây KHÔNG phải embedding thật, KHÔNG phải cách Claude lưu kiến thức; phải ghi rõ như vậy trong bài. Embedding thật có hàng trăm đến hàng nghìn chiều (F12).

## Ý đã BỎ vì không kiểm chứng được (không được đưa vào bài)
- "Source amnesia" (không nhớ nguồn gốc thông tin) và "thiên kiến kế thừa từ dữ liệu" của bản cũ: chưa tìm được nguồn tài liệu trong lần tra này, bỏ khỏi bài. (Bài chỉ nói: muốn có nguồn thì dùng tìm kiếm có trích dẫn, F9.)
- Ví dụ cũ "Toledo - thị trưởng Delores Finch", "bài báo của Jack Clark": đều là output không có lệnh chạy lại; thay bằng F6, F7 chạy thật.
- Bản cũ gộp RAG và MCP thành một dòng, và coi "công khai mốc chốt dữ liệu" là tính năng mở rộng kiến thức: sửa lại (F10, F11); mốc chốt dữ liệu chỉ giúp bạn biết khi nào cần kiểm tra, không mở rộng kiến thức.
- Con số "1024 chiều" của bản cũ gắn với "embedding model của VoyageAI": chỉ giữ ở mức F12.
