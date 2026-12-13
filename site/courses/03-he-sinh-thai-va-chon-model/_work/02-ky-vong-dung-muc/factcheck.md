# Factcheck 02-ky-vong-dung-muc (tra 2026-12-13)

| Fact | Verdict | Evidence (URL + trích ngắn) | Suggested correction |
|---|---|---|---|
| F1 Bốn model: cutoff Jun 2026, context 1M | ĐÚNG | https://platform.claude.com/docs/en/models/overview: "Reliable knowledge cutoff ... Jun 2026"; "1M tokens" cả bốn | Không cần |
| F2 Temperature 0 vẫn không hoàn toàn xác định | ĐÚNG | https://platform.claude.com/docs/en/about-claude/glossary: "Even with temperature set to 0, the results will not be fully deterministic" | Không cần |
| F3 Web search có trích dẫn và link | ĐÚNG | https://support.claude.com/en/articles/10684626: "Every response includes citations" | Không cần |
| F4 Context window là "working memory"; chat mới độc lập trừ Memory/Projects | ĐÚNG | https://platform.claude.com/docs/en/about-claude/glossary: mục Context window, "working memory" | Không cần |
| F6 Memory lưu theo chủ đề; Projects có knowledge + instructions | ĐÚNG | https://support.claude.com/en/articles/11817273: "saves memory as a set of individual topics as you chat" | Không cần |
| F7 Kết luận từ chạy thật: "cấu hình sẵn thu hẹp nhưng không xóa khác biệt" | CẦN SỬA CÁCH NÓI | Bằng chứng nội bộ: 1 prompt, 1 model, 3 lần `claude -p` (mô phỏng, không phải claude.ai) | Câu mở đầu đang phát biểu như quy luật. Viết: "Trong 3 lần chạy này, cả ba đúng khung nhưng câu chữ khác nhau". Phần "Quan sát (chỉ cho 3 lần chạy này)" đã đúng, giữ nguyên |

Bỏ qua: F5 (tham chiếu nội bộ sang khóa 1).
