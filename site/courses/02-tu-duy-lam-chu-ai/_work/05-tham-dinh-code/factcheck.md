# factcheck — 05-tham-dinh-code

Kiểm ngày 2026-12-13. Bỏ qua output `claude -p` và kết quả test (evidence). Kiểm nguồn ngoài, cách nói kết luận, và các phát biểu kỹ thuật chung.

| Fact | Verdict | Evidence | Suggested correction |
|---|---|---|---|
| Discernment: "Critically evaluating AI outputs, processes, and behavior, and refining results" | ĐÚNG | https://academy.claude.com/courses/ai-fluency-framework-foundations : "Evaluate AI outputs, processes, and behavior critically" | Giữ; bản trích của facts là diễn đạt gần đúng, bài không trích nguyên văn thì không sao. |
| Dakan, Feller, 2023 đến 2024, Anthropic hợp tác | ĐÚNG | aifluencyframework.org; tài liệu khóa Anthropic | Giữ. |
| Năm lăng kính (tính toàn vẹn chức năng, sẵn sàng production, độ khớp bài toán, chất lượng trải nghiệm, tác động có trách nhiệm) là khung của khóa, không phải chuẩn ngành | ĐÚNG | Nguồn nội bộ (bài cũ); bài phải nói rõ | Giữ lời nói rõ; trong 08 checklist đã dùng "năm lăng kính", cũng nên nhắc là khung của khóa. |
| Claude.ai có thực thi code và tạo file: Free, Pro, Max, Ultra, Team, Enterprise; bật mặc định cho Free/Pro/Max/Ultra; Settings > Capabilities; chạy trong sandbox; cảnh báo prompt injection | ĐÚNG | https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude : "Free, Pro, Max, Ultra, Team, and Enterprise"; "Settings > Capabilities"; "isolated, sandboxed container" | Giữ. Trang nêu ngôn ngữ "Python or Javascript" (facts ghi "chủ yếu Python"): nên bỏ "chủ yếu". Bài khuyên "nhờ Claude viết bằng Python": vẫn ổn. Tên mục có thể đổi (đã ghi "Create and edit files" ở bố cục mới). |
| "Với đoạn JavaScript ngắn, mở Console trình duyệt (thường F12), dán code" | ĐÚNG | Thực hành chung, nhiều trình duyệt dùng F12 (macOS thường dùng Cmd+Option+I) | Thêm "hoặc Cmd+Option+J trên macOS Chrome" nếu muốn chính xác cho người dùng Mac. |
| `parseInt("1.500.000", 10) = 1` | ĐÚNG | Đặc tả JS: parseInt dừng ở ký tự không phải chữ số ("."), trả 1 (facts kiểm bằng Node 22) | Giữ. |
| `Intl.NumberFormat("vi-VN", {style:"currency", currency:"VND"})` ra "1.500.000 ₫" | ĐÚNG | Facts kiểm Node 22; đúng định dạng vi-VN (dấu "." ngăn nghìn, ký hiệu ₫ sau số, có khoảng trắng không ngắt) | Giữ. Lưu ý ký tự trước ₫ là khoảng trắng không ngắt (U+00A0) nên so sánh chuỗi nghiêm ngặt cần chú ý. |
| "Test chưa chạy chưa phải lưới an toàn"; model không chạy code vì tắt tool; "cả bản sửa lẫn bản sửa server đều kèm 'mình chưa chạy thử'" | ĐÚNG | Mô tả điều kiện chạy (`--tools ""`) | Giữ. |
| Hàm chia hóa đơn: "3/3 chia dư đúng", "chia cho 0 người trả [] 3/3" | ĐÚNG | Kết quả test của người soạn (evidence), cách nói gắn "3 lần" | Giữ; không đổi thành tuyên bố chung. |
| Server lưu file: id chỉ 11, 11, 14 giá trị khác nhau trong 50 request; file hỏng: 2/3 lần xóa dữ liệu cũ | ĐÚNG | Evidence chạy thật; bài ghi "một lần chạy sửa, nên chưa thể nói bản sửa luôn đúng" | Giữ. |
| Câu "Date.now() mili giây... cùng id" và `crypto.randomUUID()` là cách sửa | ĐÚNG | Kiến thức JS chuẩn: Date.now() có độ phân giải mili giây nên có thể trùng; randomUUID có trong Node 14.17+ và trình duyệt hiện đại | Giữ. |
| "Ở lần chạy này, Claude tự nêu cả hai điểm" (câu hỏi "ngầm giả định gì?") | ĐÚNG | blocks.md: "Ở lần chạy này" | Cách nói đúng mức (1 lần). Callout-tip nói "ở tình huống 3 nó đã tự nêu đúng hai điểm": giữ gắn với tình huống 3, không khái quát. |
| "Che email nhưng in nguyên note ở 3/3" | ĐÚNG | Evidence F8; quickcheck explain "trong cả 3 lần" | Giữ. |
| Nhận định "AI hay dùng API lỗi thời / lệch phong cách codebase" | ĐÚNG | Đã bỏ khỏi bài (facts mục đã bỏ) | Đảm bảo không còn trong blocks (đã grep: không thấy). |
