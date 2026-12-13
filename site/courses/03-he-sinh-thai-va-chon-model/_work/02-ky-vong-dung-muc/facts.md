# Facts: 02-ky-vong-dung-muc (tra ngày 2026-12-13)

[F1] Mốc kiến thức: cả bốn model hiện hành (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) có "reliable knowledge cutoff" và "training data cutoff" đều là Jun 2026; context window 1M token. Nguồn: https://platform.claude.com/docs/en/models/overview (tra 2026-12-13).

[F2] Temperature điều khiển độ ngẫu nhiên khi sinh văn bản; ngay cả temperature 0, kết quả qua API vẫn không hoàn toàn xác định (cùng đầu vào có thể ra đầu ra khác). Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Temperature), tra 2026-12-13. Đã dạy ở khóa 1, bài 04 (`04-du-doan-token`).

[F3] Web search giúp Claude lấy thông tin mới; trả lời có trích dẫn và link nguồn để bạn kiểm chứng. Nguồn: https://support.claude.com/en/articles/10684626-enabling-and-using-web-search (tra 2026-12-13). Chi tiết ở bài 04 của khóa này.

[F4] Context window là "working memory" của model: lượng văn bản model nhìn lại được khi sinh câu trả lời; mỗi cuộc trò chuyện mới bắt đầu độc lập trừ khi có tính năng như Memory hoặc Projects đưa thông tin vào. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Context window) và khóa 1 bài 06 (`06-bo-nho-lam-viec`), tra 2026-12-13.

[F5] Ảo giác (hallucination) và "giọng tự tin ≠ đúng": đã dạy ở khóa 1 bài 05 (`05-kien-thuc`) và bài 08 (`08-khi-dac-tinh-va-cham`). Bài này chỉ nhắc lại như một "kỳ vọng", không dạy lại cơ chế.

[F6] Memory và Projects là hai cách có chủ đích để mang thông tin sang cuộc trò chuyện mới: Memory lưu các chủ đề trong lúc bạn trò chuyện; Projects có knowledge và instructions riêng. Nguồn: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context và https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (tra 2026-12-13). Chi tiết ở bài 03 và 05 của khóa này.

[F7] Chạy thật (chỉ cho 3 lần chạy này, không khái quát): trong 3 lần chạy, cả ba đúng khung nhưng câu chữ khác nhau. Mô phỏng một Project bằng system prompt (hướng dẫn + một quy ước rủi ro), cùng một tin nhắn, chạy 3 lần.
Lệnh (mỗi lần, trong thư mục tạm mới): `claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --system-prompt "<SYS>" -- "<MSG>"`; Claude Code 2.1.339; ngày 2026-12-13.
<SYS> = "Bạn là Claude, trợ lý AI do Anthropic tạo ra, đang trò chuyện với người dùng trong ứng dụng chat." + dòng trống + "[Hướng dẫn của Project]" + "Bạn hỗ trợ soạn báo cáo tiến độ tuần. Luôn trả lời bằng tiếng Việt, đúng 3 mục có tiêu đề: Đã xong, Đang làm, Rủi ro. Mỗi mục tối đa 2 gạch đầu dòng. Không thêm lời mở đầu hay kết luận." + dòng trống + "[Kiến thức của Project: quy ước rủi ro]" + "Mức rủi ro dùng ba nhãn: Thấp, Vừa, Cao. Việc trễ quá 2 ngày so với kế hoạch tính là rủi ro Cao."
<MSG> = "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ."
("Việc A, B, C" là nhãn giả định tối thiểu, không phải dự án thật.) Output nguyên văn, 3/3 lần:
```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang triển khai, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch): rủi ro Cao.
- Việc C chưa bắt đầu, có thể bị ảnh hưởng tiến độ chung: rủi ro Vừa.
```
```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Mức Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).
- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.
```
```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).
- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.
```
Quan sát (chỉ cho 3 lần chạy này): cả 3 lần đều đúng 3 tiêu đề, không lời mở đầu, Việc B được gắn mức Cao; nhưng câu chữ khác nhau giữa các lần ("rủi ro Cao" ở cuối câu, "Mức Cao:" ở đầu, "Cao:" ở đầu), và nhãn mức rủi ro cho Việc C chỉ xuất hiện 1/3 lần (lần 1: "rủi ro Vừa"). Lưu ý: đây là mô phỏng bằng Claude Code, không phải claude.ai; claude.ai nạp Project theo cách riêng của nó.

Đã bỏ khỏi bài: các câu trỏ sang "học phần 3" và "bài học 6" của bản cũ (tham chiếu nội bộ sai); đặc tính 5 của bản cũ về "Skill" (Skill thuộc khóa 7, bài này thay bằng ví dụ chạy thật về cấu hình sẵn); câu "giao diện web tự tóm tắt khi gần đầy context" (đã có chi tiết ở khóa 1 bài 06, không lặp).
