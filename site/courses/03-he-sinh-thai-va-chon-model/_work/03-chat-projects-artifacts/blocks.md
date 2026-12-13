<!-- BLOCK:callout-chat-limit -->
::: callout tip Dấu hiệu một việc đã vượt sức Chat
Nếu tuần nào bạn cũng mở một chat mới và dán lại đúng đoạn bối cảnh nền của tuần trước (tên dự án, quy ước định dạng, danh sách người liên quan), việc đó đang đòi hỏi một nơi lưu bối cảnh lâu dài. Đó là lúc nghĩ đến Project.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-project-parts -->
| Phần của Project | Bạn đặt gì | Claude dùng ra sao |
| --- | --- | --- |
| Project instructions | Cách bạn muốn Claude trả lời: giọng, định dạng, quy tắc | Áp dụng cho mọi chat trong project |
| Project knowledge | Tài liệu, file văn bản, đoạn code tải lên một lần | Dùng làm bối cảnh trong mọi chat của project |
| Memory của project | Claude tự lưu trong lúc bạn trò chuyện trong project | Dùng trong project đó, không dùng ở project khác (xem bài Memory) |

Theo Help Center, tra ngày 13/12/2026. Tên nút trên giao diện (ví dụ "Set project instructions", "Save instructions") có thể khác.
<!-- /BLOCK -->

<!-- BLOCK:callout-project-plan -->
::: callout verify Project theo gói (tra ngày 13/12/2026)
Projects có trên mọi gói; gói Free tạo được tối đa 5 project. Khi project knowledge gần chạm giới hạn context window, gói trả phí tự bật RAG (chỉ nạp những phần liên quan) để chứa được nhiều hơn; trang Help Center ghi mức mở rộng "up to 10x". Chia sẻ project với đồng nghiệp chỉ có ở Team và Enterprise, và chỉ với project kiểu cổ điển. Giao diện đang thay đổi, nên nếu thấy nút "Project coordinator" khi tạo project, hãy tắt nó để dùng project cổ điển như bài hướng dẫn (tên mục có thể khác).
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-artifact-setting -->
::: callout note Artifact cần công tắc nào?
Theo Help Center (tra ngày 13/12/2026), artifact là bất cứ thứ gì Claude làm ra mà bạn sẽ đưa cho người khác xem. Muốn Claude tạo hoặc sửa artifact trong chat, bạn cần bật mục "Create and edit files" (tên cũ: "Cloud code execution and file creation") trong Settings, phần Capabilities. Nếu không thấy nút giống bài, hãy tìm mục có ý nghĩa tương tự (tên mục có thể khác).
:::
<!-- /BLOCK -->

<!-- BLOCK:table-artifact-types -->
| Kiểu artifact | Bắt đầu thế nào | Ví dụ |
| --- | --- | --- |
| Chat artifact | Claude tự tạo khi đầu ra đáng kể, dùng lại được | Một bản nháp dài, một trang tính nhỏ |
| Template artifact | Bạn chọn từ tab Artifacts hoặc từ một chat | Docs, Slides, Design (mọi gói, kể cả Free); Data (chỉ gói trả phí); Sheets, Whiteboards, Motion đang beta (Motion chỉ Team/Enterprise) |
| Artifact dùng Claude | App nhỏ gọi Claude; người dùng đăng nhập bằng tài khoản Claude của họ | Một công cụ nhỏ dùng nội bộ |

Xuất file theo từng loại: Docs ra Word, PDF, Markdown, HTML hoặc Google Docs; bộ slide ra PowerPoint hoặc PDF; MP4 chỉ có cho animation. Nguồn: Help Center, trang "What are artifacts and how do I use them?", tra ngày 13/12/2026. Danh sách template có thể thay đổi.
<!-- /BLOCK -->

<!-- BLOCK:run-compare -->
::: widget steer-scenarios
So sánh hai điều kiện cho cùng một tin nhắn ngắn về tiến độ ba việc giả định A, B, C: chat thường không cấu hình gì và một Project mô phỏng có instructions cùng một quy ước rủi ro; mỗi điều kiện xem hai lần chạy thật.
{"scenarios": [{"title": "Chat thường, không cấu hình gì", "steps": [{"label": "Lần chạy 1", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "**BÁO CÁO TIẾN ĐỘ TUẦN**\n*Tuần kết thúc ngày 13/12/2026*\n\n**1. Tổng quan**\nTuần này dự án có 1 hạng mục hoàn thành, 1 hạng mục đang thực hiện nhưng bị chậm tiến độ, và 1 hạng mục chưa triển khai.\n\n**2. Chi tiết theo hạng mục**\n\n| Hạng mục | Trạng thái | Ghi chú |\n|---|---|---|\n| Việc A | ✅ Hoàn thành | Đã hoàn tất theo kế hoạch |\n| Việc B | 🟡 Đang thực hiện | Chậm 3 ngày so với kế hoạch |\n| Việc C | ⚪ Chưa bắt đầu | Chờ triển khai |\n\n**3. Vấn đề và rủi ro**\n- Việc B chậm 3 ngày, có thể ảnh hưởng đến mốc tiến độ chung nếu không được xử lý kịp thời.\n- Việc C chưa bắt đầu, cần xác định rõ thời điểm khởi động để tránh dồn việc về sau.\n\n**4. Kế hoạch tuần tới**\n- Việc B: đẩy nhanh tiến độ, nỗ lực rút ngắn khoảng chậm và hoàn thành sớm nhất có thể.\n- Việc C: lên kế hoạch và bắt đầu triển khai.\n- Việc A: bàn giao/chốt kết quả (nếu cần).\n\n**5. Đề xuất / Cần hỗ trợ**\n- Xem xét bổ sung nguồn lực hoặc điều chỉnh ưu tiên cho Việc B.\n- Thống nhất lại mốc thời gian cho Việc B và Việc C.\n\n---\n\nNếu bạn cho mình thêm thông tin như tên thật của các việc, nguyên nhân chậm của Việc B, người phụ trách và deadline, mình sẽ chỉnh lại báo cáo cụ thể hơn. Mình cũng có thể viết bản ngắn gọn để gửi qua email hoặc chat nếu bạn cần.", "note": "Tự thêm nhiều mục, bảng, kế hoạch tuần tới và lời mời bổ sung thông tin."}, {"label": "Lần chạy 2", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "# Báo cáo tiến độ tuần này\n\n**Ngày báo cáo:** 13/12/2026\n\n## 1. Tổng quan\nTuần này, 1 việc đã hoàn thành, 1 việc đang thực hiện nhưng bị chậm tiến độ, và 1 việc chưa bắt đầu.\n\n## 2. Chi tiết từng hạng mục\n\n| Hạng mục | Trạng thái | Ghi chú |\n|---|---|---|\n| **Việc A** | ✅ Hoàn thành | Đã xong theo kế hoạch |\n| **Việc B** | ⚠️ Đang thực hiện – trễ 3 ngày | Cần theo dõi sát để tránh chậm thêm |\n| **Việc C** | ⏳ Chưa bắt đầu | Chờ triển khai |\n\n## 3. Vấn đề và rủi ro\n- **Việc B** đang chậm 3 ngày so với kế hoạch. Nếu không xử lý kịp thời, có thể ảnh hưởng đến thời điểm bắt đầu hoặc hoàn thành của Việc C.\n- **Việc C** chưa khởi động, nên cần xác định rõ thời điểm bắt đầu và các điều kiện phụ thuộc (nếu có).\n\n## 4. Kế hoạch tuần tới\n- Đẩy nhanh Việc B, nhằm rút ngắn hoặc bù lại khoảng thời gian bị trễ.\n- Xác nhận kế hoạch và nguồn lực để bắt đầu Việc C.\n- Tiếp tục cập nhật tiến độ định kỳ.\n\n## 5. Đề xuất / Cần hỗ trợ\n- Xem xét bổ sung nguồn lực hoặc điều chỉnh ưu tiên cho Việc B (nếu cần).\n- Thống nhất lại mốc thời gian cho Việc C dựa trên tiến độ thực tế của Việc B.\n\n---\n\nNếu bạn cho mình biết tên thật của các việc, nguyên nhân trễ của Việc B và deadline dự kiến, mình sẽ chỉnh lại báo cáo cụ thể và sát thực tế hơn. Mình cũng có thể viết bản ngắn gọn để gửi qua email hoặc chat nếu bạn muốn.", "note": "Bố cục khác lần 1 dù cùng tin nhắn."}]}, {"title": "Mô phỏng Project: có instructions và quy ước rủi ro", "steps": [{"label": "Lần chạy 1", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "**Đã xong**\n- Việc A đã hoàn thành.\n\n**Đang làm**\n- Việc B đang triển khai, hiện trễ 3 ngày so với kế hoạch.\n\n**Rủi ro**\n- Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch): rủi ro Cao.\n- Việc C chưa bắt đầu, có thể bị ảnh hưởng tiến độ chung: rủi ro Vừa.", "note": "Đúng 3 mục, không mở đầu hay kết luận; Việc B gắn mức Cao."}, {"label": "Lần chạy 2", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "**Đã xong**\n- Việc A đã hoàn thành.\n\n**Đang làm**\n- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.\n\n**Rủi ro**\n- Mức Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).\n- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.", "note": "Cùng khung, câu chữ khác lần 1; nhãn mức rủi ro cho Việc C không xuất hiện."}]}]}
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-run-caveat -->
::: callout note Đọc ví dụ này cho đúng
Đây là mô phỏng chạy bằng Claude Code (`claude -p`, model Claude Sonnet 5.5, ngày 13/12/2026): mình đưa instructions và knowledge vào system prompt để giống một Project, không phải claude.ai. Trong sáu lần chạy, chat thường lần nào cũng tự thêm mục và bảng và tự ghi ngày báo cáo (ngày này đến từ môi trường của Claude Code), còn bản Project lần nào cũng đúng ba mục; nhãn mức rủi ro cho Việc C chỉ xuất hiện một lần trong ba. Sáu lần chạy chưa đủ để nói tỉ lệ. Ví dụ này không đo thời gian tiết kiệm: phần đó bạn tự đo ở bài tập.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-choose -->
::: figure diagrams/chon-diem-bat-dau.svg
Chat cho việc làm một lần, Project cho việc lặp lại với bối cảnh và định dạng ổn định, Artifact khi cần một sản phẩm mở ra dùng ngay. Artifact được tạo ngay trong chat, kể cả chat nằm trong Project.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-rule -->
::: callout tip Quy tắc của khóa: từ 2 trong 3
Hãy tạo Project khi việc của bạn có từ hai trong ba đặc điểm sau: lặp lại thường xuyên, bối cảnh nền giữa các lần giống nhau, định dạng đầu ra cố định. Đây là quy tắc ngón tay cái của khóa học, không phải khuyến nghị chính thức của Anthropic. Hãy kiểm lại sau vài lần dùng: nếu bạn vẫn phải dán lại bối cảnh vào Project, knowledge của bạn đang thiếu gì?
:::
<!-- /BLOCK -->

<!-- BLOCK:try-project -->
Bước 1. Chọn một việc bạn lặp lại thường xuyên (ví dụ báo cáo tuần, email trả lời khách, tóm tắt họp). Viết ra: mỗi lần bạn phải nhắc lại gì cho Claude?

Bước 2. Mở Projects (thanh bên trái hoặc claude.ai/projects, tên mục có thể khác), bấm "+ New Project", đặt tên. Nếu thấy "Project coordinator", hãy tắt để tạo project cổ điển.

Bước 3. Bấm "Set project instructions" và dán mẫu dưới đây, thay phần trong ngoặc bằng việc của bạn, rồi "Save instructions":

```
Bạn hỗ trợ mình làm (tên việc). Luôn trả lời bằng tiếng Việt. Định dạng đầu ra: (các mục và độ dài bạn muốn). Không thêm lời mở đầu hay kết luận. Nếu thiếu thông tin, hỏi lại mình trước khi viết.
```

Bước 4. Ở phần knowledge, bấm "+" và tải một file ngắn ghi các quy ước nền của việc đó (3 đến 10 dòng, không chứa thông tin mật).

Bước 5. Mở một chat trong project và gõ tin nhắn ngắn đúng như bạn sẽ gõ hằng tuần. Rồi mở một chat thường (ngoài project) và gõ đúng tin nhắn đó.

Bước 6. Ghi vào bảng: số lần bạn phải bổ sung thông tin thêm ở mỗi bên, và kết quả bên nào dùng được hơn.

| | Chat thường | Trong Project |
| --- | --- | --- |
| Số lần phải nhắc thêm | | |
| Kết quả dùng được ngay không | | |
<!-- /BLOCK -->

<!-- BLOCK:try-artifact -->
Bước 1. Mở Settings, mục Capabilities (tên mục có thể khác) và bật "Create and edit files" nếu chưa bật.

Bước 2. Trong một chat mới, dán prompt dưới đây:

```
Tạo cho mình một bảng theo dõi việc tuần này dưới dạng artifact. Cột: Việc, Người phụ trách, Hạn, Trạng thái. Thêm 5 dòng mẫu để mình sửa lại.
```

Bước 3. Khi artifact hiện cạnh khung chat, nhắn tiếp: "Đổi cột Trạng thái thành ba giá trị: Chưa làm, Đang làm, Xong." Rồi tìm cách quay lại phiên bản trước (nút "Undo" thuộc tính năng beta nên có thể chưa hiện với bạn).

Bước 4. Ghi lại: Claude có tạo đúng dạng bạn muốn ngay lần đầu không? Bạn cần chỉnh mấy lần?
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Mỗi thứ Hai bạn mở chat mới và dán lại cùng một đoạn bối cảnh dự án, cùng yêu cầu định dạng báo cáo. Hướng nào hợp lý nhất?"
  options:
    - { text: "Tạo một Project, đặt định dạng vào instructions và bối cảnh vào knowledge", correct: true, explain: "Việc lặp lại, bối cảnh ổn định, định dạng cố định là dấu hiệu nên lập Project." }
    - { text: "Tiếp tục dùng Chat vì Chat luôn nhớ mọi thứ từ các tuần trước", correct: false, explain: "Mỗi chat mới bắt đầu độc lập; chỉ Memory hoặc Projects mới đưa thông tin sang một cách có chủ đích." }
    - { text: "Chuyển sang Artifact vì Artifact giữ được bối cảnh", correct: false, explain: "Artifact là dạng đầu ra, không phải nơi lưu bối cảnh nền cho các lần làm việc sau." }
- id: q2
  prompt: "Điều nào đúng về Artifact?"
  options:
    - { text: "Là nội dung độc lập Claude tạo ra, hiện cạnh khung chat để sửa và chia sẻ; cần bật Create and edit files để tạo trong chat", correct: true, explain: "Theo Help Center tại ngày 13/12/2026." }
    - { text: "Chỉ có trên gói trả phí", correct: false, explain: "Help Center ghi Artifacts có trên Free, Pro, Max, Ultra, Team và Enterprise." }
    - { text: "Là một loại Project dùng để lưu tài liệu", correct: false, explain: "Project lưu bối cảnh; Artifact là sản phẩm Claude tạo ra." }
- id: q3
  prompt: "Ở ví dụ chạy thật, Claude trả đúng ba mục khi có \"Project\" nhưng tự thêm nhiều mục khi dùng chat thường. Kết luận nào chính xác nhất?"
  options:
    - { text: "Khi bạn đưa hướng dẫn định dạng trước, kết quả gần định dạng mong muốn hơn; đây là mô phỏng bằng Claude Code với vài lần chạy, chưa chứng minh cách claude.ai hoạt động bên trong", correct: true, explain: "Ví dụ chỉ minh họa ý tưởng thiết lập một lần, không phải bằng chứng về cơ chế bên trong claude.ai." }
    - { text: "Project làm Claude thông minh hơn ở mọi việc", correct: false, explain: "Khác biệt đến từ việc bạn đã nói trước cách làm, không phải do Claude giỏi hơn." }
    - { text: "Claude trong chat thường luôn viết dài hơn và sai nhiều hơn", correct: false, explain: "Ví dụ chỉ có vài lần chạy và không đo độ đúng; \"luôn\" là khái quát quá mức." }
- id: q4
  prompt: "Bạn dùng gói Free. Điều nào bạn làm được theo Help Center ngày 13/12/2026?"
  options:
    - { text: "Tạo tối đa 5 project với instructions và knowledge, và dùng Artifacts", correct: true, explain: "Projects và Artifacts có trên mọi gói; Free giới hạn 5 project." }
    - { text: "Chia sẻ project với đồng nghiệp bằng nút Share project", correct: false, explain: "Chia sẻ project chỉ có ở Team và Enterprise." }
    - { text: "Bật RAG để project chứa tài liệu nhiều gấp mười lần", correct: false, explain: "RAG cho project áp dụng cho gói trả phí." }
:::
<!-- /BLOCK -->
