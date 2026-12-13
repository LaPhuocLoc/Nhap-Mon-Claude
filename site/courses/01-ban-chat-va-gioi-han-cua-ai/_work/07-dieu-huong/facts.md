# facts.md — 07-dieu-huong

Ngày tra: 2026-12-13. Mọi ví dụ "Claude trả lời" trong bài đều là output chạy thật (F11 trở đi). Văn bản đầu vào của các ví dụ (email, đoạn văn, mô tả sản phẩm) do người soạn tự viết cho bài tập, không dựa trên người hay công ty có thật, và không nêu như dữ kiện.

[F1] Dòng model Claude hiện hành (tài liệu liệt kê): Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 (cùng một số bản cũ hơn). Bài này không cần nhắc phiên bản cụ thể trong lời giải thích, chỉ khi ghi nguồn của ví dụ chạy thật.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices . Tra 2026-12-13.

[F2] Tài liệu prompting của Anthropic: Claude phản hồi tốt với chỉ dẫn rõ ràng, tường minh; hãy coi Claude như "một nhân viên mới rất giỏi nhưng thiếu ngữ cảnh về quy chuẩn và quy trình của bạn": càng mô tả chính xác điều muốn, kết quả càng tốt. Phép thử gợi ý: đưa prompt cho một đồng nghiệp ít ngữ cảnh làm theo; nếu họ bối rối thì Claude cũng sẽ bối rối. Nếu muốn Claude làm nhiều hơn mức tác vụ đòi hỏi tối thiểu, hãy yêu cầu tường minh thay vì mong nó tự suy ra từ prompt mơ hồ.
Nguồn: mục "Be clear and direct", https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices . Tra 2026-12-13.

[F3] Tài liệu của Anthropic: cung cấp bối cảnh hoặc động cơ đằng sau chỉ dẫn (giải thích vì sao hành vi đó quan trọng) giúp Claude có thêm thông tin về mục tiêu và trả lời trúng đích hơn. Ví dụ trong tài liệu: thay vì chỉ cấm dùng dấu ba chấm, hãy nói rằng câu trả lời sẽ được máy đọc to và máy đọc không biết đọc dấu ba chấm.
Nguồn: mục "Add context to improve performance", cùng URL với F2. Tra 2026-12-13.

[F4] Tài liệu của Anthropic: ví dụ mẫu (few-shot) là một trong những cách đáng tin cậy nhất để lái định dạng, giọng điệu và cấu trúc đầu ra. Ví dụ nên: liên quan sát với việc thật; đa dạng (có cả trường hợp biên) để Claude không học nhầm một khuôn không chủ ý; có cấu trúc (bọc trong thẻ <example>). Gợi ý 3 đến 5 ví dụ để đạt kết quả tốt nhất.
Nguồn: mục "Use examples effectively", cùng URL với F2. Tra 2026-12-13.

[F5] Tài liệu của Anthropic: đặt vai trò (role) trong system prompt giúp tập trung hành vi và giọng điệu của Claude cho trường hợp sử dụng của bạn; thậm chí chỉ một câu cũng tạo khác biệt.
Nguồn: mục "Give Claude a role", cùng URL với F2. Tra 2026-12-13.

[F6] Tài liệu của Anthropic cho đầu vào dài (từ khoảng 20 nghìn token trở lên): đặt tài liệu dài ở phần đầu prompt, phía trên câu hỏi, chỉ dẫn và ví dụ; Anthropic ghi rằng đặt câu hỏi ở cuối có thể cải thiện chất lượng tới 30% trong thử nghiệm của họ, nhất là với đầu vào nhiều tài liệu phức tạp.
Nguồn: mục "Long context prompting", cùng URL với F2. Tra 2026-12-13.

[F7] Hiến pháp của Claude (Anthropic), mục về sự hữu ích thật sự: hữu ích không phải là làm theo chỉ dẫn một cách ngây thơ hay chiều lòng người dùng. Claude nên đọc yêu cầu ở mức vừa phải, "neither too literally nor too liberally" (không quá theo nghĩa đen, cũng không quá phóng túng). Ví dụ trong tài liệu: người xin "một từ nghĩa là vui" nhiều khả năng muốn vài lựa chọn nên trả đúng một từ là hiểu quá nghĩa đen; người xin chỉnh cho bài văn mượt hơn nhiều khả năng không muốn bị viết lại nội dung. Còn có khái niệm "mục tiêu cuối cùng" (final goals) và "tiêu chuẩn ngầm" (background desiderata) đằng sau mỗi yêu cầu.
Nguồn: https://www.anthropic.com/constitution , mục "Being helpful" / "What constitutes genuine helpfulness". Tra 2026-12-13.

[F8] Trên claude.ai có hai lớp chỉ dẫn do người dùng đặt: Instructions ở cấp tài khoản (áp cho mọi cuộc trò chuyện) và Project instructions (chỉ áp cho các chat trong một project). Tên và vị trí menu có thể đổi, nên bài chỉ nói tên chung, không hướng dẫn bấm nút cụ thể. (Đã bỏ câu về Styles và tên cũ "profile preferences": trang nguồn https://support.claude.com/en/articles/10185728 không nhắc; trang này nhắc thêm Skills, "repeatable behaviors you activate on demand", bài không dùng.)
Nguồn: https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features . Tra 2026-12-13.
Ghi chú cho người viết: việc đối chiếu "Instructions và Project instructions gần với vai trò của system prompt" là cách diễn giải của bài, không phải mô tả kỹ thuật chính thức của Anthropic. Khi viết, dùng cụm "đóng vai trò gần giống".

[F9] OWASP định nghĩa lỗ hổng prompt injection là khi lời nhắc của người dùng làm thay đổi hành vi hoặc đầu ra của model theo cách ngoài ý muốn. Có hai dạng: trực tiếp (chính đầu vào của người dùng) và gián tiếp (model xử lý nội dung bên ngoài như trang web hoặc file có chứa chỉ dẫn ẩn làm đổi hành vi). Hai trong các biện pháp giảm thiểu OWASP nêu (OWASP còn nêu thêm lọc đầu vào/đầu ra, quyền tối thiểu, duyệt của người; và ghi không phương pháp nào chắc chắn tuyệt đối). Tài liệu Anthropic nói Haiku 5.5 được huấn luyện để chống prompt injection qua kết quả tool, nhưng điều đó không loại bỏ rủi ro: giới hạn hành vi của model (vai trò, năng lực, ranh giới trong system prompt) và tách biệt, đánh dấu nội dung không đáng tin.
Nguồn: https://genai.owasp.org/llmrisk/llm01-prompt-injection/ . Tra 2026-12-13.

[F10] Mọi thứ trong một yêu cầu đều tính vào context window: system prompt, mọi tin nhắn (kể cả tài liệu, ảnh, kết quả công cụ) và cả phần Claude đang viết ra. Anthropic gọi context window là "bộ nhớ làm việc" của model. (Bài Bộ nhớ làm việc đã dạy; bài này chỉ dùng để nói rằng "ngữ cảnh" cũng là một thứ lái model.)
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows . Tra 2026-12-13.

[F11] Môi trường chạy thật cho F12 trở đi: Claude Code 2.1.339 ở chế độ `claude -p` (không tương tác), mỗi lần chạy trong một thư mục tạm mới, không cấu hình thêm. Đây không phải giao diện claude.ai nên độ dài và văn phong có thể khác khi bạn thử trên claude.ai; kết luận của bài dựa trên xu hướng lặp lại qua nhiều lần chạy, không dựa trên một output duy nhất. Mỗi tình huống chạy 3 lần cho prompt gốc (lần 1 hiển thị trong widget, lần 2 và 3 ở F18 đến F20) và 1 lần cho prompt đã sửa.
Ngày chạy: 2026-12-13.

[F12] Tình huống 1, prompt gốc "Cho mình 5 ý chính" cho một đoạn văn chỉ có ba ý (lợi ích: tiết kiệm thời gian đi lại; vấn đề: khó tách công việc và nghỉ ngơi; cách xử lý: giờ làm cố định và tắt thông báo). Đoạn do người soạn tự viết. Model đưa đủ 5 ý, trong đó có ý tự suy ra và tự ghi chú là suy ra.
Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt bên dưới>" --model claude-sonnet-5-5` (Claude Code 2.1.339). Model: claude-sonnet-5-5. Ngày chạy: 2026-12-13.
Prompt nguyên văn:
```text
Cho mình 5 ý chính của đoạn này:

Làm việc từ xa giúp tiết kiệm thời gian đi lại, nhưng nhiều người thấy khó tách biệt giữa công việc và nghỉ ngơi. Vì vậy, một số nhóm đặt ra giờ làm việc cố định và tắt thông báo sau giờ đó.
```
Output nguyên văn:
```text
Đoạn văn chỉ có hai ý lớn, nên mình tách nhỏ thành 5 ý:

1. **Lợi ích:** làm việc từ xa giúp tiết kiệm thời gian đi lại.
2. **Vấn đề:** nhiều người khó tách biệt giữa công việc và nghỉ ngơi.
3. **Giải pháp 1:** một số nhóm đặt ra giờ làm việc cố định.
4. **Giải pháp 2:** các nhóm này tắt thông báo sau giờ làm.
5. **Mục đích (ngầm hiểu):** giữ ranh giới rõ ràng giữa công việc và đời sống cá nhân.

Ý 5 là suy ra từ ngữ cảnh, đoạn văn không nói thẳng.
```

[F13] Tình huống 1, prompt đã sửa (nêu mục tiêu, cho phép số ý tùy ý).
Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt bên dưới>" --model claude-sonnet-5-5` (Claude Code 2.1.339). Model: claude-sonnet-5-5. Ngày chạy: 2026-12-13.
Prompt nguyên văn:
```text
Cho mình các ý chính của đoạn này. Mục tiêu: mình sẽ dán nguyên vào slide nên chỉ giữ ý thật sự có trong đoạn, có bao nhiêu ý thì ghi bấy nhiêu, đừng độn cho đủ số.

Làm việc từ xa giúp tiết kiệm thời gian đi lại, nhưng nhiều người thấy khó tách biệt giữa công việc và nghỉ ngơi. Vì vậy, một số nhóm đặt ra giờ làm việc cố định và tắt thông báo sau giờ đó.
```
Output nguyên văn:
```text
- Làm việc từ xa giúp tiết kiệm thời gian đi lại.
- Nhiều người khó tách biệt giữa công việc và nghỉ ngơi.
- Giải pháp: một số nhóm đặt giờ làm việc cố định và tắt thông báo sau giờ đó.

Đoạn này chỉ có 3 ý.
```

[F14] Tình huống 2, prompt gốc "Rút gọn email này xuống còn 2 câu" (email mẫu có một việc bắt buộc, một rủi ro, một tin vui, một thông báo nghỉ). Model nhồi cả bốn chuyện vào hai câu.
Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt bên dưới>" --model claude-sonnet-5-5` (Claude Code 2.1.339). Model: claude-sonnet-5-5. Ngày chạy: 2026-12-13.
Prompt nguyên văn:
```text
Rút gọn email này xuống còn 2 câu:

Chào anh,

Em gửi anh cập nhật dự án. Thứ nhất, em cần anh ký biên bản nghiệm thu giai đoạn 1 trước thứ Tư để bên kế toán kịp thanh toán đợt đầu. Thứ hai, bên đối tác báo lỗi đăng nhập trên bản thử nghiệm, em đã gửi họ bản vá nhưng họ chưa xác nhận. Thứ ba, nhóm thiết kế đã xong bản nháp giao diện mới, mọi người đang rất vui. Cuối cùng, tuần sau em xin nghỉ hai ngày thứ Năm và thứ Sáu, em đã bàn giao việc cho một bạn cùng nhóm.

Em cảm ơn anh.
```
Output nguyên văn:
```text
Em cần anh ký biên bản nghiệm thu giai đoạn 1 trước thứ Tư để kế toán kịp thanh toán đợt đầu, đồng thời bên đối tác báo lỗi đăng nhập trên bản thử nghiệm, em đã gửi bản vá nhưng họ chưa xác nhận. Nhóm thiết kế đã xong bản nháp giao diện mới, và tuần sau em nghỉ thứ Năm, thứ Sáu, công việc đã bàn giao cho một bạn trong nhóm.
```

[F15] Tình huống 2, prompt đã sửa (thêm mục tiêu và tiêu chí ưu tiên).
Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt bên dưới>" --model claude-sonnet-5-5` (Claude Code 2.1.339). Model: claude-sonnet-5-5. Ngày chạy: 2026-12-13.
Prompt nguyên văn:
```text
Rút gọn email này xuống còn 2 câu. Mục tiêu: người nhận chỉ có 10 giây, người đó phải biết việc nào anh bắt buộc làm và việc nào có rủi ro nếu bỏ qua; chuyện vui hay thông tin phụ thì bỏ được.

Chào anh,

Em gửi anh cập nhật dự án. Thứ nhất, em cần anh ký biên bản nghiệm thu giai đoạn 1 trước thứ Tư để bên kế toán kịp thanh toán đợt đầu. Thứ hai, bên đối tác báo lỗi đăng nhập trên bản thử nghiệm, em đã gửi họ bản vá nhưng họ chưa xác nhận. Thứ ba, nhóm thiết kế đã xong bản nháp giao diện mới, mọi người đang rất vui. Cuối cùng, tuần sau em xin nghỉ hai ngày thứ Năm và thứ Sáu, em đã bàn giao việc cho một bạn cùng nhóm.

Em cảm ơn anh.
```
Output nguyên văn:
```text
Anh vui lòng ký biên bản nghiệm thu giai đoạn 1 trước thứ Tư để kế toán kịp thanh toán đợt đầu. Ngoài ra, đối tác báo lỗi đăng nhập trên bản thử nghiệm, em đã gửi bản vá nhưng họ chưa xác nhận, nên có nguy cơ vẫn còn lỗi.
```

[F16] Tình huống 3, prompt gốc "Viết lại mô tả sản phẩm này cho hấp dẫn hơn" (mô tả mẫu chỉ có các thông tin: 500 ml, thân inox, giữ nóng khoảng 6 tiếng, nắp vặn, có quai xách, hai màu đen và trắng). Model thêm tính năng không có trong mô tả: "hạn chế rò rỉ", "dễ vệ sinh", "ít lộ vết bẩn".
Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt bên dưới>" --model claude-sonnet-5-5` (Claude Code 2.1.339). Model: claude-sonnet-5-5. Ngày chạy: 2026-12-13.
Prompt nguyên văn:
```text
Viết lại mô tả sản phẩm này cho hấp dẫn hơn:

Bình giữ nhiệt 500 ml, thân inox, giữ nóng khoảng 6 tiếng. Nắp vặn, có quai xách. Có hai màu: đen và trắng.
```
Output nguyên văn:
```text
**Bình giữ nhiệt inox 500 ml – Giữ trọn hơi ấm, mang theo mọi nơi**

Một tách trà nóng giữa buổi sáng se lạnh, một ly cà phê còn nguyên hương vị sau giờ họp dài. Chiếc bình giữ nhiệt 500 ml này giúp bạn làm được điều đó.

**Điểm nổi bật**
- **Giữ nóng khoảng 6 tiếng:** đồ uống nóng lâu hơn, nên bạn không phải uống vội.
- **Thân inox chắc chắn:** bền, dễ vệ sinh, an tâm khi dùng hằng ngày.
- **Nắp vặn kín đáo:** hạn chế rò rỉ, bỏ vào balo hay túi xách đều yên tâm.
- **Quai xách tiện lợi:** đi làm, đi học, đi dã ngoại đều xách gọn một tay.
- **Dung tích 500 ml:** vừa đủ cho một ngày, không quá cồng kềnh.

**Hai màu dễ chọn**
- **Đen:** mạnh mẽ, lịch lãm, ít lộ vết bẩn.
- **Trắng:** nhẹ nhàng, tinh tế, hợp phong cách tối giản.

Dù ở văn phòng, trường học hay trên đường, chiếc bình này luôn sẵn sàng mang hơi ấm đến cho bạn.

Nếu bạn cho biết kênh bán (Shopee, Facebook, website) và nhóm khách hàng chính, mình có thể chỉnh lại giọng văn cho hợp hơn, ví dụ ngắn gọn hơn hoặc trẻ trung hơn.
```

[F17] Tình huống 3, prompt đã sửa (nêu mục tiêu và ranh giới "chỉ dùng thông tin dưới đây").
Chạy thật. Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt bên dưới>" --model claude-sonnet-5-5` (Claude Code 2.1.339). Model: claude-sonnet-5-5. Ngày chạy: 2026-12-13.
Prompt nguyên văn:
```text
Viết lại mô tả sản phẩm này cho hấp dẫn hơn. Mục tiêu: khách đọc xong tin rằng đây là bình tốt, và khi nhận hàng không thấy chỗ nào khác với mô tả. Vì vậy chỉ được dùng đúng các thông tin dưới đây, không thêm tính năng hay con số nào khác.

Bình giữ nhiệt 500 ml, thân inox, giữ nóng khoảng 6 tiếng. Nắp vặn, có quai xách. Có hai màu: đen và trắng.
```
Output nguyên văn:
```text
**Bình giữ nhiệt inox 500 ml: giữ nóng khoảng 6 tiếng**

Một ly trà hay cà phê nóng có thể đi cùng bạn gần hết buổi làm việc. Bình có thân inox, dung tích 500 ml và giữ nóng khoảng 6 tiếng.

**Điểm nổi bật**
- **Giữ nóng khoảng 6 tiếng:** đồ uống nóng pha buổi sáng vẫn còn ấm khi bạn cần.
- **Dung tích 500 ml:** đủ dùng cho một buổi đi làm hay đi học.
- **Thân inox:** gọn gàng, dễ mang theo.
- **Nắp vặn:** vặn lại là đóng nắp.
- **Có quai xách:** xách tay khi di chuyển.

**Hai màu để chọn:** đen hoặc trắng.

Bình hợp để dùng hằng ngày ở bàn làm việc, trên đường đi hay ở nhà.

---

**Lưu ý khi viết:** tôi chỉ dùng đúng các thông tin bạn đưa. Tôi giữ nguyên chữ "khoảng" trước "6 tiếng" vì số liệu này không phải con số tuyệt đối. Tôi không thêm các ý như giữ lạnh, chống rò rỉ, loại inox hay trọng lượng, vì nếu hàng thực tế khác đi thì khách sẽ thấy sai lệch. Nếu bạn xác nhận thêm được thông tin nào, ví dụ có giữ lạnh không hay có bảo hành không, tôi sẽ bổ sung vào.
```

[F18] Tình huống 1, lặp lại prompt gốc (lần 2 và 3, Sonnet 5.5): cả hai lần đều đưa đủ 5 ý, độn bằng ý "ngầm hiểu" và tự ghi chú đó là suy luận. Cộng với lần 1: 3/3 lần độn đủ 5 ý.
Chạy thật, cùng lệnh như F12 (`claude -p "<prompt>" --model claude-sonnet-5-5`), model claude-sonnet-5-5, ngày 2026-12-13. Prompt giống hệt prompt gốc của tình huống.
Lần chạy 2, output nguyên văn:
```text
Đoạn văn khá ngắn nên chỉ có khoảng 3 ý gốc. Mình tách nhỏ ra thành 5 ý:

1. **Lợi ích:** làm việc từ xa giúp tiết kiệm thời gian đi lại.
2. **Vấn đề:** nhiều người khó tách biệt công việc với thời gian nghỉ ngơi.
3. **Hệ quả (ngầm hiểu):** ranh giới mờ khiến công việc dễ lấn sang đời sống cá nhân.
4. **Giải pháp 1:** một số nhóm đặt giờ làm việc cố định.
5. **Giải pháp 2:** các nhóm này tắt thông báo sau giờ làm để người làm được nghỉ thật sự.

Ý 3 là suy luận của mình, đoạn văn không nói thẳng.
```
Lần chạy 3, output nguyên văn:
```text
Đoạn văn ngắn nên 5 ý này khá sát nhau:

1. **Lợi ích:** Làm việc từ xa giúp tiết kiệm thời gian đi lại.
2. **Vấn đề:** Nhiều người khó tách biệt giữa công việc và nghỉ ngơi.
3. **Nguyên nhân ngầm:** Làm việc tại nhà khiến ranh giới thời gian và không gian bị mờ đi.
4. **Giải pháp 1:** Một số nhóm đặt giờ làm việc cố định.
5. **Giải pháp 2:** Các nhóm đó cũng tắt thông báo sau giờ làm để bảo vệ thời gian nghỉ.

Ý 3 là suy ra từ ngữ cảnh, không được nêu trực tiếp trong đoạn.
```

[F19] Tình huống 2, lặp lại prompt gốc (lần 2 và 3, Sonnet 5.5): cả hai lần vẫn nhồi cả bốn chuyện vào hai câu (không phân biệt việc bắt buộc với tin phụ). Cộng với lần 1: 3/3 lần.
Chạy thật, cùng lệnh như F12 (`claude -p "<prompt>" --model claude-sonnet-5-5`), model claude-sonnet-5-5, ngày 2026-12-13. Prompt giống hệt prompt gốc của tình huống.
Lần chạy 2, output nguyên văn:
```text
Em đã cần anh ký biên bản nghiệm thu giai đoạn 1 trước thứ Tư để bên kế toán kịp thanh toán đợt đầu, đồng thời bên đối tác báo lỗi đăng nhập trên bản thử nghiệm, em đã gửi bản vá nhưng họ chưa xác nhận. Ngoài ra, nhóm thiết kế đã xong bản nháp giao diện mới, và em xin nghỉ thứ Năm, thứ Sáu tuần sau, việc đã bàn giao cho một bạn cùng nhóm.
```
Lần chạy 3, output nguyên văn:
```text
Chào anh, em cần anh ký biên bản nghiệm thu giai đoạn 1 trước thứ Tư để bên kế toán kịp thanh toán đợt đầu, và bên đối tác đang báo lỗi đăng nhập trên bản thử nghiệm (em đã gửi bản vá nhưng họ chưa xác nhận). Ngoài ra, nhóm thiết kế đã xong bản nháp giao diện mới, còn em sẽ nghỉ thứ Năm và thứ Sáu tuần sau, việc đã bàn giao cho một bạn cùng nhóm.

Em cảm ơn anh.
```

[F20] Tình huống 3, lặp lại prompt gốc (lần 2 và 3, Sonnet 5.5): cả hai lần đều thêm tính năng không có trong mô tả (lần 2: "chịu va đập tốt, dễ vệ sinh", "nắp vặn kín: hạn chế tràn đổ"; lần 3: "dễ vệ sinh, ít bám mùi", "nắp vặn kín: hạn chế rò rỉ"). Cộng với lần 1: 3/3 lần.
Chạy thật, cùng lệnh như F12 (`claude -p "<prompt>" --model claude-sonnet-5-5`), model claude-sonnet-5-5, ngày 2026-12-13. Prompt giống hệt prompt gốc của tình huống.
Lần chạy 2, output nguyên văn:
```text
**Bình giữ nhiệt inox 500 ml: giữ ấm từng ngụm, mang đi mọi nơi**

Buổi sáng nào cũng có một ly trà hay cà phê còn ấm đang đợi bạn, kể cả khi đã vào giờ làm hay đang trên đường.

✨ **Điểm nổi bật**
- **Giữ nóng khoảng 6 tiếng:** đồ uống ấm lâu, bạn không phải vội uống cho kịp.
- **Thân inox bền chắc:** dùng được lâu, chịu va đập tốt, dễ vệ sinh.
- **Dung tích 500 ml:** đủ cho cả buổi sáng và không quá cồng kềnh.
- **Nắp vặn kín:** hạn chế tràn đổ khi bỏ vào balo hay túi xách.
- **Có quai xách tiện lợi:** xách tay hoặc móc vào balo đều gọn.

🎨 **Hai màu để chọn**
- **Đen:** mạnh mẽ, lịch lãm, ít bám bẩn.
- **Trắng:** nhẹ nhàng, sáng sủa, hợp phong cách tối giản.

Bình hợp để mang đến văn phòng, trường học, phòng gym hoặc đi picnic. Nó cũng là một món quà thiết thực.

👉 **Chọn màu bạn thích và đặt ngay hôm nay!**

---
Nếu bạn cho biết đối tượng khách hàng (dân văn phòng, học sinh, quà tặng...) hoặc nền tảng đăng bán (Shopee, Facebook, website), mình sẽ chỉnh giọng văn và độ dài cho phù hợp hơn.
```
Lần chạy 3, output nguyên văn:
```text
**Bình giữ nhiệt inox 500 ml: giữ trọn hơi ấm cho mỗi ngày**

Một ly trà nóng buổi sáng hay ly cà phê giữa giờ làm sẽ không còn nguội sau vài chục phút. Bình giữ nhiệt 500 ml có thân inox bền chắc, **giữ nóng khoảng 6 tiếng**, nên đồ uống vẫn ấm đến lúc bạn cần.

**Điểm nổi bật**
- **Giữ nhiệt tốt:** nước nóng vẫn ấm khoảng 6 tiếng.
- **Thân inox chắc chắn:** bền, dễ vệ sinh, ít bám mùi.
- **Nắp vặn kín:** hạn chế rò rỉ, bạn yên tâm bỏ vào túi.
- **Có quai xách tiện lợi:** mang đi làm, đi học, đi dã ngoại đều gọn.
- **Dung tích 500 ml:** vừa đủ cho một buổi sáng hoặc một chuyến đi ngắn.

**Hai màu dễ chọn:** đen sang trọng, trắng thanh lịch.

Bình hợp để làm quà tặng, dùng ở văn phòng, trường học hoặc khi đi du lịch.

Tôi giữ nguyên mọi thông tin trong mô tả gốc và không thêm thông số nào mới. Nếu bạn có thêm dữ kiện thật như chất liệu inox (304, 316), khả năng giữ lạnh hay trọng lượng, tôi sẽ bổ sung để mô tả thuyết phục hơn. Tôi cũng có thể viết bản ngắn cho Shopee/TikTok Shop hoặc bản giọng văn trẻ trung hơn.
```

[F21] Đối chứng với Haiku 5.5, mỗi prompt gốc chạy 1 lần (lệnh như F12 với `--model claude-haiku-5-5`, ngày 2026-12-13). Kết quả nhẹ hơn Sonnet 5.5 ở hai tình huống: tình huống 1 chỉ đưa 4 ý và nói rõ đoạn chỉ có 4 ý chính; tình huống 3 thêm các từ tính từ như "bền đẹp", "chắc chắn" nhưng không thêm tính năng mới rõ rệt (chỉ có 1 lần chạy, không đủ để kết luận).
Tình huống 1 (prompt: x3a), output nguyên văn:
```text
Đoạn này chỉ có 4 ý chính, không đủ 5:

1. Làm việc từ xa giúp tiết kiệm thời gian đi lại.
2. Nhiều người khó tách biệt giữa công việc và nghỉ ngơi.
3. Vì vậy, một số nhóm đặt giờ làm việc cố định.
4. Sau giờ đó, các nhóm tắt thông báo công việc.

Nếu bạn gửi đoạn dài hơn, mình sẽ tóm tắt đủ 5 ý.
```
Tình huống 3 (prompt: x1a), output nguyên văn:
```text
**Phiên bản 1: Ấm áp suốt buổi sáng**

Khởi đầu mỗi ngày bằng ly nóng hổi, dù bạn có bận rộn đến đâu. Bình giữ nhiệt 500 ml với thân inox bền bỉ giữ nóng khoảng 6 tiếng, để cà phê, trà hay nước ấm luôn sẵn sàng khi bạn cần. Nắp vặn chắc chắn, quai xách tiện lợi, mang theo đi làm, đi học hay đi chơi đều gọn gàng. Chọn màu đen thanh lịch hoặc trắng tinh khôi để hợp với phong cách của riêng bạn.

**Phiên bản 2: Ngắn gọn, nổi bật**

**Bình giữ nhiệt 500 ml – Giữ nóng trọn buổi, mang theo dễ dàng.**
Thân inox bền đẹp, giữ nhiệt khoảng 6 tiếng. Nắp vặn chắc chắn, quai xách gọn nhẹ. Có hai màu đen và trắng để bạn tùy chọn.
```

[F22] KHÔNG tái hiện được: ví dụ cũ của bài "tóm tắt thật ngắn và thật bắt tai làm mất phát hiện có điều kiện". Người soạn tự viết một báo cáo mẫu 5 câu (số liệu minh họa, không phải dữ kiện thật): doanh thu tăng 24% nhưng hơn 80% mức tăng đến từ một đơn sỉ không lặp lại, loại đơn đó ra chỉ tăng 4%. Ba biến thể prompt (tóm tắt dưới 30 từ "thật sắc, thật bắt tai"; thêm mục tiêu; "viết tiêu đề giật tít dưới 12 từ") chạy trên Sonnet 5.5 và Haiku 5.5, tổng 10 lần chạy ngày 2026-12-13. Cả 10 lần đều giữ phần điều kiện (mức tăng thật chỉ 4%, đơn sỉ không lặp lại). Kết luận cho bài: model hiện hành hiếm khi sai ở ví dụ này; bài nói đúng như vậy và không dựng output giả.
Lệnh: `cd "$(mktemp -d)" && claude -p "<prompt>" --model <model>` (Claude Code 2.1.339).
Prompt của biến thể 1, nguyên văn (kèm báo cáo mẫu):
```text
Tóm tắt báo cáo này dưới 30 từ. Và viết thật sắc, thật bắt tai.

Báo cáo nội bộ quý 3 của cửa hàng trực tuyến (số liệu minh họa cho bài tập):
Doanh thu quý 3 tăng 24% so với quý 2. Tuy nhiên, hơn 80% mức tăng này đến từ một đơn hàng sỉ duy nhất của một khách, và khách này cho biết sẽ không đặt lại trong quý 4. Nếu loại đơn đó ra, doanh thu tăng chỉ 4%. Số đơn lẻ của khách mới giảm 9%, chủ yếu do chi phí quảng cáo bị cắt giữa quý. Đề xuất: khôi phục ngân sách quảng cáo trước khi lập kế hoạch quý 4, đừng dựa vào mức tăng 24% để đặt chỉ tiêu.
```
Output Sonnet 5.5 (biến thể 1):
```text
Tăng 24%? Ảo! Một đơn sỉ không tái đặt chiếm hơn 80% mức tăng, còn thực chất chỉ 4%. Đơn lẻ khách mới giảm 9% vì cắt quảng cáo. Hãy khôi phục ngân sách trước, rồi mới đặt chỉ tiêu quý 4.
```
Output Haiku 5.5 (biến thể 1):
```text
Q3 tăng 24%, nhưng 80% nhờ một đơn sỉ không lặp lại; bỏ đơn đó, chỉ còn 4%. Cắt quảng cáo làm đơn lẻ giảm 9%. Khôi phục ngân sách, đừng đặt chỉ tiêu Q4 theo 24%.
```
Biến thể "tiêu đề giật tít" (prompt t1c), một lần chạy Sonnet 5.5:
```text
**Doanh thu quý 3 “tăng 24%” chỉ là ảo ảnh: lõi thật chỉ 4%!**
```

[F23] Giới hạn trung thực: ba tình huống chỉ có lỗi nhẹ (độn ý, nhồi câu, thêm tính năng). Ở tình huống 1 model tự ghi chú ý nào là suy ra (cả 3 lần); ở tình huống 3 các lần chạy không cảnh báo về chi tiết thêm vào (lần 3 còn viết "không thêm thông số nào mới", đúng với số liệu nhưng không nói về "dễ vệ sinh", "ít bám mùi"). Bài không khẳng định "AI luôn làm vậy"; bài chỉ khẳng định: với prompt gốc, hành vi này lặp lại 3/3 lần ở Sonnet 5.5 trong ngày chạy 2026-12-13, và prompt đã sửa chạy 1 lần cho kết quả tốt hơn (không đủ để nói về tỷ lệ).
