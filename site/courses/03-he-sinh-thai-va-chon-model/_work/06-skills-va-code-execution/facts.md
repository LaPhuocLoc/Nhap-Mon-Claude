# facts.md — 06-skills-va-code-execution

Ngày tra: 2026-12-13. Mọi URL dưới đây đã được mở và đọc ngày 2026-12-13. Tên mục trên giao diện có thể đổi; khi nhắc trong bài hãy thêm "(tên mục có thể khác)".

[F1] Code execution và tạo file ("Code execution and file creation") có cho mọi người dùng claude.ai, kể cả gói Free. Trên Free, Pro, Max, Ultra tính năng được bật mặc định; trên Team cũng bật mặc định (chủ sở hữu tổ chức có thể tắt); trên Enterprise bật mặc định cho tổ chức mới nhưng quyền truy cập mạng của sandbox tắt mặc định. Bật/tắt trên web và desktop: Settings > Capabilities ("Enable file creation"); trên điện thoại: Settings > Capabilities. Trong layout Settings mới, mục này tên là "Create and edit files". Team/Enterprise: Organization settings > Capabilities.
Nguồn: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude ; https://support.claude.com/en/articles/12512180-use-skills-in-claude . Tra 2026-12-13.

[F2] Định dạng file Claude tạo được: Excel (.xlsx), PowerPoint (.pptx), Word (.docx), PDF; cũng tạo được script Python và ảnh biểu đồ PNG. Có thể tải về hoặc lưu vào Google Drive. Giới hạn: tối đa 30 MB mỗi file, cho cả tải lên lẫn tải xuống; giới hạn này chỉ áp cho tính năng tạo/sửa file (file gửi tới hoặc lưu từ app kết nối có giới hạn khác; trang Projects không nêu giới hạn dung lượng, nên KHÔNG suy rộng 30 MB cho project knowledge). Có thể tải lên CSV, TSV và các file khác để Claude phân tích và vẽ biểu đồ; Claude có thể chạy phân tích, dựng model máy học, tạo báo cáo kèm biểu đồ.
Nguồn: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude . Tra 2026-12-13.

[F3] Cảnh báo bảo mật của Help Center: kẻ xấu có thể giấu chỉ dẫn trong file hoặc trang web bên ngoài để lừa Claude chạy code không tin cậy hoặc làm lộ dữ liệu; Anthropic khuyên theo dõi Claude khi dùng tính năng này. Quyền truy cập mạng của sandbox: Team và Enterprise chọn được "không có", "chỉ package manager" (mặc định của Team), "package manager cộng tên miền chỉ định" hoặc "mọi tên miền" (rủi ro nhất). "Disabling network access prevents code in Claude's sandboxed environment from sending data out" (connector và artifact vẫn có thể gửi dữ liệu). Với Free/Pro/Max/Ultra, mạng được bật để Claude cài package từ nguồn được duyệt.
Nguồn: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude . Tra 2026-12-13.

[F4] Skills là gì: "folders of instructions, scripts, and resources that Claude loads dynamically" để làm tốt các việc chuyên biệt. Có trên gói Free, Pro, Max, Ultra, Team, Enterprise (Help Center) và trong Claude Code. Yêu cầu: phải bật code execution. Skill dựng sẵn của Anthropic phục vụ tạo tài liệu Excel, Word, PowerPoint, PDF; "Claude invokes them automatically when relevant". Skill tùy chỉnh: người dùng hoặc tổ chức tự tạo, viết hướng dẫn bằng Markdown, có thể đính kèm script chạy được. Team/Enterprise: chủ sở hữu có thể cấp sẵn skill cho cả tổ chức. Có skill của đối tác (Notion, Figma, Atlassian…) dùng cùng connector. Claude tự chọn skill liên quan và chỉ nạp phần cần cho việc đang làm ("progressive disclosure") để tránh làm đầy context window.
Nguồn: https://support.claude.com/en/articles/12512176-what-are-skills . Tra 2026-12-13.

[F5] Cách bật và dùng Skills trong claude.ai: Free/Pro/Max/Ultra: Settings > Capabilities, bảo đảm "Code execution and file creation" (layout mới: "Create and edit files") đang bật; mọi gói: vào Customize > Skills, bật/tắt từng skill bằng công tắc cạnh tên skill; skill tắt thì Claude không dùng. Help Center: Free/Pro/Max/Ultra "can enable example skills and upload your own" ở Customize > Skills. Team/Enterprise: admin bật skill ở Organization settings > Plugins & skills (Settings > Capabilities của cá nhân không phải đường dẫn admin). Trang không mô tả dấu hiệu nào trên màn hình cho biết skill đang chạy. Skill dựng sẵn tự kích hoạt: ví dụ yêu cầu một bản trình bày về kết quả quý 3 sẽ kích hoạt skill PowerPoint nếu đang bật. Nếu Claude không dùng skill: kiểm tra đã bật chưa, mô tả đã nói rõ khi nào dùng chưa, hoặc nêu tên skill trong yêu cầu ("Use my brand guidelines skill to create a presentation").
Nguồn: https://support.claude.com/en/articles/12512180-use-skills-in-claude . Tra 2026-12-13.

[F6] Cảnh báo về Skills (Help Center): "Only install skills only from trusted sources" (nguyên văn có lặp từ); xem lại skill từ nguồn kém tin cậy, kể cả skill đồng nghiệp chia sẻ, trước khi bật; đọc các file đi kèm (code phụ thuộc, script, ảnh); cảnh giác với chỉ dẫn kết nối tới mạng không tin cậy. Rủi ro chính: prompt injection ("allows Claude to be manipulated to execute unintended actions") và rò rỉ dữ liệu; skill có thể yêu cầu cài package hoặc phần mềm bên thứ ba. Enterprise có thể bật quét skill.
Nguồn: https://support.claude.com/en/articles/12512180-use-skills-in-claude ; https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview (mục Security considerations: "Use Skills only from trusted sources: those you created yourself or obtained from Anthropic"). Tra 2026-12-13.

[F7] Cấu trúc một skill tùy chỉnh: một thư mục chứa ít nhất một file hướng dẫn tên SKILL.md (tài liệu platform viết "SKILL.md"; trang Help Center "How to create custom skills" viết thường "skill.md"; bài chỉ nói "file SKILL.md" và không phân biệt chữ hoa thường), mở đầu bằng frontmatter YAML có `name` và `description` (bắt buộc); `description` phải nói skill làm gì và khi nào dùng vì Claude dựa vào đó để quyết định có dùng skill hay không. Đóng gói: ZIP có thư mục skill ở gốc (không nằm trong thư mục con). Sau khi tải lên: bật skill ở Customize > Skills và thử bằng prompt đáng ra phải kích hoạt nó. Trang không mô tả chi tiết màn hình tải lên, nên bài KHÔNG hướng dẫn từng cú bấm.
Nguồn: https://support.claude.com/en/articles/12512198-how-to-create-custom-skills ; https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview . Tra 2026-12-13.

[F8] Cách Skills nạp vào context (tài liệu platform): tầng 1 "metadata" (name + description) luôn nằm trong system prompt, khoảng 100 token mỗi skill; tầng 2 phần thân SKILL.md chỉ nạp khi yêu cầu khớp mô tả, dưới 5 nghìn token; tầng 3 file đính kèm và script chỉ nạp khi cần, với script chỉ phần kết quả chạy đi vào context. Đây là lý do cài nhiều skill không làm đầy context window ngay.
Nguồn: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview (mục How Skills work). Tra 2026-12-13.

[F9] KHÁC BIỆT GIỮA CÁC TRANG CHÍNH THỨC (phải nói thẳng, không chọn bừa; tra 2026-12-13): Help Center (12512176) ghi Skills có trên Free, Pro, Max, Ultra, Team, Enterprise; trang giá claude.com/pricing ghi "Skills: Yes" cho cả Free; nhưng tài liệu platform ghi tải skill tùy chỉnh (zip) lên claude.ai "Available on Pro, Max, Ultra, Team, and Enterprise plans with code execution enabled". Help Center (12512180) còn nói thẳng: "Free, Pro, Max, and Ultra: You can enable example skills and upload your own". Như vậy hai nguồn sản phẩm (Help Center và trang giá) nói Free dùng được kể cả tải lên; chỉ tài liệu nhà phát triển nói Pro trở lên. Cách viết trong bài (dùng đúng câu này): "Theo Help Center, gói Free cũng tải skill riêng lên được; tài liệu cho nhà phát triển ghi từ Pro trở lên. Nếu không thấy mục này, hãy kiểm tra lại gói." Không khẳng định tuyệt đối. Description tối đa: Help Center ghi 200 ký tự, platform ghi 1.024 ký tự (mâu thuẫn), bài không nêu giới hạn ký tự.
Nguồn: https://support.claude.com/en/articles/12512176-what-are-skills ; https://claude.com/pricing ; https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview . Tra 2026-12-13.

[F10] Skill tùy chỉnh không đồng bộ giữa các nơi dùng: skill tải lên claude.ai phải tải lên riêng cho API; skill của Claude Code là file trên máy và tách biệt với claude.ai.
Nguồn: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview (mục Cross-surface availability). Tra 2026-12-13. (Khóa 7 "Agent Skills" sẽ đi sâu; bài này chỉ nhắc một dòng.)

[F11] Trang giá: Free: Skills có, Code execution và file creation có, Research không, Claude Code không; Pro, Max, Ultra: tất cả đều có.
Nguồn: https://claude.com/pricing . Tra 2026-12-13.

[F12] CHẠY THẬT — phân tích một file chi tiêu. Dữ liệu: file `chi_tieu.csv` 40 dòng (không tính tiêu đề), cột Ngay, Hang_muc, So_tien_VND, do người soạn sinh bằng script Python (seed 2026), 5 hạng mục, cố ý chèn 2 dòng trùng hoàn toàn (13/11 Tiếp khách 1.161.000 và 21/11 Văn phòng phẩm 203.000). Đáp án chuẩn tính bằng script: Điện nước 15.085.000; Phần mềm 13.514.000; Tiếp khách 10.445.000; Văn phòng phẩm 3.304.000; Đi lại 1.641.000; tổng 43.989.000; sau khi bỏ 2 dòng trùng: 42.625.000 (Tiếp khách còn 9.284.000, Văn phòng phẩm còn 3.101.000).
Prompt (cùng cho cả ba lần chạy):
```
Đây là file chi_tieu.csv (chi tiêu tháng 11, đơn vị đồng). Hãy trả lời ngắn gọn: (1) tổng chi theo từng hạng mục và tổng cộng; (2) có dòng nào trùng hoàn toàn không, nếu có thì nêu dòng nào; (3) tổng cộng sau khi bỏ dòng trùng.
```
Lệnh (thư mục tạm mới, ngày 2026-12-13, mỗi cấu hình đúng 1 lần):
- Không tool (nội dung CSV dán dưới prompt): `claude -p --model <claude-haiku-5-5 | claude-sonnet-5-5> --tools "" --setting-sources "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --output-format json "<prompt>\n\n<nội dung CSV>"`
- Có tool Bash (file nằm trong thư mục làm việc, prompt thêm câu "Đọc file chi_tieu.csv trong thư mục hiện tại."): `claude -p --model claude-sonnet-5-5 --tools "Bash" --allowedTools "Bash" --setting-sources "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --output-format json "<prompt>"`
Kết quả: CẢ BA lần đều đúng toàn bộ số liệu và tìm đúng 2 dòng trùng. Hai lần không tool trả lời trong một lượt (khoảng 8–9 giây); lần có Bash dùng 4 lượt (Claude tự chạy lệnh). Giới hạn của ví dụ: đây là Claude Code CLI, không phải sandbox trong claude.ai; mỗi cấu hình chỉ chạy một lần; file chỉ 40 dòng.
Hàm ý cho bài: ở cỡ dữ liệu này model mới tự cộng đúng cả khi không có tool. Bài KHÔNG được nói "Claude tính nhẩm sẽ sai". Lý do vẫn nên dùng code execution (lập luận của người soạn, không phải số liệu): (a) cần file .xlsx/.pptx/.docx/.pdf tải về thật (F2); (b) file lớn hơn nhiều (đến 30 MB, F2); (c) kết quả kiểm lại được vì có đoạn code đã chạy; (d) việc làm sạch/biến đổi dữ liệu nhiều bước. Người học tự kiểm bằng đáp án chuẩn ở trên.
Output nguyên văn từng lần chạy:

#### Run C1: Haiku 5.5, không tool, CSV dán trong prompt
thời gian (duration_ms do CLI báo): 7982 ms; số lượt: 1; output_tokens: 2259; thinking_tokens: 1884
Output nguyên văn:
```
**(1) Tổng chi theo hạng mục (trước khi bỏ trùng)**

| Hạng mục | Tổng (đồng) |
|---|---|
| Tiếp khách | 10.445.000 |
| Điện nước | 15.085.000 |
| Văn phòng phẩm | 3.304.000 |
| Đi lại | 1.641.000 |
| Phần mềm | 13.514.000 |
| **Tổng cộng** | **43.989.000** |

**(2) Dòng trùng hoàn toàn**

- 2026-11-13, Tiếp khách, 1.161.000 (dòng 10 và 11)
- 2026-11-21, Văn phòng phẩm, 203.000 (dòng 25 và 26)

**(3) Tổng cộng sau khi bỏ dòng trùng: 42.625.000 đồng**

Các dòng trùng đã bỏ tổng cộng 1.364.000 đồng. Sau khi bỏ, Tiếp khách còn 9.284.000 và Văn phòng phẩm còn 3.101.000.
```

#### Run C2: Sonnet 5.5, không tool, CSV dán trong prompt
thời gian (duration_ms do CLI báo): 8860 ms; số lượt: 1; output_tokens: 1640; thinking_tokens: 1150
Output nguyên văn:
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

#### Run C3: Sonnet 5.5, có tool Bash, file chi_tieu.csv nằm trong thư mục làm việc
thời gian (duration_ms do CLI báo): 8486 ms; số lượt: 4; output_tokens: 916; thinking_tokens: 0
Output nguyên văn:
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

## Ý đã BỎ vì không kiểm chứng được hoặc bị chính ví dụ chạy thật bác bỏ
- Bản cũ: "model sinh chữ bằng dự đoán từ nên với phép tính dễ tạo ra con số trông hợp lý nhưng sai". Không có nguồn chính thức nào đã tra, và ở lần chạy này model không có tool vẫn cộng đúng. Bỏ; thay bằng lập luận về file tải về, cỡ dữ liệu, khả năng kiểm lại.
- Bản cũ: "Skills giúp giảm sai lệch nhưng không loại bỏ; rà soát vẫn bắt buộc": đây là lời khuyên hợp lý nhưng không có nguồn nên chỉ ghi là lời khuyên của người soạn.
- Bản cũ: "Skills tồn tại ở cấp tài khoản, không nằm trong Project": không tra được trang nào xác nhận lại hôm nay, bỏ.
- Bản cũ: "Memory là một lớp ngang hàng với Skills/Code Execution" và mô hình "bốn lớp": Memory đã có bài riêng (bài 05) và phần dọn dẹp ở bài 08; bài này chỉ có hai khái niệm (skill và code execution).
- Bản cũ: tham chiếu "Học phần 6" đánh giá Skill bên thứ ba: bỏ (không có trong lộ trình hiện tại).
- Không mô tả từng cú bấm tải skill tùy chỉnh lên claude.ai vì Help Center không mô tả màn hình đó (F7).
- Không có ví dụ chạy thật cho việc "Claude dùng Skill trong claude.ai" vì người soạn không điều khiển được giao diện claude.ai; phần đó là bài "thử ngay" cho người học.
