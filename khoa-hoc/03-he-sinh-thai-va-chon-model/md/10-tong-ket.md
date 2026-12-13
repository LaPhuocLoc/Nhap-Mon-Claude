# Tổng kết khóa 3: năm nguyên tắc và bước sang Claude Code

Mình và bạn đã đi hết chín bài của khóa 3 "Hệ sinh thái Claude và chọn model". Trước khi khép lại khóa học này, mình sẽ cùng bạn gom lại những điểm cốt lõi nhất để bạn dùng được ngay và chuẩn bị bước sang khóa tiếp theo.

## Học xong bài này bạn làm được gì

- Nhắc lại năm nguyên tắc xuyên suốt khóa và gắn mỗi nguyên tắc với đúng bài đã học từ bài 01 đến bài 09.
- Tự điền được một "bảng nhớ nhanh" cho riêng bạn gồm ba việc lặp lại hằng ngày, điểm bắt đầu, cách chọn model và cách kiểm tra kết quả.
- Biết trước khóa 4 "Claude Code nhập môn" (sắp ra mắt) cần gì từ bạn, đặc biệt là việc chuẩn bị một gói trả phí từ Pro trở lên.

![Năm nguyên tắc xuyên suốt khóa 3, mỗi nguyên tắc gắn với các bài đã học: chọn điểm bắt đầu, thêm lớp tính năng khi cần, chọn model và effort, coi ngữ cảnh là ngân sách, và luôn kiểm tra kết quả.](diagrams/nam-nguyen-tac.svg)

## Năm nguyên tắc

- **Một: chọn điểm bắt đầu trước khi viết prompt (bài 03, bài 04, bài 09).** Việc làm một lần thì mở Chat. Việc lặp lại với ngữ cảnh ổn định (có kho kiến thức và hướng dẫn riêng) thì đưa vào Project. Sản phẩm cần gửi cho người khác xem hoặc dùng lại thì tạo Artifact. Câu hỏi cần thông tin mới từ nhiều nguồn thì dùng Research — tính năng dành cho gói trả phí; ở giao diện cũ cần bật web search, còn ở trải nghiệm mới không có công tắc đó và bạn mở Research bằng `/deep-research` hoặc nút `+` (theo tài liệu tra ngày 13/12/2026).
- **Hai: thêm lớp tính năng chỉ khi việc thật sự cần (bài 05, bài 06, bài 09).** Dùng code execution khi cần tính toán trên file hoặc xuất file Excel, Word, PowerPoint, PDF (có ở cả gói Free, tối đa 30 MB mỗi file theo tài liệu tra ngày 13/12/2026); dùng Skill cho quy trình lặp lại theo khuôn; dùng Memory cho những thông tin chung về bạn. Ở ví dụ chạy thật của bài 06 với file chi tiêu 40 dòng, model vẫn cộng đúng ngay cả khi không bật tool — điều đó gợi ý rằng giá trị của code execution nằm ở việc xử lý file thật, dữ liệu lớn và kiểm tra lại được, chứ không phải để "cứu" phép cộng. Bài 09 cũng đã nhắc bạn tránh "dùng quá tay".
- **Ba: model và mức effort là sự đánh đổi giữa năng lực, tốc độ và hạn mức (bài 07).** Theo tài liệu tra ngày 13/12/2026, bốn model hiện hành gồm Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5. Bạn cứ bắt đầu theo gói và mặc định sẵn có: dùng Opus 5.5 nếu gói có hỗ trợ và đang là mặc định; dùng Sonnet 5.5 nếu mặc định là Sonnet hoặc bạn đang dùng gói Free; chọn Haiku 5.5 cho việc đơn giản, khối lượng lớn; và chuyển sang Fable 5.2 khi Opus ở mức effort cao vẫn chưa đạt. Hãy chỉnh effort trước rồi mới đổi model, mỗi lần chỉ đổi một thiết lập và thử trực tiếp trên công việc của chính bạn.
- **Bốn: ngữ cảnh là một ngân sách có hạn (bài 08, khóa 1 bài 06).** Trên claude.ai gói trả phí, cả bốn model hiện hành đều có context window (lượng nội dung Claude xem được cùng lúc trong một cuộc trò chuyện) là 1 triệu token; ở gói trả phí có code execution, Claude tự tóm tắt phần cũ khi cuộc trò chuyện gần chạm giới hạn, nhưng chat dài kích hoạt cơ chế này sẽ tốn nhiều hạn mức hơn (theo tài liệu tra ngày 13/12/2026). Vì vậy, hãy giữ nguyên tắc mỗi việc một chat, đặt thông tin đúng chỗ (dán vào chat, Project knowledge, Project instructions ngắn, Memory hoặc Skill), và mở chat mới kèm bản bàn giao (như đã học ở khóa 1 bài 06) khi cần.
- **Năm: kết quả khác nhau giữa các lần chạy, nên kiểm tra là một phần của quy trình (bài 02, bài 06, bài 07).** Dù bạn đã cài sẵn Project, Skill hay Memory, kết quả cũng không được bảo đảm giống hệt nhau ở mỗi lần chạy. Trong các ví dụ chạy thật của chính khóa này: ở bài 02, cùng một cấu hình chạy 3 lần cho ra 3 bản chữ khác nhau; ở bài 06, dù tính đúng, Claude vẫn nhắc quyết định bỏ dòng trùng thuộc về người dùng; còn ở bài 07, Haiku 5.5 xếp sai một email mơ hồ ở 1 trong 3 lần thử.

> [!TIP]
> **Bằng chứng từ chính khóa này, và lời cảnh báo kèm theo**
>
> Ở bài 06, Sonnet và Haiku không có tool vẫn cộng đúng file chi tiêu 40 dòng, và Claude còn nhắc rằng quyết định bỏ hai dòng trùng là của bạn. Ở bài 07, trong ba lần thử, Haiku xếp sai một email mơ hồ ở lần đầu rồi đúng ở hai lần sau. Ở bài 02, cùng một cấu hình chạy ba lần cho ba bản chữ khác nhau. Đó chỉ là vài lần chạy, không phải thống kê và không phải quy luật. Điều bài giữ lại là một lý do thực tế: trong các lần chạy này, kết quả đúng khung nhưng chi tiết vẫn có lần khác, nên mình giữ bước kiểm tra trong quy trình của bạn.

## Bảng nhớ nhanh của bạn

Thay vì phải nhớ hết mọi quy tắc trong đầu, bạn chỉ cần gói gọn lại thành một bảng một trang cho riêng mình. Bạn chọn ra ba việc lặp lại nhiều nhất của bản thân, rồi điền các mục sau cho mỗi việc: tên việc, điểm bắt đầu (Chat, Project, Artifact hay Research), lớp tính năng cần thêm (code execution, Skill hay không thêm gì), model cùng mức effort dự kiến dùng, cách bạn tự kiểm tra lại đầu ra, và khi nào bạn mở chat mới.

Bạn hãy lưu bảng này thành một ghi chú riêng để tiện mở xem trước khi bắt tay vào việc. Tên model và quyền lợi các gói thay đổi khá nhanh, nên mỗi khi gói bạn đang dùng hoặc danh sách model có cập nhật, bạn nhớ mở bảng ra chỉnh lại cho khớp nhé.

Mở một ghi chú mới và chép mẫu bên dưới. Điền cho ba việc lặp lại trong công việc thật của bạn. Nếu việc nào bạn chưa chắc, hãy chọn phương án ít tốn công hơn (Chat) và ghi chú "thử một tuần rồi xem lại".

```
Việc 1: ...
- Điểm bắt đầu: Chat / Project / Artifact / Research
- Thêm gì: code execution / Skill / không
- Model và effort: ... (gói Free: Sonnet 5.5 hoặc Haiku 5.5)
- Cách kiểm trước khi dùng: ...
- Khi nào mở chat mới: ...

Việc 2: ...
Việc 3: ...

Ngày xem lại bảng này: ...
```

Nhắc nhanh để điền: gói Free không có Research, Opus và Fable; gói Free có tối đa 5 Project; code execution và tạo file có ở mọi gói; Skill dựng sẵn dùng được ở mọi gói (theo Help Center, gói Free cũng tải skill riêng lên được; tài liệu cho nhà phát triển ghi từ Pro trở lên, nếu không thấy mục này hãy kiểm tra lại gói); Research và Claude Code cần gói trả phí. Thông tin theo tài liệu tra ngày 13/12/2026, hãy kiểm tra lại menu và trang giá khi dùng.

## Khóa 4: Claude Code nhập môn (sắp ra mắt)

Nếu ở khóa 3 bạn làm việc chủ yếu trên giao diện web, thì sang khóa 4 "Claude Code nhập môn" (sắp ra mắt), bạn sẽ làm quen với Claude Code — công cụ làm việc trực tiếp với file và code ngay trên máy của bạn (đã được nhắc qua ở bài 01). Khóa 4 dạy từ đầu nên bạn không cần biết lập trình trước.

Trong môi trường của khóa 3 này, bạn dùng gói Free vẫn học trọn vẹn được đến hết khóa. Tuy nhiên, để bước sang khóa 4, điều kiện duy nhất bạn cần chuẩn bị từ bây giờ là một gói trả phí từ Pro trở lên. Theo bài hỗ trợ của Claude tra ngày 13/12/2026, Claude Code dùng được với các gói cá nhân Pro, Max và Ultra (gói Team và Enterprise có hướng dẫn riêng), còn theo trang giá của Claude tra cùng ngày 13/12/2026 thì gói Free không có Claude Code. Vì giá gói thay đổi thường xuyên nên bài không nêu con số cụ thể; bạn xem trực tiếp trên trang giá của Claude, còn cách cài đặt Claude Code và các bước thiết lập khác sẽ được hướng dẫn ở khóa 4.

Một tin vui là Claude.ai, Claude Code và Claude Desktop dùng chung một hạn mức sử dụng (theo tài liệu tra ngày 13/12/2026). Nhờ vậy, những kinh nghiệm về hạn mức bạn đã học ở bài 07 và bài 08 có thể mang sang khóa 4 dùng tiếp. Sản phẩm thực hành xuyên suốt của bạn từ khóa 4 đến khóa 8 (sắp ra mắt) là web app `pocket-ledger` — ứng dụng quản lý chi tiêu cá nhân bằng VND, nối tiếp bản mô tả (brief) bạn đã viết từ khóa 2.

> [!NOTE]
> **Chuẩn bị cho khóa 4 (sắp ra mắt)**
>
> Khóa 4 "Claude Code nhập môn" cần một gói trả phí từ Pro trở lên (theo trang giá của Claude tra ngày 13/12/2026, gói Free không có Claude Code). Bạn không cần biết lập trình trước khi học. Khóa 4 sẽ hướng dẫn cài đặt và những thứ cần chuẩn bị. Sản phẩm bạn sẽ dựng là `pocket-ledger`, một web app quản lý chi tiêu cá nhân bằng đồng Việt Nam, và sẽ mở rộng ở các khóa sau. Khóa 4 chưa phát hành, nên bạn chưa thể đăng ký học; hãy xem lại lộ trình khi khóa ra mắt.

Sau khóa 4, các khóa tiếp theo gồm:
- Khóa 5: Claude Code thực chiến (sắp ra mắt)
- Khóa 6: MCP (sắp ra mắt)
- Khóa 7: Agent Skills (sắp ra mắt)
- Khóa 8: Xây ứng dụng với Claude API (sắp ra mắt)
- Khóa 9: Triển khai Claude trong doanh nghiệp (sắp ra mắt)

## Kiểm tra nhanh

Trước khi khép lại khóa 3, bạn làm nhanh phần kiểm tra dưới đây để chắc mình đã nắm vững năm nguyên tắc cốt lõi nhé.

1. Mỗi tuần bạn soạn cùng một loại báo cáo theo một khuôn, dùng bảng số liệu mới. Theo nguyên tắc 1 và 2, cách làm hợp lý nhất?
   - Project giữ khuôn và quy tắc; thêm code execution cho phần tính toán và xuất file; thêm Skill nếu muốn file đúng khuôn mỗi lần.
   - Mỗi tuần mở chat mới và dán lại toàn bộ khuôn.
   - Dùng Research, vì việc nào lặp lại cũng cần Research.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Project giữ khuôn và quy tắc; thêm code execution cho phần tính toán và xuất file; thêm Skill nếu muốn file đúng khuôn mỗi lần.

   - Project giữ khuôn và quy tắc; thêm code execution cho phần tính toán và xuất file; thêm Skill nếu muốn file đúng khuôn mỗi lần.
     - **Đúng.** Việc lặp lại cần Project, có tính toán và file cần code execution, Skill là bước nâng cấp.
   - Mỗi tuần mở chat mới và dán lại toàn bộ khuôn.
     - **Sai.** Làm được nhưng tốn công và dễ lệch; đó là dấu hiệu để chuyển sang Project.
   - Dùng Research, vì việc nào lặp lại cũng cần Research.
     - **Sai.** Research dành cho thông tin mới từ nhiều nguồn, không phải việc xử lý số liệu của bạn.

   </details>

2. Nguyên tắc 3: bạn dùng gói Pro, menu có Opus 5.5 là mặc định, và Claude hay bỏ sót chỉ dẫn ở một việc dài. Bước đầu tiên hợp lý?
   - Tăng effort ở model hiện tại, kiểm tra lại, rồi mới cân nhắc Fable 5.2 nếu vẫn chưa đạt.
   - Đổi ngay sang Haiku 5.5 cho nhanh.
   - Mở chat mới và dán lại toàn bộ, không đổi gì khác.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Tăng effort ở model hiện tại, kiểm tra lại, rồi mới cân nhắc Fable 5.2 nếu vẫn chưa đạt.

   - Tăng effort ở model hiện tại, kiểm tra lại, rồi mới cân nhắc Fable 5.2 nếu vẫn chưa đạt.
     - **Đúng.** Chỉnh effort trước, model sau, và mỗi lần chỉ đổi một thiết lập.
   - Đổi ngay sang Haiku 5.5 cho nhanh.
     - **Sai.** Hạ model không giải quyết việc bỏ sót chỉ dẫn.
   - Mở chat mới và dán lại toàn bộ, không đổi gì khác.
     - **Sai.** Mở chat mới hợp khi chat đã quá dài hoặc chuyển sang việc khác (bài 08); còn bỏ sót chỉ dẫn ở một việc dài trước hết gợi ý tăng effort.

   </details>

3. Nguyên tắc 5. Cách nào phản ánh đúng nhất việc dùng Claude cho việc có hậu quả?
   - Cấu hình tốt (Project, Skill, Memory) có thể đưa kết quả về đúng khung hơn, nhưng vẫn kiểm tra trước khi dùng vì mỗi lần chạy có thể khác.
   - Khi đã có Project và Skill thì không cần kiểm tra nữa.
   - Chạy ba lần thấy đúng nghĩa là model luôn đúng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Cấu hình tốt (Project, Skill, Memory) có thể đưa kết quả về đúng khung hơn, nhưng vẫn kiểm tra trước khi dùng vì mỗi lần chạy có thể khác.

   - Cấu hình tốt (Project, Skill, Memory) có thể đưa kết quả về đúng khung hơn, nhưng vẫn kiểm tra trước khi dùng vì mỗi lần chạy có thể khác.
     - **Đúng.** Các ví dụ chạy thật của khóa chỉ là vài lần chạy, không phải quy luật, nhưng đủ để nhắc rằng đúng khung chưa có nghĩa là giống hệt hay đã đúng chi tiết.
   - Khi đã có Project và Skill thì không cần kiểm tra nữa.
     - **Sai.** Trong các lần chạy của khóa này, cấu hình sẵn vẫn không làm mọi chi tiết giống nhau hay đúng, nên kiểm tra vẫn cần.
   - Chạy ba lần thấy đúng nghĩa là model luôn đúng.
     - **Sai.** Ba lần chạy không phải thống kê.

   </details>

4. Bạn dùng gói Free và muốn học tiếp khóa 4 (sắp ra mắt). Điều gì cần chuẩn bị?
   - Một gói trả phí từ Pro trở lên, vì gói Free không có Claude Code theo trang giá tra ngày 13/12/2026.
   - Không cần gì, Free có Claude Code.
   - Phải biết lập trình thành thạo.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Một gói trả phí từ Pro trở lên, vì gói Free không có Claude Code theo trang giá tra ngày 13/12/2026.

   - Một gói trả phí từ Pro trở lên, vì gói Free không có Claude Code theo trang giá tra ngày 13/12/2026.
     - **Đúng.** Khóa 1 đến 3 học được bằng Free, nhưng khóa 4 trở đi cần Pro trở lên.
   - Không cần gì, Free có Claude Code.
     - **Sai.** Trang giá ghi Free không có Claude Code.
   - Phải biết lập trình thành thạo.
     - **Sai.** Khóa 4 dạy từ đầu và không đòi biết lập trình trước.

   </details>
