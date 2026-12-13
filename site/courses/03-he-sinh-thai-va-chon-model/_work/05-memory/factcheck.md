# Factcheck 05-memory (tra 2026-12-13)

Nguồn chính: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context (mọi dòng dưới, trừ khi ghi khác).

| Fact | Verdict | Evidence (URL + trích ngắn) | Suggested correction |
|---|---|---|---|
| F1 Lưu theo từng topic trong lúc chat, không phải tóm tắt cuối chat; nói "remember this" | ĐÚNG | "saves memory as a set of individual topics as you chat, rather than summarizing" | Không cần |
| F2 Automatic retrieval đang triển khai dần Pro/Max/Ultra; không áp dụng trong project, Cowork task, chat chia sẻ, Incognito, chat tắt memory | ĐÚNG | "rolling out gradually on Pro, Max, and Ultra"; "doesn't apply in projects, Cowork tasks, shared chats, incognito" | Không cần |
| F3 Rà soát nền Pro/Max/Ultra: gộp trùng, đưa dòng cũ xuống "History", giữ 30 ngày, liên hệ hỗ trợ trong 14 ngày | ĐÚNG | "kept for up to 30 days"; "contact support within 14 days" | Không cần |
| F4 Search and reference chats: gói trả phí, web/Desktop/mobile, loại chat tài khoản tài chính cá nhân, Incognito không bị tìm; tắt ở Settings > Your Claude | ĐÚNG | "Available on paid plans (Pro, Max, Ultra, Team, Enterprise)"; "Settings > Your Claude" | Tùy chọn: Team/Enterprise tạo từ 8/12/2026 mặc định bật mục này |
| F5 Memory mặc định bật Free/Pro/Max/Ultra; Team/Enterprise do owner; tổ chức từ 31/10/2026 mặc định bật; HIPAA/chính phủ/Claude for Teachers không tự bật; owner không xem được memory từng người | CẦN SỬA CÁCH NÓI | "In most organizations created on or after October 31, 2026 ... memory starts on" | Thêm "hầu hết" (không phải mọi tổ chức mới). Phần còn lại ĐÚNG |
| F6 Pause memory vs Reset memory (xóa vĩnh viễn kể cả memory project, không hoàn tác); công tắc "Generate memory from chats" | ĐÚNG | "permanently deletes all memories, including project memories"; toggle "Generate memory from chats" | Không cần |
| F7 Tắt Memory cho một chat: "+" trước tin đầu; chat vẫn trong lịch sử, tìm lại được | ĐÚNG | "Turn it off before sending the first message; it can't be changed afterward" | Không cần |
| F8 Xem/sửa: Settings > Your Claude > "Manage" cạnh "Your memory"; nhờ Claude trong chat ghi nhớ/đổi/quên | ĐÚNG | "Select 'Manage' next to 'Your memory'"; "tell Claude in chat to remember, change, or forget" | Không cần |
| F9 Chủ đề nhạy cảm mặc định không lưu; bật "Include sensitive topics in memory", chỉ từ lúc bật; không bao giờ lưu số giấy tờ, tiền án, số tài khoản, tình trạng nhập cư | ĐÚNG | "Never saved, even on request: government ID numbers, criminal history, financial account numbers, and immigration status" | Không cần |
| F10 Memory project dùng cùng memory tài khoản, không dùng memory project khác; tắt "Use account memory" để tách | ĐÚNG | "Claude uses that memory plus your non-project account memory, but not memory from other projects" | Không cần (đã sửa đúng lỗi "tách biệt hoàn toàn" của bản cũ) |
| F11 Incognito không lưu vào memory và lịch sử, Claude không tìm lại | ĐÚNG | "won't be saved to Claude's memory or your chat history" | Có thể thêm: Team/Enterprise chat Incognito vẫn nằm trong xuất dữ liệu và theo chính sách lưu giữ ("appear in standard data exports and follow retention policies"). Facts cũ đã bỏ ý này vì tưởng không có nguồn; nay có nguồn |
| F12 Xóa chat không xóa memory sinh ra; xóa/sửa memory không xóa chữ trong chat đã dùng; "dữ liệu xóa có thể còn tối đa 30 ngày"; memory nằm trong dữ liệu xuất | CẦN SỬA CÁCH NÓI | "copies can remain in our systems for up to 30 more days, or longer where the law or our safety policies require" | Thêm "hoặc lâu hơn nếu luật/chính sách an toàn yêu cầu"; không nói "tối đa" tuyệt đối |
| F13 Nhập/xuất memory là thử nghiệm; trang giới thiệu chung ghi nhập memory cho Free, Pro, Max, Ultra | ĐÚNG | https://support.claude.com/en/articles/8114491: "Free, Pro, Max, and Ultra users can use the memory import feature"; trang memory: "experimental and still in active development" | Không cần |
| F14 Memory dùng chung chat và Cowork chạy cloud, không với Cowork cục bộ | ĐÚNG | "shared between Chat and Cowork when Cowork runs in the cloud. Local Cowork sessions don't use memory" | Không cần |

Bỏ qua: F15 (không có chạy thật; bài không có output giả, đúng).
