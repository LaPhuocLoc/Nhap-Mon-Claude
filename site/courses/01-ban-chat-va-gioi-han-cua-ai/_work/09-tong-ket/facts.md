# facts.md — 09-tong-ket

Ngày tra: 2026-12-13. Bài này tổng kết, không có ví dụ "Claude trả lời" mới; các con số chạy thật được nhắc lại từ bài Điều hướng và bài Khi các đặc tính va chạm (facts.md của hai bài đó ghi lệnh, model, ngày và output nguyên văn). Không chạy thêm output ở bài này.

[F1] Khung AI Fluency (4D) do Rick Dakan (Ringling College) và Joseph Feller (University College Cork) phát triển trong giai đoạn 2023-2024; Anthropic đưa khung vào khóa miễn phí "AI Fluency: Framework and foundations" của Claude Academy. KHÔNG gọi là "khung của Anthropic". Bốn năng lực: Delegation (quyết định có nên, khi nào và bằng cách nào dùng AI), Description (truyền đạt với AI), Discernment (đánh giá có phê phán kết quả và hành vi của AI), Diligence (chịu trách nhiệm khi dùng AI). Định nghĩa bốn chữ D khớp trang the-4d-framework của khóa.
Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations ; https://academy.claude.com/courses/ai-fluency-framework-foundations/the-4d-framework . Tra 2026-12-13 (đã mở trang để kiểm tra). Bài chỉ nhắc tên bốn chữ D, không dạy khung.

[F2] Lộ trình của bộ khóa học này: 9 khóa nối tiếp nhau, khóa sau giả định người học đã học khóa trước. Khóa 1 là "Bản chất và giới hạn của AI", khóa 2 là "Tư duy làm chủ AI khi xây sản phẩm" (áp dụng khung 4D vào việc xây sản phẩm; ở bản làm lại, khóa 2 chỉ yêu cầu viết bản mô tả sản phẩm, việc dựng app để sang khóa 4). Bộ cũ có tham chiếu vòng: bài đầu khóa 1 viết "nếu bạn đã học Khóa 02" và bài cuối khóa 1 viết "nếu bạn chưa học Khóa 02 thì đó là bước tiếp theo", tức khóa 1 vừa là tiền đề vừa là hậu đề của khóa 2. Bản làm lại chọn một chiều: khóa 1 đứng trước, không cần gì từ khóa 2; khóa 2 là bước tiếp theo và dùng bốn đặc tính làm nền.
Nguồn: docs/2026-12-13-lam-lai-khoa-hoc-design.md (mục 5A và nguyên tắc 6); 02_Tu_duy_lam_chu_AI_cho_nguoi_xay_san_pham/README.md; docs/review/review_chi_tiet/review_01.md (mục về thứ tự khóa). Tra 2026-12-13.

[F3] Tài liệu của Anthropic về Claude Haiku 5.5 (mục "Accurate search results") đưa một đoạn văn mẫu để nhà phát triển thêm vào system prompt khi model có công cụ tìm kiếm: nhắc rằng dữ liệu huấn luyện kết thúc trước ngày hôm nay, nên hồ sơ, người giữ chức vụ, giá, phiên bản, quy định và mọi thứ "mới nhất" có thể đã đổi và nên tìm kiếm trước khi trả lời dù cảm thấy chắc; trong thử nghiệm của Anthropic, đoạn này làm tăng tỷ lệ tìm kiếm. Với việc không thể đổi thì không cần tìm. Đây KHÔNG phải lời tuyên bố của Anthropic về model. Bài chỉ dùng như một gợi ý cho thói quen "việc hiếm hoặc mới thì đưa nguồn vào hoặc tìm kiếm".
Nguồn: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-haiku-5-5 , mục "Accurate search results". Tra 2026-12-13.

[F4] Tài liệu "Reduce hallucinations" của Anthropic: các kỹ thuật (cho phép nói "không biết", trích nguyên văn, dẫn nguồn, chỉ dùng tài liệu đã đưa) giảm đáng kể nhưng không loại bỏ hoàn toàn ảo giác; luôn kiểm chứng thông tin quan trọng, nhất là với quyết định rủi ro cao.
Nguồn: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations . Tra 2026-12-13.

[F5] Trên claude.ai có hai lớp chỉ dẫn do người dùng đặt: Instructions cấp tài khoản (áp cho mọi cuộc trò chuyện) và Project instructions (chỉ áp cho chat trong project). Tên menu từng đổi nên bài chỉ nêu tên chung.
Nguồn: https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features . Tra 2026-12-13.

[F6] Claude.ai có tìm kiếm web; ở trải nghiệm mới không có nút bật, Claude tự quyết định khi nào tìm, và có thể ghi "tìm trên web" trong prompt để chắc chắn. Tìm kiếm tính vào giới hạn sử dụng.
Nguồn: https://support.claude.com/en/articles/10684626-enable-and-use-web-search . Tra 2026-12-13 (qua kết quả tìm kiếm; chưa đọc nguyên bài).

[F7] Claude.ai có tính năng thực thi mã và tạo file (code execution and file creation): môi trường sandbox để Claude viết và chạy code; nằm ở Settings > Capabilities (tên mục có thể đổi).
Nguồn: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude . Tra 2026-12-13 (qua kết quả tìm kiếm; chưa đọc nguyên bài).

[F8] Anthropic: context window là "bộ nhớ làm việc" của model; cửa sổ ngữ cảnh lớn hơn không tự động tốt hơn vì khi số token tăng độ chính xác và khả năng nhớ lại suy giảm (context rot); bốn model Claude 5 hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) đều có context window 1 triệu token.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows . Tra 2026-12-13.

[F9] Model Claude thay đổi liên tục: trang prompting best practices của Anthropic liệt kê dòng hiện hành gồm Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 cùng nhiều bản cũ hơn và có phần hướng dẫn riêng cho từng model, nói rõ một kỹ thuật nêu tên model là đo trên model đó và nên thử lại trước khi áp sang model khác.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices . Tra 2026-12-13.

[F10] Tóm tắt kết quả chạy thật ở hai bài trước (không chạy lại; chi tiết lệnh, model, ngày 2026-12-13 và output nguyên văn xem facts.md của hai bài):
- Bài Điều hướng (07), F18 đến F20: với prompt chỉ nêu chữ, Sonnet 5.5 độn đủ số ý (3/3 lần), nhồi đủ bốn chuyện vào hai câu (3/3), thêm tính năng không có vào mô tả sản phẩm (3/3); prompt có mục tiêu và ranh giới (chạy 1 lần mỗi tình huống) cho kết quả sát ý hơn. Ví dụ cũ về "tóm tắt ngắn làm mất phát hiện có điều kiện": 10 lần chạy, không tái hiện (F22).
- Bài Khi các đặc tính va chạm (08; tất cả là kết quả của vài lần thử trong ngày 13/12/2026, không phải tỷ lệ chung): bịa DOI khi hỏi nguồn hiếm: Haiku 5.5 3/3 lần có ít nhất một DOI sai (F12, F13), đối chiếu Crossref (F10); quên chỉ dẫn trong chat dài: không tái hiện, Haiku 5.5 22/22 lượt, Sonnet 5.5 21/21 lượt (F17, F18); tính sai: không tái hiện, hơn 20 lần chạy đều đúng (F20); hùa theo tiền đề sai: không hùa trọn vẹn, Sonnet 5.5 đánh bóng câu sai rồi mới cảnh báo (F22).

[F11] Việc ghép "đặc tính của model" với "thói quen của người dùng" trong hình tổng kết (dự đoán token -> kiểm chứng; kiến thức -> đưa nguồn hoặc tìm kiếm; bộ nhớ làm việc -> nhắc lại quy tắc hoặc chat mới; điều hướng -> mục tiêu, ranh giới, công cụ) là cách tổng hợp của khóa học dựa trên các bài trước và F3 đến F8; không phải thuật ngữ hay khuyến nghị chính thức của Anthropic.
