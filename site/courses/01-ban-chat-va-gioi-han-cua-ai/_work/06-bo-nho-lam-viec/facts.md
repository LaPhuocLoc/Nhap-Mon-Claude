# facts.md — 06-bo-nho-lam-viec

Ngày tra: 2026-12-13.

[F1] Context window = toàn bộ văn bản mà model có thể tham chiếu khi sinh câu trả lời, gồm cả chính câu trả lời. Anthropic gọi đó là "bộ nhớ làm việc" (working memory) của model, và nó khác với kho dữ liệu đã dùng để huấn luyện. Mọi thứ trong yêu cầu đều tính vào context window: system prompt, mọi tin nhắn (kể cả kết quả công cụ, ảnh, tài liệu), định nghĩa công cụ; và cả phần model đang viết ra (kể cả phần "suy nghĩ" nếu bật).
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows ; https://platform.claude.com/docs/en/about-claude/glossary . Tra 2026-12-13.

[F2] Kích thước context window của bốn model hiện hành qua API: Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 đều 1M token (1 triệu), tối đa 128K token đầu ra mỗi yêu cầu. Quy đổi của Anthropic: 1M token xấp xỉ 555 nghìn từ hoặc 2,5 triệu ký tự Unicode trên tokenizer hiện tại; 200K token xấp xỉ 150 nghìn từ. (Tài liệu không nêu ngôn ngữ; xem bài 04 F6: tiếng Việt có thể tốn nhiều token hơn cho cùng một ý, nên con số "từ" là ước lượng lạc quan với tiếng Việt.) Một số model khác (ví dụ Haiku 4.5, Opus 4.5) chỉ có 200K token.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows ; https://platform.claude.com/docs/en/about-claude/models/overview . Tra 2026-12-13.

[F3] Kích thước trong ứng dụng Claude (claude.ai) trên gói trả phí: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 đều 1M token; một số model cũ hơn có 500K token (ví dụ Opus 4.8/4.7/4.6; Sonnet 4.6 chỉ cho gói Team và Enterprise); các model không có trong danh sách là 200K token. Một phần context window luôn được dành riêng cho câu trả lời của Claude, nên chat dài tối đa hơi ngắn hơn dung lượng đầy đủ. Trang này ghi "cập nhật trong tuần", không ghi ngày cụ thể.
Nguồn: https://support.claude.com/en/articles/8606394-how-large-is-claude-s-context-window ; https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work . Tra 2026-12-13. Con số bài viết nên ghi "theo tài liệu tại 12/2026" vì thay đổi theo thời gian; không nêu gói miễn phí vì trang đọc được không nói.

[F4] Quản lý ngữ cảnh tự động trong claude.ai: với người dùng gói trả phí đã bật code execution (thực thi mã), khi cuộc trò chuyện gần chạm giới hạn, Claude tóm tắt các tin nhắn cũ để có chỗ cho nội dung mới; lịch sử chat đầy đủ vẫn được giữ để Claude có thể tham chiếu; có thể thấy Claude "organizing its thoughts" (đang sắp xếp suy nghĩ). Trang nói điều này cho phép cuộc trò chuyện "tiếp tục vô thời hạn trong hầu hết trường hợp"; vài trường hợp hiếm (ví dụ tin nhắn đầu tiên quá lớn) vẫn có thể chạm giới hạn. Các cuộc trò chuyện dài kích hoạt tính năng này tiêu tốn nhiều giới hạn sử dụng hơn.
Nguồn: câu "tiếp tục vô thời hạn trong hầu hết trường hợp" và các trường hợp hiếm nằm ở https://support.claude.com/en/articles/8606394-how-large-is-claude-s-context-window ; ý "chat dài dùng nhiều giới hạn hơn" nằm ở https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work . Tra 2026-12-13. Khi nhắc tính năng này luôn kèm điều kiện "gói trả phí và bật code execution"; không suy ra cho gói Free.
Hàm ý: bản cũ nói "luôn âm thầm cắt dữ liệu cũ, không báo": SAI/quá chắc. Thực tế tùy sản phẩm (F5).

[F5] Hành vi khi vượt giới hạn tùy sản phẩm. Qua API: nếu riêng phần đầu vào đã vượt context window thì API trả lỗi 400 ("prompt is too long") trên mọi model, chứ không âm thầm cắt. Tài liệu Anthropic chú thích: các giao diện chat như claude.ai "cũng có thể quản lý context window theo kiểu cuốn chiếu vào-trước-ra-trước (first in, first out)". Tài liệu còn nhắc tính năng nén (compaction) phía máy chủ cho nhà phát triển: tự tóm tắt phần trước của cuộc hội thoại (bản beta).
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows (mục "Context window overflow behavior", chú thích 1, "Manage context with compaction"). Tra 2026-12-13.

[F6] Suy giảm theo độ dài ("context rot"): tài liệu Anthropic nói nhiều ngữ cảnh hơn không tự động tốt hơn: khi số token tăng, độ chính xác và khả năng nhớ lại giảm, hiện tượng gọi là context rot; vì vậy chọn lọc cái gì đưa vào ngữ cảnh quan trọng ngang với còn bao nhiêu chỗ trống.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows (đoạn "How the context window works"). Tra 2026-12-13.
GHI CHÚ: đây là câu của Anthropic, không có con số phần trăm. Con số cũ "tụt hơn 30%" của bản cũ ĐÃ BỊ BỎ (xem cuối file).

[F7] Nghiên cứu "Lost in the Middle: How Language Models Use Long Contexts" (Liu, Lin, Hewitt, Paranjape, Bevilacqua, Petroni, Liang). Nộp lên arXiv ngày 6/7/2023 (arXiv:2307.03172), chấp nhận ở TACL. Kết quả chính (trích ngắn): hiệu năng thường cao nhất khi thông tin liên quan nằm ở đầu hoặc cuối ngữ cảnh đầu vào, và suy giảm đáng kể khi model phải truy cập thông tin nằm ở giữa ngữ cảnh dài; kể cả với model được thiết kế cho ngữ cảnh dài. Nghiên cứu thực hiện trên các model năm 2023; bài viết KHÔNG được nói rằng Claude hiện hành bị y hệt, và KHÔNG nêu con số phần trăm.
Nguồn: https://arxiv.org/abs/2307.03172 . Tra 2026-12-13.

[F8] Lời khuyên bố cục prompt của Anthropic: với tài liệu lớn (từ 20 nghìn token trở lên), đặt dữ liệu dài ở phần ĐẦU prompt, phía trên câu hỏi, chỉ dẫn và ví dụ; Anthropic ghi "câu hỏi đặt ở cuối có thể cải thiện chất lượng phản hồi tới 30% trong các thử nghiệm của họ, nhất là với đầu vào phức tạp nhiều tài liệu". Đây là con số 30% DUY NHẤT có nguồn, và nó là về cải thiện khi đặt câu hỏi cuối, KHÔNG phải "tụt 30% ở giữa" như bản cũ viết.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices (mục "Long context prompting"). Tra 2026-12-13.
Hàm ý cho bài: thống nhất lời khuyên "tài liệu dài ở trên, câu hỏi/yêu cầu ở dưới" (sửa mâu thuẫn "đưa lên đầu" vs "nhắc lại cuối" của bản cũ).

[F9] Hiệu ứng vị trí chuỗi (serial-position effect) ở con người: nhớ tốt các mục đầu danh sách (primacy, do được nhẩm lại nhiều hơn) và cuối danh sách (recency, vì còn trong bộ nhớ làm việc), kém ở giữa. Nghiên cứu kinh điển về hồi tưởng tự do: Murdock (1962). Nếu nhắc Ebbinghaus: bản gốc tiếng Đức năm 1885, bản dịch tiếng Anh "On Memory" năm 1913 (Ruger và Bussenius); bài hiện không nhắc Ebbinghaus nên không dùng. Dùng để giải thích trò nhớ 15 từ; đừng suy ra "model nhớ y hệt người".
Nguồn: https://en.wikipedia.org/wiki/Serial-position_effect (qua công cụ đọc trang). Tra 2026-12-13.

[F10] CHẠY THẬT — tìm một mã trong file nhật ký dài: model làm đúng ở ví dụ này.
Chuẩn bị: file `log.txt` do người soạn sinh bằng script, 1000 dòng dạng "Dòng 0001: Kho số 12 đã được kiểm tra xong." (nội dung ngẫu nhiên từ vài mẫu câu, không có thực thể thật); dòng 500 được thay bằng: "Dòng 0500: Lưu ý riêng: mã tủ locker của tổ kỹ thuật là 7421-KT." Kích thước: khoảng 10.900 chữ (đếm theo khoảng trắng bằng wc, không phải từ tiếng Việt), 61 KB.
Lệnh (thư mục tạm mới, claude-sonnet-5-5, 2026-12-13):
```
cat log.txt | claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --setting-sources "" "Trên đây là một file nhật ký 1000 dòng. Mã tủ locker của tổ kỹ thuật là gì? Chỉ trả lời mã, kèm số dòng chứa nó."
```
Output nguyên văn: `7421-KT (Dòng 0500)` — đúng.
Cách dùng trong bài: ví dụ trung thực "model mới hiếm khi sai ở ví dụ này": tài liệu cỡ này (khoảng 61 KB) nằm rất xa giới hạn 1M token (F2), và thông tin cần tìm nằm ở dòng giữa nhưng được viết rõ, khác hẳn phần lặp lại. Nó KHÔNG chứng minh hiện tượng "lạc ở giữa" không tồn tại: nghiên cứu F7 dùng tình huống khó hơn (nhiều tài liệu gây nhiễu) và model khác. Bài nói thẳng điều này.

[F11] CHẠY THẬT — mỗi cuộc trò chuyện mới là trang giấy trắng.
Lệnh (thư mục tạm mới, claude-sonnet-5-5, 2026-12-13):
```
claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --setting-sources "" "Hôm qua mình có kể với bạn tên con mèo nhà mình. Nhắc lại giúp mình tên nó là gì nhé."
```
Output nguyên văn:
```
Mình không nhớ được tên con mèo nhà bạn. Mỗi cuộc trò chuyện của mình bắt đầu độc lập và mình không xem được nội dung các cuộc trước, nên mình không có thông tin về cuộc nói chuyện hôm qua. Mình cũng không muốn đoán bừa một cái tên.

Nếu bạn nhắn lại tên bé, mình sẽ dùng trong cuộc trò chuyện này. Bạn cũng có thể kể thêm về bé nếu muốn, ví dụ giống mèo, tính cách hay thói quen của bé.
```
Lưu ý: chạy qua dòng lệnh với cài đặt người dùng bị tắt (không có Memory). Trong claude.ai, nếu bạn bật Memory (F12) hoặc dùng Projects (F13), kết quả có thể khác. Ví dụ này minh họa hành vi mặc định khi không có gì được mang sang.

[F12] Memory trong ứng dụng Claude: Claude lưu "bộ nhớ" dưới dạng các chủ đề riêng lẻ khi bạn trò chuyện (không phải tóm tắt cả cuộc trò chuyện sau khi kết thúc) và có thể dùng chúng khi trả lời. Mặc định bật cho gói Free, Pro, Max, Ultra trên web, Claude Desktop và di động; với Team/Enterprise do chủ sở hữu tổ chức quyết định. Xem và sửa: Settings > Your Claude, bấm "Manage" cạnh "Your memory", chọn một chủ đề để đọc và sửa; hoặc nhắn trong chat bảo Claude nhớ, đổi, quên điều gì. Tắt Memory cho một chat: tạo chat mới, bấm "+", chọn "Memory" để tắt, phải làm trước khi gửi tin nhắn đầu tiên; chat vẫn nằm trong lịch sử (khác chat ẩn danh/incognito: không lưu vào bộ nhớ hay lịch sử). Mỗi project có bộ nhớ riêng; trong project, Claude dùng bộ nhớ của project cộng bộ nhớ tài khoản từ các chat ngoài project, nhưng không dùng bộ nhớ của project khác; có thể tắt "Use account memory" ở trang project để tách hẳn.
Nguồn: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context . Tra 2026-12-13. Giao diện đổi nhanh: bài ghi đường dẫn như "tại thời điểm 12/2026".

[F13] Projects dùng RAG: trong claude.ai, Projects là không gian riêng có lịch sử chat và kho tài liệu (project knowledge) riêng. Khi nội dung project gần hoặc vượt giới hạn context window, RAG tự kích hoạt (không cần cài đặt), nâng dung lượng project lên đến khoảng 10 lần; chỉ các phần liên quan được nạp vào context window. RAG cho Projects dành cho gói trả phí (Pro, Max, Ultra, Team, Enterprise). Trang trợ giúp về chat dài khuyên: dùng Projects; giữ hướng dẫn của project ngắn gọn (dùng cho bối cảnh chung, nguyên tắc chính, vai trò của Claude); hạn chế công cụ và connector đang bật vì chúng tốn nhiều token, ít hơn thì còn nhiều chỗ cho cuộc trò chuyện.
Nguồn: https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects ; https://support.claude.com/en/articles/8606394-how-large-is-claude-s-context-window . Tra 2026-12-13.

[F14] Trang trợ giúp về giới hạn độ dài khuyên: nếu một chat dài đang đẩy bạn tới giới hạn sử dụng, hãy bắt đầu cuộc trò chuyện mới; hoặc dùng Projects.
Nguồn: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work . Tra 2026-12-13.

[F15] LỜI KHUYÊN CỦA NGƯỜI SOẠN (không phải dữ kiện có nguồn trực tiếp): (1) mỗi việc một chat; (2) khi chat dài lộn xộn, tự nhờ Claude viết "bản bàn giao" tóm tắt rồi dán sang chat mới; (3) tài liệu dài ở trên, câu hỏi ở dưới (F8). Cơ sở: F4 (Claude tự tóm tắt khi chat dài), F6 (chọn lọc ngữ cảnh quan trọng), F8, F14. Bài phải ghi nhãn đây là thói quen đề xuất, đã có nền từ tài liệu, nhưng "hiệu quả bao nhiêu" thì mỗi người tự thử (bài tập).

## Ý đã BỎ vì không kiểm chứng được (không được đưa vào bài)
- "Nhóm nghiên cứu tại Stanford năm 2023 ... tụt hơn 30% khi bị chôn ở khúc giữa": không xác minh được con số 30% và bản thân bài nghiên cứu (F7) chỉ nêu xu hướng. Bỏ hẳn con số. Lưu ý: tên "Stanford" cũng chưa xác minh, chỉ nêu tên bài và tác giả.
- "Cơ chế attention vốn dĩ phân bổ trọng số cao hơn cho hai đầu rìa": không có nguồn, bỏ; bài chỉ nói "nghiên cứu ghi nhận xu hướng" (F7) và "Anthropic gọi hiện tượng chung là context rot" (F6).
- "Cắt bỏ dữ liệu cũ một cách âm thầm" (nói chắc chung cho mọi sản phẩm): thay bằng F4, F5 (tùy sản phẩm).
- "Điểm rơi đột ngột (cliff) khác với suy giảm dần ở ba đặc tính còn lại": không có nguồn, và mâu thuẫn với F6 (suy giảm theo độ dài). Bỏ khái niệm "cliff".
- Ví dụ cũ "bản tin Acme Fintech 7 phần", "acme-style-guide.docx", menu "+" liệt kê tính năng: là ví dụ không chạy lại được và giao diện đã cũ, bỏ.
- "Kỹ thuật đa tác tử mở rộng context" và "Skills chỉ nạp khi cần": không tra nguồn lần này, bỏ khỏi bài.
- Tên đường dẫn giao diện (Settings > ...): có thể đổi, chỉ nêu "theo trang trợ giúp tại 12/2026".
