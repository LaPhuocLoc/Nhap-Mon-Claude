# Review khóa 08 — "Kết nối AI với hệ thống thực tế qua giao thức MCP"

Ngày review: 2026-12-13. Chế độ: chỉ đọc. Zip giải nén tại `/private/tmp/claude-501/s/459152926415/scratchpad/zip_khoi_dau/` và `.../zip_hoan_chinh/`. Không chạy code, không cài package.

Đường dẫn khóa: `.../Nhap-Mon-Claude/08_Ket_noi_AI_voi_he_thong_qua_MCP/`

## 0. Phạm vi đã làm

- Đọc hết 14 file `lessons/*.md` (~120 KB). So 14 cặp .md/.html bằng script: toàn bộ dòng code trong .md đều có trong .html (nội dung trùng khớp; HTML chỉ thêm thẻ highlight `<span class="token">` không có CSS tương ứng nên không tô màu).
- Kiểm tra 216 liên kết nội bộ (src ảnh, href bài, link zip) trong index/README/md/html: **0 link hỏng**. 28 ảnh đều tồn tại, không ảnh mồ côi. Hai link zip (bài 04) trỏ đúng, dung lượng ghi (85.4 / 88.5 KB) khớp (87.426 / 90.588 byte).
- Đã xem 14 ảnh: 02_01, 02_04, 03_01, 03_05, 05_01, 06_01, 08_02, 09_03, 09_06, 11_02, 11_03, 12_01, 12_02, 14_01.
- Không có `<script>` trong HTML (đúng như đã biết).
- Đã đối chiếu 3 điểm với tài liệu chính thức qua WebFetch (xem mục 4).

## 1. Điểm theo từng mặt

| Mặt | Điểm | Ghi chú ngắn |
|---|---|---|
| Kiến thức & độ chính xác | 7/10 | Lõi (tools/resources/prompts, 3 kiểu kiểm soát, luồng 12 bước) đúng; thiếu/lạc hậu ở transport, Inspector, spec mới, bảo mật |
| Cấu trúc & mạch bài | 7/10 | Mạch tốt: vấn đề -> kiến trúc -> tool -> inspector -> client -> resource -> prompt -> ôn tập. Hỏng ở 2 bài stub (07, 13) |
| Tiếng Việt | 7/10 | Trôi chảy, nhất quán "mình/bạn", nhưng dài dòng, lặp, có vài câu gượng và 1 chỗ sai nghĩa |
| Ảnh & minh họa | 6/10 | Đủ, đúng chỗ, 3 ảnh Inspector tự làm tốt; nhưng slide toàn tiếng Anh, 2 khung hình lỗi, alt rỗng, vài chỗ lệch với code |
| Hands-on (làm theo bằng 2 zip) | 6/10 | Zip sạch, có README, chạy được về nguyên tắc; nhưng lệch bài giảng ở vài điểm, model lỗi thời, README tiếng Anh, chưa kiểm chứng chạy được với Inspector mới |
| Quiz / kiểm tra (bài 13) | 1/10 | Chỉ là vỏ rỗng, nút "Bắt đầu" chết, 0 câu hỏi |
| Trải nghiệm người học | 6/10 | Tốt nếu đọc liền mạch; vấp ở bài rỗng, yêu cầu API key + mạng, thời lượng 60 phút không thực tế |

## 2. Dẫn chứng chi tiết theo mặt

### 2.1 Kiến thức & độ chính xác (7/10)

Đúng và tốt:
- `14_mcp_review.md`: "Tools do mô hình kiểm soát / Resources do ứng dụng kiểm soát / Prompts do người dùng kiểm soát" — khớp cách spec mô tả.
- `03_mcp_clients.md`: luồng 12 bước User -> Server -> MCP client -> MCP server -> Claude, khớp ảnh 03_05. Rõ ràng, chính xác.
- `02_introducing_mcp.md`: phân biệt "MCP server cung cấp tool schema + hàm" với "tool use là việc mô hình gọi" — đúng ý.
- `05_defining_tools_with_mcp.md`: ghi chú phiên bản "cài `mcp[cli]<2`... Phiên bản 2 đã đổi tên lớp `FastMCP` thành `MCPServer`". README chính thức của python-sdk hiện dùng `from mcp.server import MCPServer` (đã xác nhận bằng WebFetch) nên ghi chú này khả dụng và hữu ích.

Sai/lạc hậu (xem mục 3 cho mức độ):
- `03_mcp_clients.md` dòng 38-39 liệt kê `HTTP` và `WebSockets` là cách nối client-server. Spec hiện hành (bản 2026-07-28, đã fetch) chỉ định nghĩa **hai transport chuẩn: stdio và Streamable HTTP**; không có WebSocket chuẩn (chỉ cho phép custom transport). Bài không nhắc Streamable HTTP, cũng không nhắc SSE đã bị deprecated. Đây là chỗ sai/thiếu lớn nhất về kiến thức.
- Cũng theo trang transports bản 2026-07-28: giao thức đã đổi theo hướng metadata nằm trong mỗi request, bản cũ mới có handshake `initialize` và server chủ động gửi request ("Earlier protocol revisions established a connection-scoped session with an `initialize` handshake and allowed servers to initiate JSON-RPC requests"). Khóa dạy theo mô hình cũ (`await self._session.initialize()`; Inspector tab "Sampling", "Roots") mà không có dòng nào cảnh báo spec đã thay đổi. **Cần kiểm chứng** mức độ ảnh hưởng tới SDK v1.8.0 trong zip và Inspector bản mới.
- `05_...md`: "toàn bộ phần việc tạo schema ... sẽ do SDK và Anthropic tự động xử lý" — sai: schema do MCP SDK (Pydantic) sinh, Anthropic không tham gia ở bước này.
- `10_accessing_resources.md` dòng 11: "`resource` cho phép server chủ động cung cấp sẵn thông tin để nhúng trực tiếp vào `prompt`" — mâu thuẫn với chính bài 14 (resource do **ứng dụng** quyết định đọc). Server không "chủ động".
- `06_the_server_inspector.md` dòng 3 (đoạn mở): "Python MCP SDK tích hợp sẵn một công cụ ... MCP Inspector" — không chính xác: Inspector là dự án Node riêng, `mcp dev` chỉ gọi `npx` để chạy nó. Yêu cầu "Node.js 22.19 trở lên": **cần kiểm chứng** con số.
- `05_...md` ví dụ `add_ints`: `def tool_fn(a=Field(...), b=Field(...)) -> int` thiếu type hint `a: int`, `b: int`, trong khi đoạn văn ngay sau nhấn mạnh "type hint". Thiếu hint thì schema không có `type`. Cần sửa thành `a: int = Field(...)`.
- `09_defining_resources.md`: `"application/pdf" — dành cho các file nhị phân` — chưa giải thích nhị phân đi qua `blob` chứ không phải `text`; `read_resource` ở bài 10 không xử lý `BlobResourceContents`.
- `14_mcp_review.md`: phần "Minh họa trên giao diện web Claude" mô tả UI cũ (5 nút Write/Learn/Code/Career chat/Connect apps, "analysis tool", "Add from Google Drive"). Rất dễ lỗi thời cuối 2026 (không xác nhận được UI hiện tại -> **cần kiểm chứng**). Coi "Add from Google Drive" là ví dụ của *resource* cũng là suy diễn mạnh.
- Thiếu hoàn toàn: bảo mật/niềm tin (tool `edit_document` ghi dữ liệu, prompt injection qua tool result, quyền hạn), xác thực remote server (OAuth), dùng MCP server có sẵn với Claude Desktop/Claude Code, MCP connector của API. Đây là khoảng trống so với kỳ vọng "tính tới cuối 2026" nhưng bám đúng khóa gốc.
- Tên model: các bài giảng **không nhắc tên model nào**, và cũng không giải thích biến `CLAUDE_MODEL` trong `.env` (lỗi thiếu hướng dẫn, mục 2.5).

### 2.2 Cấu trúc & mạch bài (7/10)

- Mạch tốt, mỗi bài một ý, tool -> resource -> prompt song song nhau, kết bằng bài 14 tổng kết primitives. Đồ thị khái niệm sạch.
- `README.md` (khóa) ghi "Khoảng 60 phút". Thực tế xây dựng cả client + server + 3 primitive + cài uv/Node, cộng cấu hình API key: ít nhất 2-3 giờ cho người mới. Nên sửa thời lượng.
- Bài 07 (khảo sát) chen giữa phần thực hành, giữa bài Inspector và bài client -> phá mạch. Nội dung chỉ là câu "Mục này là bài Quiz / Khảo sát tương tác trực tuyến (không có nội dung văn bản offline)."
- Không có mục tiêu học tập đầu bài, không có "Bạn sẽ làm được gì sau bài này", không có checkpoint kiểm chứng sau mỗi bước ngoài Inspector.
- Lệch số lượng việc: `mcp_server.py` khởi đầu có TODO "summarize a doc" (prompt thứ 2) nhưng không bài nào dạy; `mcp_server.py` hoàn chỉnh cũng không có. Người học thấy TODO còn thừa.

### 2.3 Tiếng Việt (7/10)

Điểm tốt: thuật ngữ giữ nguyên trong backtick (`tool`, `resource`, `prompt`), xưng hô nhất quán, ít lỗi chính tả.

Điểm yếu: văn phong "dịch máy mượt" dài dòng, lặp chữ. Đếm trong 14 bài: "ngay" 36 lần, "rất" 19, "hoàn toàn" 9, và cụm "trơn tru/mượt mà/gọn gàng/cực kỳ/khổng lồ/kỹ lưỡng" lặp nhiều lần như văn quảng cáo.

Câu tệ nhất và đề xuất sửa:
1. `14_mcp_review.md` dòng 42: "Bạn có thể thấy cả ba thành phần cốt lõi này đang vận hành song song ngay trên giao diện chính thức của Claude trên giao diện web Claude."
   Sửa: "Cả ba thành phần này đều xuất hiện ngay trên giao diện web của Claude."
2. `06_the_server_inspector.md` dòng 318 (câu hơn 60 chữ): "Khi kết nối từ trình duyệt, phía dưới terminal cũng ghi nhận quá trình Inspector khởi tạo giao tiếp `stdio` ... lần lượt mở `Spawned stdio transport`, `Connected MCP client...`, thiết lập `MCP proxy`..."
   Sửa: bỏ hẳn, hoặc rút thành: "Terminal sẽ in thêm log kết nối; nếu thấy `Connected MCP client to backing server transport` là đã kết nối thành công."
3. `10_accessing_resources.md` dòng 87: "Ngay khi nhận được yêu cầu, Claude sẽ trả lời ngay nội dung bên trong `report.pdf`..." (lặp "ngay").
   Sửa: "Claude trả lời luôn nội dung `report.pdf` mà không cần gọi `tool`."
4. `10_accessing_resources.md` dòng 77: "nhấn phím `Space` để chèn vào câu hỏi — lúc này nội dung nhập trở thành `"What's in the report.pdf document"` (trên giao diện CLI thực tế hiển thị là `> Whats in the @report.pdf document?`...)" — hai cách viết mâu thuẫn trong một câu (có/không `@`, có/không dấu `'`, có/không `?`). Nên chỉ giữ một.
5. `05_...md` dòng 123: "toàn bộ phần việc tạo schema chuẩn chỉnh phía sau để gửi cho Claude sẽ do SDK và Anthropic tự động xử lý" — vừa gượng vừa sai (bỏ "và Anthropic").
6. Câu đệm kiểu AI lặp ở cuối bài: `05_...md` dòng 278 (một câu dài ~70 chữ tổng kết), `08_...md` dòng 129 ("mở đường cho việc tích hợp những tool mạnh mẽ vào quy trình làm việc với AI").

Chỗ chưa Việt hóa/còn sót: bảng cuối `02_introducing_mcp.md` giữ nguyên câu hỏi tiếng Anh ("Who authors the MCP Server?") kèm bản dịch trong ngoặc — chấp nhận được nhưng nên đảo (Việt trước). Cả 28 ảnh/slide đều tiếng Anh (xem 2.4). Toàn bộ code, prompt mẫu, README zip, comment trong zip đều tiếng Anh (xem 2.5).

Trích dẫn `14_mcp_review.md`: "(15 chữ số thập phân là `1.732050807568877`, ... kèm giá trị phân số xấp xỉ phổ biến `97/56` ≈ `1.732142857...`)" — chi tiết thừa, gây nhiễu (phân số 97/56 không liên quan gì tới MCP).

### 2.4 Ảnh & minh họa (6/10)

Tốt:
- `06_01`, `09_06`, `11_03` là ảnh Inspector v2 tự chụp (kích thước 1300px, có mũi tên cam chỉ vị trí, alt tiếng Việt). Đây là phần minh họa tốt nhất của khóa. Nội dung khớp lời bài (nút "Execute Tool", "URIs (1) > list_docs", "Templates (1) > fetch_doc", tin nhắn `[0] role: user` với `outlook.pdf`).
- Sơ đồ luồng 03_05, 09_03 rõ, đúng với văn bản.

Vấn đề:
- 25/28 ảnh là slide gốc tiếng Anh 1920x1080 (khoảng 7,9 MB cả thư mục), không có phụ đề/chú thích tiếng Việt; markdown dùng `![]()` **alt rỗng** (chỉ 3 ảnh Inspector có alt) -> không đạt khả năng tiếp cận, và nếu ảnh không tải thì mất nội dung.
- `02_04` còn nguyên khung chọn của trình soạn thảo (8 ô vuông xanh và tay cầm xoay quanh khối `get_repos()`), có cả con trỏ chuột: ảnh chụp từ video, chưa làm sạch. Slide cũng có khung "MCP Server" trống (bước chưa hoàn thành của animation).
- `08_02` là khung hình chuyển cảnh: chữ slide trước ("Important Note...", "Our Server", "MCP Client MCP Server") hiện mờ chồng lên sơ đồ -> trông như lỗi.
- `09_03` có con trỏ chữ I chồng lên dòng "What's in the @..".
- Lệch với nội dung: `05_01` vẽ các file `document.pdf, spreadsheet.xlsx, report.txt, spec.md`, còn dữ liệu thật là `deposition.md, report.pdf, financials.docx, outlook.pdf, plan.md, spec.txt`; bài 04 còn dùng danh sách thứ ba (`design.md, financials.md, spec.md`).
- `11_02` (slide "thoroughly-eval'd prompt") cho thấy prompt dài, nhiều bước, có `<document analysis>`, còn code trong bài/zip chỉ là prompt 2-3 dòng -> người học kỳ vọng prompt "đã kiểm thử kỹ" nhưng nhận prompt rất ngắn. Ngoài ra slide có lỗi gõ `{{doc id}}`, `</document id>`.
- `12_01` là ảnh terminal có dòng prompt "(mcp) -> mcp uv run main.py" bị cắt mép trái; chấp nhận được.
- Ảnh có hiệu ứng "thương hiệu" ANTHROP\C ở chân mọi slide gốc: cần kiểm tra quyền sử dụng/ghi công khi phát hành (không đánh giá pháp lý).

### 2.5 Hands-on (6/10)

Đã giải nén và đọc hết 14 file mỗi zip.

**Đạt:**
- Hai zip cùng bộ khung: `core/` (cli.py, cli_chat.py, chat.py, claude.py, tools.py), `main.py`, `mcp_client.py`, `mcp_server.py`, `pyproject.toml`, `uv.lock`, `README.md`, `.env`, `.gitignore`.
- `diff` khởi đầu vs hoàn chỉnh chỉ ở `mcp_client.py` và `mcp_server.py` -> đúng vai trò "khởi đầu / đáp án".
- Có README hướng dẫn chạy (cài uv, venv, `uv run main.py`, hoặc không-uv với `USE_UV=0`).
- Không có file rác: không `__pycache__`, `.venv`, `node_modules`, `.DS_Store`, `.pyc`. `.gitignore` có `.env`, `__pycache__`, `.venv`, `.DS_Store`.
- `.env` **không chứa key thật**: `ANTHROPIC_API_KEY=""`. Đã grep: không có chuỗi `sk-ant`.
- Code `mcp_server.py` / `mcp_client.py` bản hoàn chỉnh khớp về chức năng với bài 05, 08, 09, 10, 11, 12 (tool `read_doc_contents`, `edit_document`; resource `docs://documents` & `docs://documents/{doc_id}`; prompt `format`; client `list_tools/call_tool/list_prompts/get_prompt/read_resource`).

**Không khớp / vấn đề:**
1. `mcp_server.py` khởi đầu **không có** `from pydantic import Field`, trong khi bài 05 viết "Đừng quên ở đầu file đã có sẵn câu lệnh `from pydantic import Field`" và đoạn mã mở đầu đặt `from pydantic import Field` cạnh `FastMCP`. Người học dán code tool vào sẽ gặp `NameError: name 'Field' is not defined`. Bản khởi đầu chỉ có dòng `from mcp.server.fastmcp import FastMCP`. (Lỗi chặn người học ở bước đầu tiên.)
2. `.env` đặt `CLAUDE_MODEL="claude-haiku-4-5"`. Model mới nhất là Claude 5 (claude-haiku-5-5 / claude-sonnet-5-5 / claude-opus-5-5) -> lỗi thời. Có thể vẫn chạy nếu model chưa bị ngừng, **cần kiểm chứng**. Quan trọng hơn: không bài nào giải thích `CLAUDE_MODEL` (bài 04 chỉ nói tới `ANTHROPIC_API_KEY`), nên người học không biết cần đổi.
3. `core/claude.py` dùng `thinking = {"type": "enabled", "budget_tokens": ...}` và `temperature` -> với model Claude 5 có thể khác tham số/hành vi, **cần kiểm chứng** (mặc định `thinking=False` nên không kích hoạt).
4. `uv.lock` ghim `mcp 1.8.0` (bản tháng 5/2025), `anthropic 0.51.0`, `pydantic 2.11.4`; `pyproject` cho `mcp[cli]>=1.8.0,<2`. Chạy `uv run` sẽ dùng 1.8.0. Trong khi Inspector bài 06 (`npx @modelcontextprotocol/inspector`) luôn kéo bản mới nhất (UI v2 như ảnh) và spec đã đổi. Khả năng bất tương thích giữa SDK 1.8.0 và Inspector mới: **cần kiểm chứng bằng cách chạy thật**.
5. `README.md` zip: `pip install "anthropic<1" ... "certifi==2026.10.18"` — ghim certifi lạ cho nhánh không-uv (có trong uv.lock nên có thể hợp lệ, **cần kiểm chứng** trên PyPI); nhánh này ghim lỏng khác lock.
6. Bài 08 liệt kê `core/` gồm `bedrock.py` (`__init__.py, bedrock.py, chat.py, claude.py, cli_chat.py, cli.py, tools.py`) nhưng **zip không có `bedrock.py`**. Người học sẽ tưởng thiếu file.
7. Code trong bài khác zip (nhỏ nhưng gây hoang mang khi đối chiếu):
   - `read_resource`: bài 10 viết `return resource.text` ở cấp hàm (ngoài `if isinstance`), zip để `return resource.text` bên trong nhánh `isinstance`.
   - Mô tả `edit_document` và `old_str`: bài 05 có dấu chấm cuối, zip và output bài 08/06 không có.
   - Prompt `format`: bài 11 viết "Feel free to add in structure.", zip viết "Feel free to add in extra text, but don't change the meaning of the report." và có thụt lề 4 dấu cách; bài 12 lại rút gọn bằng "..."
   - Bài 08: khối test thay `as _client:/pass` bằng `as client:` — đúng ý nhưng lời văn "bên trong khối async with ... hãy thêm" thực ra phải thay.
   - `call_tool(self, tool_name, tool_input)` zip bỏ `: dict`.
8. `tools.py` (code có sẵn, không phải code học viên viết): trong `except Exception`, dòng `"error" if tool_output and tool_output.isError else "success"` dùng biến `tool_output` có thể chưa gán -> `UnboundLocalError` nếu `call_tool` ném lỗi. Hiếm gặp (FastMCP trả `isError` thay vì ném), nhưng là bug tiềm ẩn trong code mẫu.
9. `cli.py`: lệnh `/format` thiếu đối số rồi Enter -> crash (`words[1]` IndexError). Bài 12 đã cảnh báo "Tuyệt đối không nhấn Enter" -> thừa nhận lỗi thay vì sửa. Cũng có nhánh `resource["id"]` trên chuỗi (không bao giờ đúng).
10. `pyproject.toml`: `name = "app"`, `description = "Add your description here"` — còn dấu vết template.
11. Zip không Việt hóa: README, comment, tên biến thông báo (`assert ... "Error: CLAUDE_MODEL cannot be empty. Update .env"`) toàn tiếng Anh; bài giảng dặn "mở README và làm theo" nhưng README là tiếng Anh. Không có hướng dẫn xử lý lỗi thường gặp (thiếu key, thiếu `uv`, Windows, Node chưa cài cho Inspector).
12. Yêu cầu bắt buộc: Anthropic API key + Internet + Node.js (Inspector, tải qua `npx`): **không thể học "offline"** hoàn toàn, nhưng khóa không nói rõ điều này (chỉ nhắc API key ở bài 04). Cũng không nói về chi phí gọi API.
13. Không có bài tập tự làm/thử thách mở rộng (vd: tự viết prompt `summarize`, thêm tool, thêm resource) mặc dù khung có TODO sẵn.

Kết luận hands-on: một người có nền Python **có thể** làm theo và chạy được nếu đọc thêm tiếng Anh, tự thêm `from pydantic import Field`, và tự đổi model; người mới sẽ kẹt ở lỗi #1.

### 2.6 Quiz / kiểm tra (1/10)

- `lessons/13_final_assessment_on_mcp.md` toàn bộ nội dung: "# Bài kiểm tra đánh giá cuối khóa về MCP / 7 câu hỏi / Bắt đầu".
- `13_final_assessment_on_mcp.html`: chỉ là markup Skilljar bị cạo ra (class `sjwc-lesson-content-item`, `start-quiz`, `lp__chat-combo`), nút `<button class="sj-text-quiz-start">Bắt đầu</button>` **không có script nên bấm không làm gì**, kèm `<input name="csrfmiddlewaretoken" type="hidden" value="[REDACTED]"/>` (rác từ trang gốc, không nên còn trong file phát hành).
- Hứa "7 câu hỏi" nhưng 0 câu. Người học tự học sẽ thấy khóa gãy ở đoạn kiểm tra.
- Không có câu hỏi tự kiểm tra nào ở bất kỳ bài nào khác trong khóa.
- Đề xuất: viết lại 7-10 câu (nội dung đã có đủ trong bài 02, 03, 09, 11, 14): ví dụ "Ai quyết định khi nào gọi resource?", "Resource có `mime_type` để làm gì?", "Đâu là hai transport chuẩn của MCP?", "Vì sao prompt `format` nên nằm ở server?"; đặt đáp án và giải thích ở cuối trang (collapsible `<details>` để không cần script).

### 2.7 Bài 07 "Khảo sát mức độ hài lòng" — đánh giá: **rác, nên bỏ**

- Không có nội dung, không có câu hỏi. Chỉ có dòng chú thích "(không có nội dung văn bản offline)". HTML chỉ có `<div class="quiz-card"><p>...`. Khảo sát của nền tảng gốc, vô nghĩa với người học offline. Còn nằm giữa phần thực hành, cắt mạch.
- Đề xuất: xóa khỏi README/index/điều hướng "Bài trước/Bài tiếp" (bài 06 -> 08), hoặc thay bằng một bài "Checkpoint: server đã chạy đúng chưa?" (checklist tự kiểm). Nếu xóa, cần đánh lại số 08...14 hoặc chấp nhận số nhảy.

### 2.8 Trải nghiệm người học (6/10)

- Tốt: mỗi bài có điều hướng trước/sau, mục lục, dark mode, trang nhẹ, không cần JS.
- Tốt: kiểu "đọc transcript video" cho kết quả đọc được độc lập (không có video trong repo; HTML có CSS cho `.video-card` nhưng không có video nào -> CSS thừa).
- Kém: 2 bài rỗng (07, 13); chuyển từ Inspector UI v0.10.2 (bài 06, 09, 10, 11 vẫn mô tả "thanh bên trái, nút Connect, List Resources") sang ảnh v2 (tab trên cùng) khiến người học mở Inspector mới không thấy khớp mô tả. Bài 06 có giải thích cả hai UI, nhưng bài 09, 11 quay lại mô tả UI cũ.
- Kém: không có nơi báo "đã làm đến đâu"; không có phần khắc phục sự cố.
- Kém: bài giảng cố ý nói "mình giữ mô tả ngắn gọn để bạn đỡ mất thời gian gõ" -> học viên viết tool description tệ rồi không được hướng dẫn cách viết description tốt.

## 3. Danh sách vấn đề theo mức độ

### NGHIÊM TRỌNG

1. `lessons/13_final_assessment_on_mcp.md/.html`: bài đánh giá cuối khóa rỗng (0 câu, nút chết, có `csrfmiddlewaretoken="[REDACTED]"` rác). Đề xuất: tự viết 7-10 câu + đáp án dạng `<details>`; xóa input csrf.
2. `assets/downloads/mcp_chatbot_khoi_dau.zip` -> `mcp_server.py`: thiếu `from pydantic import Field` trong khi bài 05 nói là có sẵn -> NameError ngay bài 05. Đề xuất: thêm import vào zip khởi đầu (hoặc sửa bài: "hãy thêm dòng import này").
3. `.env` trong cả 2 zip: `CLAUDE_MODEL="claude-haiku-4-5"` lỗi thời so với Claude 5; bài giảng không giải thích biến này. Đề xuất: đổi thành `claude-haiku-5-5` (hoặc `claude-sonnet-5-5`), thêm một đoạn ở bài 04 nói rõ chọn model, chi phí, cách đổi; kiểm chứng `claude.py` (tham số `temperature`, `thinking`) với Claude 5.
4. `lessons/03_mcp_clients.md` dòng 38-39: liệt kê `WebSockets` như transport MCP; không nhắc Streamable HTTP; không nói SSE đã deprecated. Đề xuất: viết lại thành "stdio (cục bộ) và Streamable HTTP (từ xa); SSE kiểu cũ đã bị thay thế; có thể tự viết custom transport". Đây là kiến thức sai ở bài nền tảng.
5. Chưa có bằng chứng chạy được: SDK khóa ở `mcp 1.8.0` (uv.lock) + Inspector bản mới nhất qua `npx` + spec mới 2026-07-28 đã bỏ mô hình handshake/server-initiated cũ. **Cần kiểm chứng** bằng chạy thật cả `uv run main.py` và `uv run mcp dev mcp_server.py`; nâng `mcp[cli]` lên 1.x mới nhất trong lock nếu thấy lỗi, và ghi rõ phiên bản đã thử trong README.

### TRUNG BÌNH

6. `lessons/07_course_satisfaction_survey.*`: bài rác. Đề xuất: bỏ khỏi khóa hoặc thay bằng checkpoint.
7. `lessons/08_implementing_a_client.md` dòng 37: liệt kê `core/bedrock.py` không có trong zip. Đề xuất: sửa danh sách thành đúng 6 file (hoặc thêm file vào zip nếu có chủ đích).
8. `lessons/06`, `09`, `10`, `11`: mô tả Inspector UI v0.10.2 (cột trái, nút Connect/List Resources) xen kẽ UI v2 (tab trên, công tắc server). Đề xuất: chọn một UI (v2, khớp 3 ảnh) làm chính, ghi chú UI cũ trong một hộp riêng một lần ở bài 06.
9. Lệch code bài vs zip: prompt `format` (bài 11), mô tả tool (bài 05), thụt lề `return resource.text` (bài 10), `call_tool` chữ ký (bài 08). Đề xuất: sinh code trong bài trực tiếp từ zip hoàn chỉnh để khớp 100%.
10. `lessons/05_defining_tools_with_mcp.md` ví dụ `add_ints` thiếu type hint; và câu "SDK và Anthropic tự động xử lý". Sửa như mục 2.1.
11. `lessons/10_accessing_resources.md` dòng 11: "server chủ động cung cấp" mâu thuẫn với bài 14. Sửa: "ứng dụng chủ động đọc resource rồi nhúng vào prompt".
12. `README.md` + comment zip tiếng Anh, không có hướng dẫn xử lý sự cố. Đề xuất: thêm `HUONG_DAN.md` (tiếng Việt) ngay trong zip; Việt hóa assert/error message; thêm mục "Lỗi thường gặp" (thiếu key, thiếu Node, Windows, `uv` không có).
13. `lessons/14_mcp_review.md`: phần UI web Claude (nút Write/Learn/Code..., "analysis tool", "Add from Google Drive") có khả năng đã cũ. **Cần kiểm chứng** UI hiện tại; đề xuất thay bằng ví dụ ổn định (vd: slash command trong Claude Code / `@`-mention) hoặc bỏ.
14. Ảnh `02_04` (khung chọn + con trỏ), `08_02` (chồng ảnh chuyển cảnh), `09_03` (con trỏ), `05_01` (tên file sai với dữ liệu thật): chụp lại hoặc vẽ lại. 25 ảnh slide chưa có phụ đề tiếng Việt; alt rỗng.
15. Thiếu cảnh báo "cần API key + Internet + Node.js; có tốn phí API" ở đầu khóa và ở README khóa (đang ghi "offline"). Thiếu thời lượng thực tế.
16. Thiếu nội dung bảo mật/niềm tin khi dùng MCP (tool ghi dữ liệu, prompt injection, remote server cần OAuth) — nên có ít nhất một hộp "Lưu ý an toàn" ở bài 14.

### NHỎ

17. `lessons/04_project_setup.md` dòng 9-10: "((85.4 KB))" thừa một cặp ngoặc.
18. Bài 04: danh sách `@` mẫu (`design.md, financials.md, spec.md`) và sơ đồ (`document.pdf, spreadsheet.xlsx, report.txt, spec.md`) khác dữ liệu thật; bài 05 cây thư mục bỏ `pyproject.toml`/`uv.lock`.
19. `lessons/11_defining_prompts.md` dòng 54-67: khối code lồng ba dấu ``` bên trong khối ``` -> trong .md render hỏng (trong .html thì ổn vì nằm trong `<pre>`).
20. `lessons/06`: "Node.js 22.19" và cổng 6277/6274 — cần kiểm chứng phiên bản Inspector hiện hành. Link `https://modelcontextprotocol.io/introduction` (bài 01) có thể đã chuyển hướng — cần kiểm chứng.
21. `pyproject.toml`: `name="app"`, `description="Add your description here"`.
22. `tools.py`: biến `tool_output` có thể chưa gán trong `except`; `cli.py` crash với `/format` không đối số; nhánh `resource["id"]` vô nghĩa (code có sẵn, không phải code học viên).
23. HTML có CSS `.video-card`, `.video-accordion`... không dùng (nhưng vô hại); class `<span class="token ...">` không có CSS -> code không tô màu; dọn hoặc thêm CSS đơn giản.
24. Bài 01: "Mình là Stephen Grider" — giữ tên giảng viên gốc: kiểm tra quyền sử dụng nội dung nếu là bản phóng tác công khai (không đánh giá pháp lý).
25. Tính chất "phóng tác": nhiều câu "Hiểu một cách đơn giản, ...", "Nói cách khác, ..." làm văn bản dài ~120 KB cho khoảng 14 bài; có thể rút 25-30% mà không mất ý.

## 4. Đối chiếu nguồn ngoài (đã làm)

- `https://modelcontextprotocol.io/specification/latest/basic/transports` (bản ghi 2026-07-28): transport chuẩn = **stdio** và **Streamable HTTP**; custom transport được phép; không có WebSocket chuẩn; bản mới không còn phiên `initialize` và server không chủ động gửi request; có phần backward-compat.
- `https://github.com/modelcontextprotocol/python-sdk` README: dùng `from mcp.server import MCPServer`; liệt kê stdio, Streamable HTTP, SSE; hướng dẫn `uv run mcp dev server.py`; có trang "What's new in v2" và migration guide.
- Không kiểm chứng được: yêu cầu Node của Inspector, UI web Claude hiện tại, việc `claude-haiku-4-5` còn chạy, độ tương thích SDK 1.8.0 với Inspector mới, `certifi==2026.10.18` trên PyPI -> đều ghi "cần kiểm chứng" ở trên.

## 5. Kết luận

**Chưa nên phát hành.** Nền tảng nội dung tốt (đúng mạch, đúng khái niệm cốt lõi, có zip hoàn chỉnh và sạch), nhưng có 1 bài đánh giá rỗng, 1 lỗi chặn ở bước hands-on đầu tiên, model lỗi thời và một đoạn kiến thức transport sai. Mức độ: sửa được trong 1-2 ngày; sau đó nên chạy thử end-to-end trên máy sạch trước khi phát hành.

### 3 việc nên làm đầu tiên

1. **Xử lý hai bài rỗng:** viết bài kiểm tra 7-10 câu cho bài 13 (đáp án trong `<details>`, xóa input csrf), bỏ hoặc thay bài 07; cập nhật README/index/điều hướng.
2. **Sửa và kiểm chứng gói thực hành:** thêm `from pydantic import Field` vào zip khởi đầu; đổi `CLAUDE_MODEL` sang Claude 5 và giải thích ở bài 04; xóa `bedrock.py` khỏi bài 08; đồng bộ code bài với zip hoàn chỉnh; thêm `HUONG_DAN.md` tiếng Việt; chạy thật `uv run main.py` + `mcp dev` trên máy sạch, ghi phiên bản đã thử (nâng `mcp` nếu cần).
3. **Cập nhật độ chính xác MCP:** sửa bài 03 (stdio + Streamable HTTP, SSE deprecated, bỏ WebSockets), thêm hộp "Spec đã đổi (2026-07-28) và SDK v2: FastMCP -> MCPServer", thống nhất UI Inspector v2, sửa 3 câu sai/mâu thuẫn (bài 05 "Anthropic xử lý", bài 10 "server chủ động", bài 06 "SDK tích hợp sẵn Inspector"), thay phần UI web Claude ở bài 14.
