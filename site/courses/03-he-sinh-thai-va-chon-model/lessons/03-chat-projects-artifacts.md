---
title: "Chat, Projects và Artifacts: chọn nơi bắt đầu cho từng việc"
minutes: 35
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì

Trong bài này, mình sẽ cùng bạn gỡ rối ba khái niệm dễ nhầm nhất khi mới mở Claude: Chat, Project và Artifact. Học xong bài này, bạn sẽ:

- Phân biệt được Chat, Project và Artifact: mỗi thứ dùng để giải quyết việc gì.
- Biết một Project gồm hai phần bạn tự đặt (`instructions` và `knowledge`) cộng thêm memory riêng của nó, và biết khi nào đáng tạo.
- Tự tạo được một Project và một Artifact trên `claude.ai`, đồng thời biết tính năng nào cần gói trả phí.
- Chọn đúng nơi bắt đầu cho một công việc cụ thể bằng ba câu hỏi đơn giản.

## Chat và Projects: hai nơi để bắt đầu một việc

Khi mở `claude.ai`, điểm bắt đầu mặc định luôn là **Chat**. Đây là một cuộc trò chuyện tự do, hợp với những câu hỏi lẻ, viết bản nháp nhanh hoặc thử một prompt mới. Các cuộc trò chuyện của bạn được lưu lại trong lịch sử (ví dụ dưới mục `Recents (tên mục có thể khác)`). Nếu dùng gói trả phí (Pro, Max, Ultra, Team, Enterprise), bạn có thêm tính năng `"Search and reference chats" (tên mục có thể khác)` để Claude tìm lại thông tin từ các chat cũ (riêng chat Incognito sẽ không bao giờ bị tìm). Ngoài ra, `Memory (tên mục có thể khác)` — được bật mặc định ở các gói Free, Pro, Max, Ultra — cũng giúp mang thông tin từ chat này sang chat khác (mình sẽ đi sâu phần này ở bài 05).

Dấu hiệu cho thấy Chat thông thường đã "hết sức" là khi tuần nào bạn cũng phải mở một chat mới rồi lại copy-paste đúng đoạn bối cảnh cũ vào từ đầu.

::: callout tip Dấu hiệu một việc đã vượt sức Chat
Nếu tuần nào bạn cũng mở một chat mới và dán lại đúng đoạn bối cảnh nền của tuần trước (tên dự án, quy ước định dạng, danh sách người liên quan), việc đó đang đòi hỏi một nơi lưu bối cảnh lâu dài. Đó là lúc nghĩ đến Project.
:::

Khi gặp cảnh đó, bạn nên chuyển sang **Project**. Project là một không gian làm việc khép kín, có lịch sử chat và kho tài liệu riêng. Bạn có thể tạo Project trên mọi gói, kể cả gói Free (tối đa 5 project). Để mở bản cổ điển (classic), bạn vào `Projects (tên mục có thể khác)` ở thanh bên trái (hoặc truy cập `claude.ai/projects`), bấm `"+ New Project" (tên mục có thể khác)`, đặt tên và mô tả (lưu ý là Claude không nhìn thấy tên và mô tả này). Nếu thấy tùy chọn `"Project coordinator" (tên mục có thể khác)`, bạn hãy tắt đi để tạo Project kiểu cổ điển.

Trong một Project, có hai phần bạn tự thiết lập một lần để dùng cho mọi cuộc trò chuyện bên trong:

- **Instructions (hướng dẫn):** Bạn bấm `"Set project instructions" (tên mục có thể khác)`, viết quy tắc về cách bạn muốn Claude trả lời, rồi bấm `"Save instructions" (tên mục có thể khác)`. Thiết lập này áp dụng cho mọi chat trong Project.
- **Knowledge (kiến thức nền):** Ở phía bên phải trang chính của Project, bạn bấm nút `+ (tên mục có thể khác)` để tải lên tài liệu, file văn bản hoặc đoạn code. Claude sẽ dùng các file này làm bối cảnh chung cho mọi chat trong Project.

| Phần của Project | Bạn đặt gì | Claude dùng ra sao |
| --- | --- | --- |
| Project instructions | Cách bạn muốn Claude trả lời: giọng, định dạng, quy tắc | Áp dụng cho mọi chat trong project |
| Project knowledge | Tài liệu, file văn bản, đoạn code tải lên một lần | Dùng làm bối cảnh trong mọi chat của project |
| Memory của project | Claude tự lưu trong lúc bạn trò chuyện trong project | Dùng trong project đó, không dùng ở project khác (xem bài Memory) |

Theo Help Center, tra ngày 13/12/2026. Tên nút trên giao diện (ví dụ "Set project instructions", "Save instructions") có thể khác.

Một điều quan trọng bạn cần biết là **Project không tự động mang context từ chat này sang chat khác** nếu bạn không đưa thông tin đó vào `knowledge`. Mỗi cuộc trò chuyện mới trong Project vẫn bắt đầu mới, chỉ có `instructions` và `knowledge` là luôn đi theo cùng (bạn sẽ thấy rõ điều này qua ví dụ chạy thử ở phần sau).

Với các gói trả phí, khi lượng `knowledge` tải lên nhiều gần chạm giới hạn context window, Claude sẽ tự động bật chế độ RAG để mở rộng sức chứa của Project (có thể tới 10 lần). Gói Free thì không có tính năng RAG này.

::: callout verify Project theo gói (tra ngày 13/12/2026)
Projects có trên mọi gói; gói Free tạo được tối đa 5 project. Khi project knowledge gần chạm giới hạn context window, gói trả phí tự bật RAG (chỉ nạp những phần liên quan) để chứa được nhiều hơn; trang Help Center ghi mức mở rộng "up to 10x". Chia sẻ project với đồng nghiệp chỉ có ở Team và Enterprise, và chỉ với project kiểu cổ điển. Giao diện đang thay đổi, nên nếu thấy nút "Project coordinator" khi tạo project, hãy tắt nó để dùng project cổ điển như bài hướng dẫn (tên mục có thể khác).
:::

Ngoài ra, mỗi Project có `Memory (tên mục có thể khác)` riêng và Claude không lấy memory của Project này sang Project khác. Nếu muốn tách hẳn Project khỏi memory chung của tài khoản, bạn chỉ cần tắt tùy chọn `"Use account memory" (tên mục có thể khác)` nằm dưới mục Memory trên trang Project (chi tiết về Memory sẽ có ở bài 05).

*Lưu ý nhỏ:* Hiện Anthropic cũng có phiên bản Project mới (đang ở giai đoạn beta, có `"coordinator"`, chạy thread trên cloud và đang triển khai hạn chế), nhưng trong bài này mình chỉ dạy bản Project cổ điển (classic) vì đây là bản ổn định và dùng được trên mọi gói.

## Artifacts: khi kết quả là một sản phẩm

Khác với Chat và Project là nơi bạn bắt đầu một cuộc trò chuyện, **Artifact** là một dạng **đầu ra** được tạo ngay bên trong chat (kể cả chat nằm trong một Project).

Theo Help Center của Anthropic, bạn có thể hiểu Artifact là *bất cứ thứ gì Claude làm ra mà bạn sẽ đưa cho người khác xem*: chẳng hạn một tài liệu hoàn chỉnh, bộ slide, thiết kế, dashboard hay một công cụ tương tác nhỏ. Thay vì trôi tuột trong dòng tin nhắn, Artifact hiện ra ở một khung riêng ngay cạnh cuộc trò chuyện để bạn dễ xem lại, chỉnh sửa và chia sẻ.

Artifact có mặt trên mọi gói (Free, Pro, Max, Ultra, Team, Enterprise). Tuy nhiên, để Claude tạo hoặc sửa được Artifact trong chat, bạn cần bật `"Create and edit files" (tên mục có thể khác)` trong `Settings (tên mục có thể khác)` > `Capabilities (tên mục có thể khác)`.

::: callout note Artifact cần công tắc nào?
Theo Help Center (tra ngày 13/12/2026), artifact là bất cứ thứ gì Claude làm ra mà bạn sẽ đưa cho người khác xem. Muốn Claude tạo hoặc sửa artifact trong chat, bạn cần bật mục "Create and edit files" (tên cũ: "Cloud code execution and file creation") trong Settings, phần Capabilities. Nếu không thấy nút giống bài, hãy tìm mục có ý nghĩa tương tự (tên mục có thể khác).
:::

Hai kiểu Artifact bạn sẽ gặp nhiều nhất là:

- **Chat artifact:** Claude tự động tạo ra khi phần nội dung đủ đáng kể (thường hơn 15 dòng), tách biệt và dùng lại được.
- **Template artifact:** Tạo bắt đầu từ các mẫu có sẵn như `Docs (tên mục có thể khác)`, `Slides (tên mục có thể khác)`, `Design (tên mục có thể khác)` (ba loại này có trên mọi gói, kể cả Free); `Data (tên mục có thể khác)` (chỉ có ở gói trả phí); và `Motion (tên mục có thể khác)` (đang beta, chỉ có ở Team/Enterprise).

| Kiểu artifact | Bắt đầu thế nào | Ví dụ |
| --- | --- | --- |
| Chat artifact | Claude tự tạo khi đầu ra đáng kể, dùng lại được | Một bản nháp dài, một trang tính nhỏ |
| Template artifact | Bạn chọn từ tab Artifacts hoặc từ một chat | Docs, Slides, Design (mọi gói, kể cả Free); Data (chỉ gói trả phí); Sheets, Whiteboards, Motion đang beta (Motion chỉ Team/Enterprise) |
| Artifact dùng Claude | App nhỏ gọi Claude; người dùng đăng nhập bằng tài khoản Claude của họ | Một công cụ nhỏ dùng nội bộ |

Xuất file theo từng loại: Docs ra Word, PDF, Markdown, HTML hoặc Google Docs; bộ slide ra PowerPoint hoặc PDF; MP4 chỉ có cho animation. Nguồn: Help Center, trang "What are artifacts and how do I use them?", tra ngày 13/12/2026. Danh sách template có thể thay đổi.

Khi muốn chỉnh sửa Artifact, bạn có thể nhắn yêu cầu cho Claude ngay trong chat, hoặc bôi đen trực tiếp một đoạn trong tài liệu rồi bấm `"Edit with Claude" (tên mục có thể khác)`. Mỗi lần Claude sửa sẽ được lưu thành một phiên bản mới. Nếu bạn thấy nút `"Undo" (tên mục có thể khác)`, đó là một phần của tính năng `"inline beta"` nên tùy tài khoản có thể chưa xuất hiện.

Mặc định, mọi Artifact bạn tạo ra đều ở chế độ riêng tư. Khi cần xuất file ra ngoài, định dạng xuất sẽ tùy theo từng loại Artifact:

- **Docs:** Xuất được ra Word, PDF, Markdown, HTML hoặc Google Docs.
- **Slides (bộ slide):** Xuất được ra PowerPoint hoặc PDF.
- **MP4:** Chỉ dùng để xuất cho animation (`Motion`).

Ngược lại, bạn **không cần** đến Artifact khi chỉ muốn một câu trả lời ngắn gọn để trao đổi tiếp ngay trong khung chat.

## So sánh chạy thật: cùng một tin nhắn, Chat và Project

Để bạn dễ hình dung tác dụng của việc thiết lập sẵn `instructions` và `knowledge`, mình đã chạy thử cùng một tin nhắn ngắn hỏi về tiến độ của ba công việc giả định: Việc A đã xong, Việc B đang làm nhưng trễ 3 ngày, và Việc C chưa bắt đầu.

Mình chia làm hai điều kiện: một bên không cấu hình gì (giống như mở Chat trống rồi hỏi ngay), bên kia giả lập một "Project" có sẵn `instructions` (yêu cầu trả lời tiếng Việt, đúng 3 mục *Đã xong*, *Đang làm*, *Rủi ro*, mỗi mục tối đa 2 gạch đầu dòng, không lời mở đầu hay kết luận) và một quy ước rủi ro (ba nhãn Thấp, Vừa, Cao; việc trễ quá 2 ngày so với kế hoạch tính là rủi ro Cao). Mỗi bên được chạy thử nhiều lần, và bảng đối chiếu dưới đây trích 2 lần chạy của mỗi bên.

**Lưu ý quan trọng trước khi xem:** Đây là kết quả mô phỏng chạy bằng công cụ dòng lệnh Claude Code (`claude -p`) thông qua system prompt, **không phải** chạy trực tiếp trên giao diện `claude.ai`. Hệ thống `claude.ai` nạp Project theo cơ chế riêng của nó, nên ví dụ này chỉ minh họa ý tưởng *"thiết lập một lần, dùng cho mọi lần"*, chứ không chứng minh cơ chế hoạt động bên trong của `claude.ai`.

::: widget steer-scenarios
So sánh hai điều kiện cho cùng một tin nhắn ngắn về tiến độ ba việc giả định A, B, C: chat thường không cấu hình gì và một Project mô phỏng có instructions cùng một quy ước rủi ro; mỗi điều kiện xem hai lần chạy thật.
{"scenarios": [{"title": "Chat thường, không cấu hình gì", "steps": [{"label": "Lần chạy 1", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "**BÁO CÁO TIẾN ĐỘ TUẦN**\n*Tuần kết thúc ngày 13/12/2026*\n\n**1. Tổng quan**\nTuần này dự án có 1 hạng mục hoàn thành, 1 hạng mục đang thực hiện nhưng bị chậm tiến độ, và 1 hạng mục chưa triển khai.\n\n**2. Chi tiết theo hạng mục**\n\n| Hạng mục | Trạng thái | Ghi chú |\n|---|---|---|\n| Việc A | ✅ Hoàn thành | Đã hoàn tất theo kế hoạch |\n| Việc B | 🟡 Đang thực hiện | Chậm 3 ngày so với kế hoạch |\n| Việc C | ⚪ Chưa bắt đầu | Chờ triển khai |\n\n**3. Vấn đề và rủi ro**\n- Việc B chậm 3 ngày, có thể ảnh hưởng đến mốc tiến độ chung nếu không được xử lý kịp thời.\n- Việc C chưa bắt đầu, cần xác định rõ thời điểm khởi động để tránh dồn việc về sau.\n\n**4. Kế hoạch tuần tới**\n- Việc B: đẩy nhanh tiến độ, nỗ lực rút ngắn khoảng chậm và hoàn thành sớm nhất có thể.\n- Việc C: lên kế hoạch và bắt đầu triển khai.\n- Việc A: bàn giao/chốt kết quả (nếu cần).\n\n**5. Đề xuất / Cần hỗ trợ**\n- Xem xét bổ sung nguồn lực hoặc điều chỉnh ưu tiên cho Việc B.\n- Thống nhất lại mốc thời gian cho Việc B và Việc C.\n\n---\n\nNếu bạn cho mình thêm thông tin như tên thật của các việc, nguyên nhân chậm của Việc B, người phụ trách và deadline, mình sẽ chỉnh lại báo cáo cụ thể hơn. Mình cũng có thể viết bản ngắn gọn để gửi qua email hoặc chat nếu bạn cần.", "note": "Tự thêm nhiều mục, bảng, kế hoạch tuần tới và lời mời bổ sung thông tin."}, {"label": "Lần chạy 2", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "# Báo cáo tiến độ tuần này\n\n**Ngày báo cáo:** 13/12/2026\n\n## 1. Tổng quan\nTuần này, 1 việc đã hoàn thành, 1 việc đang thực hiện nhưng bị chậm tiến độ, và 1 việc chưa bắt đầu.\n\n## 2. Chi tiết từng hạng mục\n\n| Hạng mục | Trạng thái | Ghi chú |\n|---|---|---|\n| **Việc A** | ✅ Hoàn thành | Đã xong theo kế hoạch |\n| **Việc B** | ⚠️ Đang thực hiện – trễ 3 ngày | Cần theo dõi sát để tránh chậm thêm |\n| **Việc C** | ⏳ Chưa bắt đầu | Chờ triển khai |\n\n## 3. Vấn đề và rủi ro\n- **Việc B** đang chậm 3 ngày so với kế hoạch. Nếu không xử lý kịp thời, có thể ảnh hưởng đến thời điểm bắt đầu hoặc hoàn thành của Việc C.\n- **Việc C** chưa khởi động, nên cần xác định rõ thời điểm bắt đầu và các điều kiện phụ thuộc (nếu có).\n\n## 4. Kế hoạch tuần tới\n- Đẩy nhanh Việc B, nhằm rút ngắn hoặc bù lại khoảng thời gian bị trễ.\n- Xác nhận kế hoạch và nguồn lực để bắt đầu Việc C.\n- Tiếp tục cập nhật tiến độ định kỳ.\n\n## 5. Đề xuất / Cần hỗ trợ\n- Xem xét bổ sung nguồn lực hoặc điều chỉnh ưu tiên cho Việc B (nếu cần).\n- Thống nhất lại mốc thời gian cho Việc C dựa trên tiến độ thực tế của Việc B.\n\n---\n\nNếu bạn cho mình biết tên thật của các việc, nguyên nhân trễ của Việc B và deadline dự kiến, mình sẽ chỉnh lại báo cáo cụ thể và sát thực tế hơn. Mình cũng có thể viết bản ngắn gọn để gửi qua email hoặc chat nếu bạn muốn.", "note": "Bố cục khác lần 1 dù cùng tin nhắn."}]}, {"title": "Mô phỏng Project: có instructions và quy ước rủi ro", "steps": [{"label": "Lần chạy 1", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "**Đã xong**\n- Việc A đã hoàn thành.\n\n**Đang làm**\n- Việc B đang triển khai, hiện trễ 3 ngày so với kế hoạch.\n\n**Rủi ro**\n- Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch): rủi ro Cao.\n- Việc C chưa bắt đầu, có thể bị ảnh hưởng tiến độ chung: rủi ro Vừa.", "note": "Đúng 3 mục, không mở đầu hay kết luận; Việc B gắn mức Cao."}, {"label": "Lần chạy 2", "prompt": "Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.", "response": "**Đã xong**\n- Việc A đã hoàn thành.\n\n**Đang làm**\n- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.\n\n**Rủi ro**\n- Mức Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).\n- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.", "note": "Cùng khung, câu chữ khác lần 1; nhãn mức rủi ro cho Việc C không xuất hiện."}]}]}
:::

Nhìn vào các lần chạy thử này, bạn sẽ thấy hai điểm khác biệt rất rõ:

- **Bên Chat:** Dù chỉ nhận một tin nhắn ngắn, Claude tự thêm nhiều mục ngoài yêu cầu (4 đến 5 mục có tiêu đề), kẻ bảng kèm biểu tượng, tự viết thêm phần kế hoạch tuần tới, phần đề xuất hỗ trợ và kết thúc bằng lời mời bạn bổ sung thông tin. Bố cục giữa các lần chạy cũng thay đổi.
- **Bên Project:** Trong các lần chạy này, đầu ra giữ đúng 3 mục, không mở đầu hay kết luận, mỗi mục tối đa 2 gạch đầu dòng, và Việc B (trễ 3 ngày) đều được gắn mức rủi ro **Cao** theo đúng quy ước đã đặt trước.

Từ ví dụ này, có hai điều bạn **không nên** rút ra:

1. Project không làm Claude "thông minh hơn" — Claude vẫn thế, chỉ là bạn đã dặn trước cách làm để không phải nhắc lại mỗi lần mở chat.
2. Mô phỏng này không đo lượng thời gian tiết kiệm được; bạn sẽ tự đo và cảm nhận trên công việc thật của mình ở mục thực hành bên dưới.

::: callout note Đọc ví dụ này cho đúng
Đây là mô phỏng chạy bằng Claude Code (`claude -p`, model Claude Sonnet 5.5, ngày 13/12/2026): mình đưa instructions và knowledge vào system prompt để giống một Project, không phải claude.ai. Trong sáu lần chạy, chat thường lần nào cũng tự thêm mục và bảng và tự ghi ngày báo cáo (ngày này đến từ môi trường của Claude Code), còn bản Project lần nào cũng đúng ba mục; nhãn mức rủi ro cho Việc C chỉ xuất hiện một lần trong ba. Sáu lần chạy chưa đủ để nói tỉ lệ. Ví dụ này không đo thời gian tiết kiệm: phần đó bạn tự đo ở bài tập.
:::

## Chọn nơi bắt đầu bằng ba câu hỏi

Mỗi khi sắp giao một việc mới cho Claude, bạn chỉ cần tự hỏi nhanh ba câu sau:

1. **Việc này làm một lần hay lặp lại?** Nếu chỉ làm một lần cho xong, hãy bắt đầu ngay bằng **Chat**.
2. **Nếu việc lặp lại, bối cảnh nền có giống nhau và định dạng đầu ra có cố định không?** Theo **quy tắc của khóa học** (đây là kinh nghiệm hướng dẫn của khóa học, không phải quy tắc chính thức của Anthropic), nếu đúng từ **2 trong 3 điều** — *công việc lặp lại, bối cảnh nền ổn định, định dạng đầu ra nhất quán* — thì bạn rất nên lập một **Project**.
3. **Kết quả cuối cùng có cần mở ra dùng ngay như một sản phẩm (trang tài liệu, bảng, slide...) để xem hoặc gửi cho người khác không?** Nếu có, hãy nhờ Claude tạo một **Artifact** ngay trong cuộc trò chuyện đó, dù là Chat thường hay chat bên trong Project.

::: figure diagrams/chon-diem-bat-dau.svg
Chat cho việc làm một lần, Project cho việc lặp lại với bối cảnh và định dạng ổn định, Artifact khi cần một sản phẩm mở ra dùng ngay. Artifact được tạo ngay trong chat, kể cả chat nằm trong Project.
:::

Hãy nhớ rằng bạn luôn có thể kết hợp cả hai: dùng **Project** để giữ bối cảnh và quy tắc lâu dài, còn dùng **Artifact** để cho ra sản phẩm cuối cùng.

::: callout tip Quy tắc của khóa: từ 2 trong 3
Hãy tạo Project khi việc của bạn có từ hai trong ba đặc điểm sau: lặp lại thường xuyên, bối cảnh nền giữa các lần giống nhau, định dạng đầu ra cố định. Đây là quy tắc ngón tay cái của khóa học, không phải khuyến nghị chính thức của Anthropic. Hãy kiểm lại sau vài lần dùng: nếu bạn vẫn phải dán lại bối cảnh vào Project, knowledge của bạn đang thiếu gì?
:::

## Thử ngay: dựng một Project và một Artifact cho việc của bạn

Phần giao diện trên `claude.ai` là phần bạn tự tay làm thử trên tài khoản của mình. Bạn làm lần lượt theo hai phần dưới đây nhé.

**Phần A — Dựng một Project (gói Free làm được):**

1. Chọn một việc bạn hay lặp lại hằng tuần.
2. Vào mục `Projects (tên mục có thể khác)` trên `claude.ai`, bấm `"+ New Project" (tên mục có thể khác)` (nhớ tắt `"Project coordinator" (tên mục có thể khác)` nếu thấy để dùng bản cổ điển).
3. Bấm `"Set project instructions" (tên mục có thể khác)`, điền hướng dẫn theo mẫu phù hợp với việc của bạn rồi bấm `"Save instructions" (tên mục có thể khác)`.
4. Bấm nút `+ (tên mục có thể khác)` để tải lên một file knowledge ngắn.
5. Gửi cùng một tin nhắn yêu cầu ở hai nơi: một lần trong Project vừa tạo, và một lần trong một Chat thường mới. Ghi lại số lần bạn phải nhắn nhắc thêm để Claude ra đúng ý.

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

**Phần B — Tạo và sửa một Artifact:**

1. Kiểm tra `Settings (tên mục có thể khác)` > `Capabilities (tên mục có thể khác)` và bật `"Create and edit files" (tên mục có thể khác)` nếu bạn chưa bật.
2. Nhờ Claude tạo một Artifact dạng bảng theo dõi cho công việc bạn vừa chọn.
3. Sửa Artifact đó hai lần (bằng cách nhắn trong chat hoặc bôi đen một đoạn rồi bấm `"Edit with Claude" (tên mục có thể khác)`), và thử bấm `"Undo" (tên mục có thể khác)` nếu tài khoản của bạn đã có nút này (đây là tính năng beta nên có thể chưa hiện ở mọi người).

Bước 1. Mở Settings, mục Capabilities (tên mục có thể khác) và bật "Create and edit files" nếu chưa bật.

Bước 2. Trong một chat mới, dán prompt dưới đây:

```
Tạo cho mình một bảng theo dõi việc tuần này dưới dạng artifact. Cột: Việc, Người phụ trách, Hạn, Trạng thái. Thêm 5 dòng mẫu để mình sửa lại.
```

Bước 3. Khi artifact hiện cạnh khung chat, nhắn tiếp: "Đổi cột Trạng thái thành ba giá trị: Chưa làm, Đang làm, Xong." Rồi tìm cách quay lại phiên bản trước (nút "Undo" thuộc tính năng beta nên có thể chưa hiện với bạn).

Bước 4. Ghi lại: Claude có tạo đúng dạng bạn muốn ngay lần đầu không? Bạn cần chỉnh mấy lần?

Sau khi làm xong cả hai phần, bạn hãy ghi lại nhanh ba ý cho riêng mình: **việc bạn đã chọn**, **số lượt bạn phải chỉnh sửa ở Chat thường so với ở Project** (kèm thời gian thực tế bạn thấy), và **bạn có muốn giữ lại Project này để dùng cho các tuần sau không**.

## Kiểm tra nhanh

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
