# facts.md — 10-tong-ket

Ngày tra: 2026-12-13. Bài tổng kết không có ví dụ chạy thật mới. Các nguyên tắc dưới đây là SỰ TỔNG HỢP của người soạn từ nội dung các bài 01–09 của khóa; dữ kiện sản phẩm có nguồn nằm ở facts.md của bài tương ứng và được trích lại ở đây kèm nguồn đã mở lại ngày 13/12/2026.

## A. Năm nguyên tắc (tổng hợp của người soạn, nguồn ở bài gốc)

[F1] Nguyên tắc 1, chọn điểm bắt đầu trước khi viết prompt: Chat cho việc một lần; Project cho việc lặp lại với ngữ cảnh ổn định (có kho kiến thức và hướng dẫn riêng); Artifact cho thứ bạn đưa người khác xem hoặc dùng lại; Research cho câu hỏi cần thông tin mới từ nhiều nguồn (gói trả phí; cần web search: giao diện cũ có công tắc, trải nghiệm mới không có công tắc nên Claude tự tìm, mở Research bằng /deep-research hoặc "+"). Nguồn dữ kiện: bài 03, bài 04, bài 09 (F1, F3, F4); https://support.claude.com/en/articles/9517075-what-are-projects ; https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them ; https://support.claude.com/en/articles/11088861-using-research-on-claude . Tra 2026-12-13.

[F2] Nguyên tắc 2, thêm lớp tính năng chỉ khi việc cần: code execution khi cần tính toán trên file, tạo file Excel/Word/PowerPoint/PDF (có cả ở gói Free, tối đa 30 MB mỗi file); Skill khi có quy trình lặp lại theo khuôn; Memory cho điều chung về bạn. Ví dụ chạy thật ở bài 06: file chi tiêu 40 dòng, model cộng đúng cả khi không có tool, nên giá trị của code execution nằm ở file thật, dữ liệu lớn, và kiểm lại được, không phải "cứu" phép cộng. Bài 09 dạy tránh "dùng quá tay".
Nguồn: bài 05, bài 06 (F1, F2, F4, F12), bài 09; https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude ; https://support.claude.com/en/articles/12512176-what-are-skills . Tra 2026-12-13.

[F3] Nguyên tắc 3, model và effort là sự đánh đổi giữa năng lực, tốc độ, hạn mức: bốn model hiện hành Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5. Bắt đầu theo gói và mặc định của bạn: Opus 5.5 nếu có và là mặc định; Sonnet 5.5 nếu mặc định là Sonnet hoặc dùng Free; Haiku 5.5 cho việc khối lượng lớn, đơn giản; Fable 5.2 khi Opus ở effort cao vẫn chưa đạt. Chỉnh effort trước, model sau. "Tuning effort is often a better lever than switching models." Mỗi lần chỉ đổi một thiết lập, và thử trên việc của chính bạn.
Nguồn: bài 07 (F1, F2, F3, F5, F6, F10); https://platform.claude.com/docs/en/about-claude/models/choosing-a-model ; https://academy.claude.com/tutorials/choosing-the-right-claude-model (không ghi ngày). Tra 2026-12-13.

[F4] Nguyên tắc 4, ngữ cảnh là ngân sách có hạn: context window 1 triệu token ở bốn model hiện hành (claude.ai gói trả phí); gói trả phí có code execution thì Claude tự tóm tắt phần cũ khi chat gần chạm giới hạn, chat dài dùng nhiều hạn mức hơn; mỗi việc một chat; đặt thông tin đúng nơi (dán vào chat, Project knowledge, Project instructions ngắn, Memory, Skill). Khái niệm context window và bản bàn giao thuộc khóa 1, bài 06.
Nguồn: bài 08 (F1, F2, F3, F8, F9); https://support.claude.com/en/articles/8606394-how-large-is-claude-s-context-window ; https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work . Tra 2026-12-13.

[F5] Nguyên tắc 5, kết quả khác nhau giữa các lần chạy, nên kiểm tra là một phần của quy trình: cấu hình sẵn (Project, Skill, Memory) không bảo đảm kết quả giống hệt từng lần. Viết như quan sát của các lần chạy trong khóa này, không như quy luật; nguồn chính thức duy nhất là glossary của API (ngay cả temperature 0 cũng chưa hoàn toàn xác định, và đó là API, không phải claude.ai). Quan sát nằm ở ví dụ chạy thật của chính khóa này: ở bài 02, cùng một cấu hình chạy 3 lần ra 3 bản chữ khác nhau; ở bài 07, Haiku xếp sai một email mơ hồ ở 1 trong 3 lần thử; ở bài 06, kết quả đúng nhưng Claude vẫn nhắc quyết định bỏ dòng trùng là của người dùng. Nguồn: bài 02, 06, 07 (facts.md). Không khái quát: đó là vài lần chạy, không phải thống kê.

[F6] Bản cũ có nguyên tắc 5 mâu thuẫn với chính nó ("biến thiên là bản chất" nhưng bài ví dụ cũ nói "không còn lỗi nào từ tháng 3 đến tháng 8"); nguyên tắc 3 chỉ có ba bậc; nguyên tắc 4 mơ hồ về "suy giảm". Bản mới sửa theo F3, F4, F5 và không dùng ví dụ "không còn lỗi nào".

## B. Khóa kế tiếp

[F7] Lộ trình 9 khóa (theo BRIEF của dự án): 1 Bản chất và giới hạn của AI; 2 Tư duy làm chủ AI khi xây sản phẩm; 3 Hệ sinh thái Claude và chọn model; 4 Claude Code nhập môn; 5 Claude Code thực chiến; 6 MCP; 7 Agent Skills; 8 Xây ứng dụng với Claude API; 9 Triển khai Claude trong doanh nghiệp. Khóa 4 trở đi chưa phát hành: ghi bằng chữ kèm "(sắp ra mắt)", không đặt link. Web app thực hành của lộ trình là `pocket-ledger`, app quản lý chi tiêu cá nhân bằng VND do chính người học dựng ở khóa 4 và mở rộng đến khóa 8; khóa 2 viết bản mô tả (brief) cho app.
Nguồn: .superpowers/content/BRIEF.md (nội bộ dự án). Không phải thông tin sản phẩm của Anthropic.

[F8] Claude Code cần gói trả phí: bài hỗ trợ "Using Claude Code with your Pro or Max plan" ghi Claude Code dùng được với gói Pro, Max, Ultra (cá nhân); Team và Enterprise có bài riêng; trang giá ghi gói Free "No" cho Claude Code và Pro, Max, Ultra "Yes". Trang hỗ trợ không nhắc gói Free, nên bài chỉ nói "Free không có Claude Code theo trang giá" kèm ngày tra. Claude.ai, Claude Code và Claude Desktop dùng chung một hạn mức sử dụng. Nguồn: https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan ; https://claude.com/pricing ; https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work . Tra 2026-12-13.

[F9] Trong môi trường của khóa, người học Free có thể học đến hết khóa 3. Từ khóa 4: cần tự nâng gói (Pro trở lên). Giá gói không đưa vào bài (đổi thường xuyên), người học xem trang giá của Claude. Cách cài đặt Claude Code và các yêu cầu khác thuộc khóa 4, không nêu trong bài này.

## Ý đã BỎ
- Bản cũ bài 14: "Lộ trình Associate", M1-M8, "kỳ thi", "chứng chỉ", nút "Xem lại học phần/Làm lại từ đầu": bỏ hẳn.
- Bản cũ bài 13: "Module 3 sẽ giúp bạn xây thói quen kiểm tra", mục "Nguồn tham khảo" chứa việc cần làm nội bộ của người soạn ("xác nhận GA ... trước khi hoàn thiện Bài 4"): bỏ.
- Bản cũ: câu "Mọi mô tả hành vi sản phẩm dựa trên giao diện web Claude đến tháng 6/2026": thay bằng ngày tra 13/12/2026 ở từng chỗ.
- Bản cũ: khung "ba bậc Haiku/Sonnet/Opus": thay bằng bốn model hiện hành.
- Không nêu giá gói và không hứa chứng chỉ.
