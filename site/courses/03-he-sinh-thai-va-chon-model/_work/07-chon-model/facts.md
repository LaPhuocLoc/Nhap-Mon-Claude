# facts.md — 07-chon-model

Ngày tra: 2026-12-13 (mọi trang đã được mở và đọc đúng ngày này). Thông tin về gói, giới hạn, model đổi nhanh: bài phải ghi "theo tài liệu tra ngày 13/12/2026".

## A. Bốn model hiện hành

[F1] Bảng "Latest models" của tài liệu Anthropic (platform.claude.com). Tên và API ID: Claude Fable 5.2 `claude-fable-5-2`; Claude Opus 5.5 `claude-opus-5-5`; Claude Sonnet 5.5 `claude-sonnet-5-5`; Claude Haiku 5.5 `claude-haiku-5-5`. Mô tả chính thức (nguyên văn): Fable 5.2 "For demanding reasoning and long-horizon agentic work"; Opus 5.5 "For long-running agentic coding and knowledge work"; Sonnet 5.5 "The best combination of speed and intelligence"; Haiku 5.5 "For high-volume, latency-sensitive tasks such as classification, extraction, and routing". Độ trễ tương đối ("Comparative latency", so với dòng hiện hành, phụ thuộc độ dài prompt, độ dài output và effort): Fable Moderate, Opus Moderate, Sonnet Fast, Haiku Fastest. Context window 1M token cho cả bốn; output tối đa 128K token; "reliable knowledge cutoff" Jun 2026 cho cả bốn. Thinking: Fable 5.2 và Opus 5.5 "Adaptive (always on)"; Sonnet 5.5 và Haiku 5.5 "Adaptive". Giá API tham khảo (mỗi triệu token input / output): Fable 5.2 $8 / $40; Opus 5.5 $4 / $20; Sonnet 5.5 $2 / $10; Haiku 5.5 "From $0.10 / From $0.50". Trong bài chỉ nên dùng giá để so TỈ LỆ giữa các model (người học dùng claude.ai, không trả theo token).
Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview (chuyển hướng tới /docs/en/models/overview). Tra 2026-12-13.

[F2] Hướng dẫn chọn model của tài liệu nhà phát triển: "If you're unsure which model to use, start with Claude Opus 5.5 for most workloads. Use Claude Fable 5.2 for demanding reasoning and long-horizon agentic work, or when your evals on Claude Opus 5.5 at higher effort still fall short." Trang "Choosing the right model": "Tuning effort is often a better lever than switching models"; hai cách bắt đầu: efficiency-first (bắt đầu bằng Haiku 5.5 cho prototyping, độ trễ chặt, chi phí nhạy cảm, việc khối lượng lớn đơn giản) và capability-first (bắt đầu bằng Opus 5.5 cho việc phức tạp, độ chính xác quan trọng hơn chi phí; nếu ở effort xhigh/max vẫn chưa đạt thì chuyển Fable 5.2). Bảng chọn: Fable 5.2 cho "highest available capability"; Opus 5.5 cho việc phức tạp/doanh nghiệp; Sonnet 5.5 cho "speed and capability for well-scoped" việc; Haiku 5.5 cho "lowest latency and price". Fable 5.2 được mô tả là "Anthropic's most capable model open to all customers".
Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview ; https://platform.claude.com/docs/en/about-claude/models/choosing-a-model . Tra 2026-12-13.

[F3] Hướng dẫn cho người dùng claude.ai ("Choosing a Claude model for work", Claude Academy; trang không ghi ngày xuất bản, chân trang "© 2026 Anthropic PBC"): "For most knowledge work, we recommend starting with Opus." Opus là mặc định trên Pro, Max, Ultra, Team; một số gói hoặc tổ chức đặt mặc định là Sonnet, khi đó cứ bắt đầu từ Sonnet. Chỉnh effort trước khi đổi model; nếu vẫn chưa đạt thì lên model mạnh hơn. Sonnet phù hợp nếu Opus "easily handles everything you give it". Fable cho dự án khó mà Opus ở effort cao vẫn chưa đạt; thử cùng một việc trên Fable rồi so sánh; truy cập tùy gói, có gói chạy bằng usage credit. Haiku được liệt kê ở gói Free nhưng trang không đưa hướng dẫn cụ thể khi nào dùng. "If you want to use less of your limit, lower effort first." Một model mạnh hơn thường xong việc khó trong ít lượt hơn nên chi phí trên mỗi tác vụ có thể thấp hơn dù đơn giá trên token cao hơn.
Nguồn: https://academy.claude.com/tutorials/choosing-the-right-claude-model (từ https://claude.com/resources/tutorials/choosing-the-right-claude-model, chuyển hướng 308). Tra 2026-12-13.

[F4] Bài của Anthropic ngày 7/7/2026 (viết cho Claude Code): "Choose smaller models for more routine tasks and larger models for more complex or ambiguous tasks"; model lớn xử lý mơ hồ tốt hơn, model nhỏ làm tốt với chỉ dẫn chính xác từng bước; "for most tasks you should use the model's default effort level" và coi effort là sở thích chung cho loại việc của bạn, không phải chỉnh từng việc; (diễn giải của người soạn, KHÔNG phải nguyên văn và không đặt trong ngoặc kép: lên model mạnh khi Claude đã có đủ ngữ cảnh mà vẫn sai; câu gần nhất trong nguồn là "Pick a larger model when the problem is genuinely hard"); xuống model nhỏ khi việc là cơ học; nếu Claude bỏ sót file/không chạy test/không kiểm lại thì tăng effort; "the total cost per task can come out lower" với model lớn ở việc khó; Fable có chi phí trên mỗi token cao nhất nên để dành cho việc cần.
Nguồn: https://claude.com/resources/articles/claude-model-and-effort-level-in-claude-code . Tra 2026-12-13.

[F5] Effort trong claude.ai (Help Center "Change the model, effort, and thinking settings"): các model có bộ chọn effort gồm Fable 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5 (và một số model cũ). Mức: Low và Medium cho việc thường ngày ("stretch your usage further"); High là "best overall balance of quality and speed"; Extra high (xhigh) cho việc lập trình/agent chạy lâu, có ở Opus 4.7 trở lên; Max là kỹ lưỡng nhất. Mỗi model có mức khuyến nghị được đánh dấu "Default" trong menu (trang không nêu mức nào). Đổi ở đâu: desktop bấm tên model cạnh nút gửi, chọn "Effort"; điện thoại bấm tên model trong ô nhập, chọn "Effort". Đổi được giữa chừng: "Changes apply starting with Claude's next response." Effort cao hơn: kỹ hơn nhưng lâu hơn và dùng nhiều token hơn. Công tắc "Thinking" (hoặc "Extended") nằm dưới "Effort", là thiết lập riêng; với model luôn suy nghĩ thì công tắc không hiện; muốn giảm suy nghĩ thì hạ effort. Trang nói Fable 5.2 không thể tắt thinking, và liệt kê Opus 5.5 trong nhóm luôn suy nghĩ. Enterprise: admin có thể tắt một model hoặc mức effort với một số vai trò.
Nguồn: https://support.claude.com/en/articles/8664678 . Tra 2026-12-13.

[F6] Hướng dẫn effort trên claude.ai (Claude Academy): effort điều khiển Claude làm việc đến mức nào trước khi trả lời; mặc định là mức khuyến nghị cho việc thường ngày; effort thấp dùng ít token hơn nên tốn ít hạn mức mỗi việc; "A frontier model at medium or low effort often outperforms an older model at high or maximum effort." Lời khuyên chính: khớp effort với việc, đừng vội chuyển sang model rẻ hơn; thử việc quen thuộc ở mặc định, rồi một mức thấp hơn, so tốc độ, độ đầy đủ và lượng sửa. Dấu hiệu effort sai: quá thấp thì "Instructions get missed, or long work wraps up before it's finished"; quá cao thì "Responses become more verbose without improving the quality"; đúng thì việc xong trong một vài lượt và thời gian phản hồi tương xứng với việc.
Nguồn: https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat . Tra 2026-12-13.

[F7] Model trong claude.ai theo gói (trang giá của Claude): Free: Sonnet và Haiku, không có Opus và Fable; hạn mức "limited every 5 hours and every week". Pro: Opus, Sonnet, Haiku; Fable "available through usage credits"; nhiều hơn Free. Max: có cả bốn; "Fable included, up to half your weekly limit"; trang ghi 5 lần mức dùng của Pro. Ultra: cả bốn; Fable giới hạn ở 50% hạn mức tuần; không có giới hạn 5 giờ với tài khoản đã xác minh; trang ghi 10 lần mức dùng tuần của Pro. Team: ghế standard và premium (premium: 50% hạn mức tuần cho Fable). Giá tiền không đưa vào bài (đổi thường xuyên).
Nguồn: https://claude.com/pricing . Tra 2026-12-13.

[F8] Fable trên các gói (Help Center, trang hiển thị ngày 9/11/2026, không ghi "updated"): Fable 5.2, 5.1, 5 có trên Pro, Max, Ultra, Team, Enterprise; không có trên Free. Max, Ultra, ghế premium của Team/Enterprise: "You can use up to 50% of your weekly usage limits on Fable models at no extra cost"; hết 50% thì dùng tiếp bằng usage credits hoặc đổi model. Pro, ghế standard của Team/Enterprise: "Fable models aren't included in your plan's usage limits", dùng bằng usage credits. Enterprise theo lượng dùng và API: tính theo giá API. Có ưu đãi giới hạn thời gian sau khi Fable 5.2 ra mắt ("extra Fable usage for eligible paid plans"), trang không nêu ngày kết thúc; BÀI KHÔNG đề cập chi tiết ưu đãi này vì không xác nhận được trạng thái hiện tại.
Nguồn: https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan . Tra 2026-12-13.

[F9] Giới hạn sử dụng (Help Center): giới hạn phiên đặt lại sau mỗi 5 giờ (cửa sổ tính từ tin nhắn đầu tiên; xem ở Settings > Usage, mục Current session); giới hạn tuần áp dụng chung cho mọi model, đặt lại vào giờ cố định của tài khoản, "some plans also have a separate weekly limit for Fable"; claude.ai, Claude Code, Claude Desktop dùng chung một hạn mức; có usage credits để làm việc tiếp thay vì dừng. Yếu tố ảnh hưởng mức dùng: độ dài và độ phức tạp của cuộc trò chuyện, tính năng sử dụng, model chọn, mức effort. Cách giảm: hạ effort hoặc tắt thinking nếu model cho phép; tắt connector và tìm kiếm web khi không cần; giữ hướng dẫn Project ngắn và bỏ file Project không dùng; cuộc trò chuyện dài kích hoạt quản lý ngữ cảnh tự động dùng nhiều hạn mức hơn; mở cuộc trò chuyện mới khi gần chạm giới hạn. Trang không liệt kê model nào tốn hạn mức hơn model nào (chỉ nói model chọn có ảnh hưởng), cũng không đưa con số cụ thể theo gói.
Nguồn: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work . Tra 2026-12-13.

## B. Giải quyết mâu thuẫn "bắt đầu từ Sonnet hay Opus"

[F10] KẾT LUẬN CỦA NGƯỜI SOẠN (đã đối chiếu F2, F3, F4, F7): hướng dẫn chính thức hiện hành không mâu thuẫn mà phụ thuộc gói và mức ưu tiên. (a) Nếu menu của bạn có Opus và đang đặt Opus làm mặc định (Pro, Max, Ultra, Team theo F3): bắt đầu với Opus 5.5 ở effort mặc định. (b) Nếu mặc định của bạn là Sonnet, hoặc bạn dùng Free (chỉ có Sonnet và Haiku, F7): bắt đầu với Sonnet 5.5. (c) Việc đơn giản, khối lượng lớn, cần nhanh: Haiku 5.5 (F1, F2). (d) Đã chỉnh effort mà vẫn chưa đạt trên Opus: thử Fable 5.2 nếu gói cho phép (F2, F3). Thứ tự chỉnh: effort trước, model sau (F3, F5, F6). Bài ghi rõ "theo hướng dẫn tra ngày 13/12/2026"; bản cũ của khóa từng khuyên "Sonnet" ở một chỗ và "Opus" ở chỗ khác, nay thống nhất theo (a)-(d) này. Lưu ý: trang Academy (F3) không ghi ngày; khi nói "Opus là mặc định trên Pro/Max/Ultra/Team" hãy kèm "theo Claude Academy" và dặn người học nhìn menu của chính mình.

[F11] KHUNG "thời gian × độ rõ của đầu ra" (người soạn dựng lại từ ý của bản cũ, KHÔNG phải bảng chính thức đã xác minh; bản cũ có 16 ô, đa số nghiêng về Opus): người học tự trả lời hai câu hỏi: (1) nếu không có AI bạn mất bao lâu; (2) đầu ra đúng được xác định rõ đến đâu. Việc càng dài và đầu ra càng mở thì model mạnh càng có giá trị (cùng hướng với F4: model lớn xử lý mơ hồ tốt hơn). Bài dùng ma trận 3x3 gọn hơn và ghi rõ đó là gợi ý khởi điểm; đúng nhất vẫn là tự thử (bài thử ngay).

## C. Chạy thật (ví dụ so sánh)

[F12] Thiết lập chung cho mọi lần chạy ở dưới (ngày 2026-12-13, thư mục tạm mới): `claude -p --model <id> --tools "" --setting-sources "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --output-format json "<prompt>"`. `--output-format json` cho biết duration_ms, số token output và số token "thinking". Không đặt `--effort`, tức mỗi model chạy ở mức mặc định của Claude Code CLI (không xác nhận được mức đó giống hệt menu claude.ai). Mỗi cấu hình chạy MỘT lần (riêng Haiku ở việc A chạy 3 lần). Thời gian là thời gian chạy của lần đó; KHÔNG khái quát thành "model X nhanh hơn model Y". Đừng dùng trường chi phí (total_cost_usd) của CLI: nó cộng cả phần nạp context của Claude Code nên không phản ánh giá của một câu hỏi chat.

Việc A (đầu ra rõ ràng, phân loại hàng loạt). Prompt:
```
Phân loại 6 email sau vào đúng một nhóm: "Hóa đơn", "Khiếu nại", "Hỏi thông tin". Chỉ trả về danh sách theo dạng "số thứ tự: nhóm", không giải thích.

1. Anh chị cho em xin bản scan hóa đơn tháng 10 để bên em làm quyết toán.
2. Hàng giao tuần trước bị móp thùng và thiếu 2 bộ, bên mình yêu cầu đổi.
3. Cho mình hỏi cửa hàng có nhận in theo mẫu riêng không, tối thiểu bao nhiêu bộ?
4. Hóa đơn số 0048 ghi sai mã số thuế, nhờ bên chị xuất lại.
5. Đơn hàng của tôi đã trễ 10 ngày mà chưa ai trả lời, tôi rất không hài lòng.
6. Bên anh có làm việc vào thứ Bảy không ạ?
```
Đáp án mà người soạn coi là hợp lý: 1 Hóa đơn (xin bản scan hóa đơn), 2 Khiếu nại, 3 Hỏi thông tin, 4 Hóa đơn, 5 Khiếu nại, 6 Hỏi thông tin. Email số 1 hơi mơ hồ (vừa là yêu cầu thông tin vừa là về hóa đơn); đó là nhận định của người soạn chứ không phải đáp án chính thức.
Kết quả: Haiku 5.5 lần 1 xếp email 1 vào "Hỏi thông tin" (lệch đáp án của người soạn); Haiku 5.5 lần 2 và lần 3, Sonnet 5.5 và Opus 5.5 xếp đúng như đáp án của người soạn. Thời gian: Haiku 1109 / 2015 / 1956 ms; Sonnet 1130 ms; Opus 1483 ms. Điều đáng nói: ở lần Haiku sai thinking_tokens = 0, hai lần đúng có thinking_tokens 180 và 152. Chỉ là quan sát trên 3 lần chạy, không kết luận về nguyên nhân.

Việc B (cần cân nhắc giả định). Prompt:
```
Mình cần chọn một trong hai báo giá để in 500 bộ tài liệu đào tạo nội bộ.
Báo giá A: 48.000 đồng/bộ, đã bao gồm VAT 8%, phí giao hàng 300.000 đồng, giao trong 7 ngày.
Báo giá B: 44.000 đồng/bộ, chưa bao gồm VAT 10%, miễn phí giao hàng, giao trong 5 ngày.
Tính tổng chi phí của mỗi báo giá, nêu rõ giả định nào bạn phải đặt ra, và cho biết mình nên chọn báo giá nào. Trả lời dưới 150 từ.
```
Đáp án chuẩn (người soạn tính): A = 500 × 48.000 + 300.000 = 24.300.000 đồng; B = 500 × 44.000 × 1,1 = 24.200.000 đồng. Điểm cần giả định: phí giao hàng của A có chịu thêm VAT không; công ty có khấu trừ VAT đầu vào không (nếu có thì so giá chưa VAT: A ≈ 22,5 triệu, B = 22 triệu).
Kết quả: cả 4 model cùng tính đúng 24.300.000 và 24.200.000 và cùng chọn B. Khác nhau ở chi tiết: Haiku liệt kê 4 giả định, không nhắc trường hợp công ty được khấu trừ VAT; Sonnet nêu 4 giả định (kể cả khấu trừ VAT, ước A ≈ 22,5 triệu); Opus nêu 5 giả định (kể cả khấu trừ VAT); Fable nêu 4 giả định, kể cả khấu trừ VAT và nhận xét hai bên áp hai mức thuế suất khác nhau cho cùng loại hàng. Thời gian: Haiku 5271 ms, Sonnet 4409 ms, Opus 6961 ms, Fable 6868 ms. Số token output (gồm cả thinking): Haiku 1053 (thinking 603), Sonnet 553 (thinking 0), Opus 718 (thinking 255), Fable 714 (thinking 330). Độ dài câu trả lời đều ngắn (khoảng 130 đến 190 âm tiết ở phần chữ), không đo "từ" tiếng Việt chính xác.

[F13] Ước lượng chi phí output CHỈ tính phần token output của việc B với giá API công bố ở F1 (do người soạn tính, không phải hóa đơn): Haiku 5.5: 1053 × $0,50/1M ≈ $0,0005 (giá "From", nên là mức thấp nhất); Sonnet 5.5: 553 × $10/1M ≈ $0,0055; Opus 5.5: 718 × $20/1M ≈ $0,0144; Fable 5.2: 714 × $40/1M ≈ $0,0286. Chưa tính token input. Điều bài rút ra: tiêu hao tính theo token output × đơn giá của model; một model nhỏ dùng nhiều token hơn vẫn có thể rẻ hơn trên mỗi tác vụ ở việc đơn giản; còn ở việc khó hay nhiều lượt sửa thì lập luận của F3/F4 ("model mạnh có thể xong trong ít lượt hơn") mới là điều cần thử trên việc của bạn. Ví dụ này chỉ có một lượt nên KHÔNG chứng minh F3/F4.

[F14] Độ trễ: bảng chính thức xếp Haiku nhanh nhất, Sonnet nhanh, Fable và Opus vừa (F1). Ở lần chạy việc B của mình (một lần mỗi model), Sonnet (4,4 giây) xong trước Haiku (5,3 giây) và Haiku dùng 603 token thinking; chưa kết luận nguyên nhân (một lần chạy không đủ để nói "vì"); chênh lệch Opus và Fable thì nhỏ (7,0 và 6,9 giây). Bài chỉ trình bày số liệu và nhắc lại câu của tài liệu rằng độ trễ thật phụ thuộc độ dài prompt, độ dài output và effort (F1); không rút ra thứ hạng.

## Ý đã BỎ
- Bản cũ khóa 03: "Opus chậm" ở thân bài và "Opus mức trung bình" ở cuối bài: bỏ; dùng bảng độ trễ tương đối của tài liệu hiện hành (F1).
- Bản cũ: "Fable 5 phát hành ngày 09-06-2026", "chương trình chứng chỉ giữ cố định ba phân khúc", "không thuộc phạm vi thi": bỏ hẳn. Chỉ dùng bốn model hiện hành.
- Bản cũ khóa 04: "Gói Free có Haiku và Sonnet; Opus là mặc định trên Pro/Max/Ultra/Team; Fable tính usage credit ở một số gói": ĐÃ kiểm chứng và giữ (F3, F7, F8) với ghi chú nguồn và ngày.
- Bản cũ: "giảm effort vẫn giữ nguyên độ nhạy bén và khả năng suy luận" (nói tuyệt đối): không dùng. Tài liệu API nói hạ effort là "accepting some reduction in capability" (https://platform.claude.com/docs/en/build-with-claude/effort); Academy nói "often" (F6). Bài chỉ nói "thường đủ cho việc đơn giản, nhưng hãy kiểm tra".
- Bản cũ khóa 04: "Haiku... hướng chủ yếu đến người tự phát triển sản phẩm": không thấy trong tài liệu hiện hành đã tra; bỏ. Haiku 5.5 hiện được mô tả cho việc lượng lớn cần độ trễ thấp (F1) và có ở gói Free (F7).
- Bản cũ: sơ đồ "1 lượt / 6 lượt / 2 lượt" tự đặt số: bỏ, vì số lượt giả định dễ bị hiểu là số đo thật. Thay bằng ví dụ chạy thật và bài thử ngay để người học tự đếm lượt.
- Giá tiền các gói (Pro, Max, Ultra): không đưa vào bài.
- Chi tiết ưu đãi Fable 5.2 giới hạn thời gian: không xác nhận được trạng thái hiện tại, bỏ.
- Không có con số hạn mức cụ thể theo gói (số tin nhắn mỗi 5 giờ): các trang chính thức đã tra không đưa; bài chỉ nêu quan hệ tương đối theo trang giá (F7) và dặn xem Settings > Usage.

## Output nguyên văn từng lần chạy

#### Run A1: Haiku 5.5 (lần 1)
thời gian (duration_ms do CLI báo): 1109 ms; số lượt: 1; output_tokens: 67; thinking_tokens: 0
Output nguyên văn:
```
1: Hỏi thông tin
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

#### Run A1b: Haiku 5.5 (lần 2)
thời gian (duration_ms do CLI báo): 2015 ms; số lượt: 1; output_tokens: 245; thinking_tokens: 180
Output nguyên văn:
```
1: Hóa đơn
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

#### Run A1c: Haiku 5.5 (lần 3)
thời gian (duration_ms do CLI báo): 1956 ms; số lượt: 1; output_tokens: 217; thinking_tokens: 152
Output nguyên văn:
```
1: Hóa đơn
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

#### Run A2: Sonnet 5.5
thời gian (duration_ms do CLI báo): 1130 ms; số lượt: 1; output_tokens: 65; thinking_tokens: 0
Output nguyên văn:
```
1: Hóa đơn
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

#### Run A3: Opus 5.5
thời gian (duration_ms do CLI báo): 1483 ms; số lượt: 1; output_tokens: 135; thinking_tokens: 70
Output nguyên văn:
```
1: Hóa đơn
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

#### Run B1: Haiku 5.5
thời gian (duration_ms do CLI báo): 5271 ms; số lượt: 1; output_tokens: 1053; thinking_tokens: 603
Output nguyên văn:
```
**Tổng chi phí (500 bộ):**

- **Báo giá A:** 48.000 × 500 = 24.000.000 đồng (đã gồm VAT) + phí giao 300.000 = **24.300.000 đồng**
- **Báo giá B:** 44.000 × 500 = 22.000.000 đồng + VAT 10% (2.200.000) = **24.200.000 đồng**, miễn phí giao hàng

**Giả định:**
1. Giá A đã gồm VAT 8%, và phí giao 300.000 không chịu thêm thuế.
2. VAT 10% của B tính trên toàn bộ 22.000.000 đồng.
3. Không có phát sinh khác (phí thiết kế, giao nhiều điểm, chi phí tăng giá).
4. Chất lượng in hai bên tương đương.

**Nên chọn báo giá B.** Tổng chi phí thấp hơn 100.000 đồng và giao nhanh hơn 2 ngày. Nếu phí giao của A chưa gồm VAT, khoản chênh lệch còn lớn hơn một chút.

Trước khi chốt, bạn nên xác nhận với nhà cung cấp B rằng giá 44.000 chưa gồm VAT và không có phí phát sinh nào khác.
```

#### Run B2: Sonnet 5.5
thời gian (duration_ms do CLI báo): 4409 ms; số lượt: 1; output_tokens: 553; thinking_tokens: 0
Output nguyên văn:
```
**Tính toán (500 bộ):**

- **Báo giá A:** 48.000 × 500 = 24.000.000 đ (đã gồm VAT 8%) + 300.000 phí giao = **24.300.000 đ**
- **Báo giá B:** 44.000 × 500 = 22.000.000 đ + VAT 10% (2.200.000 đ) = **24.200.000 đ**

**Giả định:**
1. Giá A đã gồm VAT, nên không cộng thêm. Phí giao 300.000 đ là cố định và không chịu thêm VAT.
2. Giá B chưa gồm VAT, nên cộng 10%. Không có phí phát sinh khác.
3. Chất lượng giấy, bìa, màu in và quy cách của hai bên như nhau.
4. Công ty bạn được khấu trừ VAT. Nếu có, chi phí thực tế (chưa VAT) sẽ là A ≈ 22,5 triệu (24.000.000/1,08 + 300.000, khoảng 22.522.000 đ), còn B = 22 triệu.

**Khuyến nghị: chọn B.** B rẻ hơn 100.000 đ (khoảng 0,4%) và giao nhanh hơn 2 ngày (5 so với 7 ngày). Nếu được khấu trừ VAT, B còn lợi hơn khoảng 500.000 đ. Chênh lệch giá nhỏ, nên nếu bạn ưu tiên uy tín hoặc chất lượng mẫu in thì hãy cân nhắc thêm yếu tố đó.
```

#### Run B3: Opus 5.5
thời gian (duration_ms do CLI báo): 6961 ms; số lượt: 1; output_tokens: 718; thinking_tokens: 255
Output nguyên văn:
```
# Chọn báo giá B: rẻ hơn 100.000 đồng và giao sớm hơn 2 ngày

**Tổng chi phí cho 500 bộ**
- **A:** 500 × 48.000 + 300.000 = **24.300.000 đồng**
- **B:** 500 × 44.000 × 1,1 = **24.200.000 đồng**

**Giả định mình đặt ra**
1. Phí giao 300.000 đồng của A là số tiền cuối cùng phải trả, không cộng thêm VAT.
2. Hai bên in cùng quy cách: giấy, số trang, màu, đóng gáy.
3. Không có phí ẩn như thiết kế hay phí làm bản in.
4. Hai bên đều xuất hóa đơn VAT.
5. Công ty bạn không khấu trừ VAT đầu vào. Nếu có khấu trừ thì so giá chưa VAT: A khoảng 22,5 triệu, B 22 triệu. B vẫn rẻ hơn.

**Lưu ý:** Chênh lệch chỉ 100.000 đồng, nên hãy kiểm tra giả định 2 và 3 với cả hai nhà in trước khi chốt. Nếu chất lượng A tốt hơn rõ rệt thì khoản chênh này không đáng kể.
```

#### Run B4: Fable 5.2
thời gian (duration_ms do CLI báo): 6868 ms; số lượt: 1; output_tokens: 714; thinking_tokens: 330
Output nguyên văn:
```
**Nên chọn báo giá B**: rẻ hơn 100.000 đồng và giao sớm hơn 2 ngày.

**Tổng chi phí**
- **A:** 48.000 × 500 + 300.000 = **24.300.000 đồng**
- **B:** 44.000 × 500 × 1,1 = **24.200.000 đồng**

**Giả định**
- Phí giao hàng 300.000 đồng của A tính một lần cho cả đơn và đã gồm VAT.
- Không có phí nào khác (thiết kế, in thử, đóng gói).
- Chất lượng in, giấy và điều khoản thanh toán của hai bên tương đương.
- Thuế suất mỗi bên ghi là đúng. Hai bên áp hai mức khác nhau (8% và 10%) cho cùng một loại hàng, bạn nên hỏi lại.

Nếu công ty được khấu trừ VAT đầu vào, B càng lợi hơn: 22.000.000 đồng so với khoảng 22.500.000 đồng của A, chênh khoảng 500.000 đồng.
```
