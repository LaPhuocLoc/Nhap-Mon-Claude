# Factcheck: 01-gioi-thieu (kiểm 2026-12-13)

Nguồn chính: models overview https://platform.claude.com/docs/en/models/overview ; glossary https://platform.claude.com/docs/en/about-claude/glossary ; trang model riêng (fable-5-2, opus-5-5, sonnet-5-5, haiku-5-5 /overview).

| Fact | Verdict | Evidence | Suggested correction |
|---|---|---|---|
| F1 Bốn model hiện hành, ID, context 1M, cutoff "Jun 2026" (reliable và training) | ĐÚNG | models/overview, bảng "Latest models": Context 1M tokens; Reliable knowledge cutoff Jun 2026; Training data cutoff Jun 2026; ID `claude-fable-5-2`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5` | Không cần sửa. Nên giữ ghi chú "tra 12/2026" vì bảng đổi theo thời gian. |
| F2 Pretraining = huấn luyện trên kho văn bản lớn không gán nhãn, dự đoán từ tiếp theo | ĐÚNG | glossary, mục Pretraining: "pretrained to predict the next word, given the previous context" | Không cần sửa. |
| F3 Context window = "working memory", khác kho dữ liệu huấn luyện | ĐÚNG | glossary, mục Context window: "represents a 'working memory' for the model" | Không cần sửa. |
| F4 Temperature, ngay cả bằng 0 vẫn không xác định hoàn toàn | ĐÚNG | glossary, mục Temperature: "Even with temperature set to 0, the results will not be fully deterministic" | Không cần sửa. Lưu ý bài 04: trên Claude 5 không tự chỉnh temperature qua API. |
| F5 Chạy thật `claude -p` hỏi cutoff (ghi nhận một lần chạy) | ĐÚNG | Là bằng chứng chạy thật, không kiểm. Diễn giải "khớp F1 (Jun 2026)" đúng với overview. Blocks đã ghi "Một lần chạy thật... có thể khác" | Giữ cách nói mẫu một lần. Không nâng thành quy luật "model luôn nói đúng cutoff". |
| F6 "Bốn đặc tính" là khung của khóa, không phải thuật ngữ Anthropic | ĐÚNG | Không tìm thấy thuật ngữ này trong glossary hay docs Anthropic; cách ghi trong outline là đúng | Giữ nhãn "khung của khóa". |
| F7 Claude đã fine-tune, không phải model thô | ĐÚNG | glossary, mục Fine-tuning: "Claude is not a bare language model; it has already been fine-tuned" | Không cần sửa. |
| F8 Claude có ở web, Desktop (Mac, Windows), di động (iOS, Android); model hiện dưới/cạnh ô nhập, đổi được qua bộ chọn | ĐÚNG | https://support.claude.com/en/articles/8114491-what-is-claude : model hiện "below the text input" trên web/desktop, trong message box trên mobile | Nên viết "dưới ô nhập (web, desktop) hoặc trong ô nhập (di động)" thay vì "cạnh". |
| F9 Token: từ, phần từ, ký tự, byte; số ký tự tùy model và ngôn ngữ | ĐÚNG | glossary, mục Tokens: "words, subwords, characters, or even bytes" | Không cần sửa. |
| Bài (outline + callout-khoa-1-9): "tài khoản claude.ai (gói Pro trở lên)" để làm các bài thử ngay | CẦN SỬA CÁCH NÓI | https://claude.com/pricing : Free có web search, code execution/file creation, memory, Projects (tối đa 5). Chỉ Research, RAG cho Projects, tự quản lý context dài (code execution) cần gói trả phí | Viết "một tài khoản claude.ai (gói Free đủ cho hầu hết bài thử; một số tính năng ở bài 06 cần gói trả phí)". Hoặc bỏ điều kiện Pro nếu không có lý do riêng. |
| Bài (q3 explain): "ngay cả khi đặt temperature bằng 0 qua API kết quả cũng không hoàn toàn xác định" | ĐÚNG | glossary, mục Temperature (như F4) | Không cần sửa. |
| Bài: "claude.ai có thể có tìm kiếm web" | ĐÚNG | https://support.claude.com/en/articles/10684626-enable-and-use-web-search ; pricing: Free có web search | Không cần sửa. |
