# Bài tập: chọn đúng tính năng và model cho từng việc

## Học xong bài này bạn làm được gì

Sau bài thực hành này, bạn sẽ có thể:

- Nhìn một việc văn phòng bất kỳ và gọi tên ngay điểm bắt đầu phù hợp (Chat, Project, Artifact hay Research), xác định xem có cần thêm code execution hay Skill không, và chọn model tương ứng.
- Biết phương án thay thế khi gói bạn dùng thiếu tính năng, nhất là với gói Free (không có Research, Opus 5.5 và Fable 5.2).
- Giải thích rõ ràng vì sao việc này cần lập Project còn việc kia chỉ cần mở một chat là xong.
- Áp dụng nguyên tắc chống "dùng quá tay": chỉ thêm lớp tính năng khi công việc thực sự cần, thay vì cái gì cũng bật hết.

## Cách làm bài

Đây là bài tập tổng hợp nên phần lớn thời gian bạn sẽ thao tác trực tiếp với tám tình huống bên dưới. Để luyện phản xạ chọn tính năng cho chắc, mình gợi ý bạn đừng bấm chọn vội theo cảm giác, mà hãy viết nhanh ra nháp ba thứ cho mỗi việc trước khi mở đáp án (ba thứ đó được ghi trong khung ngay bên dưới).

Sau khi tự chốt, bạn hãy mở cả ba phương án trong từng tình huống để đọc lý do vì sao cách đó hợp lý hoặc bị thừa/thiếu. Đáp án trong bài chỉ là gợi ý chứ không phải luật cứng: nhiều việc có hơn một cách làm ổn, điều quan trọng nhất là bạn giải thích được lý do đằng sau lựa chọn của mình.

Trước khi bắt đầu, mình nhắc nhanh vài mốc từ các bài trước để bạn đỡ phải lật lại:

- **Bốn điểm bắt đầu:** Chat, Projects, Artifacts nằm ở bài 03; Research ở bài 04; cách dùng Projects và Memory ở bài 08.
- **Lớp hỗ trợ:** code execution và Skill nằm ở bài 06.
- **Quy tắc chọn model (bài 07):** ưu tiên bắt đầu với Opus 5.5 nếu gói của bạn có và đặt làm mặc định, hoặc Sonnet 5.5 nếu mặc định của bạn là Sonnet hay bạn đang dùng gói Free. Chọn Haiku 5.5 cho các việc đơn giản, lặp lại với khối lượng lớn. Nếu dùng Opus ở mức effort cao mà kết quả vẫn chưa đạt thì mới cân nhắc Fable 5.2 (trên gói Pro cần dùng qua usage credits) — và luôn nhớ chỉnh effort trước khi đổi model.

> [!TIP]
> **Cách làm bài này**
>
> Với mỗi việc, đừng bấm xem đáp án ngay. Viết ra giấy ba thứ: (1) điểm bắt đầu: Chat, Project, Artifact hay Research; (2) có thêm code execution hoặc Skill không; (3) model nào, và nếu bạn dùng gói Free thì thay bằng gì. Sau đó mới mở từng phương án để đọc lời giải thích. Các đáp án là gợi ý của khóa học, dựa trên tài liệu chính thức tra ngày 13/12/2026; trong đời thực nhiều việc có hơn một cách làm hợp lý, nên điều quan trọng là bạn nêu được lý do. Gói Free không có Research, Opus và Fable; mỗi việc đều có ghi phương án thay thế.

## Tám việc để chọn

Bên dưới là tám tình huống văn phòng quen thuộc mà bạn có thể gặp ở các vai trò như điều phối viên dự án hay chuyên viên tài chính:

1. Tìm hiểu xem đối thủ vừa ra mắt sản phẩm gì trong 90 ngày qua.
2. Viết biên bản họp tuần theo cùng một mẫu cố định.
3. Soạn một bản phân tích giả định 15 trang cho hội đồng quản trị, dựa trên bốn báo cáo có sẵn.
4. Xử lý một file khảo sát giả định 800 phiếu để rút ra số liệu tổng hợp.
5. Đối chiếu chênh lệch ngân sách dựa trên file số liệu và quy chuẩn riêng.
6. Soạn một email đơn lẻ gửi cho nhà cung cấp.
7. Làm một bảng theo dõi chi tiêu để đưa cho cả nhóm cùng xem và sử dụng.
8. Phân loại lượng email đến lặp lại mỗi tuần (giả định 300 email một tuần).

Lưu ý nhỏ: những con số như 15 trang, 800 phiếu hay 300 email chỉ là kích thước giả định để bạn hình dung quy mô công việc mà cân nhắc tính năng, chứ bài học không có file mẫu đính kèm sẵn. Mỗi việc bên dưới đều có ba phương án kèm giải thích, và bảng đáp án có thêm một cột dành cho gói Free. Bạn thử làm hết cả tám việc rồi hãy kéo xuống đối chiếu với bảng đáp án nhé.

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Tám việc văn phòng: với mỗi việc, bạn chọn điểm bắt đầu (Chat, Project, Artifact, Research, Skill) và model, rồi xem lời giải thích cho từng phương án.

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

- **Việc 1 (thông tin 90 ngày qua):** Mốc kiến thức đáng tin cậy của cả Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5 đều dừng ở tháng 6/2026. Tại thời điểm tra cứu của bài học (13/12/2026), khoảng "90 ngày qua" bắt đầu từ khoảng 14/9/2026 — tức hoàn toàn nằm sau mốc kiến thức đó. Vì thế Claude không thể tự nhớ mà bắt buộc phải tìm trên web. Nếu dùng gói trả phí (Pro, Max, Ultra, Team, Enterprise), **Research** sẽ điều tra sâu qua nhiều lượt tìm kiếm nối tiếp (ở giao diện cũ bạn bật web search rồi bấm dấu `+` ở góc dưới bên trái ô chat để chọn Research; ở trải nghiệm mới không còn công tắc web search, bạn mở Research bằng `/deep-research` hoặc dấu `+`). Lưu ý là Research tự chạy bằng Opus 5.5 (và dự phòng Opus 4.8) bất kể bạn đang chọn model nào cho chat, đồng thời có thể dùng hạn mức nhanh hơn vì truy xuất nhiều nguồn; nếu quản trị viên Team hoặc Enterprise tắt cả hai model này thì Research sẽ không chạy. Với gói **Free**, bạn không có Research nhưng vẫn có **web search** cùng Sonnet 5.5, nên có thể tự hỏi nối tiếp vài lượt để gom thông tin.
- **Việc 3 (tài liệu 15 trang):** Nếu Opus 5.5 ở effort cao vẫn chưa ra phân tích như ý, bạn mới chuyển sang Fable 5.2 (trên gói Pro dùng bằng usage credits). Nếu dùng **Free**, bạn tạo **Project** (gói Free được tối đa 5 project; lưu ý tính năng RAG chỉ có trên gói trả phí) và dùng **Sonnet 5.5**.
- **Việc 4 và Việc 5 (tính toán trên file):** Code execution cho phép phân tích trực tiếp file tải lên (như CSV, TSV) và tạo ra file Excel, Word, PowerPoint hoặc PDF; tính năng này có trên mọi gói kể cả Free, với giới hạn tối đa 30 MB mỗi file cho phần tạo/sửa file (giới hạn 30 MB này không áp dụng suy rộng sang kho kiến thức của Project). Ở bài 06 có ví dụ file chi tiêu 40 dòng: Haiku 5.5 và Sonnet 5.5 khi không có tool, cũng như Sonnet 5.5 khi có tool Bash, đều cộng đúng. Dù vậy, ngoài đời thực bạn vẫn nên **kiểm tra tay lại ít nhất một phòng ban hoặc một nhóm nhỏ** cho yên tâm.
- **Việc 8 (phân loại email mỗi tuần):** Hãy giữ phần hướng dẫn trong Project thật ngắn gọn (chỉ cần bối cảnh chung, nguyên tắc chính và vai trò của Claude). Trong ví dụ phân loại 6 email ở bài 07, Sonnet 5.5 và Opus 5.5 mỗi model chạy một lần đều xếp đúng, còn Haiku 5.5 từng xếp nhầm một email mơ hồ ở 1 trong 3 lần thử (và đúng ở 2 lần sau). Vì vậy, dù chọn Haiku 5.5 cho tiết kiệm hay Sonnet 5.5 cho chắc tay, bạn cũng nên **kiểm tra thử trên một mẫu nhỏ** trước khi chạy cho cả tuần.

### Ba cặp dễ nhầm nhất

- **Việc 2 và Việc 5 — Có tính toán và file hay không?** Cả viết biên bản họp tuần (Việc 2) và đối chiếu chênh lệch ngân sách (Việc 5) đều lặp lại theo khuôn riêng nên đều dùng **Project** làm điểm bắt đầu (và nếu muốn tự động nạp hướng dẫn khi khớp mô tả thì có thể thêm **Skill**; theo Help Center, gói Free cũng tải được skill riêng lên, dù tài liệu cho nhà phát triển ghi từ Pro trở lên). Khác biệt nằm ở chỗ: biên bản họp tuần chủ yếu xử lý văn bản theo mẫu nên chỉ cần Project là đủ, không cần bật code execution; còn chênh lệch ngân sách có tính toán trên file số liệu nên phải thêm **code execution**.
- **Việc 6 và Việc 7 — Chép sang hộp thư hay đưa người khác xem?** Quy tắc rất rõ để bạn khỏi dùng thừa: **Artifact chỉ dành cho thứ bạn sẽ đưa người khác xem hoặc cần mở ra sửa và dùng lại** (như tài liệu, đoạn code, trang web một trang, sơ đồ, dashboard hay công cụ tương tác nhỏ). Artifact có trên mọi gói kể cả Free, mặc định ở chế độ riêng tư và chia sẻ theo cài đặt chia sẻ (bạn xem lại tại `claude.ai/artifacts`, và nhớ bật "Create and edit files" nếu muốn tạo hoặc sửa artifact ngay trong chat). Một email gửi nhà cung cấp (Việc 6) bạn chỉ chép sang hộp thư gửi đi là xong, nên dùng **Chat thường** với Sonnet 5.5 hoặc Haiku 5.5 là gọn nhất — mở Artifact cho việc này là thừa một lớp. Ngược lại, bảng theo dõi chi tiêu cho cả nhóm cùng xem (Việc 7) mới đúng lúc cần **Artifact**.
- **Việc 4 và Việc 8 — Làm một lần hay lặp lại hằng tuần?** Cả hai đều xử lý khối lượng dòng lớn, nhưng phân tích 800 phiếu khảo sát (Việc 4) thường là việc chạy theo từng đợt rời rạc trên file tải lên, nên bắt đầu bằng **Chat thường + code execution** là đủ nhanh. Còn phân loại 300 email mỗi tuần (Việc 8) là việc lặp lại hằng tuần theo cùng một bộ tiêu chí, nên cần dựng **Project** để giữ sẵn nguyên tắc và tách gọn lịch sử, rồi chọn Haiku 5.5 hoặc Sonnet 5.5.

## Thử ngay với việc của chính bạn

Bây giờ bạn thử áp dụng khung tư duy này sang chính công việc hằng ngày của mình.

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

1. Việc 1 (đối thủ ra sản phẩm trong 90 ngày qua). Bạn dùng gói Free. Lựa chọn nào hợp lý nhất?
   - Chat thường với Sonnet 5.5, bật tìm kiếm web nếu giao diện có, yêu cầu ghi nguồn và tự mở vài nguồn để kiểm tra.
   - Dùng Research, vì Research có ở mọi gói.
   - Hỏi thẳng Claude không tìm kiếm, vì model biết hết thông tin mới.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Chat thường với Sonnet 5.5, bật tìm kiếm web nếu giao diện có, yêu cầu ghi nguồn và tự mở vài nguồn để kiểm tra.

   - Chat thường với Sonnet 5.5, bật tìm kiếm web nếu giao diện có, yêu cầu ghi nguồn và tự mở vài nguồn để kiểm tra.
     - **Đúng.** Free không có Research, và tin trong 90 ngày qua nằm sau mốc kiến thức đáng tin của model (tháng 6/2026), nên phải có tra cứu và kiểm nguồn.
   - Dùng Research, vì Research có ở mọi gói.
     - **Sai.** Theo trang giá và Help Center, Research chỉ có trên gói trả phí.
   - Hỏi thẳng Claude không tìm kiếm, vì model biết hết thông tin mới.
     - **Sai.** Tin mới nằm sau mốc kiến thức; model không thể biết nếu không tra cứu.

   </details>

2. Việc 6 (email phản hồi nhà cung cấp, một lần). Vì sao đáp án không dùng Artifact?
   - Vì kết quả chỉ là vài đoạn chữ bạn chép sang hộp thư; Artifact hợp với thứ bạn đưa người khác xem hoặc dùng lại như tài liệu, bảng, công cụ nhỏ.
   - Vì Artifact không có ở gói Free.
   - Vì email không bao giờ cần model.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Vì kết quả chỉ là vài đoạn chữ bạn chép sang hộp thư; Artifact hợp với thứ bạn đưa người khác xem hoặc dùng lại như tài liệu, bảng, công cụ nhỏ.

   - Vì kết quả chỉ là vài đoạn chữ bạn chép sang hộp thư; Artifact hợp với thứ bạn đưa người khác xem hoặc dùng lại như tài liệu, bảng, công cụ nhỏ.
     - **Đúng.** Chat là đủ cho việc một lần. Thêm lớp tính năng chỉ để tốn công hơn.
   - Vì Artifact không có ở gói Free.
     - **Sai.** Artifact có trên mọi gói kể cả Free; lý do không dùng là việc không cần.
   - Vì email không bao giờ cần model.
     - **Sai.** Việc vẫn cần một model; chỉ là Sonnet 5.5 hoặc Haiku 5.5 là đủ.

   </details>

3. Việc 2 (biên bản họp tuần theo mẫu) và Việc 5 (chênh lệch ngân sách hằng tháng) đều là việc lặp lại. Điều gì khiến Việc 5 cần thêm code execution?
   - Việc 5 có tính toán trên số liệu và tạo file kết quả, còn Việc 2 chủ yếu là chữ theo mẫu.
   - Vì Việc 5 quan trọng hơn nên phải dùng Opus.
   - Vì Project không giữ được mẫu có số liệu.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Việc 5 có tính toán trên số liệu và tạo file kết quả, còn Việc 2 chủ yếu là chữ theo mẫu.

   - Việc 5 có tính toán trên số liệu và tạo file kết quả, còn Việc 2 chủ yếu là chữ theo mẫu.
     - **Đúng.** Code execution chạy tính toán trên file tải lên và tạo file Excel, Word, PowerPoint, PDF.
   - Vì Việc 5 quan trọng hơn nên phải dùng Opus.
     - **Sai.** Độ quan trọng không phải lý do để thêm code execution, và đầu ra Việc 5 rõ ràng nên Sonnet 5.5 là điểm bắt đầu hợp lý.
   - Vì Project không giữ được mẫu có số liệu.
     - **Sai.** Project giữ được mẫu và quy tắc; chỗ cần code execution là tính toán và xuất file.

   </details>

4. Việc 3 (phân tích 15 trang cho hội đồng quản trị từ bốn báo cáo). Điều nào hợp với hướng dẫn hiện hành nhất?
   - Project chứa bốn báo cáo, bắt đầu với Opus 5.5 ở effort mặc định; chỉ thử Fable 5.2 nếu Opus ở effort cao vẫn chưa đạt.
   - Chat thường với Haiku 5.5 cho nhanh.
   - Luôn dùng Fable 5.2 cho mọi việc quan trọng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Project chứa bốn báo cáo, bắt đầu với Opus 5.5 ở effort mặc định; chỉ thử Fable 5.2 nếu Opus ở effort cao vẫn chưa đạt.

   - Project chứa bốn báo cáo, bắt đầu với Opus 5.5 ở effort mặc định; chỉ thử Fable 5.2 nếu Opus ở effort cao vẫn chưa đạt.
     - **Đúng.** Việc dài, mơ hồ, quan trọng là chỗ hướng dẫn khuyên bắt đầu từ Opus; Fable dành cho trường hợp Opus chưa đạt. Gói Free thay bằng Sonnet 5.5, effort cao hơn, chia nhỏ việc.
   - Chat thường với Haiku 5.5 cho nhanh.
     - **Sai.** Haiku dành cho việc khối lượng lớn, đầu ra rõ ràng, không phải việc cần diễn giải tín hiệu mơ hồ.
   - Luôn dùng Fable 5.2 cho mọi việc quan trọng.
     - **Sai.** Fable tốn hạn mức nhất và trên gói Pro chạy bằng usage credits; hướng dẫn chỉ khuyên dùng khi Opus chưa đạt.

   </details>
