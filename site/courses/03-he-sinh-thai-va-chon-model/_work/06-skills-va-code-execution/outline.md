---
title: "Skills và code execution: để Claude làm việc có quy trình và tạo file thật"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file". Gói Free học được toàn bài (code execution và skill dựng sẵn có ở Free, F1 F4 F11); chỗ nào khác theo gói thì nói rõ. KHÔNG viết "Claude tính nhẩm sẽ sai": ví dụ chạy thật F12 cho thấy model mới cộng đúng cả khi không có tool; hãy kể đúng như vậy. Không mô tả từng cú bấm tải skill tùy chỉnh (F7). Tên mục giao diện luôn kèm "(tên mục có thể khác)". Bài này nối tiếp các bài 03 (Chat, Projects, Artifacts), 04 (Research và tìm kiếm web), 05 (Memory) của khóa này; không giảng lại. Skill đào sâu ở khóa 7 "Agent Skills" (sắp ra mắt), chỉ nhắc một câu. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Phân biệt hai thứ hay bị gộp làm một: code execution (Claude có một "máy tính" riêng để chạy code và tạo file) và Skill (một bộ hướng dẫn quy trình Claude nạp khi thấy liên quan) [F1] [F4]
- Kiểm tra tài khoản của mình đã bật hai tính năng này chưa, và biết gói nào có gì [F1] [F5] [F11]
- Nhờ Claude phân tích một file CSV rồi tự kiểm lại kết quả bằng đáp án chuẩn [F12]
- Biết trước các rủi ro: file lạ, trang web lạ, skill lạ [F3] [F6]
{{BLOCK:w-skill-or-code}}

## Hai khái niệm, hai việc khác nhau
<!-- vai trò: giải thích -->
- Code execution: môi trường tính toán cô lập (sandbox) trong claude.ai; Claude viết và chạy code ở đó rồi trả kết quả; bạn không cần biết lập trình [F1] [F2]
- Skill: thư mục gồm hướng dẫn, script, tài nguyên; Claude tự chọn skill liên quan và chỉ nạp phần cần dùng [F4] [F8]
- Quan hệ: skill cần code execution đang bật mới dùng được [F4]
- Ví von ngắn (do người soạn, đánh dấu là ví von): code execution là cái máy tính trên bàn; skill là cuốn sổ tay quy trình đặt cạnh nó
{{BLOCK:fig-skill-code}}

## Code execution: phân tích dữ liệu và tạo file
<!-- vai trò: giải thích -->
- Làm được gì: chạy phân tích trên file bạn tải lên (CSV, TSV…), vẽ biểu đồ, tạo file Excel/Word/PowerPoint/PDF để tải về hoặc lưu Drive [F2]
- Bật ở đâu: Settings > Capabilities (tên mục có thể khác; layout mới gọi là "Create and edit files"); Free, Pro, Max, Ultra mặc định bật [F1]
- Giới hạn: tối đa 30 MB mỗi file khi tải lên và tải xuống, áp dụng cho tính năng tạo/sửa file (không suy rộng sang project knowledge) [F2]
{{BLOCK:callout-code-plans}}
- Rủi ro: file hoặc trang web bên ngoài có thể chứa chỉ dẫn giấu để lừa Claude; theo dõi khi Claude chạy; tài khoản Free/Pro/Max/Ultra mạng của sandbox mặc định bật [F1] [F3]
{{BLOCK:callout-code-security}}

## Ví dụ chạy thật: Claude phân tích file chi tiêu
<!-- vai trò: ví dụ -->
- Bối cảnh: file chi tiêu 40 dòng, 5 hạng mục, cố ý có 2 dòng trùng; mình đã tính đáp án chuẩn bằng script [F12]
- Ba lần chạy: Haiku 5.5 và Sonnet 5.5 không có tool; Sonnet 5.5 có tool Bash. Cả ba đều đúng [F12]
{{BLOCK:run-csv}}
- Nói thẳng điều bài rút ra: ở cỡ này model mới hiếm khi sai phép cộng; không có nghĩa code execution thừa. Lý do vẫn dùng: cần file thật, dữ liệu lớn, và kiểm lại được vì có code đã chạy [F2] [F12]
- Giới hạn của ví dụ: chạy bằng Claude Code CLI chứ không phải sandbox claude.ai, mỗi cấu hình một lần, 40 dòng [F12]

## Skill: dạy Claude một quy trình
<!-- vai trò: giải thích -->
- Skill dựng sẵn: tạo Excel, Word, PowerPoint, PDF; Claude tự kích hoạt khi yêu cầu khớp; ví dụ yêu cầu làm bản trình bày thì skill PowerPoint tự vào việc [F4] [F5]
- Skill tùy chỉnh: một thư mục có file SKILL.md (có name và description), nén ZIP; description phải nói skill làm gì và khi nào dùng [F7]
- Vì sao cài nhiều skill không làm đầy context: tên và mô tả luôn nằm sẵn (cỡ 100 token mỗi skill), phần thân chỉ nạp khi cần [F8]
- Bật/tắt từng skill ở Customize > Skills (tên mục có thể khác; Team/Enterprise: admin bật ở Organization settings > Plugins & skills); không có dấu hiệu trên màn hình báo skill đang chạy, muốn chắc thì nêu tên skill trong yêu cầu [F5]
{{BLOCK:callout-skill-plans}}
- Khóa 7 "Agent Skills" (sắp ra mắt) dạy viết skill; bài này chỉ cần bạn biết skill là gì và dùng an toàn [F10]
{{BLOCK:callout-skill-security}}

## Thử ngay
<!-- vai trò: thử ngay -->
- Bước 1: kiểm tra Settings > Capabilities đã bật code execution/file creation chưa; vào Customize > Skills xem danh sách skill của mình [F1] [F5]
- Bước 2: lưu CSV mẫu của bài thành file, tải lên claude.ai, dùng prompt mẫu, rồi so với đáp án chuẩn [F12]
- Bước 3: yêu cầu thêm một file Excel tải về có tổng theo hạng mục; mở file và kiểm tra con số; ghi lại bạn thấy Claude có nhắc tới việc chạy code không [F2] [F5]
- Việc không làm: không cài skill từ nguồn lạ chỉ để thử [F6]
{{BLOCK:try-csv}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
