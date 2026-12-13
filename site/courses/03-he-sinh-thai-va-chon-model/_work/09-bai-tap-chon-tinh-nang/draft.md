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

{{BLOCK:callout-how}}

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

{{BLOCK:w-pick-feature}}

## Bảng đáp án tóm tắt và cách đọc

Sau khi làm xong, bạn hãy dùng bảng dưới đây để đối chiếu lại toàn bộ lựa chọn của mình cho tám việc.

{{BLOCK:table-key}}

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

{{BLOCK:try-own}}

## Kiểm tra nhanh

Trước khi kết thúc bài, bạn làm nhanh vài câu hỏi ngắn bên dưới để chốt lại cách chọn tính năng và model nhé.

{{BLOCK:quickcheck}}
