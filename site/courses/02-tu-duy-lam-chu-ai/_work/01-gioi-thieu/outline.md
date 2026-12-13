---
title: "Giới thiệu khóa học: Tư duy làm chủ AI khi xây sản phẩm"
minutes: 12
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Sau bài này bạn giải thích được "người xây sản phẩm với AI" là ai, và khóa này dạy gì (và không dạy gì).
- Bạn biết mình sẽ rời khóa với một thứ cụ thể trong tay: bản brief (bản mô tả sản phẩm) của Pocket Ledger, app quản lý chi tiêu bằng VND mà bạn sẽ dựng ở khóa 4.
- Bạn làm được một lượt "thử ngay" đầu tiên: nói ý tưởng app với Claude và để Claude hỏi ngược lại.
- Lưu ý ngay từ đầu: khóa này chưa viết một dòng code nào. [F7]

## "Người xây sản phẩm với AI" là ai
<!-- vai trò: giải thích -->
- Người xây sản phẩm (builder): bất kỳ ai đưa một thứ chạy được đến tay người dùng, từ người làm sản phẩm, thiết kế, kỹ sư tới dân văn phòng tự làm công cụ cho mình. Không đòi hỏi bạn đã biết lập trình. [F3]
- Viết ra phần chạy chỉ là một phần của công việc: còn phải chọn vấn đề đáng giải, quyết hàng trăm điều nhỏ, đưa ra cho người dùng và học từ phản hồi.
- AI làm phần viết rất nhanh, nên phần khó dịch sang: biết mình cần gì, và biết kết quả có ổn không. {{BLOCK:note-index-artifact}} [F5]
- Khóa này luyện đúng hai việc đó, bằng một khung tư duy tên 4D chứ không bằng mẹo prompt. [F1] [F2]

## Khóa này hứa gì và dựa trên đâu
<!-- vai trò: giải thích -->
- Hứa: học hết khóa bạn có (1) khung 4D bằng tiếng Việt, (2) thói quen quyết định giao gì, giữ gì cho AI, (3) bản brief Pocket Ledger đã được Claude phản biện và bạn đã sửa. Không nêu số bài ở đây.
- Không hứa: mẹo prompt cho một model cụ thể (mẹo đổi theo phiên bản); không dạy lập trình; không lặp lại phần cơ chế của khóa 1, chỉ nhắc lại khi cần.
- Nguồn khung: 4D thuộc AI Fluency Framework của Rick Dakan và Joseph Feller; Anthropic Academy dạy nó. Khóa này là bản tự soạn bằng tiếng Việt, cùng khung 4D. {{BLOCK:note-nguon-4d}} [F1] [F3]
- Nói rõ để người học biết chỗ đọc bản gốc (tiếng Anh).

## Khóa này nằm đâu trong lộ trình 9 khóa, và bạn cần chuẩn bị gì
<!-- vai trò: giải thích -->
- Lộ trình 9 khóa; đây là khóa 2; khóa 1 đã có, khóa 3 trở đi "sắp ra mắt". {{BLOCK:table-lo-trinh}}
- Pocket Ledger: dựng ở khóa 4, mở rộng tới khóa 8; khóa 2 chỉ viết brief.
- Chuẩn bị: một tài khoản claude.ai, gói Free là đủ cho khóa 1 đến 3; không cần API key; chưa cần máy cài gì. {{BLOCK:tip-tai-khoan}} [F4]
- Từ khóa 4 (Claude Code) cần gói trả phí Pro trở lên với tài khoản cá nhân; Claude Code cũng dùng được với Team, Enterprise hoặc tài khoản Console/API. [F4]

## Thử ngay: để Claude hỏi ngược lại về ý tưởng của bạn
<!-- vai trò: thử ngay -->
- Mục đích: thấy một ý tưởng một câu chưa đủ để xây gì, và Claude hỏi những gì. Đây là mầm của bài Description (mô tả).
- Việc làm: dán prompt dưới đây vào claude.ai. {{BLOCK:try-y-tuong}}
- Đối chiếu với một lần chạy thật (output nguyên văn). {{BLOCK:run-y-tuong}} [F6]
- Quan sát: ở cả 3 lần chạy của mình, Claude hỏi về người dùng/phạm vi, tính năng cốt lõi, nơi lưu dữ liệu/đồng bộ, và công nghệ/kinh nghiệm của bạn; câu chữ khác nhau giữa các lần. Bạn tự trả lời 2 trong 5 câu bằng lời của mình và giữ lại, bài sau dùng.
- Không cần trả lời hết, không cần đúng; ghi "chưa biết" cũng là một câu trả lời.

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
