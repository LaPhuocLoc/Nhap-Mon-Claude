---
title: "Bộ nhớ làm việc của AI: context window và cách làm việc với chat dài"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", luôn dùng từ "file". Lần đầu nhắc context window giải thích ngắn là "cửa sổ ngữ cảnh: mọi thứ Claude nhìn thấy khi viết câu trả lời". Các con số về kích thước phải ghi "theo tài liệu Anthropic tại 12/2026". TUYỆT ĐỐI không dùng "tụt hơn 30%", không dùng khái niệm "cliff / điểm rơi đột ngột", không nói "AI luôn âm thầm cắt dữ liệu cũ". Con số 30% duy nhất được phép là "câu hỏi đặt ở cuối cải thiện tới 30% trong thử nghiệm của Anthropic" (F8). Các ví dụ "Claude trả lời" chỉ lấy từ blocks.md. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Giải thích context window là gì và liệt kê những gì nằm trong đó, những gì nằm ngoài [F1]
- Nói được con số hiện hành (1 triệu token với bốn model Claude 5) và hiểu con số đó không bảo đảm Claude nhớ tốt từng chi tiết [F2] [F3] [F6]
- Nhận ra dấu hiệu chat dài đang làm chất lượng giảm và biết bốn thói quen xử lý: một việc một chat, tài liệu dài ở trên và câu hỏi ở dưới, bản bàn giao sang chat mới, giữ hướng dẫn Project ngắn gọn và tắt bớt connector không dùng [F4] [F12] [F13] [F15]
- Biết cách sắp xếp prompt khi có tài liệu dài: tài liệu ở trên, câu hỏi ở dưới (khi bạn tự dán tài liệu vào prompt; không khẳng định claude.ai tự xếp thứ tự này) [F8]
- Thực hành: chơi trò nhớ 15 từ, tự làm bản bàn giao và tự kiểm chứng "trang giấy trắng"

## Thử ngay trước: trò nhớ 15 từ
<!-- vai trò: thử ngay -->
- Hướng dẫn người học làm xong trò chơi RỒI mới đọc tiếp; khuyến khích ghi nhanh số từ nhớ được và vị trí các từ đó
{{BLOCK:w-memory}}
- Hỏi người học: từ nào dễ nhớ nhất, từ nào mất? Nhận xét theo hiệu ứng vị trí chuỗi (đầu, cuối, giữa), nói rõ đây là trí nhớ con người, mượn để làm quen khái niệm [F9]
{{BLOCK:callout-memory-result}}
- Cầu nối: Claude cũng có "bộ nhớ làm việc", nhưng cơ chế khác; điểm chung duy nhất đáng nhớ là: có giới hạn về lượng thông tin giữ cùng lúc, và chất lượng nhớ không đều khi thông tin dài

## Context window: mọi thứ Claude nhìn thấy cùng lúc
<!-- vai trò: giải thích -->
- Định nghĩa: toàn bộ văn bản model tham chiếu khi sinh câu trả lời, gồm cả câu trả lời đang viết; Anthropic gọi là "bộ nhớ làm việc" của model, khác với kho dữ liệu huấn luyện [F1]
- Nằm trong: hướng dẫn hệ thống, tài liệu và file bạn đưa vào, mọi lượt hỏi và đáp trước đó, tin nhắn mới; nằm ngoài: cuộc trò chuyện hôm qua, file chưa tải lên, chat khác [F1]
{{BLOCK:fig-context}}
- Mỗi lượt, Claude đọc lại toàn bộ lịch sử trong context window; phần trả lời của lượt này trở thành một phần đầu vào của lượt sau [F1]
- Kích thước hiện hành và cách quy đổi [F2] [F3]
{{BLOCK:callout-sizes}}
- Nhấn mạnh: "chứa được nhiều" khác "nhớ chính xác từng chi tiết"; sang mục sau

## Chat càng dài, càng cần cẩn thận
<!-- vai trò: giải thích -->
- Anthropic: nhiều ngữ cảnh hơn không tự động tốt hơn; số token tăng thì độ chính xác và khả năng nhớ lại có thể giảm (context rot); nên chọn lọc cái gì đưa vào [F6]
- Nghiên cứu "Lost in the Middle" (2023): thông tin ở giữa ngữ cảnh dài thường bị dùng kém hơn so với ở đầu và cuối, kể cả model dành cho ngữ cảnh dài; model đời đó, không suy ra Claude hiện hành y hệt, không nêu phần trăm [F7]
{{BLOCK:callout-lost-middle}}
- Ví dụ chạy thật, nói trung thực: một file 1000 dòng, Claude tìm đúng dòng ở giữa. Nói rõ đây chỉ là một lần thử ở tình huống dễ; hãy tự thử trên tài liệu thật của bạn [F10]
{{BLOCK:run-needle}}
- Điều xảy ra khi chat vượt giới hạn tùy sản phẩm: claude.ai (gói trả phí, bật code execution) tự tóm tắt phần cũ và vẫn giữ lịch sử đầy đủ; qua API, khi riêng phần đầu vào đã vượt giới hạn thì API trả lỗi 400 (đừng nói API luôn báo lỗi trong mọi trường hợp); một số giao diện chat có thể cuốn chiếu bỏ phần cũ nhất [F4] [F5]
- Dấu hiệu nên dừng chat và làm mới: Claude quên quy ước đặt ra từ đầu, lặp lại điều đã nói, trả lời lạc hướng; không vội kết luận "model hỏng", vì đây có thể là hiệu ứng của ngữ cảnh dài [F6]

## Mỗi chat là một trang giấy trắng: Memory và Projects
<!-- vai trò: ví dụ -->
- Ví dụ chạy thật: hỏi Claude về điều "hôm qua đã kể" trong chat mới; Claude nói thẳng là không có thông tin và không đoán bừa [F11]
{{BLOCK:run-blank}}
- Hai cách mang thông tin sang chat mới một cách có chủ đích: Memory (tự lưu chủ đề, xem và sửa được, tắt được từng chat) và Projects (tài liệu và hướng dẫn riêng; RAG tự bật khi tài liệu nhiều) [F12] [F13]
{{BLOCK:callout-memory-feature}}
- Chọn công cụ nào cho việc nào: thông tin về bạn (vai trò, giọng văn) hợp Memory; tài liệu và quy ước của MỘT dự án hợp Projects; chỉ dùng một lần thì dán thẳng vào chat
{{BLOCK:callout-memory-security}}
- Không nói đến Skills, multi-agent, CLAUDE.md trong bài này (chưa có nguồn đã tra; thuộc khóa sau)

## Thói quen làm việc với chat dài, và thử ngay
<!-- vai trò: lời khuyên -->
- Bốn thói quen, đánh dấu rõ đây là đề xuất của khóa học, có nền từ tài liệu Anthropic, hiệu quả thì tự thử: (1) một việc một chat; (2) tài liệu dài ở trên, câu hỏi ở dưới; (3) khi chat dài, nhờ Claude viết bản bàn giao rồi qua chat mới; (4) giữ hướng dẫn của Project ngắn gọn, tắt bớt connector không dùng [F8] [F13] [F14] [F15]
{{BLOCK:callout-layout}}
- Thử ngay 1: làm bản bàn giao từ một chat dài thật của bạn, mang sang chat mới, đánh giá: Claude làm tiếp có đúng không, bản bàn giao thiếu gì
{{BLOCK:try-handoff}}
- Thử ngay 2: thí nghiệm "trang giấy trắng" rồi so sánh với Project; kết quả hôm nay có thể khác tùy bạn có bật Memory không, nên dặn người học ghi lại cài đặt của mình
{{BLOCK:try-blank}}
- Cách ghi kết quả: một dòng cho mỗi thí nghiệm: "tôi làm gì, Claude làm gì, tôi rút ra gì"; không có đáp án đúng duy nhất

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
