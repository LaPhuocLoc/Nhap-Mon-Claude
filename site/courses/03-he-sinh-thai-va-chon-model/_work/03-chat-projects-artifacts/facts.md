# Facts: 03-chat-projects-artifacts (tra ngày 2026-12-13)

[F1] Trải nghiệm mới "Claude Cowork and chat are one Claude": chat và Cowork gộp thành một điểm vào; hội thoại của bạn hiện trong một danh sách dưới Recents; Projects hoạt động trong mọi cuộc trò chuyện; với gói trả phí, Claude Design, Claude Slides, Claude Docs tạo ra design, deck, doc chỉnh sửa được, chia sẻ bằng link hoặc xuất file; biểu đồ, sơ đồ, visual tương tác cũng tạo được ngay trong hội thoại; web search không có công tắc (Claude tự tìm khi thấy hữu ích). Triển khai theo đợt (Pro, Max, Ultra; Team/Enterprise chỉ khi admin bật "Chat and Cowork unified"); đã chuyển sang trải nghiệm mới thì không quay lại giao diện cũ được. Giao diện cũ mới có công tắc web search. Nguồn: https://support.claude.com/en/articles/16761823 (tra 2026-12-13). => Tên và vị trí nút có thể khác giữa tài khoản; bài luôn ghi "(tên mục có thể khác)".

[F2] Chat search và Memory là hai cách Chat mang bối cảnh sang chat khác: gói trả phí (Pro, Max, Ultra, Team, Enterprise) có "Search and reference chats" (Claude tìm lại chat cũ; chat Incognito không bao giờ bị tìm); Memory mặc định bật cho Free, Pro, Max, Ultra. Chi tiết ở bài 05 của khóa này. Nguồn: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context (tra 2026-12-13).

[F3] Projects: "self-contained workspaces, each with its own chat history and knowledge base". Có trên mọi gói, kể cả Free (tối đa 5 project). Cách tạo: Projects (thanh bên trái, hoặc claude.ai/projects) > "+ New Project" > đặt tên và mô tả (Claude không thấy tên và mô tả) > nếu thấy "Project coordinator" thì tắt để tạo project kiểu cổ điển (classic) > ở Team/Enterprise chọn "Keep it private" hoặc "Share with your broader organization". Nguồn: https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (tra 2026-12-13).

[F4] Project knowledge: nằm bên phải trang chính của project; bấm nút + để tải tài liệu, file văn bản hoặc đoạn code; Claude dùng chúng trong mọi chat của project. Gói trả phí: khi knowledge gần chạm giới hạn context window, Claude tự bật RAG mode, mở rộng sức chứa của project (trang 9517075 ghi "up to 10x"). Gói Free không có RAG. Nguồn: https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects và https://support.claude.com/en/articles/9517075-claude-s-projects (tra 2026-12-13).

[F5] Project instructions: bấm "Set project instructions", nhập cách bạn muốn Claude trả lời, bấm "Save instructions"; áp dụng cho mọi chat trong project. Context không tự mang qua các chat trừ khi bạn đưa vào project knowledge. Nguồn: https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects (tra 2026-12-13).

[F6] Project có memory riêng, Claude không dùng memory của project khác. Muốn tách project khỏi memory tài khoản: tắt "Use account memory" dưới mục Memory trên trang project. Nguồn: https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects và bài memory (tra 2026-12-13). Chi tiết ở bài 05.

[F7] Chia sẻ Project (Share project, Can view / Can edit) chỉ có ở Team và Enterprise, và chỉ với project cổ điển; project phiên bản mới (beta, có "coordinator", chạy thread trong cloud) không chia sẻ được. Nguồn: https://support.claude.com/en/articles/9519177 và https://support.claude.com/en/articles/9517075-claude-s-projects (tra 2026-12-13). Bài này chỉ dạy project cổ điển (classic); bản beta mới (ngày 17/9/2026, giới hạn cho một nhóm người dùng Claude Code) chỉ nhắc một câu, nguồn: https://claude.com/blog/projects-redesigned.

[F8] Artifacts: theo Help Center, đó là "anything Claude makes for you that you'd put in front of someone" (bất cứ thứ gì Claude làm ra mà bạn sẽ đưa cho người khác xem; bài dùng cách diễn đạt này như diễn giải ngắn, kèm nguồn), ví dụ tài liệu, bộ slide, thiết kế, dashboard, công cụ tương tác nhỏ; mở bên cạnh cuộc trò chuyện để sửa, xem lại, chia sẻ. (Câu trích "significant, self-contained content..." ở bản nháp trước không có trên trang, đã bỏ.) Có trên Free, Pro, Max, Ultra, Team, Enterprise. Để tạo hoặc sửa artifact trong chat, Claude cần "Create and edit files" (tên cũ "Cloud code execution and file creation") bật trong Settings > Capabilities. Nguồn: https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them (tra 2026-12-13).

[F9] Loại artifact: chat artifact (Claude tạo khi đầu ra đáng kể, thường hơn 15 dòng, dùng lại được, độc lập); template artifact (bắt đầu từ Docs, Slides, Design: có trên mọi gói kể cả Free; Data: chỉ gói trả phí; Sheets, Whiteboards, Motion đang beta, Motion beta chỉ Team/Enterprise); artifact dùng Claude (app nhỏ gọi Claude, người dùng đăng nhập bằng tài khoản Claude của họ); artifact trong Claude Code; legacy artifact (tạo trong chat trước 16/9/2026, vẫn dùng được nhưng không tạo mới). Sửa: nhờ Claude trong chat, hoặc bôi đen đoạn trong doc và bấm "Edit with Claude"; mỗi lần Claude sửa lưu thành phiên bản mới; "Undo" là một phần của tính năng "inline beta" (không phải lúc nào cũng có). Artifact mặc định riêng tư. Xuất file theo từng loại, không gộp chung: Docs xuất Word, PDF, Markdown, HTML, Google Docs; Slides (deck) xuất PowerPoint, PDF; MP4 chỉ cho animation (Motion). Nguồn: cùng trang [F8] (tra 2026-12-13).

[F10] Khung "bốn điểm bắt đầu" của bản dịch cũ coi Artifacts và Research là điểm bắt đầu ngang hàng Chat và Projects. Bài này sửa: Artifact là dạng đầu ra, tạo trong chat (kể cả chat trong Project); Research là chế độ trong chat, dạy ở bài 04. Quy tắc "tạo Project khi đúng từ 2 trong 3 điều: công việc lặp lại, bối cảnh nền ổn định, định dạng đầu ra nhất quán" là quy tắc ngón tay cái của khóa học (kế thừa bản dịch cũ), KHÔNG phải tuyên bố của Anthropic; bài phải gọi là "quy tắc của khóa".

[F11] Chạy thật, so sánh Chat và "Project" (mô phỏng). QUAN TRỌNG: `claude -p` là Claude Code chạy không giao diện, KHÔNG phải claude.ai; mình mô phỏng Project bằng cách đưa hướng dẫn và knowledge vào system prompt. claude.ai nạp Project theo cách riêng, nên đây chỉ để minh họa ý "thiết lập một lần, dùng cho mọi lần", không chứng minh cơ chế bên trong.
Lệnh (mỗi lần, trong thư mục tạm mới; Claude Code 2.1.339; ngày 2026-12-13; model claude-sonnet-5-5):
  Chat: `claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --system-prompt "<SYS_CHAT>" -- "<MSG>"`
  Project: cùng lệnh nhưng `--system-prompt "<SYS_PROJ>"`.
<SYS_CHAT> = "Bạn là Claude, trợ lý AI do Anthropic tạo ra, đang trò chuyện với người dùng trong ứng dụng chat."
<SYS_PROJ> = <SYS_CHAT> + dòng trống + "[Hướng dẫn của Project]" + "Bạn hỗ trợ soạn báo cáo tiến độ tuần. Luôn trả lời bằng tiếng Việt, đúng 3 mục có tiêu đề: Đã xong, Đang làm, Rủi ro. Mỗi mục tối đa 2 gạch đầu dòng. Không thêm lời mở đầu hay kết luận." + dòng trống + "[Kiến thức của Project: quy ước rủi ro]" + "Mức rủi ro dùng ba nhãn: Thấp, Vừa, Cao. Việc trễ quá 2 ngày so với kế hoạch tính là rủi ro Cao."
<MSG> = "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ." ("Việc A, B, C" là nhãn giả định.)
Chạy 3 lần mỗi điều kiện. Output nguyên văn:

--- CHAT, lần 1 ---
```
**BÁO CÁO TIẾN ĐỘ TUẦN**
*Tuần kết thúc ngày 13/12/2026*

**1. Tổng quan**
Tuần này dự án có 1 hạng mục hoàn thành, 1 hạng mục đang thực hiện nhưng bị chậm tiến độ, và 1 hạng mục chưa triển khai.

**2. Chi tiết theo hạng mục**

| Hạng mục | Trạng thái | Ghi chú |
|---|---|---|
| Việc A | ✅ Hoàn thành | Đã hoàn tất theo kế hoạch |
| Việc B | 🟡 Đang thực hiện | Chậm 3 ngày so với kế hoạch |
| Việc C | ⚪ Chưa bắt đầu | Chờ triển khai |

**3. Vấn đề và rủi ro**
- Việc B chậm 3 ngày, có thể ảnh hưởng đến mốc tiến độ chung nếu không được xử lý kịp thời.
- Việc C chưa bắt đầu, cần xác định rõ thời điểm khởi động để tránh dồn việc về sau.

**4. Kế hoạch tuần tới**
- Việc B: đẩy nhanh tiến độ, nỗ lực rút ngắn khoảng chậm và hoàn thành sớm nhất có thể.
- Việc C: lên kế hoạch và bắt đầu triển khai.
- Việc A: bàn giao/chốt kết quả (nếu cần).

**5. Đề xuất / Cần hỗ trợ**
- Xem xét bổ sung nguồn lực hoặc điều chỉnh ưu tiên cho Việc B.
- Thống nhất lại mốc thời gian cho Việc B và Việc C.

---

Nếu bạn cho mình thêm thông tin như tên thật của các việc, nguyên nhân chậm của Việc B, người phụ trách và deadline, mình sẽ chỉnh lại báo cáo cụ thể hơn. Mình cũng có thể viết bản ngắn gọn để gửi qua email hoặc chat nếu bạn cần.
```
--- CHAT, lần 2 ---
```
# Báo cáo tiến độ tuần này

**Ngày báo cáo:** 13/12/2026

## 1. Tổng quan
Tuần này, 1 việc đã hoàn thành, 1 việc đang thực hiện nhưng bị chậm tiến độ, và 1 việc chưa bắt đầu.

## 2. Chi tiết từng hạng mục

| Hạng mục | Trạng thái | Ghi chú |
|---|---|---|
| **Việc A** | ✅ Hoàn thành | Đã xong theo kế hoạch |
| **Việc B** | ⚠️ Đang thực hiện – trễ 3 ngày | Cần theo dõi sát để tránh chậm thêm |
| **Việc C** | ⏳ Chưa bắt đầu | Chờ triển khai |

## 3. Vấn đề và rủi ro
- **Việc B** đang chậm 3 ngày so với kế hoạch. Nếu không xử lý kịp thời, có thể ảnh hưởng đến thời điểm bắt đầu hoặc hoàn thành của Việc C.
- **Việc C** chưa khởi động, nên cần xác định rõ thời điểm bắt đầu và các điều kiện phụ thuộc (nếu có).

## 4. Kế hoạch tuần tới
- Đẩy nhanh Việc B, nhằm rút ngắn hoặc bù lại khoảng thời gian bị trễ.
- Xác nhận kế hoạch và nguồn lực để bắt đầu Việc C.
- Tiếp tục cập nhật tiến độ định kỳ.

## 5. Đề xuất / Cần hỗ trợ
- Xem xét bổ sung nguồn lực hoặc điều chỉnh ưu tiên cho Việc B (nếu cần).
- Thống nhất lại mốc thời gian cho Việc C dựa trên tiến độ thực tế của Việc B.

---

Nếu bạn cho mình biết tên thật của các việc, nguyên nhân trễ của Việc B và deadline dự kiến, mình sẽ chỉnh lại báo cáo cụ thể và sát thực tế hơn. Mình cũng có thể viết bản ngắn gọn để gửi qua email hoặc chat nếu bạn muốn.
```
--- CHAT, lần 3 ---
```
# Báo cáo tiến độ tuần này

**Ngày báo cáo:** 13/12/2026

## Tóm tắt
Trong tuần này, Việc A đã hoàn thành. Việc B đang triển khai nhưng chậm tiến độ 3 ngày. Việc C chưa bắt đầu.

## Chi tiết

| Hạng mục | Trạng thái | Ghi chú |
|----------|-----------|---------|
| **Việc A** | ✅ Hoàn thành | Đã xong theo kế hoạch |
| **Việc B** | ⚠️ Đang thực hiện, trễ 3 ngày | Cần theo dõi sát để hạn chế ảnh hưởng đến các hạng mục sau |
| **Việc C** | ⏳ Chưa bắt đầu | Chờ sắp xếp nguồn lực / thời điểm triển khai |

## Rủi ro và vấn đề
- **Việc B trễ 3 ngày:** Có thể ảnh hưởng đến thời gian bắt đầu hoặc hoàn thành của Việc C nếu hai việc có liên quan.
- **Việc C chưa bắt đầu:** Cần xác nhận mốc khởi động để tránh dồn việc về sau.

## Kế hoạch tuần tới
- Đẩy nhanh Việc B, nỗ lực rút ngắn độ trễ.
- Xác định thời điểm bắt đầu Việc C.
- Cập nhật lại tiến độ cuối tuần.

---

Nếu bạn cho mình thêm thông tin như nguyên nhân trễ của Việc B, deadline mới, hoặc người phụ trách từng việc, mình sẽ bổ sung để báo cáo cụ thể hơn. Mình cũng có thể viết lại ngắn gọn hơn dạng email hoặc tin nhắn gửi sếp nếu bạn cần.
```
--- PROJECT, lần 1 ---
```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang triển khai, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch): rủi ro Cao.
- Việc C chưa bắt đầu, có thể bị ảnh hưởng tiến độ chung: rủi ro Vừa.
```
--- PROJECT, lần 2 ---
```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Mức Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).
- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.
```
--- PROJECT, lần 3 ---
```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).
- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.
```
Quan sát (chỉ trong 6 lần chạy này): 
 - Chat: cả 3 lần đều tự thêm nhiều mục (4 đến 5 mục có tiêu đề), có bảng dùng biểu tượng, phần "kế hoạch tuần tới" (3/3 lần) và phần "đề xuất" (2/3 lần) mà người dùng không yêu cầu, và kết bằng lời mời bổ sung thông tin; cả 3 lần đều tự ghi ngày báo cáo 13/12/2026 (ngày này đến từ môi trường của Claude Code, không nằm trong prompt của mình; trên claude.ai không chắc xảy ra y hệt). Cách bố cục khác nhau giữa các lần (lần 1 có "Tổng quan" với "Tuần kết thúc ngày", lần 2 có "Ngày báo cáo" và tiêu đề kiểu #, lần 3 có "Tóm tắt").
 - Project: cả 3 lần đều đúng 3 mục "Đã xong, Đang làm, Rủi ro", không lời mở đầu hay kết luận, mỗi mục tối đa 2 gạch đầu dòng; Việc B gắn mức Cao ở cả 3 lần; nhãn mức cho Việc C chỉ có ở 1/3 lần.
 - Người dùng chỉ gõ cùng một tin nhắn ngắn ở cả hai điều kiện. Không đo thời gian thật trong ví dụ này.

[F12] Bản dịch cũ có ví dụ "40 phút so với 25 phút" (con số tự đặt, 40 trừ 12 không ra 25, không có nguồn) => ĐÃ BỎ. Bài thay bằng ví dụ chạy thật [F11] và bài tập để người học tự đo thời gian trên việc của chính mình.

Đã bỏ khỏi bài: số phút của điều phối viên dự án; câu "Chat thông thường vẫn có thể tìm kiếm trên web... Tài liệu chính thức không nêu rõ" (ghi chú nội bộ của người dịch); các câu "mỗi cuộc hội thoại trong Project không chia sẻ ngữ cảnh qua lại" (chưa tìm thấy nguồn; trang chính thức chỉ nói context không tự mang qua các chat trừ khi bạn đưa vào knowledge).
