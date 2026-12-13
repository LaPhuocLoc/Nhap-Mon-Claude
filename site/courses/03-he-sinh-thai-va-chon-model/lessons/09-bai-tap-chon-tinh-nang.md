---
title: "Bài tập: chọn đúng tính năng và model cho từng việc"
minutes: 35
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì

Sau bài thực hành này, bạn sẽ có thể:

- Nhìn một việc văn phòng bất kỳ và gọi tên ngay điểm bắt đầu phù hợp (Chat, Project, Artifact hay Research), xác định xem có cần thêm code execution hay Skill không, và chọn model tương ứng.
- Biết phương án thay thế khi gói bạn dùng thiếu tính năng, nhất là với gói Free (không có Research, Opus 5.5 và Fable 5.2).
- Giải thích rõ ràng vì sao việc này cần lập Project còn việc kia chỉ cần mở một đoạn Chat là xong.
- Áp dụng nguyên tắc chống "dùng quá tay": chỉ thêm lớp tính năng khi công việc thực sự cần, thay vì cái gì cũng bật hết.

## Cách làm bài

Đây là bài tập tổng hợp nên phần lớn thời gian bạn sẽ thao tác trực tiếp với tám tình huống bên dưới. Để luyện phản xạ chọn tính năng cho chắc, mình gợi ý bạn đừng bấm chọn vội theo cảm giác, mà hãy viết nhanh ra nháp ba thứ cho mỗi việc trước khi mở đáp án:

1. **Điểm bắt đầu:** Chat thường, Project, Artifact hay Research?
2. **Lớp hỗ trợ thêm (nếu có):** có cần code execution để đọc/tính toán và xuất file không, hay có cần đóng gói thành Skill không?
3. **Model và phương án Free:** dùng model nào cho vừa sức việc, và nếu đang ở gói Free thì thay bằng cách nào?

Sau khi tự chốt, bạn hãy mở cả ba phương án trong từng tình huống để đọc lý do vì sao cách đó hợp lý hoặc bị thừa/thiếu. Đáp án trong bài chỉ là gợi ý chứ không phải luật cứng: nhiều việc có hơn một cách làm ổn, điều quan trọng nhất là bạn giải thích được lý do đằng sau lựa chọn của mình.

Trước khi bắt đầu, mình nhắc nhanh vài mốc từ các bài trước để bạn đỡ phải lật lại:

- **Bốn điểm bắt đầu:** Chat, Projects, Artifacts nằm ở bài 03; Research ở bài 04; cách dùng Projects và Memory ở bài 08.
- **Lớp hỗ trợ:** code execution và Skill nằm ở bài 06.
- **Quy tắc chọn model (bài 07):** ưu tiên bắt đầu với Opus 5.5 nếu gói của bạn có và đặt làm mặc định, hoặc Sonnet 5.5 nếu mặc định của bạn là Sonnet hay bạn đang dùng gói Free. Chọn Haiku 5.5 cho các việc đơn giản, lặp lại với khối lượng lớn. Nếu dùng Opus ở mức effort cao mà kết quả vẫn chưa đạt thì mới cân nhắc Fable 5.2 (trên gói Pro cần dùng qua usage credits) — và luôn nhớ chỉnh effort trước khi đổi model.

::: callout tip Cách làm bài này
Với mỗi việc, đừng bấm xem đáp án ngay. Viết ra giấy ba thứ: (1) điểm bắt đầu: Chat, Project, Artifact hay Research; (2) có thêm code execution hoặc Skill không; (3) model nào, và nếu bạn dùng gói Free thì thay bằng gì. Sau đó mới mở từng phương án để đọc lời giải thích. Các đáp án là gợi ý của khóa học, dựa trên tài liệu chính thức tra ngày 13/12/2026; trong đời thực nhiều việc có hơn một cách làm hợp lý, nên điều quan trọng là bạn nêu được lý do. Gói Free không có Research, Opus và Fable; mỗi việc đều có ghi phương án thay thế.
:::

## Tám việc để chọn

Bên dưới là tám tình huống văn phòng quen thuộc mà bạn có thể gặp ở các vai trò như điều phối viên dự án hay chuyên viên tài chính:

1. Tìm hiểu xem đối thủ vừa ra mắt sản phẩm gì trong 90 ngày qua.
2. Viết biên bản họp tuần theo cùng một mẫu cố định.
3. Phân tích một tài liệu dài giả định 15 trang cần đọc sâu và tổng hợp ý.
4. Xử lý một file khảo sát giả định 800 phiếu để rút ra số liệu tổng hợp.
5. Đối chiếu chênh lệch ngân sách dựa trên file số liệu và quy chuẩn riêng.
6. Soạn một email đơn lẻ gửi cho nhà cung cấp.
7. Làm một bảng theo dõi chi tiêu để đưa cho cả nhóm cùng xem và sử dụng.
8. Phân loại lượng email đến lặp lại mỗi tuần (giả định 300 email một tuần).

Lưu ý nhỏ: những con số như 15 trang, 800 phiếu hay 300 email chỉ là kích thước giả định để bạn hình dung quy mô công việc mà cân nhắc tính năng, chứ bài học không có file mẫu đính kèm sẵn. Trong mỗi việc bên dưới đều có ba phương án kèm giải thích và một hướng đi thay thế cho gói Free. Bạn thử làm hết cả tám việc rồi hãy kéo xuống đối chiếu với bảng đáp án nhé.

::: widget steer-scenarios
Tám việc văn phòng: với mỗi việc, bạn chọn điểm bắt đầu (Chat, Project, Artifact, Research, Skill) và model, rồi xem lời giải thích cho từng phương án.
{"scenarios": [{"title": "Việc 1: đối thủ ra sản phẩm gì trong 90 ngày qua", "steps": [{"label": "Việc cần làm", "prompt": "Giám đốc marketing cần biết đối thủ nào đã ra mắt sản phẩm mới trong 90 ngày qua, kèm một bản tóm tắt cho buổi họp lập kế hoạch tuần sau."}, {"label": "Phương án A: Chat thường, không tìm kiếm web, Sonnet 5.5", "note": "Chưa đạt. Theo tài liệu tra ngày 13/12/2026, mốc kiến thức đáng tin của cả bốn model là tháng 6/2026, còn 90 ngày qua bắt đầu từ khoảng giữa tháng 9/2026. Tin cần tìm nằm sau mốc đó, nên Claude không thể biết nếu không tra cứu."}, {"label": "Phương án B: Research", "note": "Phù hợp. Research chạy nhiều lượt tìm kiếm nối tiếp và chọn hướng tìm tiếp theo dựa trên điều tìm thấy, hợp với câu hỏi cần thông tin mới từ nhiều nguồn. Research có trên gói trả phí (Pro trở lên). Ở giao diện cũ, bạn cần bật web search; ở trải nghiệm mới không có công tắc đó, Claude tự tìm khi thấy hữu ích và bạn mở Research bằng /deep-research hoặc dấu \"+\". Theo Help Center, Research chạy bằng Opus 5.5 (dự phòng Opus 4.8) bất kể model bạn chọn cho chat; nếu quản trị viên Team hoặc Enterprise tắt cả hai model đó thì Research không chạy. Research cũng có thể dùng hạn mức nhanh hơn chat thường."}, {"label": "Phương án C: Project có sẵn tài liệu cũ, Haiku 5.5", "note": "Chưa đạt. Project giữ tài liệu bạn đưa vào; nó không tự tìm tin mới. Haiku hợp việc khối lượng lớn, không phải việc cần tra cứu nhiều nguồn."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: B. Nếu bạn dùng gói Free: Free không có Research. Hãy dùng chat thường, bật tìm kiếm web nếu giao diện của bạn có công tắc này (giao diện mới không có công tắc, Claude tự tìm khi cần), dùng Sonnet 5.5, yêu cầu Claude ghi nguồn cho từng sản phẩm, và tự mở vài nguồn để kiểm tra trước khi đưa vào buổi họp. Kết quả của bạn có thể khác mình."}]}, {"title": "Việc 2: biên bản họp tuần theo một mẫu cố định", "steps": [{"label": "Việc cần làm", "prompt": "Một điều phối viên dự án soạn biên bản họp mỗi tuần theo cùng một mẫu, trong sáu tháng. Mỗi tuần cô ấy có ghi chú thô của buổi họp."}, {"label": "Phương án A: mở chat mới mỗi tuần, dán lại mẫu, Sonnet 5.5", "note": "Dùng được nhưng tốn công: mỗi tuần phải dán lại mẫu và quy tắc, và dễ dán thiếu hoặc khác đi giữa các tuần."}, {"label": "Phương án B: Project (mẫu và quy ước trong instructions hoặc knowledge), Sonnet 5.5", "note": "Phù hợp. Việc lặp lại, ngữ cảnh ổn định, đầu ra có khuôn: đặt mẫu một lần trong Project, mỗi tuần chỉ cần dán ghi chú. Hướng dẫn Project nên giữ ngắn. Sonnet 5.5 đủ cho việc có khuôn rõ."}, {"label": "Phương án C: Research, Fable 5.2", "note": "Không phù hợp. Việc này không cần tra cứu bên ngoài, và Fable là model dành cho việc hóc búa, tốn hạn mức nhất."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: B. Nâng cấp tùy chọn: nếu muốn mỗi tuần ra luôn file Word đúng khuôn, có thể thêm một Skill (bài 06). Skill là bước nâng cấp chứ không bắt buộc."}]}, {"title": "Việc 3: bản phân tích 15 trang cho hội đồng quản trị", "steps": [{"label": "Việc cần làm", "prompt": "Một chuyên gia tư vấn soạn bản phân tích 15 trang trình hội đồng quản trị, dựa trên bốn báo cáo có sẵn, trong đó có những tín hiệu còn mơ hồ cần diễn giải."}, {"label": "Phương án A: Chat thường, dán cả bốn báo cáo, Haiku 5.5", "note": "Không phù hợp. Việc cần diễn giải tín hiệu mơ hồ và có tầm ảnh hưởng lớn, Haiku là model dành cho việc khối lượng lớn, đầu ra rõ ràng."}, {"label": "Phương án B: Project (bốn báo cáo trong kho kiến thức), Opus 5.5 ở effort mặc định, xuất bản thảo thành file Word", "note": "Phù hợp. Bốn báo cáo được dùng qua nhiều lượt làm việc, nên để trong Project; việc dài và mơ hồ là chỗ hướng dẫn hiện hành khuyên bắt đầu từ Opus. Chỉ nâng lên Fable 5.2 nếu Opus ở effort cao vẫn chưa đạt, và nhớ Fable trên gói Pro chạy bằng usage credits."}, {"label": "Phương án C: Artifact, Sonnet 5.5", "note": "Một phần đúng nhưng thiếu: Artifact giúp có bản thảo xem và sửa ở cạnh chat, nhưng chưa trả lời câu hỏi bốn báo cáo nằm ở đâu và model đã chọn có đủ không."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: B. Nếu bạn dùng gói Free (không có Opus): dùng Project với Sonnet 5.5, tăng effort nếu cần, và chia việc thành các phần nhỏ (tóm tắt từng báo cáo, rồi tổng hợp, rồi viết từng mục) thay vì nhờ viết cả 15 trang trong một lượt."}]}, {"title": "Việc 4: 800 phiếu khảo sát, tính tỷ lệ theo phòng ban", "steps": [{"label": "Việc cần làm", "prompt": "Một chuyên viên nhân sự có file CSV 800 phiếu khảo sát, cần tính tỷ lệ phản hồi theo từng phòng ban và gắn cờ phòng ban nào có tỷ lệ hoàn thành dưới 60%."}, {"label": "Phương án A: Chat, tải file CSV lên, code execution đang bật, Sonnet 5.5; sau đó tự kiểm một phòng ban", "note": "Phù hợp. Đây là phân tích dữ liệu trên file: code execution cho phép Claude chạy tính toán trên file tải lên và trả bảng hoặc file Excel. File tối đa 30 MB. Bài 06 cho thấy model hiện hành hiếm khi sai phép cộng ở cỡ nhỏ, nhưng bạn vẫn kiểm tay ít nhất một phòng ban."}, {"label": "Phương án B: Research", "note": "Không phù hợp. Số liệu nằm trong file của bạn, không cần tìm trên web."}, {"label": "Phương án C: dán 800 dòng thẳng vào ô nhập, không bật tính năng nào", "note": "Làm được nhưng không tối ưu: dán dài làm đầy ngữ cảnh chat, và bạn mất cơ hội nhận file kết quả cùng đoạn code đã chạy để kiểm lại."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: A. Việc có đầu ra rõ ràng nên chưa cần model lớn: hãy bắt đầu với Sonnet 5.5, và hạ xuống Haiku 5.5 nếu kết quả kiểm tra tay vẫn đúng. Gói Free cũng có code execution."}]}, {"title": "Việc 5: báo cáo chênh lệch ngân sách hằng tháng", "steps": [{"label": "Việc cần làm", "prompt": "Một chuyên viên tài chính mỗi tháng tải số thực tế lên, đối chiếu với ngân sách, gắn cờ khoản chênh trên 10% và trình bày theo mẫu cố định, xuất thành file."}, {"label": "Phương án A: chat mới mỗi tháng, dán mẫu và quy tắc 10%, Sonnet 5.5", "note": "Làm được nhưng lặp công: mẫu và quy tắc gắn cờ phải dán lại mỗi tháng và có thể lệch giữa các tháng."}, {"label": "Phương án B: Project (mẫu và quy tắc gắn cờ 10%), code execution để tính và xuất file, thêm Skill nếu muốn file đúng khuôn, Sonnet 5.5", "note": "Phù hợp. Việc lặp lại định kỳ (Project giữ mẫu và quy tắc), có tính toán trên số liệu (code execution), đầu ra là file cố định khuôn (Skill là tùy chọn). Đầu ra rõ ràng nên Sonnet 5.5 là điểm bắt đầu hợp lý."}, {"label": "Phương án C: Artifact tương tác, Fable 5.2", "note": "Quá tay. Bạn không cần một công cụ tương tác, và Fable dành cho việc hóc búa, không cho việc có khuôn cố định."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: B. Khác với Việc 2: Việc 2 chỉ là chữ theo mẫu, còn Việc 5 có tính toán và file kết quả, nên thêm code execution. Dù vậy, tháng nào cũng nên kiểm tay vài dòng chênh lệch lớn nhất trước khi gửi đi."}]}, {"title": "Việc 6: một email phản hồi nhà cung cấp", "steps": [{"label": "Việc cần làm", "prompt": "Một trưởng phòng thu mua cần viết nhanh một email trả lời nhà cung cấp về điều khoản thanh toán. Cô ấy đã có email gốc và đoạn chính sách liên quan."}, {"label": "Phương án A: Project riêng, thêm Skill, Opus 5.5", "note": "Quá nặng cho một email đơn lẻ. Dựng Project và Skill chỉ đáng khi bạn lặp lại việc này nhiều lần."}, {"label": "Phương án B: Chat thường, dán email gốc và đoạn chính sách, Sonnet 5.5 (Haiku 5.5 cũng được)", "note": "Phù hợp. Việc một lần, đầu vào ngắn, đầu ra là vài đoạn chữ bạn sẽ chép sang hộp thư. Không cần Project hay Artifact."}, {"label": "Phương án C: Chat thường kèm Artifact, Sonnet 5.5", "note": "Thừa. Artifact hợp với thứ bạn sẽ đem cho người khác xem hoặc dùng lại như tài liệu, bảng, công cụ nhỏ; một email chép sang hộp thư thì không cần."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: B. Quy tắc nhớ: Artifact dành cho thứ bạn đưa người khác xem hoặc dùng lại; việc một lần chỉ cần chat. Dù vậy hãy đọc lại email trước khi gửi, nhất là các điều khoản thanh toán."}]}, {"title": "Việc 7: bảng theo dõi chi tiêu để cả nhóm mở xem", "steps": [{"label": "Việc cần làm", "prompt": "Một trưởng nhóm muốn có một trang nhỏ hiển thị chi tiêu theo hạng mục từ một file CSV, có biểu đồ và bộ lọc, để cả nhóm mở xem."}, {"label": "Phương án A: Chat thường, nhờ Claude mô tả bằng chữ", "note": "Chưa đạt. Bạn cần một thứ nhìn và bấm được, không phải đoạn mô tả."}, {"label": "Phương án B: Artifact (công cụ tương tác nhỏ), tải CSV lên, Sonnet 5.5", "note": "Phù hợp. Help Center mô tả artifact là thứ Claude làm ra để bạn đưa cho người khác xem, và gồm cả dashboard hay công cụ nhỏ tương tác. Cần bật quyền 'Create and edit files' trong cài đặt. Artifact mặc định riêng tư cho bạn; việc chia sẻ cho nhóm theo cài đặt chia sẻ, hãy xem trực tiếp trong giao diện."}, {"label": "Phương án C: Research", "note": "Không phù hợp. Dữ liệu nằm trong file của bạn."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: B. Nếu trang cần chức năng phức tạp (đăng nhập, lưu dữ liệu), đó là việc của khóa sau; ở khóa này bạn chỉ cần biết Artifact là điểm bắt đầu cho thứ cần nhìn và dùng được ngay."}]}, {"title": "Việc 8: phân loại 300 email khách hàng mỗi tuần", "steps": [{"label": "Việc cần làm", "prompt": "Một nhân viên chăm sóc khách hàng mỗi tuần phân loại khoảng 300 email vào ba nhóm cố định (Hóa đơn, Khiếu nại, Hỏi thông tin), theo định nghĩa của phòng."}, {"label": "Phương án A: Project (định nghĩa ba nhóm trong instructions), Haiku 5.5 hoặc Sonnet 5.5, kiểm tra một mẫu kết quả mỗi tuần", "note": "Phù hợp. Việc lặp lại, đầu ra rõ ràng, khối lượng lớn: đúng loại việc tài liệu mô tả cho Haiku 5.5, còn Sonnet 5.5 là lựa chọn chắc tay hơn. Kiểm tra một mẫu vì ở ví dụ chạy thật của bài 07, Haiku xếp sai một email mơ hồ ở một trong ba lần thử."}, {"label": "Phương án B: Fable 5.2 ở effort Max", "note": "Quá tay. Tốn hạn mức nhiều nhất cho việc có khuôn rõ ràng."}, {"label": "Phương án C: Research", "note": "Không phù hợp. Dữ liệu là email của bạn, không cần tìm trên web."}, {"label": "Đáp án gợi ý", "note": "Đáp án gợi ý: A. Nếu mẫu kiểm tra có nhiều lỗi: tăng effort trước, rồi mới đổi sang model lớn hơn. Đừng dán 300 email một lượt nếu chat đã dài; mở chat mới hoặc chia thành từng nhóm vài chục email."}]}]}
:::

## Bảng đáp án tóm tắt và cách đọc

Sau khi làm xong, bạn hãy dùng bảng dưới đây để đối chiếu lại toàn bộ lựa chọn của mình cho tám việc.

| Việc | Điểm bắt đầu | Thêm | Model gợi ý | Nếu dùng gói Free |
| --- | --- | --- | --- | --- |
| 1. Đối thủ ra sản phẩm trong 90 ngày | Research | Tìm kiếm web | Research tự dùng Opus 5.5; model chat không đổi điều này | Chat thường, bật tìm kiếm web nếu có, tự kiểm nguồn |
| 2. Biên bản họp tuần theo mẫu | Project | Skill (tùy chọn) | Sonnet 5.5 | Giống nhau (Project dùng được ở Free, tối đa 5) |
| 3. Phân tích 15 trang cho hội đồng quản trị | Project | Tạo file Word | Opus 5.5 (Fable 5.2 nếu Opus chưa đạt) | Sonnet 5.5, effort cao hơn, chia việc nhỏ |
| 4. 800 phiếu khảo sát | Chat | Code execution | Sonnet 5.5 (Haiku 5.5 nếu kiểm tay vẫn đúng) | Giống nhau |
| 5. Chênh lệch ngân sách hằng tháng | Project | Code execution, Skill (tùy chọn) | Sonnet 5.5 | Giống nhau |
| 6. Email phản hồi nhà cung cấp | Chat | Không | Sonnet 5.5 (hoặc Haiku 5.5) | Giống nhau |
| 7. Bảng theo dõi chi tiêu cho cả nhóm | Artifact | Tải CSV lên | Sonnet 5.5 | Giống nhau (Artifact có ở Free) |
| 8. Phân loại 300 email mỗi tuần | Project | Không | Haiku 5.5 hoặc Sonnet 5.5, kiểm tra một mẫu | Giống nhau |

Khi rà lại bảng, bạn để ý thêm hai nhóm điểm dễ vấp: một là các chi tiết kỹ thuật theo từng gói, hai là ba cặp tình huống rất dễ chọn nhầm với nhau.

### Những lưu ý thực tế theo từng gói và từng việc

- **Việc 1 (thông tin 90 ngày qua):** Mốc kiến thức đáng tin cậy của cả Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 đều dừng ở tháng 6/2026. Tại thời điểm tra cứu của bài học (13/12/2026), khoảng "90 ngày qua" bắt đầu từ khoảng 14/9/2026 — tức hoàn toàn nằm sau mốc kiến thức đó. Vì thế Claude không thể tự nhớ mà bắt buộc phải tìm trên web. Nếu dùng gói trả phí (Pro, Max, Ultra, Team, Enterprise), **Research** sẽ điều tra sâu qua nhiều lượt tìm kiếm nối tiếp (ở giao diện cũ bạn bật web search rồi bấm dấu `+` ở góc dưới bên trái ô chat để chọn Research; ở trải nghiệm mới không còn công tắc web search, bạn mở Research bằng `/deep-research` hoặc dấu `+`). Lưu ý là Research tự chạy bằng Opus 5.5 (và dự phòng Opus 4.8) bất kể bạn đang chọn model nào cho chat, đồng thời dùng hạn mức nhanh hơn vì truy xuất nhiều nguồn; nếu quản trị viên Team hoặc Enterprise tắt cả hai model này thì Research sẽ không chạy. Với gói **Free**, bạn không có Research nhưng vẫn có **web search** cùng Sonnet 5.5, nên có thể tự hỏi nối tiếp vài lượt để gom thông tin.
- **Việc 3 (tài liệu 15 trang):** Nếu Opus 5.5 ở effort cao vẫn chưa ra phân tích như ý, bạn mới chuyển sang Fable 5.2 (trên gói Pro dùng bằng usage credits). Nếu dùng **Free**, bạn tạo **Project** (gói Free được tối đa 5 project; lưu ý tính năng RAG chỉ có trên gói trả phí) và dùng **Sonnet 5.5**.
- **Việc 4 và Việc 5 (tính toán trên file):** Code execution cho phép phân tích trực tiếp file tải lên (như CSV, TSV) và tạo ra file Excel, Word, PowerPoint hoặc PDF; tính năng này có trên mọi gói kể cả Free, với giới hạn tối đa 30 MB mỗi file cho phần tạo/sửa file (giới hạn 30 MB này không áp dụng suy rộng sang kho tri thức của Project). Dù ở bài 06 từng có ví dụ file chi tiêu 40 dòng mà Haiku 5.5 hay Sonnet 5.5 dù có hay không có tool Bash đều cộng đúng, ngoài đời thực bạn vẫn nên **kiểm tra tay lại ít nhất một phòng ban hoặc một nhóm nhỏ** cho yên tâm.
- **Việc 8 (phân loại email mỗi tuần):** Hãy giữ phần hướng dẫn trong Project thật ngắn gọn (chỉ cần bối cảnh chung, nguyên tắc chính và vai trò của Claude). Trong ví dụ phân loại 6 email ở bài 07, Sonnet 5.5 và Opus 5.5 đều xếp đúng ngay từ đầu, còn Haiku 5.5 từng xếp nhầm một email mơ hồ ở 1 trong 3 lần thử (và đúng ở 2 lần sau). Vì vậy, dù chọn Haiku 5.5 cho tiết kiệm hay Sonnet 5.5 cho chắc tay, bạn cũng nên **kiểm tra thử trên một mẫu nhỏ** trước khi chạy cho cả tuần.

### Ba cặp dễ nhầm nhất

- **Việc 2 và Việc 5 — Có tính toán và file hay không?** Cả viết biên bản họp tuần (Việc 2) và đối chiếu chênh lệch ngân sách (Việc 5) đều lặp lại theo khuôn riêng nên đều dùng **Project** làm điểm bắt đầu (và nếu muốn tự động nạp hướng dẫn khi khớp mô tả thì có thể thêm **Skill**; theo Help Center, gói Free cũng tải được skill riêng lên, dù tài liệu cho nhà phát triển ghi từ Pro trở lên). Khác biệt nằm ở chỗ: biên bản họp tuần chủ yếu xử lý văn bản theo mẫu nên chỉ cần Project là đủ, không cần bật code execution; còn chênh lệch ngân sách có tính toán trên file số liệu nên phải thêm **code execution**.
- **Việc 6 và Việc 7 — Chép sang hộp thư hay đưa người khác xem?** Quy tắc rất rõ để bạn khỏi dùng thừa: **Artifact chỉ dành cho thứ bạn sẽ đưa người khác xem hoặc cần mở ra sửa và dùng lại** (như tài liệu, đoạn code, trang web một trang, sơ đồ, dashboard hay công cụ tương tác nhỏ). Artifact có trên mọi gói kể cả Free, mặc định ở chế độ riêng tư và chia sẻ theo cài đặt chia sẻ (bạn xem lại tại `claude.ai/artifacts`, và nhớ bật "Create and edit files" nếu muốn tạo hoặc sửa artifact ngay trong chat). Một email gửi nhà cung cấp (Việc 6) bạn chỉ chép sang hộp thư gửi đi là xong, nên dùng **Chat thường** với Sonnet 5.5 hoặc Haiku 5.5 là gọn nhất — mở Artifact cho việc này là thừa một lớp. Ngược lại, bảng theo dõi chi tiêu cho cả nhóm cùng xem (Việc 7) mới đúng lúc cần **Artifact**.
- **Việc 4 và Việc 8 — Làm một lần hay lặp lại hằng tuần?** Cả hai đều xử lý khối lượng dòng lớn, nhưng phân tích 800 phiếu khảo sát (Việc 4) thường là việc chạy theo từng đợt rời rạc trên file tải lên, nên bắt đầu bằng **Chat thường + code execution** là đủ nhanh. Còn phân loại 300 email mỗi tuần (Việc 8) là việc lặp lại hằng tuần theo cùng một bộ tiêu chí, nên cần dựng **Project** để giữ sẵn nguyên tắc và tách gọn lịch sử, rồi chọn Haiku 5.5 hoặc Sonnet 5.5.

## Thử ngay với việc của chính bạn

Bây giờ bạn thử áp dụng khung tư duy này sang chính công việc hằng ngày của mình:

- Chọn ra **ba việc lặp lại** mà bạn hay làm nhất.
- Điền nhanh công thức một dòng cho từng việc: điểm bắt đầu, lớp tính năng đi kèm (nếu cần), model dự kiến và phương án cho gói Free.
- Mở `claude.ai`, chạy thử một lần cho mỗi việc và ghi lại điều bạn quan sát được (cách nào gọn tay, chỗ nào cần chỉnh lại hướng dẫn hoặc tăng effort trước khi đổi model).

Chọn ba việc lặp lại trong công việc thật của bạn. Với mỗi việc, điền một dòng theo mẫu dưới đây, rồi thử đúng cấu hình đó một lần trên claude.ai. Sau đó ghi lại: có cần chỉnh nhiều không, có nên đổi điểm bắt đầu, effort hay model không.

```
Việc: ...
Điểm bắt đầu: Chat / Project / Artifact / Research
Thêm: code execution / Skill / không
Model và effort: ...
Vì sao chọn vậy (một câu): ...
Kết quả lần thử (đạt / chưa đạt, chỗ nào): ...
```

Không có đáp án đúng chung cho việc của bạn; điều đáng giữ lại là lý do và những gì bạn quan sát được.

## Kiểm tra nhanh

Trước khi kết thúc bài, bạn làm nhanh vài câu hỏi ngắn bên dưới để chốt lại cách chọn tính năng và model nhé.

::: quickcheck
- id: q1
  prompt: "Việc 1 (đối thủ ra sản phẩm trong 90 ngày qua). Bạn dùng gói Free. Lựa chọn nào hợp lý nhất?"
  options:
    - { text: "Chat thường với Sonnet 5.5, bật tìm kiếm web nếu giao diện có, yêu cầu ghi nguồn và tự mở vài nguồn để kiểm tra.", correct: true, explain: "Free không có Research, và tin trong 90 ngày qua nằm sau mốc kiến thức đáng tin của model (tháng 6/2026), nên phải có tra cứu và kiểm nguồn." }
    - { text: "Dùng Research, vì Research có ở mọi gói.", correct: false, explain: "Theo trang giá và Help Center, Research chỉ có trên gói trả phí." }
    - { text: "Hỏi thẳng Claude không tìm kiếm, vì model biết hết thông tin mới.", correct: false, explain: "Tin mới nằm sau mốc kiến thức; model không thể biết nếu không tra cứu." }
- id: q2
  prompt: "Việc 6 (email phản hồi nhà cung cấp, một lần). Vì sao đáp án không dùng Artifact?"
  options:
    - { text: "Vì kết quả chỉ là vài đoạn chữ bạn chép sang hộp thư; Artifact hợp với thứ bạn đưa người khác xem hoặc dùng lại như tài liệu, bảng, công cụ nhỏ.", correct: true, explain: "Chat là đủ cho việc một lần. Thêm lớp tính năng chỉ để tốn công hơn." }
    - { text: "Vì Artifact không có ở gói Free.", correct: false, explain: "Artifact có trên mọi gói kể cả Free; lý do không dùng là việc không cần." }
    - { text: "Vì email không bao giờ cần model.", correct: false, explain: "Việc vẫn cần một model; chỉ là Sonnet 5.5 hoặc Haiku 5.5 là đủ." }
- id: q3
  prompt: "Việc 2 (biên bản họp tuần theo mẫu) và Việc 5 (chênh lệch ngân sách hằng tháng) đều là việc lặp lại. Điều gì khiến Việc 5 cần thêm code execution?"
  options:
    - { text: "Việc 5 có tính toán trên số liệu và tạo file kết quả, còn Việc 2 chủ yếu là chữ theo mẫu.", correct: true, explain: "Code execution chạy tính toán trên file tải lên và tạo file Excel, Word, PowerPoint, PDF." }
    - { text: "Vì Việc 5 quan trọng hơn nên phải dùng Opus.", correct: false, explain: "Độ quan trọng không phải lý do để thêm code execution, và đầu ra Việc 5 rõ ràng nên Sonnet 5.5 là điểm bắt đầu hợp lý." }
    - { text: "Vì Project không giữ được mẫu có số liệu.", correct: false, explain: "Project giữ được mẫu và quy tắc; chỗ cần code execution là tính toán và xuất file." }
- id: q4
  prompt: "Việc 3 (phân tích 15 trang cho hội đồng quản trị từ bốn báo cáo). Điều nào hợp với hướng dẫn hiện hành nhất?"
  options:
    - { text: "Project chứa bốn báo cáo, bắt đầu với Opus 5.5 ở effort mặc định; chỉ thử Fable 5.2 nếu Opus ở effort cao vẫn chưa đạt.", correct: true, explain: "Việc dài, mơ hồ, quan trọng là chỗ hướng dẫn khuyên bắt đầu từ Opus; Fable dành cho trường hợp Opus chưa đạt. Gói Free thay bằng Sonnet 5.5, effort cao hơn, chia nhỏ việc." }
    - { text: "Chat thường với Haiku 5.5 cho nhanh.", correct: false, explain: "Haiku dành cho việc khối lượng lớn, đầu ra rõ ràng, không phải việc cần diễn giải tín hiệu mơ hồ." }
    - { text: "Luôn dùng Fable 5.2 cho mọi việc quan trọng.", correct: false, explain: "Fable tốn hạn mức nhất và trên gói Pro chạy bằng usage credits; hướng dẫn chỉ khuyên dùng khi Opus chưa đạt." }
:::
