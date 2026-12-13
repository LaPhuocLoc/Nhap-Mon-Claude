# facts.md — 02-khung-4d

Ngày tra: 2026-12-13. Bài này không có output "Claude trả lời" chạy thật: bảng ví dụ 4D là minh họa bằng sản phẩm Pocket Ledger của khóa (không phải kết quả chạy), và phần "thử ngay" chỉ cung cấp prompt cho người học tự chạy.

[F1] Khung AI Fluency (4D) do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork, Cork University Business School); chức danh của Dakan ghi khác nhau giữa các trang nên bài không nêu chức danh phát triển; Anthropic hợp tác để dạy trên Anthropic Academy. Tên ba kỹ năng con của Discernment (Product, Process, Performance Discernment) có trong tài liệu framework của Anthropic; bài mô tả theo nghĩa (đầu ra, quá trình, hành vi). Tài liệu và video của khóa AI Fluency phát hành theo giấy phép CC BY-NC-SA 4.0 (bản quyền 2025 Dakan, Feller và Anthropic); không nên nói chung rằng mọi tài liệu của khung đều theo giấy phép này, vì bản tóm tắt Practical Summary đăng ở Ringling ghi CC BY-NC-ND 4.0.
Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations ; https://aifluencyframework.org/ ; https://ringling.libguides.com/ai/framework . Tra 2026-12-13.

[F2] AI Fluency = khả năng làm việc với AI "hiệu quả, hiệu suất, có đạo đức và an toàn". Trang Anthropic Academy mô tả 4D là "four interconnected competencies" (bốn năng lực liên kết với nhau).
Nguồn: https://aifluencyframework.org/ ; https://academy.claude.com/courses/ai-fluency-framework-foundations . Tra 2026-12-13.

[F3] Định nghĩa bốn D và kỹ năng con (diễn đạt lại sang tiếng Việt; không trích nguyên văn):
- Delegation: quyết định khi nào và dùng AI thế nào; ba kỹ năng con theo trang khóa: Problem Awareness, Platform Awareness, Task Delegation. (Bản tóm tắt của Anthropic: "deciding what work to hand to AI versus doing it yourself; setting goals and deciding whether, when and how to engage with AI".)
- Description: truyền đạt ý tưởng, yêu cầu, ràng buộc cho AI; ba kỹ năng con: Product, Process, Performance Description (mô tả sản phẩm cần có, quy trình làm, và cách AI nên cư xử).
- Discernment: đánh giá có phản biện những gì AI tạo ra; trang khóa ghi gồm đánh giá đầu ra (outputs), quá trình (processes) và hành vi (behavior) của AI; bản tóm tắt: "accurately assessing the usefulness of AI outputs and behaviours".
- Diligence: chịu trách nhiệm về cách mình dùng AI; ba kỹ năng con: Creation, Transparency, Deployment Diligence. (Bản tóm tắt của Anthropic: "taking responsibility for what we do with AI and how we do it"; bản Ringling: dùng AI có đạo đức, minh bạch về vai trò AI, chịu trách nhiệm về sản phẩm cuối.)
Ba chế độ tương tác (automation, augmentation, agency) thuộc cùng khung; để bài 3 dùng.
Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations ; https://ringling.libguides.com/ai/framework ; trang search tổng hợp từ https://www-cdn.anthropic.com/334975cdec18f744b4fa511dc8518bd8d119d29d.pdf (không đọc được PDF trực tiếp, chỉ dùng câu đã trích lại qua tìm kiếm). Tra 2026-12-13.
Ghi chú: tên ba kỹ năng con của Discernment không được trang khóa gọi tên (chỉ nêu outputs, processes, behavior), nên bài không đặt tên tiếng Anh cho chúng.

[F4] Anthropic Education Report "The AI Fluency Index", công bố 23/2/2026. Mẫu: 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai, tuần 20 đến 26/1/2026. Mười một hành vi quan sát được và tỷ lệ: iterates and refines 85,7%; clarifies goal before asking for help 51,1%; provides examples of what good looks like 41,1%; specifies format and structure needed 30%; sets interaction mode 30%; communicates tone and style preferences 22,7%; identifies when AI might be missing context 20,3%; defines audience for the output 17,6%; questions when AI reasoning doesn't hold up 15,8%; consults AI on approach before execution 10,1%; checks facts and claims that matter 8,7%.
Cuộc trò chuyện có iterate: trung bình 2,67 hành vi so với 1,33 ở cuộc không iterate; hỏi lại lập luận của Claude nhiều gấp 5,6 lần, nhận ra thiếu ngữ cảnh nhiều gấp 4 lần.
Cuộc trò chuyện có artifact (code, tài liệu, công cụ): 12,3% (n=1.209); làm rõ mục tiêu +14,7 điểm phần trăm, nêu định dạng +14,5, đưa ví dụ +13,4; nhưng nhận ra thiếu ngữ cảnh −5,2, kiểm chứng sự kiện −3,7, chất vấn lập luận −3,1. Tác giả gợi ý: sản phẩm bóng bẩy khiến người ta tưởng đã xong, hoặc người ta đánh giá bên ngoài khung chat.
Hạn chế (tác giả nêu): mẫu nghiêng về người dùng sớm, chỉ một tuần, chỉ Claude.ai; chỉ quan sát được 11 trên 24 hành vi trong khung; hành vi liên quan sử dụng có trách nhiệm xảy ra ngoài khung chat nên không đo; chấm có/không nên bỏ sót biểu hiện một phần; người dùng có thể đánh giá trong đầu hoặc bằng cách chạy thử; kết quả là tương quan.
Nguồn: https://academy.claude.com/tutorials/the-ai-fluency-index (anthropic.com/research/AI-fluency-index chuyển hướng về đây). Tra 2026-12-13. Trang https://academy.claude.com/tutorials/the-4-ds-of-ai-fluency-behavioral-indicators chỉ liệt kê giới thiệu, không lấy được bảng ghép hành vi với từng chữ D, nên bài KHÔNG ghép hành vi nào với chữ D nào.

[F5] Cách đặt tên của khóa (quyết định tác giả khóa, không phải thuật ngữ chính thức của Anthropic): tên tiếng Anh là tên chính; nghĩa tiếng Việt trong ngoặc ở lần đầu mỗi bài và trong bảng thuật ngữ: Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm). Các nghĩa tiếng Việt bám sát định nghĩa gốc, ví dụ Diligence là chịu trách nhiệm về sản phẩm cuối chứ không phải sự chăm chỉ. Từ lần dùng sau trong mỗi bài, chỉ dùng tên tiếng Anh. Khóa học hoàn toàn miễn phí; phần phóng tác của khóa chia sẻ theo CC BY-NC-SA 4.0 (tương thích với giấy phép của khóa gốc).
Nguồn: quyết định của người soạn. Chú ý: slug bài 3 vẫn là `03-uy-thac` theo yêu cầu, chỉ khác tên hiển thị.

[F6] Hình `khung-4d.svg`: vòng Delegation → Description → Discernment, mũi tên quay về Description (chưa đạt) và về Delegation (không hợp để giao), Diligence bao quanh. Đây là cách vẽ của khóa, không phải sơ đồ trích từ bản gốc (khung gốc chỉ nói bốn năng lực liên kết với nhau). Bài cũ nói vòng trong/vòng ngoài (inner/outer loop) là của Anthropic: không kiểm chứng được nên bỏ.

## Dữ kiện đã bỏ
- "Inner loop = Description + Discernment; outer loop = Delegation + Diligence": không tìm thấy nguồn xác nhận, bỏ.
- Bảng ghép từng hành vi vào chữ D của bài cũ: không xác minh được ánh xạ, bỏ (giữ lại các tỷ lệ đã xác minh ở F4).
- Dữ liệu cũ "Sonnet 4.6": bỏ hoàn toàn, bài không nhắc phiên bản model.
