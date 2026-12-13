# Facts: 01-gioi-thieu (tra ngày 2026-12-13)

[F1] Dòng Claude hiện hành: Fable 5.2 (`claude-fable-5-2`), Opus 5.5 (`claude-opus-5-5`), Sonnet 5.5 (`claude-sonnet-5-5`), Haiku 5.5 (`claude-haiku-5-5`). Cả bốn: context window 1M token, "reliable knowledge cutoff" và "training data cutoff" đều ghi là Jun 2026. Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview (tra 2026-12-13).

[F2] Pretraining là bước huấn luyện đầu tiên trên kho văn bản lớn không gán nhãn; với Claude, model được pretrain để dự đoán từ tiếp theo dựa trên phần văn bản đứng trước. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Pretraining), tra 2026-12-13.

[F3] "Context window" là lượng văn bản model có thể nhìn lại và tham chiếu khi sinh văn bản mới; khác với kho dữ liệu huấn luyện; tài liệu gọi nó là "working memory" của model. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Context window), tra 2026-12-13.

[F4] Temperature điều khiển độ ngẫu nhiên khi sinh văn bản: cao thì đa dạng hơn, thấp thì bảo thủ hơn. Ngay cả temperature 0, kết quả qua API vẫn không hoàn toàn xác định, cùng đầu vào có thể ra đầu ra khác. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Temperature), tra 2026-12-13. (Bài 01 chỉ nói "có yếu tố ngẫu nhiên"; chi tiết temperature/sampling dành cho bài đặc tính 1.)

[F5] Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p --model claude-sonnet-5-5 --tools "" -- "Dữ liệu bạn học được cập nhật đến khoảng thời điểm nào? Khi trả lời mình, bạn có đang tra Internet không? Trả lời trong 3 câu."`; Claude Code 2.1.339; model claude-sonnet-5-5; ngày 2026-12-13; tool tắt (không có tìm kiếm web). Output nguyên văn:
```
Dữ liệu huấn luyện của mình được cập nhật đến khoảng tháng 6/2026. Trong cuộc trò chuyện này mình không tra Internet; mình chỉ trả lời dựa trên kiến thức đã học (và ngữ cảnh môi trường bạn cung cấp). Vì vậy, những sự kiện sau thời điểm đó mình có thể không biết hoặc không chính xác.
```
Lưu ý: khớp với [F1] (Jun 2026). Lần thử 1/1 (không cần thử thêm).

[F6] "Bốn đặc tính" (next-token prediction, knowledge, working memory, steerability) là khung khái niệm của chính khóa học này (kế thừa từ bản dịch cũ), KHÔNG phải thuật ngữ chuẩn do Anthropic định nghĩa. Bài viết phải gọi là "khung của khóa", không nói "Anthropic định nghĩa bốn đặc tính".

[F7] Claude không phải model "thô": nó đã được fine-tune để làm trợ lý hữu ích. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Fine-tuning), tra 2026-12-13.

[F8] Claude dùng được qua web (claude.ai), Claude Desktop (Mac, Windows) và ứng dụng di động (iOS, Android); model đang dùng hiện dưới ô nhập (web, desktop) hoặc trong ô nhập (di động) và có thể đổi qua bộ chọn model, danh sách phụ thuộc tài khoản. Nguồn: https://support.claude.com/en/articles/8114491-what-is-claude (tra 2026-12-13).

[F10] Gói tài khoản: gói Free có web search, code execution/file creation, memory, Projects (tối đa 5); chỉ một số tính năng (Research, RAG cho Projects, tự quản lý context dài bằng code execution) cần gói trả phí. Khóa 1 đến 3 chỉ cần tài khoản claude.ai (Ruling R13); từ khóa 4 (Claude Code) cần gói trả phí Pro trở lên (tab Code cần gói trả phí). Nguồn: https://claude.com/pricing ; https://code.claude.com/docs/en/overview (tra 2026-12-13).

[F9] Token: đơn vị nhỏ nhất của model ngôn ngữ, có thể tương ứng từ, một phần của từ, ký tự hoặc byte; số ký tự mỗi token tùy model và ngôn ngữ. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Tokens), tra 2026-12-13.

Đã bỏ khỏi bài (không kiểm chứng được / không cần): phần dịch PDF của bài cũ, tuyên bố "9 bài học / Hallucinations-Bias-Safeguards", ánh xạ 4D ↔ 4 đặc tính (bản cũ tự mâu thuẫn), tên model "Sonnet 4.6" và UI claude.ai năm 2026-03.
