# Thiết kế: Làm lại bộ khóa "Làm chủ Claude thực chiến" (hướng C)

- Ngày: 13/12/2026
- Trạng thái: **đã duyệt** (tác giả chốt 13/12/2026, sau khi xem lại thứ tự khóa và lối học không cần API)
- Đầu vào:
  - `TONG_HOP_REVIEW.md`: review 11 khóa và phân tích lần 2;
  - `kiem_ke/*.csv`: kiểm kê ảnh, lệnh và ví dụ;
  - `review_chi_tiet/`: review chi tiết từng khóa;
  - `ab_test_van_phong/`: bài A/B mù về văn phong.

## 1. Mục đích và lý do

Repo `LaPhuocLoc/Nhap-Mon-Claude` (private) là bản dịch tiếng Việt của 11 khóa Anthropic Academy, gồm 117 bài. Review cho thấy phần chữ tạm ổn (tiếng Việt khoảng 7/10), còn những phần làm nên một khóa học thì hỏng hoặc thiếu:
- quiz rỗng ở 7/11 khóa;
- widget tương tác chết;
- không có tài nguyên thực hành chạy được;
- ảnh toàn tiếng Anh, có 7 slide ghi "CONFIDENTIAL";
- model và tính năng lỗi thời;
- không ghi nguồn.

Bản gốc miễn phí và bằng tiếng Anh, nên chỉ dịch lại thì không đủ giá trị. Khóa học phải có thứ bản gốc không có: thực hành chạy được thật, nội dung cập nhật và kiểm chứng, minh họa tiếng Việt, văn tiếng Việt tự nhiên, và lệnh cho cả macOS lẫn Windows.

## 2. Mục tiêu, không làm, phản mục tiêu

**Mục tiêu**
- Mỗi khóa có quiz với giải thích cho từng lựa chọn, và mỗi bài có câu kiểm tra nhanh.
- Mỗi bài thực hành có điểm xuất phát, lời giải, và lệnh tự kiểm "đã làm đúng chưa". Chạy được trên macOS và Windows.
- Không còn ảnh gốc nào. Mọi minh họa được vẽ lại bằng code, lấy từ output thật, hoặc chụp lại từ app thật.
- Văn tiếng Việt tự nhiên, thuật ngữ nhất quán, mỗi bài ghi ngày kiểm chứng.
- Mở offline được: nhấp đúp file html là đọc, không cần Internet. Riêng các bài cần gọi API thì ghi rõ.

**Không làm (trong đợt này)**
- Không làm LMS, tài khoản, chứng chỉ hay theo dõi tiến độ người học.
- Không làm video.
- Không công khai repo trước khi xử lý xong phần bản quyền và ghi nguồn.

**Phản mục tiêu** (chạy được nhưng vẫn coi là thất bại nếu rơi vào một trong các trường hợp sau)
- Trông như tài liệu chính thức của Anthropic.
- Có công ty hay nhân vật bịa kèm câu chuyện và số liệu giả.
- Có bài thực hành mà người học không tự chạy được.
- Văn đọc lên vẫn ra giọng dịch.
- Có lệnh trong bài chưa từng được chạy thử.

## 3. Ràng buộc

- Máy làm việc là MacBook. Lệnh chính chạy thật trên macOS. Phần Windows được kiểm qua CI (GitHub Actions `windows-latest`). Chỗ nào chưa kiểm được thì ghi rõ trong bài.
- Phần văn xuôi do `agy -p` viết (Gemini, khoảng 8 giây mỗi lượt). Claude điều phối và chịu trách nhiệm phần kỹ thuật.
- **Người học mặc định có gói Claude trả phí từ Pro trở lên** (tác giả chốt 13/12/2026). Các bài thực hành dùng Claude Code trực tiếp, không làm nhánh riêng cho gói Free. Trang cài đặt và đầu mỗi khóa ghi rõ yêu cầu này.
- **Không mặc định người học có Claude API.** API tính tiền riêng qua Claude Console và không nằm trong gói Pro/Max. Vì vậy chỉ khóa 8 cần API để thực hành, và khóa đó vẫn phải học trọn được khi không có API. Mọi bài thuộc khóa 1–7 không được đòi API key.
- Output HTML phải chạy được qua `file://`: không CDN, không `fetch` file JSON, font tự host.
- Markdown là nguồn duy nhất. HTML được sinh ra từ Markdown.
- Model hiện hành (12/2026): Claude 5 gồm `claude-fable-5-2`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`. Các tên này chỉ ghi ở một chỗ là `shared/models.md`.

## 4. Các hướng đã cân nhắc

| Quyết định | Các phương án | Đã chọn | Lý do |
|---|---|---|---|
| Hướng tổng thể | A. Chỉ sửa bản dịch · B. Viết lại toàn bộ · C. Lai | **C** | A ít giá trị và vẫn còn rủi ro bản quyền. B quá tốn công. C làm sâu những phần tạo khác biệt. |
| Nền thực hành (khóa 4–8 mới) | Repo lab tự dựng · Fork repo open-source | **Repo lab tự dựng** | Ổn định, cài sẵn lỗi đúng chỗ cần dạy, CI kiểm được, mỗi bài có điểm xuất phát rõ. |
| Ai viết phần văn | Claude · agy (Gemini) | **agy viết văn, Claude dựng khung và kiểm chứng** | Bài A/B mù: tác giả thích giọng văn của agy, thích bố cục của Claude. |
| Tài nguyên thực hành cũ | Giữ và sửa · Làm lại | **Làm lại hết** | Hầu hết không tồn tại (Meridian, lcut, TaskFlow) hoặc đã cũ (zip MCP). Chỉ giữ mục tiêu kỹ năng của từng bài. |
| Minh họa | Giữ ảnh gốc · Vẽ lại | **Vẽ lại hoặc lấy từ nguồn thật** | Xử lý được bản quyền, có tiếng Việt, nhẹ, sửa được. |
| Nhận diện thị giác | Dùng nguyên design system của Anthropic · Nhận diện riêng theo tinh thần đó | **Nhận diện riêng** | Tránh bị nhầm là tài liệu chính thức. Font của Anthropic không được phép dùng. |
| Quan hệ giữa các khóa | Mỗi khóa tự đứng · Nối tiếp nhau | **Nối tiếp nhau** | Tác giả muốn một lộ trình liền mạch. Tag điểm xuất phát của repo lab vẫn cho người học vào giữa chừng. |
| Vị trí khóa Claude API | Đứng đầu nhóm kỹ thuật (như bản gốc) · Đứng cuối nhóm kỹ thuật | **Đứng cuối** | Không ai phải dừng giữa lộ trình vì thiếu API. Đi theo mạch "dùng Claude → mở rộng Claude → đưa Claude vào sản phẩm của mình". |
| Bài thực hành | Bài tập rời từng khóa · Một web app thật lớn dần qua các khóa | **Một web app thật** | Thực chiến hơn và nối các khóa lại với nhau. Kiểm soát quy mô theo 6.5. |
| Người học không có API | Bỏ qua khóa API · Lối "đọc hiểu" kèm chế độ replay | **Lối đọc hiểu + replay** | Vẫn học đầy đủ kiến thức và vẫn chạy được app, chỉ không đặt được câu hỏi tùy ý. |

## 5. Quyết định đã chốt với tác giả

1. **Minh họa.** Gỡ toàn bộ 131 ảnh và thay theo bảng kiểm kê (`kiem_ke/img_inventory_*.csv`):
   - bỏ hẳn 16 ảnh;
   - chuyển 13 ảnh thành code block;
   - vẽ lại 25 sơ đồ bằng SVG;
   - chuyển 22 slide thành component HTML;
   - thay 30 ảnh terminal bằng khối terminal dựng từ lệnh chạy thật;
   - chụp lại 8 ảnh từ app thật;
   - mockup 17 ảnh. Riêng 16 mockup Meridian (khóa 05 cũ) sẽ biến mất: ảnh của khóa 8 mới là ảnh chụp chính web app của người học.

   Có 18 ảnh chứa thông tin mà phần chữ không có. Thông tin đó phải được đưa vào phần chữ của bài.
2. **Lệnh.** macOS là bản chính, Windows (PowerShell) nằm trong tab hoặc ghi chú đi kèm. Kiểm kê: 36 chỗ chỉ có macOS, 2 chỗ gán sai hệ điều hành, 4 chỗ mang đường dẫn `C:\Users\lewis`. Còn thiếu lệnh cài Node, Python, uv, jq cho cả hai hệ điều hành.
3. **Ví dụ.** Chỉ dùng ví dụ thuộc một trong ba loại:
   - (a) có thật và công khai, kèm nguồn;
   - (b) do người học tự dựng trong bài;
   - (c) chỉ là nhãn tiếng Anh tối thiểu trong đề thực hành, không kèm câu chuyện.

   Bỏ 2 công ty Việt bịa ở khóa 10 và hệ sinh thái Meridian. Bối cảnh Việt Nam chỉ lấy từ thứ có thật: giá quy ra VND, pháp luật dữ liệu Việt Nam, xử lý văn bản tiếng Việt.
4. **Bài thực hành** làm lại từ đầu, trên một repo lab tự dựng.
5. **Văn xuôi.** agy viết. Prompt cho agy nhẹ, không ép quá nhiều luật làm mất tự nhiên.
6. **Các khóa nối tiếp nhau** theo lộ trình 9 khóa ở mục 5A. Khóa sau giả định người học đã học khóa trước.
7. **Khóa Claude API chuyển xuống cuối nhóm kỹ thuật** và có hai lối học: thực hành (có API) hoặc đọc hiểu (không có API).
8. **Bài thực hành là một web app thật** được dựng và phát triển dần từ khóa 4 đến khóa 8. Đến khóa 8, app có thêm chatbot dùng Claude API.

## 5A. Lộ trình 9 khóa (thứ tự học = thứ tự làm lại)

| Khóa mới | Nguồn từ bộ cũ | Cần gì để thực hành | Repo lab |
|---|---|---|---|
| 1. Bản chất và giới hạn của AI | 01 | claude.ai | (không) |
| 2. Tư duy làm chủ AI khi xây sản phẩm | 02 (bỏ dự án phòng khám) | claude.ai | Người học viết bản mô tả sản phẩm (brief) cho web app sẽ dựng ở khóa 4 |
| 3. Hệ sinh thái Claude và chọn model | 03 + 04 | claude.ai | (không) |
| 4. Claude Code nhập môn | 06 | Pro+ và Claude Code | **Dựng web app** từ brief: CRUD, test, git |
| 5. Claude Code thực chiến | 07, trừ phần Agent SDK | Pro+ | Hook, permission, headless `claude -p`, CI cho app |
| 6. MCP: nối Claude với hệ thống của bạn | 08, phần server | Pro+ | Viết MCP server cho dữ liệu của app, dùng từ Claude Code: tool, resource qua `@`, prompt qua `/` |
| 7. Agent Skills | 09 | Pro+ | Skill và plugin cho các quy trình của app |
| 8. Xây ứng dụng với Claude API | 05 + phần client của 08 + Agent SDK của 07 | **API key (không bắt buộc)** | **Thêm chatbot vào web app**: messages, streaming, tool use, agent loop, MCP client |
| 9. Triển khai Claude trong doanh nghiệp | 10 + 11 | (không) | (không) |

**Vì sao thứ tự này ổn** (đã rà lại):
- **Không có chỗ nghẽn vì API.** Khóa 1–7 chỉ cần claude.ai hoặc Claude Code (gói Pro+). Thiếu API chỉ ảnh hưởng phần thực hành của khóa 8, và khóa 8 có lối đọc hiểu.
- **Phụ thuộc kiến thức đi đúng chiều.**
  - Khóa 4–5 dạy dùng công cụ.
  - Khóa 6–7 dạy mở rộng công cụ đó. MCP server và skill đều chạy trong Claude Code, không cần API.
  - Khóa 8 dạy đưa Claude vào sản phẩm của chính mình. Các khái niệm tool use và agent loop ở khóa 8 người học đã gặp trong thực tế ở khóa 4–7 (Claude Code gọi tool, chạy vòng lặp agent), nên khóa 8 giải thích được "bên dưới nó hoạt động thế nào".
- **Đã xử lý hai chỗ bộ cũ bị vướng:**
  - Khóa MCP cũ bắt viết client gọi API. Nay phần client chuyển sang khóa 8.
  - Khóa 02 cũ bắt build và deploy trước khi học công cụ. Nay khóa 2 chỉ viết brief, việc dựng app để sang khóa 4.
- **Rủi ro còn lại:**
  - Khóa 3 có một mục giới thiệu Claude Platform/API trước khi người học dùng tới. Chấp nhận, vì đó chỉ là bản đồ tổng quan.
  - Một số mục ở khóa 5 (GitHub Actions) có thể cần token. Dùng token của gói subscription nếu cách đó được hỗ trợ (cần kiểm chứng); nếu không thì gắn nhãn "cần API key" và cho xem kết quả chạy thật đã ghi lại.

**Lối học không có API (áp cho khóa 8 và mọi mục gắn nhãn "cần API key"):**
- Mỗi bài tập API có phần "Kết quả chạy thật": request và response JSON ghi lại từ lần chạy thật, cùng khối terminal phát lại (replay có chuyển động như đang gõ, chạy offline). Đây là phần thay thế cho video.
- Web app có `LLM_PROVIDER=replay`: phát lại các phản hồi thật đã ghi cho một bộ câu hỏi mẫu. Người học vẫn chạy được chatbot, thấy streaming và log tool call. Với câu hỏi ngoài bộ mẫu, app báo rõ là chưa có bản ghi, không bịa câu trả lời.
- Quiz và phần giải thích của khóa 8 không phụ thuộc API.
- Người có API key thì chuyển sang `LLM_PROVIDER=anthropic`. Bài mặc định dùng `claude-haiku-5-5` cho rẻ, và ghi ước tính chi phí lấy từ trang giá chính thức tại thời điểm viết.
- Video thật vẫn nằm ngoài phạm vi đợt này. Có thể bổ sung sau, trên nền các bản ghi replay.

## 6. Thiết kế hệ thống (dùng chung cho mọi khóa)

### 6.1 Bố cục nguồn
```
shared/
  models.md          # ID và lineup model, ngày cập nhật: nguồn duy nhất
  glossary.md        # thuật ngữ: Anh → cách dùng trong bài, cách KHÔNG dùng
  style.md           # vài nguyên tắc văn phong ngắn (cho người, cho agy)
design/
  tokens.css         # màu, font, khoảng cách, bo góc (nhận diện riêng)
  fonts/             # font tự host, hỗ trợ đầy đủ tiếng Việt
  components.css
  quiz.js            # engine quiz offline, không phụ thuộc thư viện ngoài
courses/<NN_slug>/
  course.md          # frontmatter: tên, mô tả, thời lượng tính tự động, tiên quyết
  lessons/<NN>_<slug>.md
  diagrams/*.svg     # sơ đồ dạng SVG, dùng được cả trong md lẫn html
  captures/*.txt     # transcript terminal thật, đã che thông tin cá nhân
  quiz.yaml          # câu hỏi, lựa chọn, đáp án, giải thích từng lựa chọn
labs/                # nguồn của các repo lab (xem 6.5)
tools/               # build, lint, capture, kiểm link
dist/                # HTML sinh ra (không sửa tay)
```

### 6.2 Component trong bài (cú pháp mở rộng Markdown, builder chọn)
- **Khối terminal**: lấy từ `captures/*.txt`. Trong HTML hiển thị dạng terminal. Trong md thành khối ```` ```console ````.
- **Tab hệ điều hành**: macOS / Windows. Mỗi tab có nhãn đã kiểm thử: `macOS ✓ 2026-12-xx`, `Windows ✓ CI`, hoặc `chưa kiểm thử`.
- **Callout**: lưu ý, cảnh báo bảo mật, "cần kiểm chứng".
- **Hình**: nhúng SVG kèm chú thích tiếng Việt và alt text.
- **Câu kiểm tra nhanh**: 1–3 câu cuối bài. Trong md dùng `<details>`, trong HTML dùng engine quiz.
- **Bài thực hành**: gồm mục tiêu, lệnh checkout điểm xuất phát, các bước làm, lệnh tự kiểm, và đường dẫn tới lời giải.

### 6.3 Quy trình viết một bài
1. **Claude dựng khung** (`outline`): mục tiêu bài, các mục và vai trò của từng mục (giải thích / ví dụ / lời khuyên…). Kèm bảng dữ kiện (`facts`): mỗi ý kỹ thuật có link docs và ngày tra. Code và lệnh đã chạy thật được thay bằng placeholder `{{CODE:n}}` và `{{CMD:n}}`.
2. **agy viết văn**: nhận khung, bảng dữ kiện, tóm tắt `style.md` (vài dòng) và đối tượng người học. Luật cứng chỉ gồm:
   - giữ nguyên placeholder;
   - không thêm dữ kiện ngoài bảng;
   - không bịa công ty;
   - xưng "mình – bạn".

   Ngoài mấy luật đó, agy viết tự do.
3. **Claude ghép và kiểm chứng**:
   - thay placeholder bằng code thật;
   - kiểm tra mọi placeholder còn nguyên;
   - đối chiếu từng câu có dữ kiện với bảng dữ kiện;
   - sửa lỗi kỹ thuật bằng chỉnh tối thiểu, không viết lại giọng văn.
4. **Lint tự động**:
   - thuật ngữ theo `glossary.md`;
   - ID model chỉ được lấy từ `models.md`;
   - danh sách cấm (đường dẫn giảng viên, `CONFIDENTIAL`, `sjwc`, `csrf`);
   - kiểm link;
   - kiểm frontmatter (ngày kiểm chứng, thời lượng).
5. **Render và đọc thử**: build HTML, chụp kiểm tra giao diện, rồi tác giả duyệt.

### 6.4 Quy trình minh họa
- **Sơ đồ và slide**: vẽ bằng SVG hoặc HTML theo `design/tokens.css`, icon Lucide nhúng inline. Sơ đồ dùng lại nhiều lần được dựng thành một file duy nhất.
- **Terminal**: chạy lệnh thật trong repo lab bằng script `tools/capture`, lưu transcript, tự động che username, đường dẫn home, email và key. Ghi phiên bản công cụ và ngày chụp.
- **Ảnh chụp app** (VS Code, JetBrains, MCP Inspector, Claude Code desktop, claude.ai): chụp từ app thật bằng tài khoản demo hoặc đã che thông tin, kèm chú thích có callout HTML.
- **Mockup**: chỉ dùng khi không chụp thật được. Gắn nhãn "Giao diện minh họa", không sao chép logo.

### 6.5 Repo lab: một web app lớn dần qua khóa 4–8
- **Ứng dụng**: một web app nhỏ mà người học thật sự dùng được cho bản thân, tên tiếng Anh, không gắn câu chuyện công ty nào.
  - Đề xuất của Claude: **app quản lý chi tiêu cá nhân bằng VND**. App có CRUD để luyện Claude Code, có dữ liệu số để MCP và chatbot dùng tool truy vấn (ví dụ "tháng này mình tiêu cho ăn uống bao nhiêu?"), có quy trình đáng đóng gói thành skill (báo cáo tháng, thêm danh mục), và có bối cảnh Việt Nam thật (VND, chữ tiếng Việt).
  - Builder có thể đề xuất ứng dụng khác nếu đáp ứng cùng các tiêu chí đó.
- **Công nghệ** (tác giả chốt 13/12/2026, sau khi xem lại): **TypeScript cho cả khóa 4–8**.
  - Next.js (App Router), Tailwind CSS, shadcn/ui, icon Lucide, biểu đồ shadcn/Recharts.
  - SQLite qua một ORM nhẹ. Builder chọn driver cài được trên Windows mà không cần build tools, và ghim phiên bản.
  - Test bằng Vitest, cộng một bài smoke Playwright.
  - Claude API dùng `@anthropic-ai/sdk` (khóa 8), MCP server dùng TypeScript SDK chính thức (khóa 6).
  - Giao diện app thiết kế bằng skill **ui-ux-pro-max** để đạt mức sản phẩm thật, không phải mức demo.
  - Lý do chọn: Node không phải trở ngại thật, vì khóa MCP đằng nào cũng cần Node cho MCP Inspector. Một ngôn ngữ xuyên suốt khóa 4–8 giúp người học không phải đổi ngữ cảnh. Hệ sinh thái giao diện (shadcn, Tailwind) đẹp và chuẩn nghề nhất. Claude Code làm việc với stack này rất tốt.
  - Đã cân nhắc và bỏ:
    - Python + HTMX: giao diện khó đẹp.
    - Vite + React + backend riêng: hai tiến trình, nối dây phức tạp hơn cho người mới.
- **Vì sao app quản lý chi tiêu là lựa chọn đúng** (đã so với app ghi chú/bookmark, quản lý công việc, công thức nấu ăn, theo dõi thói quen):
  - Ai cũng hiểu ngay, không cần giải thích bối cảnh.
  - Mô hình dữ liệu đơn giản: khoản chi, danh mục, ngân sách.
  - Có số liệu để tổng hợp, nên tool use, MCP và chatbot đều có việc thật để làm.
  - Có dashboard và biểu đồ, đất diễn để luyện giao diện.
  - Có bối cảnh Việt Nam thật mà không phải bịa: VND, danh mục tiếng Việt, và nhập bằng câu tự nhiên kiểu "cà phê 35k sáng nay". Đây là bài học structured output hay nhất ở khóa 8.
  - Rủi ro: dữ liệu tài chính cá nhân. Xử lý bằng cách app có dữ liệu mẫu sinh sẵn, và bài nào dùng dữ liệu thật thì có cảnh báo trước khi người học đưa sao kê ngân hàng thật cho Claude.
  - Tên dự án: `pocket-ledger`. Tiêu đề trên giao diện: "Pocket Ledger".
- **Kiểm soát quy mô** (để thực chiến nhưng không vượt khỏi bài học):
  - Chạy local là chính. Deploy chỉ là phụ lục tùy chọn.
  - Mỗi khóa chỉ thêm một lớp vào app (xem bảng 5A).
  - **Ngoài phạm vi**: đăng nhập nhiều người dùng, thanh toán, deploy production, vector database.
- **Test là đề bài.** Mỗi bài tập có bộ test viết sẵn. Người học dùng Claude Code để làm cho test chạy xanh. Code Claude sinh ra mỗi lần mỗi khác, nhưng test vẫn chấm được như nhau.
- **Tag điểm xuất phát** `kN-bM-start` và `kN-bM-solution` cho từng bài. Đầu mỗi khóa có tag `kN-start` là trạng thái chuẩn cuối khóa trước, dùng cho người vào giữa chừng hoặc code đã đi lệch quá xa. Người học cũng có thể tiếp tục trên code của chính mình.
- Lệnh tự kiểm `pnpm check kN-bM` in ra ✓ hoặc ✗ kèm gợi ý.
- **Lệnh tự kiểm và CI không gọi model** *(Claude quyết)*:
  - `check` kiểm test và kiểm tĩnh (cấu trúc, frontmatter của skill, `claude plugin validate`…).
  - Những gì do model quyết, như skill có tự kích hoạt không, thì người học tự thử bằng prompt mẫu cho sẵn, kèm mô tả hành vi mong đợi.
  - Chatbot ở khóa 8 được test bằng provider replay.
  - CI không cần secret.
  - Lệnh `claude` nào cần đăng nhập mà không chạy được trên CI Windows thì gắn nhãn "chưa kiểm thử trên Windows".
- **CI** chạy mọi checkpoint trên `macos-latest` và `windows-latest`. Sửa ở khóa trước thì CI bắt được ngay khóa sau bị vỡ.
- **Vị trí** *(Claude quyết)*: repo lab nằm trong `labs/` của repo khóa học. Một script dựng lịch sử git kèm tag rồi nén zip giữ nguyên `.git`. **Không tạo repo GitHub mới.**
- **Trang cài đặt** `shared/setup.md` (Claude Code, git, Node LTS, pnpm trên macOS và Windows) viết một lần ở khóa 4. Các khóa sau trỏ ngược về trang này.

### 6.6 Quiz
- Mỗi khóa 10–20 câu theo kiểu tình huống, mỗi lựa chọn đều có giải thích vì sao đúng hoặc sai. Không có câu chỉ kiểm tra học thuộc.
- Nguồn quiz là `quiz.yaml`. Khi build, dữ liệu được nhúng thẳng vào HTML vì chạy qua `file://`. Bản md hiển thị bằng `<details>`.

### 6.7 Nhận diện và ghi nguồn
- Tinh thần: "editorial ấm" (nền giấy ngà, viền mảnh, không đổ bóng, một màu nhấn chỉ dùng cho hành động). Nhưng **màu nhấn và font là của riêng khóa học**.
- Font phải hỗ trợ đầy đủ dấu tiếng Việt. Đề xuất: Be Vietnam Pro (sans), Source Serif 4 hoặc Noto Serif (serif), JetBrains Mono (mono). Builder kiểm tra lại khả năng hiển thị tiếng Việt.
- Trang "Về khóa học" và footer của mọi trang ghi:
  - "Nội dung tham khảo từ Anthropic Academy, viết lại bằng tiếng Việt";
  - "Không phải tài liệu chính thức của Anthropic".

## 7. Pilot: hai mốc theo đúng thứ tự

Pilot làm theo thứ tự học, chia làm hai mốc. Mỗi mốc khóa lại một nửa quy trình.

**Mốc 1: khóa 1 (Bản chất và giới hạn của AI)** chốt:
- văn của agy;
- nhận diện thị giác (tokens, font, component);
- engine quiz;
- dựng lại widget. Khóa 1 hỏng widget nặng nhất: Markov/sampling, embedding, trò nhớ 15 từ, steerability, 4 tình huống lỗi.
- Tiêu chí xong:
  - lint sạch;
  - không còn ảnh gốc;
  - mọi widget chạy offline;
  - quiz từ 15 câu, có giải thích;
  - tác giả đọc và duyệt.

**Mốc 2: khóa 4 (Claude Code nhập môn)** chốt:
- repo lab và web app;
- trang cài đặt;
- khối terminal chạy thật;
- tab macOS/Windows;
- CI;
- quy trình test-là-đề-bài.
- Tiêu chí xong:
  - mọi lệnh đã chạy trên macOS;
  - CI Windows xanh;
  - app chạy được từ zip trên máy sạch;
  - các tag `k4-*` đầy đủ.

**Chung cho cả hai mốc**:
- Viết lại từ đầu, không vá bản dịch *(Claude quyết)*. Bản cũ chỉ dùng tham khảo mục tiêu kiến thức.
- Các lỗi review đã chỉ ra (`review_chi_tiet/`) là những điểm bảng dữ kiện bắt buộc phải đúng.
- Sau mỗi mốc, rút kinh nghiệm vào `docs/pilot-retro.md`: thời gian, chi phí, prompt agy hiệu quả, những gì cần chỉnh trong quy trình.

**Ghi chú cho khóa 7 (Agent Skills), lấy từ review**:
- Skill trong plugin nằm ở `skills/` ngay gốc plugin.
- Thứ tự ưu tiên theo docs: Enterprise → Personal → Project. Skill plugin có namespace riêng, nằm ngoài thứ tự này.
- Dùng `rm -r`, không dùng `chmod` trên PowerShell, `skills:` viết dạng danh sách YAML, bỏ `SlashCommand`.
- Thêm phần Skills trên Claude.ai/API và cảnh báo bảo mật.
- Bài cuối khóa: người học tự thiết kế skill cho quy trình của chính mình.

## 8. Sau pilot

- Làm các khóa còn lại đúng thứ tự học: 2 → 3 → 5 → 6 → 7 → 8 → 9 (khóa 1 và 4 đã làm trong pilot). Làm khóa 2 và 3 song song với mốc 2 cũng được, vì chúng không phụ thuộc repo lab.
- Khóa 9 gộp 10+11 thành hai nhánh: đội dev và toàn công ty. Bỏ phần trùng lặp và tham chiếu vòng giữa khóa 1 và 2.
- Mỗi lần có model hoặc tính năng mới: cập nhật `models.md`, chạy lint, rồi cho agent review lại các bài bị ảnh hưởng.

## 9. Nơi làm việc

*(Claude quyết)*: làm trên một nhánh mới của repo `Nhap-Mon-Claude`, cấu trúc mới (`shared/`, `design/`, `courses/`, `labs/`, `tools/`, `dist/`) nằm song song với 11 thư mục cũ.
- Mỗi khóa làm xong thì thư mục cũ của khóa đó mới bị gỡ, và `index.html`/`README.md` ở gốc trỏ sang bản mới.
- Trong lúc chạy pilot, các khóa cũ chưa làm vẫn giữ nguyên.
- Commit tên tác giả, không push và không merge nếu chưa được đồng ý.

## 10. Giao cho builder tự quyết

- Công cụ build site khóa học: Node/TypeScript (cùng hệ với repo lab), cú pháp mở rộng Markdown, trình highlight code. Điều kiện: output không phụ thuộc runtime ngoài.
- Chi tiết engine quiz và giao diện component, miễn là tuân `tokens.css` và chạy được qua `file://`.
- Dữ liệu mẫu, cách chia bài tập cụ thể trong từng khóa, driver SQLite, miễn là tuân 6.5 và bảng 5A.
- Bảng màu cụ thể: đưa 2–3 phương án qua skill ui-ux-pro-max để tác giả chọn.
