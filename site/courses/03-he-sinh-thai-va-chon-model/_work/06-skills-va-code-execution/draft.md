## Học xong bài này bạn làm được gì

Sau khi đã làm quen với Chat, Projects, Artifacts ở bài 03, Research và tìm kiếm web ở bài 04, cùng Memory ở bài 05, bài này sẽ giúp bạn hiểu và dùng hai tính năng giúp Claude xử lý file và làm việc theo quy trình bài bản hơn. Bạn dùng gói Free vẫn học và thực hành được trọn vẹn toàn bộ bài này.

Học xong, bạn sẽ:

- Phân biệt rạch ròi hai thứ rất hay bị gộp làm một: **code execution** (Claude có một "máy tính" riêng để chạy code và tạo file) và **Skill** (một bộ hướng dẫn quy trình mà Claude tự nạp khi thấy liên quan).
- Biết cách kiểm tra tài khoản của mình đã bật hai tính năng này chưa, và nắm rõ gói nào có gì.
- Tự nhờ Claude phân tích một file CSV chi tiêu rồi tự kiểm lại kết quả bằng đáp án chuẩn.
- Nhận diện trước các rủi ro bảo mật khi làm việc với file lạ, trang web lạ và skill lạ.

{{BLOCK:w-skill-or-code}}

## Hai khái niệm, hai việc khác nhau

Nhiều người mới hay nhầm lẫn rằng hễ Claude tạo ra file là đang dùng Skill, hoặc Skill chỉ là một tính năng chạy code. Thực tế đây là hai phần tách biệt nhưng phối hợp với nhau:

- **Code execution:** là một môi trường tính toán cô lập (sandbox) ngay bên trong `claude.ai`. Khi cần tính toán, xử lý dữ liệu hay xuất file, Claude tự viết và chạy code trong môi trường đó rồi trả kết quả cho bạn. Bạn hoàn toàn không cần biết lập trình.
- **Skill:** là một thư mục chứa hướng dẫn, script và tài nguyên chuyên biệt. Khi bạn đưa ra một yêu cầu phù hợp, Claude tự chọn skill liên quan và chỉ nạp đúng phần cần dùng để làm tốt việc đó.
- **Mối quan hệ giữa hai thứ:** Skill cần có code execution đang bật mới dùng được.

Nói theo kiểu ví von của mình để bạn dễ hình dung: **code execution** giống như cái máy tính đặt sẵn trên bàn, còn **skill** giống như cuốn sổ tay quy trình đặt ngay cạnh nó. Có máy tính thì bạn mới bấm và làm theo hướng dẫn trong sổ tay được.

{{BLOCK:fig-skill-code}}

## Code execution: phân tích dữ liệu và tạo file

Khi tính năng này được bật, bạn có thể tải lên các file dữ liệu như CSV, TSV và nhiều định dạng khác để Claude chạy phân tích, vẽ biểu đồ, dựng model máy học, hoặc tạo báo cáo kèm biểu đồ. Claude tạo được các file Excel (`.xlsx`), PowerPoint (`.pptx`), Word (`.docx`), PDF, script Python và ảnh biểu đồ PNG. Sau khi Claude tạo xong, bạn có thể tải file về máy hoặc lưu thẳng vào Google Drive.

Để kiểm tra hoặc bật/tắt tính năng này:

- **Trên web, ứng dụng máy tính và điện thoại (gói Free, Pro, Max, Ultra):** bạn vào `Settings > Capabilities` (tên mục có thể khác), tìm mục `"Enable file creation"` hoặc `"Code execution and file creation"` (tên mục có thể khác). Ở giao diện Settings mới, mục này mang tên `"Create and edit files"` (tên mục có thể khác). Trên các gói Free, Pro, Max và Ultra, tính năng này mặc định được bật sẵn.
- **Trên gói Team và Enterprise:** quản trị viên quản lý ở `Organization settings > Capabilities` (tên mục có thể khác). Gói Team mặc định bật sẵn (chủ sở hữu tổ chức có thể tắt); gói Enterprise mặc định bật cho tổ chức mới nhưng quyền truy cập mạng của sandbox lại tắt mặc định.
- **So sánh nhanh theo gói:** ở gói Free, bạn có sẵn Code execution và tạo file cùng với Skills (chưa có Research và Claude Code); từ gói Pro, Max, Ultra trở lên thì có đầy đủ tất cả.

Về giới hạn dung lượng, tính năng tạo và sửa file cho phép tối đa **30 MB mỗi file**, áp dụng cho cả lúc tải lên lẫn tải xuống. Lưu ý là giới hạn 30 MB này chỉ áp dụng cho tính năng tạo/sửa file (file gửi tới hoặc lưu từ ứng dụng kết nối sẽ có giới hạn khác, và bạn không nên suy rộng con số 30 MB này sang dung lượng project knowledge của Projects).

{{BLOCK:callout-code-plans}}

Về mặt an toàn, Help Center cảnh báo rằng kẻ xấu có thể giấu chỉ dẫn độc hại bên trong file hoặc trang web bên ngoài để lừa Claude chạy code không tin cậy hoặc làm lộ dữ liệu. Vì vậy, Anthropic khuyên bạn nên theo dõi quá trình Claude chạy khi sử dụng tính năng này. Với tài khoản Free, Pro, Max và Ultra, quyền truy cập mạng của sandbox mặc định được bật để Claude cài các package từ nguồn được duyệt. Trên gói Team và Enterprise, quản trị viên có thể chọn mức truy cập mạng cho sandbox (không có mạng; chỉ package manager — mặc định của Team; package manager cộng tên miền chỉ định; hoặc mọi tên miền — mức rủi ro nhất). Tắt quyền mạng giúp code trong sandbox không gửi dữ liệu ra ngoài được, dù các connector và artifact vẫn có thể gửi dữ liệu.

{{BLOCK:callout-code-security}}

## Ví dụ chạy thật: Claude phân tích file chi tiêu

Để bạn thấy rõ cách Claude xử lý dữ liệu khi không có tool và khi có tool chạy lệnh, mình đã thử một bài kiểm tra thực tế với file `chi_tieu.csv`.

File này do mình tạo bằng script Python gồm **40 dòng** chi tiêu tháng 11 (không tính dòng tiêu đề), chia thành 3 cột `Ngay`, `Hang_muc`, `So_tien_VND` với **5 hạng mục**. Mình cố ý chèn **2 dòng trùng hoàn toàn** (`2026-11-13, Tiếp khách, 1.161.000` và `2026-11-21, Văn phòng phẩm, 203.000`), rồi dùng script tính trước đáp án chuẩn để đối chiếu:

- **Điện nước:** 15.085.000 đồng
- **Phần mềm:** 13.514.000 đồng
- **Tiếp khách:** 10.445.000 đồng (sau khi bỏ dòng trùng còn 9.284.000 đồng)
- **Văn phòng phẩm:** 3.304.000 đồng (sau khi bỏ dòng trùng còn 3.101.000 đồng)
- **Đi lại:** 1.641.000 đồng
- **Tổng cộng ban đầu:** 43.989.000 đồng
- **Tổng cộng sau khi bỏ 2 dòng trùng:** 42.625.000 đồng (hai dòng trùng cộng lại là 1.364.000 đồng)

Mình gửi cùng một prompt cho cả ba lần chạy:

```text
Đây là file chi_tieu.csv (chi tiêu tháng 11, đơn vị đồng). Hãy trả lời ngắn gọn: (1) tổng chi theo từng hạng mục và tổng cộng; (2) có dòng nào trùng hoàn toàn không, nếu có thì nêu dòng nào; (3) tổng cộng sau khi bỏ dòng trùng.
```

Mình chạy thử ba cấu hình khác nhau (trong thư mục tạm mới, mỗi cấu hình một lần):

1. **Haiku 5.5, không có tool** (dán thẳng nội dung CSV dưới prompt): trả lời đúng toàn bộ số liệu và tìm đúng 2 dòng trùng chỉ trong 1 lượt (khoảng 8 giây).
2. **Sonnet 5.5, không có tool** (dán thẳng nội dung CSV dưới prompt): cũng trả lời đúng toàn bộ trong 1 lượt (khoảng 9 giây), còn nhắc thêm rằng hai dòng trùng có thể là hai khoản chi thật giống nhau nên cần đối chiếu lại với chứng từ.
3. **Sonnet 5.5, có tool Bash** (đọc file `chi_tieu.csv` trong thư mục làm việc): Claude tự chạy lệnh qua 4 lượt (cũng khoảng 8–9 giây) và ra đúng toàn bộ số liệu lẫn 2 dòng trùng, kèm lời nhắc kiểm tra chứng từ tương tự.

{{BLOCK:run-csv}}

Điều mình muốn nói thẳng từ ví dụ này là: với bảng dữ liệu cỡ 40 dòng, các model mới có thể tự cộng đúng ngay cả khi không có tool. Tuy nhiên, không phải vì thế mà code execution trở nên thừa. Bạn vẫn rất cần dùng code execution khi:

- Cần xuất ra một file thật (`.xlsx`, `.docx`, `.pptx`, `.pdf`) để tải về sử dụng.
- Xử lý file lớn hơn nhiều (tính năng này hỗ trợ tới 30 MB).
- Cần kiểm chứng lại quy trình tính toán vì bạn xem lại được đoạn code mà Claude đã chạy.
- Làm các tác vụ làm sạch hoặc biến đổi dữ liệu qua nhiều bước.

Cũng cần nói rõ giới hạn của phép thử này: mình chạy qua Claude Code CLI chứ không phải sandbox bên trong `claude.ai`, mỗi cấu hình chỉ chạy một lần và dữ liệu thử chỉ dài 40 dòng.

## Skill: dạy Claude một quy trình

Skill giúp Claude làm tốt những công việc chuyên biệt theo một bộ hướng dẫn có sẵn. Hiện có ba nhóm chính:

- **Skill dựng sẵn của Anthropic:** phục vụ tạo tài liệu Excel, Word, PowerPoint và PDF. Claude sẽ tự kích hoạt chúng khi yêu cầu của bạn khớp. Ví dụ, nếu bạn nhờ làm một bản trình bày về kết quả quý 3, skill PowerPoint sẽ tự động vào việc (miễn là đang bật). Ngoài ra còn có skill của các đối tác như Notion, Figma, Atlassian để dùng cùng connector.
- **Skill tùy chỉnh:** là skill do bạn hoặc tổ chức tự tạo. Cấu trúc của một skill tùy chỉnh là một thư mục chứa ít nhất một file hướng dẫn tên `SKILL.md` (không phân biệt chữ hoa thường), mở đầu bằng phần frontmatter YAML có hai mục bắt buộc là `name` và `description`, kèm theo hướng dẫn bằng Markdown và có thể đính kèm script chạy được. Phần `description` phải nói rõ skill làm gì và khi nào dùng, vì Claude dựa vào đây để quyết định có gọi skill hay không. Khi đóng gói để tải lên, bạn nén thành file ZIP với thư mục skill nằm ở cấp gốc (không lồng trong thư mục con).

Nhiều bạn lo rằng cài nhiều skill sẽ làm đầy bộ nhớ trò chuyện (context window), nhưng thực tế không phải vậy nhờ cơ chế nạp từng tầng:

- **Tầng 1 (metadata):** tên (`name`) và mô tả (`description`) của mỗi skill luôn nằm sẵn trong hướng dẫn hệ thống, chỉ tốn cỡ 100 token cho mỗi skill.
- **Tầng 2 (phần thân):** nội dung của file `SKILL.md` (dưới 5 nghìn token) chỉ được nạp khi yêu cầu của bạn khớp với mô tả.
- **Tầng 3 (file đính kèm và script):** chỉ nạp khi thật sự cần; riêng với script thì chỉ có phần kết quả sau khi chạy mới đi vào context.

Để bật hoặc tắt từng skill trên `claude.ai`, bạn vào `Customize > Skills` (tên mục có thể khác) và gạt công tắc cạnh tên skill — skill nào tắt thì Claude sẽ không dùng. Trên gói Team và Enterprise, quản trị viên sẽ bật skill cho tổ chức tại `Organization settings > Plugins & skills` (tên mục có thể khác).

Một điểm bạn cần lưu ý: giao diện hiện không mô tả dấu hiệu nào trên màn hình để báo là skill đang chạy. Nếu thấy Claude chưa dùng skill bạn muốn, hãy kiểm tra lại xem skill đã bật chưa, phần mô tả đã nói rõ khi nào dùng chưa, hoặc gọi thẳng tên skill ngay trong câu yêu cầu (chẳng hạn nhắc Claude dùng đúng tên skill đó để tạo bản trình bày).

Về quyền tải skill tùy chỉnh theo gói: Theo Help Center, gói Free cũng tải skill riêng lên được; tài liệu cho nhà phát triển ghi từ Pro trở lên. Nếu không thấy mục này, hãy kiểm tra lại gói.

{{BLOCK:callout-skill-plans}}

Skill tùy chỉnh không tự đồng bộ giữa các nơi dùng (skill tải lên `claude.ai` phải tải riêng cho API, còn skill của `Claude Code` là file trên máy); việc tự viết và thiết kế skill chuyên sâu sẽ có ở khóa 7 "Agent Skills" (sắp ra mắt), nên trong bài này bạn chỉ cần nắm skill là gì và cách dùng an toàn.

Khi dùng skill, Help Center nhấn mạnh bạn chỉ nên cài skill từ các nguồn đáng tin cậy (những skill do bạn tự tạo hoặc nhận từ Anthropic). Với skill từ nguồn kém tin cậy — kể cả do đồng nghiệp chia sẻ — bạn cần xem lại kỹ trước khi bật, đọc các file đi kèm như script, code phụ thuộc hay ảnh, và cảnh giác với các chỉ dẫn kết nối tới mạng không tin cậy. Rủi ro lớn nhất là *prompt injection* (chèn chỉ dẫn khiến Claude bị điều khiển để thực hiện hành động ngoài ý muốn) và rò rỉ dữ liệu, hoặc skill yêu cầu cài thêm package hay phần mềm bên thứ ba. Trên gói Enterprise, tổ chức có thể bật tính năng quét skill để kiểm tra thêm.

{{BLOCK:callout-skill-security}}

## Thử ngay

Bạn hãy dành vài phút thực hành theo 3 bước dưới đây trên `claude.ai` (gói Free làm được đầy đủ):

- **Bước 1:** Vào `Settings > Capabilities` (tên mục có thể khác) kiểm tra xem mục `"Code execution and file creation"` hay `"Create and edit files"` (tên mục có thể khác) đã bật chưa. Sau đó vào `Customize > Skills` (tên mục có thể khác) để xem danh sách các skill đang có trên tài khoản của bạn.
- **Bước 2:** Lưu dữ liệu CSV mẫu của bài thành file trên máy, tải lên `claude.ai` rồi gửi câu prompt mẫu ở phần ví dụ trên. Nhận kết quả xong, bạn tự đối chiếu từng con số và 2 dòng trùng với đáp án chuẩn đã có sẵn.
- **Bước 3:** Nhờ Claude tạo thêm một file Excel (`.xlsx`) có bảng tổng hợp chi tiêu theo từng hạng mục để tải về. Mở file Excel đó ra, kiểm tra lại các con số xem có khớp không, đồng thời ghi chú lại xem trong lúc làm Claude có nhắc gì tới việc chạy code hay không.
- **Việc không làm:** Tuyệt đối không cài thử các skill từ nguồn lạ chỉ để xem thử cho biết.

{{BLOCK:try-csv}}

## Kiểm tra nhanh

Bạn làm nhanh bài kiểm tra nhỏ dưới đây để chốt lại những điểm quan trọng vừa học nhé.

{{BLOCK:quickcheck}}
