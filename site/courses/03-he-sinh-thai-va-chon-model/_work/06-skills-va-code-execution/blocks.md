<!-- BLOCK:w-skill-or-code -->
::: widget predict-reveal
Câu hỏi dự đoán: đội bạn muốn mọi báo cáo tuần có cùng một khuôn trình bày; nên dùng Skill hay code execution?
{"question": "Đội bạn muốn mọi báo cáo tuần luôn theo cùng một khuôn (đề mục, thứ tự, cách ghi số). Bạn nghĩ nên dựa vào cái gì là chính?", "choices": ["Code execution, vì nó chạy code nên kết quả luôn giống nhau", "Skill, vì nó là bộ hướng dẫn quy trình Claude nạp khi việc khớp mô tả", "Cả hai đều không giúp được, phải dán khuôn vào chat mỗi lần"], "answerIndex": 1, "explain": "Skill là thư mục hướng dẫn, script và tài nguyên mà Claude nạp khi thấy liên quan, nên hợp với việc lặp lại theo một quy trình. Code execution là nơi Claude chạy code và tạo file; nó có thể là chỗ skill chạy, nhưng tự nó không nhớ khuôn của đội bạn. Lựa chọn thứ ba sai vì chính skill sinh ra để bạn khỏi dán lại mỗi lần. Hiểu thế nào là đủ cho bài này; cách viết skill để khóa 7 (sắp ra mắt)."}
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-skill-code -->
::: figure diagrams/skill-va-code-execution.svg
Code execution là "máy tính" của Claude: chạy code, đọc file bạn tải lên, tạo file để tải về. Skill là bộ hướng dẫn quy trình đặt cạnh máy tính đó: Claude chỉ mở ra khi việc khớp mô tả. Skill cần code execution đang bật.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-code-plans -->
::: callout note Gói nào có code execution và tạo file (tra ngày 13/12/2026)
Theo Help Center, code execution và tạo file có cho mọi người dùng claude.ai, kể cả gói Free; trên Free, Pro, Max và Ultra tính năng được bật mặc định. Team cũng bật mặc định nhưng chủ sở hữu tổ chức có thể tắt. Enterprise bật mặc định cho tổ chức mới nhưng quyền truy cập mạng của sandbox tắt mặc định. Bạn bật hoặc tắt ở Settings > Capabilities (tên mục có thể khác; giao diện mới gọi là "Create and edit files"). File Claude tạo được: Excel, Word, PowerPoint, PDF, ngoài ra có script Python và ảnh biểu đồ PNG; tối đa 30 MB mỗi file khi tải lên và tải xuống (giới hạn này áp dụng cho tính năng tạo và sửa file, không nên suy ra cho dung lượng project knowledge). Nguồn: support.claude.com, bài "Create and edit files with Claude".
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-code-security -->
::: callout security Đừng cho Claude chạy thứ bạn chưa tin
Help Center cảnh báo rằng kẻ xấu có thể giấu chỉ dẫn trong file hoặc trang web bên ngoài để lừa Claude chạy code không tin cậy hoặc làm lộ dữ liệu, và khuyên bạn theo dõi Claude khi dùng tính năng này. Vì vậy: chỉ tải lên file bạn tin; nếu một file hoặc trang web bắt Claude làm điều bạn không yêu cầu, hãy dừng lại. Với tài khoản công ty (Team, Enterprise), quản trị viên có thể tắt hoặc giới hạn quyền truy cập mạng của sandbox; nếu bạn xử lý dữ liệu nhạy cảm, hãy hỏi họ trước.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-csv -->
Ví dụ chạy thật (ngày 13/12/2026, qua dòng lệnh Claude Code, không phải sandbox của claude.ai). Dữ liệu là file `chi_tieu.csv` 40 dòng do mình sinh bằng script, cố ý có 2 dòng trùng hoàn toàn. Đáp án chuẩn tính bằng script: tổng 43.989.000 đồng, sau khi bỏ 2 dòng trùng còn 42.625.000 đồng.

Prompt:

```
Đây là file chi_tieu.csv (chi tiêu tháng 11, đơn vị đồng). Hãy trả lời ngắn gọn: (1) tổng chi theo từng hạng mục và tổng cộng; (2) có dòng nào trùng hoàn toàn không, nếu có thì nêu dòng nào; (3) tổng cộng sau khi bỏ dòng trùng.
```

Sonnet 5.5, không có tool (CSV dán dưới prompt), trả lời nguyên văn:

```
**(1) Tổng chi theo hạng mục (đồng)**

| Hạng mục | Tổng |
|---|---|
| Điện nước | 15.085.000 |
| Phần mềm | 13.514.000 |
| Tiếp khách | 10.445.000 |
| Văn phòng phẩm | 3.304.000 |
| Đi lại | 1.641.000 |
| **Tổng cộng** | **43.989.000** |

**(2) Dòng trùng hoàn toàn: có 2 cặp**
- 2026-11-13, Tiếp khách, 1.161.000 (xuất hiện 2 lần)
- 2026-11-21, Văn phòng phẩm, 203.000 (xuất hiện 2 lần)

**(3) Tổng cộng sau khi bỏ dòng trùng (mỗi cặp giữ 1 dòng)**
43.989.000 − 1.161.000 − 203.000 = **42.625.000 đồng**

Sau khi bỏ trùng, Tiếp khách còn 9.284.000 và Văn phòng phẩm còn 3.101.000.

Lưu ý: tôi chỉ xét trùng theo cả ngày, hạng mục và số tiền. Hai dòng trùng này có thể là hai khoản chi thật sự giống nhau chứ không phải nhập lặp, nên bạn nên kiểm tra lại với chứng từ.
```

Sonnet 5.5, có tool Bash (file nằm trong thư mục làm việc, Claude tự chạy lệnh để đọc và cộng), trả lời nguyên văn:

```
**(1) Tổng chi theo hạng mục (gồm cả dòng trùng):**
- Điện nước: 15.085.000
- Phần mềm: 13.514.000
- Tiếp khách: 10.445.000
- Văn phòng phẩm: 3.304.000
- Đi lại: 1.641.000
- **Tổng cộng: 43.989.000 đồng**

**(2) Dòng trùng hoàn toàn: có 2 dòng.** Số dòng tính cả dòng tiêu đề.
- Dòng 12 trùng dòng 11: `2026-11-13, Tiếp khách, 1.161.000`
- Dòng 27 trùng dòng 26: `2026-11-21, Văn phòng phẩm, 203.000`

**(3) Tổng sau khi bỏ dòng trùng: 42.625.000 đồng.** Con số này thấp hơn 1.364.000 đồng so với tổng ban đầu. Hạng mục thay đổi:
- Tiếp khách: 9.284.000
- Văn phòng phẩm: 3.101.000
- Điện nước, Phần mềm và Đi lại giữ nguyên.

Hai dòng này trùng cả ngày, hạng mục và số tiền. Có thể đó là nhập nhầm hai lần, nhưng cũng có thể là hai khoản chi thật giống nhau. Bạn nên đối chiếu với chứng từ trước khi bỏ.
```

Haiku 5.5 không có tool cũng cho đúng toàn bộ số liệu. Cả ba đều đúng, mỗi cấu hình mình chỉ chạy một lần.

Hai điều đáng để ý. Thứ nhất, ở cỡ dữ liệu này, cả ba lần chạy của mình đều cộng đúng, nên đừng coi code execution là thứ "cứu" mọi phép tính. Nó đáng giá hơn ở chỗ khác: tạo file Excel hay Word để tải về, xử lý file lớn (đến 30 MB), và để lại đoạn code đã chạy cho bạn kiểm lại. Thứ hai, cả hai câu trả lời đều tự nhắc rằng hai dòng trùng có thể là hai khoản chi thật. Model chỉ làm đúng việc bạn nhờ; quyết định bỏ dòng nào vẫn là của bạn.
<!-- /BLOCK -->

<!-- BLOCK:callout-skill-plans -->
::: callout verify Skill có trên gói nào? Hai trang chính thức nói hơi khác nhau
Tra ngày 13/12/2026. Help Center ghi Skills có trên các gói Free, Pro, Max, Ultra, Team và Enterprise, với điều kiện đã bật code execution; trang giá của Claude cũng ghi Skills "Yes" cho gói Free. Theo Help Center, gói Free cũng tải skill riêng lên được; tài liệu cho nhà phát triển ghi từ Pro trở lên. Nếu không thấy mục này, hãy kiểm tra lại gói. Skill dựng sẵn (tạo Excel, Word, PowerPoint, PDF) thì dùng được ở mọi gói. Bạn xem trực tiếp ở Customize > Skills (tên mục có thể khác). Với Team và Enterprise, quản trị viên bật skill ở Organization settings > Plugins & skills.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-skill-security -->
::: callout security Skill giống như phần mềm: chỉ cài từ nguồn bạn tin
Skill gồm hướng dẫn và có thể kèm script, nên một skill xấu có thể khiến Claude làm điều bạn không định làm hoặc làm lộ dữ liệu. Help Center khuyên chỉ cài skill từ nguồn đáng tin, kể cả khi skill do đồng nghiệp gửi thì cũng nên xem lại trước khi bật: đọc các file đi kèm, đặc biệt là script, và cảnh giác với chỉ dẫn kết nối tới mạng lạ. Skill do Anthropic cung cấp hoặc do bạn tự viết là điểm khởi đầu ít rủi ro nhất.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-csv -->
**Bước 1: chuẩn bị file.** Chép đoạn dưới đây vào một trình soạn văn bản đơn giản (Notepad, TextEdit ở chế độ văn bản thuần) và lưu thành `chi_tieu.csv`, mã hóa UTF-8 để giữ dấu tiếng Việt. Nếu không lưu được file, bạn có thể dán thẳng vào chat, nhưng khi đó Claude không coi nó là file tải lên.

```
Ngay,Hang_muc,So_tien_VND
2026-11-01,Tiếp khách,1401000
2026-11-01,Điện nước,1032000
2026-11-03,Điện nước,1706000
2026-11-04,Văn phòng phẩm,132000
2026-11-05,Đi lại,864000
2026-11-07,Phần mềm,1973000
2026-11-08,Phần mềm,2006000
2026-11-10,Điện nước,998000
2026-11-13,Phần mềm,571000
2026-11-13,Tiếp khách,1161000
2026-11-13,Tiếp khách,1161000
2026-11-13,Điện nước,1405000
2026-11-15,Tiếp khách,701000
2026-11-15,Tiếp khách,1789000
2026-11-16,Văn phòng phẩm,489000
2026-11-16,Điện nước,1535000
2026-11-17,Phần mềm,2162000
2026-11-17,Văn phòng phẩm,377000
2026-11-17,Văn phòng phẩm,485000
2026-11-18,Phần mềm,1460000
2026-11-18,Tiếp khách,667000
2026-11-18,Điện nước,914000
2026-11-18,Điện nước,1672000
2026-11-19,Điện nước,451000
2026-11-21,Văn phòng phẩm,203000
2026-11-21,Văn phòng phẩm,203000
2026-11-21,Đi lại,204000
2026-11-22,Văn phòng phẩm,552000
2026-11-23,Phần mềm,2122000
2026-11-24,Tiếp khách,1841000
2026-11-26,Điện nước,1338000
2026-11-26,Điện nước,1380000
2026-11-27,Phần mềm,2443000
2026-11-28,Điện nước,929000
2026-11-28,Điện nước,1725000
2026-11-29,Phần mềm,777000
2026-11-29,Văn phòng phẩm,278000
2026-11-29,Văn phòng phẩm,585000
2026-11-29,Đi lại,573000
2026-11-30,Tiếp khách,1724000
```

**Bước 2: tải lên và hỏi.** Mở một chat mới trên claude.ai, kéo file vào ô nhập và gửi prompt:

```
Đây là file chi_tieu.csv (chi tiêu tháng 11, đơn vị đồng). Hãy trả lời ngắn gọn: (1) tổng chi theo từng hạng mục và tổng cộng; (2) có dòng nào trùng hoàn toàn không, nếu có thì nêu dòng nào; (3) tổng cộng sau khi bỏ dòng trùng.
```

**Bước 3: tự kiểm.** Đối chiếu với đáp án chuẩn: Điện nước 15.085.000; Phần mềm 13.514.000; Tiếp khách 10.445.000; Văn phòng phẩm 3.304.000; Đi lại 1.641.000; tổng 43.989.000. Có 2 dòng trùng (13/11 Tiếp khách 1.161.000 và 21/11 Văn phòng phẩm 203.000); sau khi bỏ chúng, tổng là 42.625.000. Claude của bạn có thể trả lời khác mình, vì mỗi lần chạy mỗi khác; hãy ghi lại lần của bạn.

**Bước 4: nhờ tạo file.** Gửi tiếp:

```
Tạo giúp mình một file Excel tải về được, gồm hai sheet: sheet 1 là dữ liệu đã bỏ dòng trùng, sheet 2 là tổng chi theo hạng mục kèm một biểu đồ cột.
```

Mở file Excel và kiểm tra: tổng ở sheet 2 có khớp 42.625.000 không? Bạn có thấy Claude nhắc tới việc chạy code hay dùng skill không? Mỗi người một giao diện, nên chỉ ghi lại điều bạn thấy; không có "đáp án đúng" cho câu hỏi cuối.

**Bước 5: xem skill của bạn.** Vào Customize > Skills (tên mục có thể khác) và xem những skill đang bật. Đừng cài skill từ nguồn bạn không biết chỉ để thử.
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn muốn Claude luôn viết biên bản họp theo cùng một khuôn trình bày và xuất ra file Word. Khái niệm nào sát với việc 'dạy Claude một quy trình' nhất?"
  options:
    - { text: "Skill: một thư mục hướng dẫn mà Claude nạp khi việc khớp mô tả, chạy được trên môi trường code execution.", correct: true, explain: "Skill sinh ra để đóng gói quy trình lặp lại; skill dựng sẵn cho Word, Excel, PowerPoint, PDF còn tự kích hoạt khi yêu cầu khớp." }
    - { text: "Code execution, vì nó chứa sẵn khuôn biên bản của công ty bạn.", correct: false, explain: "Code execution chỉ là nơi Claude chạy code và tạo file; nó không biết khuôn của bạn nếu bạn không đưa vào qua skill, Project hay prompt." }
    - { text: "Chọn model mạnh hơn, vì model mạnh sẽ tự đoán đúng khuôn của bạn.", correct: false, explain: "Model mạnh hơn không biết khuôn riêng của bạn; khuôn phải được cung cấp." }
- id: q2
  prompt: "Trong ví dụ chạy thật của bài, Sonnet 5.5 và Haiku 5.5 không có tool vẫn cộng đúng file chi tiêu 40 dòng. Rút ra nào hợp lý nhất?"
  options:
    - { text: "Ở cỡ dữ liệu nhỏ này, các lần chạy của mình đều cộng đúng; code execution vẫn đáng dùng khi cần file tải về, dữ liệu lớn hoặc muốn kiểm lại đoạn code đã chạy.", correct: true, explain: "Đây là một lần chạy trên 40 dòng, nên bài không khái quát hơn; nhưng nó cho thấy giá trị của code execution nằm ở chỗ khác ngoài việc 'cứu phép cộng'." }
    - { text: "Code execution vô dụng, không bao giờ cần.", correct: false, explain: "Một ví dụ nhỏ không chứng minh điều đó. Tạo file .xlsx, .docx, .pptx, .pdf và xử lý file lớn vẫn cần môi trường chạy code." }
    - { text: "Mọi con số Claude đưa ra đều đúng nên không cần kiểm tra.", correct: false, explain: "Bài vẫn yêu cầu bạn đối chiếu đáp án chuẩn; Claude còn nhắc rằng hai dòng trùng có thể là hai khoản chi thật, tức quyết định cuối cùng là của bạn." }
- id: q3
  prompt: "Một đồng nghiệp gửi bạn một skill tùy chỉnh (file ZIP) 'rất tiện' và bảo bật ngay. Bạn nên làm gì?"
  options:
    - { text: "Xem lại các file bên trong, nhất là script, và chỉ bật nếu bạn tin nguồn gốc và hiểu skill làm gì.", correct: true, explain: "Help Center khuyên chỉ dùng skill từ nguồn đáng tin và đọc các file đi kèm; skill có thể kèm script và chỉ dẫn kết nối mạng." }
    - { text: "Bật ngay, vì skill chỉ là hướng dẫn chữ nên không có rủi ro.", correct: false, explain: "Skill có thể kèm script và chỉ dẫn khiến Claude làm điều ngoài ý bạn hoặc làm lộ dữ liệu." }
    - { text: "Bật ngay nhưng chọn model Haiku cho an toàn.", correct: false, explain: "Chọn model không thay đổi việc skill có thể chứa nội dung xấu." }
- id: q4
  prompt: "Bạn dùng gói Free. Điều nào đúng theo tài liệu chính thức tra ngày 13/12/2026?"
  options:
    - { text: "Code execution và tạo file có ở Free; skill dựng sẵn dùng được; theo Help Center Free cũng tải skill riêng lên được, còn tài liệu nhà phát triển ghi từ Pro trở lên, nên nếu không thấy mục này hãy kiểm tra lại gói.", correct: true, explain: "Hai nguồn chính thức nói hơi khác nhau về việc tải skill tùy chỉnh trên Free, nên bài không khẳng định tuyệt đối và dặn bạn xem trực tiếp ở Customize > Skills." }
    - { text: "Free không có code execution và không có skill nào.", correct: false, explain: "Help Center và trang giá đều ghi code execution/tạo file và Skills có ở gói Free." }
    - { text: "Free có Research và Claude Code, chỉ thiếu Skills.", correct: false, explain: "Theo trang giá, Free không có Research và không có Claude Code; nhưng có Skills và code execution." }
:::
<!-- /BLOCK -->
