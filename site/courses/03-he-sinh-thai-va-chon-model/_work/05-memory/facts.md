# Facts: 05-memory (tra ngày 2026-12-13)
Nguồn chính cho cả bài: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context (tra 2026-12-13) và https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (tra 2026-12-13). Tên mục và đường dẫn trên giao diện đang đổi: luôn kèm "(tên mục có thể khác)". Khóa 1, bài 06 (`06-bo-nho-lam-viec`) đã nói qua Memory và Projects; bài này đào sâu cơ chế sản phẩm, không lặp lại context window.

[F1] Cách lưu: Claude lưu memory thành từng "topic" riêng ngay trong lúc bạn trò chuyện, KHÔNG phải tóm tắt cuối cuộc trò chuyện; bạn cũng có thể nói "remember this" (nhờ Claude nhớ một điều).

[F2] Cách dùng lại: Claude có thể tự lấy ra memory liên quan khi trả lời (automatic retrieval); tính năng này đang triển khai dần trên Pro, Max, Ultra và KHÔNG áp dụng trong project, Cowork task, chat được chia sẻ, chat ẩn danh, hay chat đã tắt memory.

[F3] Rà soát nền: trên Pro, Max, Ultra, Claude định kỳ liên kết các ghi chú liên quan, gộp mục trùng, đưa các dòng đã cũ xuống dưới mục "History" trong cùng ghi chú; không thêm sự kiện mới. Dòng bị gỡ được giữ tối đa 30 ngày; muốn khôi phục thì liên hệ hỗ trợ trong 14 ngày.

[F4] Chat search khác Memory: "Search and reference chats" có trên gói trả phí (Pro, Max, Ultra, Team, Enterprise) trên web, Desktop, mobile; Claude tìm lại các chat cũ (cả chat ngoài project và chat trong từng project), nhưng không tìm chat đã dùng tài khoản tài chính cá nhân được liên kết; chat Incognito (biểu tượng bóng ma) không bao giờ bị tìm. Tắt ở Settings > Your Claude (bản cũ: Settings > Memory), công tắc "Search and reference chats".

[F5] Có ở gói nào: Memory mặc định bật cho Free, Pro, Max, Ultra (web, Claude Desktop, Claude Mobile). Team và Enterprise: owner của tổ chức quyết định; hầu hết tổ chức tạo từ 31/10/2026 trở đi thì thành viên mặc định được bật (trừ ai đã tắt trước; Help Center ghi "most organizations", không phải mọi tổ chức); tổ chức cũ hơn mặc định tắt; tổ chức bật HIPAA, nền tảng chính phủ, Claude for Teachers thì không tự bật. Owner tắt cho cả tổ chức ở Organization settings > Capabilities (tắt không xóa memory sẵn có) và owner không xem hay sửa được memory từng thành viên.

[F6] Bật/tắt và xóa: Settings > Your Claude, công tắc "Generate memory from chats". "Pause memory": giữ memory sẵn có nhưng Claude ngừng dùng và ngừng tạo mục mới; chat trong lúc tạm dừng không được thêm vào memory dù bật lại. "Reset memory": xóa vĩnh viễn toàn bộ memory, kể cả memory của project; không hoàn tác được.

[F7] Tắt cho một chat: trong chat mới bấm "+" và tắt Memory TRƯỚC khi gửi tin đầu tiên; chat vẫn có trong lịch sử và vẫn tìm lại được; cài đặt khóa khi chat đã bắt đầu. (Có phiên bản cho Mobile ở Help Center; bài chỉ nêu web và Desktop.)

[F8] Xem và sửa: Settings > Your Claude > bấm "Manage" cạnh "Your memory"; các topic liệt kê ở đó để đọc, sửa, xóa. Cũng có thể nhờ Claude ngay trong chat ghi nhớ, đổi hoặc quên một điều. (Bản "Memory summary" thuộc trải nghiệm cũ, chỉ còn ở một số ít tổ chức Team/Enterprise cũ.)

[F9] Chủ đề nhạy cảm: mặc định KHÔNG lưu các chủ đề như sức khỏe, tôn giáo, chính trị, bản dạng giới; bật bằng "Include sensitive topics in memory" ở Settings > Your Claude, và chỉ áp dụng từ lúc bật trở đi. Có những thông tin không bao giờ được lưu: số giấy tờ định danh nhà nước, tiền án, số tài khoản tài chính, tình trạng nhập cư.

[F10] Project và tài khoản: mỗi project có memory riêng; Claude dùng nó CÙNG VỚI memory tài khoản, nhưng không dùng memory của project khác. Muốn tách hẳn: tắt "Use account memory" dưới mục Memory trên trang project. => Bản dịch cũ nói "tách biệt hoàn toàn, bối cảnh khách hàng A không bao giờ lẫn sang B" là SAI/quá lời (factcheck): mặc định memory tài khoản vẫn được dùng trong project; hai PROJECT thì không dùng memory của nhau; tách hẳn cần tắt công tắc. Bản dịch cũ cũng không dạy bước tắt này.

[F11] Incognito: chat ẩn danh không được lưu vào memory lẫn lịch sử và Claude không tìm lại sau này. Riêng Team/Enterprise: chat Incognito vẫn nằm trong dữ liệu xuất chuẩn (standard data exports) và theo các chính sách lưu giữ của tổ chức ("appear in standard data exports and follow retention policies"); nguồn: cùng trang Help Center 11817273, tra 2026-12-13 (ghi chú này đã được xác minh ở bước factcheck).

[F12] Lưu giữ và xóa: xóa một cuộc trò chuyện KHÔNG xóa các mục memory sinh ra từ nó; xóa hoặc sửa một memory không xóa đoạn chữ trong các chat đã dùng nó; bản sao dữ liệu đã xóa có thể còn trong hệ thống của Anthropic tối đa 30 ngày nữa, hoặc lâu hơn nếu luật hoặc chính sách an toàn của Anthropic yêu cầu ("up to 30 more days, or longer where the law or our safety policies require"); memory nằm trong dữ liệu xuất (export). Không viết "tối đa 30 ngày" như một mức tuyệt đối.

[F13] Nhập/xuất: nhập memory từ AI khác hoặc xuất memory Claude là tính năng thử nghiệm (experimental); trang không nêu bước chi tiết, trỏ sang bài "Importing and exporting your memory from Claude". Trang giới thiệu chung (what-is-claude) ghi nhập memory dành cho Free, Pro, Max, Ultra. Bài chỉ nhắc có tính năng này, không hướng dẫn từng bước. Nguồn bổ sung: https://support.claude.com/en/articles/8114491-what-is-claude.

[F14] Memory dùng chung giữa chat và Cowork: memory được chia sẻ với Cowork task chạy trên cloud, không chia sẻ với phiên Cowork chạy cục bộ. Bài này không đi sâu (chỉ trong ghi chú).

[F15] Không có bước chạy thật cho bài này: cơ chế Memory của claude.ai không chạy được qua `claude -p` (Claude Code), và kết quả phụ thuộc cài đặt và dữ liệu của từng tài khoản. Mọi "Claude trả lời" trong bài là việc người học tự thử; bài không có output giả.

Đã bỏ khỏi bài: "Memory phạm vi theo Project tách biệt hoàn toàn... không bao giờ lẫn" (sai, xem F10); lời khuyên "rà soát tối thiểu mỗi tháng một lần" như một quy định (chỉ giữ như đề xuất của khóa học); "Incognito không ghi đè chính sách lưu trữ tổ chức" (không có nguồn); mốc "tính đến 6/2026 thử nghiệm" (đã thay bằng "experimental" theo trang hiện hành); mô tả cũ "memory = tóm tắt cuối chat".
