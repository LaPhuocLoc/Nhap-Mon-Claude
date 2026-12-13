# facts.md — 09-bai-tap-chon-tinh-nang

Ngày tra: 2026-12-13. Bài tập này không có ví dụ "Claude trả lời" nào, nên không có output chạy thật; mọi lời giải thích là lập luận của người soạn dựa trên các dữ kiện sau. Đáp án là "gợi ý", không phải luật. Các dữ kiện chi tiết (kèm nguồn) nằm ở facts.md của bài 06, 07 và 08; dưới đây là bản rút gọn dùng cho bài tập.

[F1] Research: Claude "investigates your question in depth", chạy nhiều lượt tìm kiếm nối tiếp và chọn hướng tìm tiếp dựa trên điều tìm thấy; chỉ có trên gói trả phí (Pro, Max, Ultra, Team, Enterprise); ở giao diện cũ cần bật web search rồi bấm "+" ở góc dưới bên trái ô chat và chọn "Research"; ở trải nghiệm mới không có công tắc web search (Claude tự tìm khi thấy hữu ích), mở Research bằng /deep-research hoặc "+"; có thể dùng hạn mức nhanh hơn vì truy xuất nhiều nguồn. Trang giá: Research "No" ở gói Free.
Nguồn: https://support.claude.com/en/articles/11088861-using-research-on-claude ; https://claude.com/pricing . Tra 2026-12-13.

[F2] Mốc kiến thức: "reliable knowledge cutoff" của Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 đều là tháng 6/2026 (bài 07 F1). Ngày tra là 13/12/2026, nên "90 ngày qua" bắt đầu từ khoảng 14/9/2026, tức sau mốc đó. Suy luận ở Việc 1 dựa trên phép trừ ngày này.
Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview . Tra 2026-12-13.

[F3] Projects: "self-contained workspaces with their own chat histories and knowledge bases"; có cho mọi người dùng, Free tối đa 5 project; mỗi project có instructions riêng; RAG trên gói trả phí; hướng dẫn Project nên ngắn (bối cảnh chung, nguyên tắc chính, vai trò của Claude).
Nguồn: https://support.claude.com/en/articles/9517075-what-are-projects ; https://support.claude.com/en/articles/8606394-how-large-is-claude-s-context-window . Tra 2026-12-13.

[F4] Artifacts: định nghĩa của Help Center: "anything Claude makes for you that you'd put in front of someone"; mở bên cạnh cuộc trò chuyện, sửa được, quay lại được, chia sẻ được; gồm tài liệu, đoạn code, trang web một trang, ảnh, sơ đồ, dashboard và công cụ tương tác nhỏ; có trên mọi gói kể cả Free; muốn tạo hoặc sửa artifact trong chat cần bật "Create and edit files"; artifact "start private to you", chia sẻ theo cài đặt chia sẻ (bài không hướng dẫn từng bước chia sẻ). Tìm tại claude.ai/artifacts.
Nguồn: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them . Tra 2026-12-13.

[F5] Code execution và tạo file: chạy phân tích trên file tải lên (CSV, TSV...), tạo Excel/Word/PowerPoint/PDF; có ở mọi gói kể cả Free; tối đa 30 MB mỗi file. Skill: thư mục hướng dẫn nạp khi việc khớp mô tả; có trên mọi gói theo Help Center; theo Help Center gói Free cũng tải skill riêng lên được, còn tài liệu cho nhà phát triển ghi từ Pro trở lên (xem bài 06 F9). 30 MB mỗi file chỉ áp cho tính năng tạo/sửa file, không suy rộng sang project knowledge.
Nguồn: bài 06 facts.md (F1, F2, F4, F9). Tra 2026-12-13.

[F6] Model: hướng dẫn hiện hành (bài 07 F10): bắt đầu với Opus 5.5 nếu có và là mặc định; Sonnet 5.5 nếu mặc định của bạn là Sonnet hoặc dùng Free; Haiku 5.5 cho việc đơn giản khối lượng lớn; Fable 5.2 khi Opus ở effort cao vẫn chưa đạt; chỉnh effort trước model. Gói Free: Sonnet và Haiku, không có Opus, Fable; Pro: Fable bằng usage credits.
Nguồn: bài 07 facts.md (F1, F2, F3, F7, F8, F10). Tra 2026-12-13.

[F7] Ví dụ chạy thật liên quan (bài 07 F12): ở việc phân loại 6 email, Haiku 5.5 xếp sai email mơ hồ số 1 ở 1 trong 3 lần thử, đúng ở 2 lần sau; Sonnet 5.5 và Opus 5.5 mỗi cái một lần đều đúng. Dùng để dẫn dắt lời khuyên "kiểm tra một mẫu" ở Việc 8. Không khái quát.

[F8] Ví dụ chạy thật liên quan (bài 06 F12): ở file chi tiêu 40 dòng, Haiku 5.5 và Sonnet 5.5 không có tool, và Sonnet 5.5 có tool Bash, đều cộng đúng. Dùng ở Việc 4 để nhắc "kiểm tay ít nhất một phòng ban" thay vì khẳng định model sẽ sai.

[F9] SỬA THẺ E CỦA BẢN CŨ: bản cũ có thẻ "Chat + Artifact · Sonnet" nhưng lý do ghi "không cần thêm lớp tính năng hỗ trợ nào", tự mâu thuẫn (tên cấu hình có Artifact, lý do nói không cần). Bản mới: Việc 6 (email đơn lẻ) → Chat thường + Sonnet 5.5 (hoặc Haiku 5.5), KHÔNG Artifact, và có phương án nhiễu "Chat + Artifact" kèm giải thích vì sao thừa. Bản cũ còn có hai chỗ mơ hồ: S2 "cùng một mẫu" dễ bị hiểu là cấu hình F; bản mới tách bạch Việc 2 (chữ theo mẫu: Project, Skill tùy chọn) với Việc 5 (có tính toán và file: thêm code execution). Bản cũ không có Fable ở ma trận; bản mới có (Việc 3, trường hợp Opus chưa đạt). Bản cũ không có đáp án trong file; bản mới có đáp án và lời giải thích từng phương án.

[F10] Research chạy bằng Claude Opus 5.5 và dự phòng Opus 4.8 bất kể model đang chọn cho chat; nếu admin (Team/Enterprise) tắt cả hai thì Research không chạy; Gói Free có web search nhưng không có Research (theo facts của bài 04, F2 và F3, nguồn Help Center "Use Research" và trang giá). Dùng ở Việc 1.
Nguồn: xem .superpowers/k3-prep/04-research-va-tim-kiem/facts.md F2, F3; https://support.claude.com/en/articles/11088861-use-research-on-claude . Tra 2026-12-13 (đã được xác minh trực tiếp ở bước factcheck ngày 2026-12-13, không chỉ dựa vào bài 04).

## Ý đã BỎ
- Mọi tham chiếu "Phần 2 · Giải thích một cấu hình", nút "Nộp bài", "Tạm bỏ qua", "Điểm kiểm tra S11": bỏ (là cơ chế của nền tảng cũ).
- Không bịa tên công ty, tên người: các việc đều là chức danh chung ("điều phối viên dự án", "chuyên viên tài chính").
- Không đưa số liệu như "800 phiếu" vào dữ liệu thật: đó chỉ là kích thước giả định trong đề bài (loại (b): người học tự làm trên file của mình nếu muốn); bài không có file đi kèm.
- Việc 1 không có ví dụ output của Research (người soạn không điều khiển được giao diện claude.ai).
