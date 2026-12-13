# Review khóa 05 — Lập trình ứng dụng trên nền tảng Claude API

Phạm vi đã làm: đọc toàn bộ 14 file `lessons/*.md` (13 bài học + 1 quiz), README.md, index.html; mở đối chiếu HTML (08, 06, 09, 14, index); quét tự động 15 file HTML (script/video/form/ảnh); kiểm tra 36/36 đường dẫn ảnh; xem trực tiếp 24 ảnh. Không sửa file nào trong repo.
Chỗ không chắc về API/SDK ghi là "cần kiểm chứng". Quy ước tên model "đúng" theo yêu cầu: dòng mới nhất là `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-2`.

## 0. Kết luận nhanh

**Chưa ok để phát hành.** Nội dung khái niệm tốt, mạch bài hợp lý, tiếng Việt khá tự nhiên, ảnh đầy đủ và không hỏng. Nhưng có 4 lỗi chặn phát hành:

1. Quiz cuối khóa **rỗng** (chỉ có một dòng thông báo).
2. Hai đoạn code **không chạy được** (bài 06 bản TypeScript bị cắt giữa vòng lặp; bài 09 bản TypeScript có `{ ... }`).
3. Tên model **lẫn lộn 4 thế hệ** (4-5, 4-6, 4-7, "5", 5-5), kể cả trong cùng một bài. Gần như không bài nào dùng đúng ID dòng mới nhất.
4. Mâu thuẫn nội dung (Workbench đã ngừng nhưng bài 03 vẫn hướng dẫn dùng; `thinking.budget_tokens` ở bài 13 mâu thuẫn với adaptive thinking ở bài 06).

Điểm tổng thể ước lượng: **~5/10** (trung bình các mặt 4,9; nội dung bài giảng tốt hơn con số này, bị kéo xuống bởi quiz rỗng và hands-on).

## 1. Mức ảnh hưởng của việc mất tương tác

- Quét 15 file HTML (index + 14 bài): `<script>` = 0, `<video>` = 0, `<iframe>` = 0, `<button>` = 0, `<input>` = 0, `<details>` = 0. HTML chỉ là trang tĩnh (chỉ có CSS cho `.video-card`, `.video-accordion` nhưng không có phần tử tương ứng).
- Trong 13 bài .md **không có câu nào tham chiếu tới widget/video/click tương tác** (đã grep "video", "quiz", "widget", "bài tập", "thử thách"). Vậy nội dung bài giảng còn nguyên, **mất mát thực sự duy nhất là quiz bài 14**.
- Nhưng README.md và index.html gắn nhãn "Bài học tương tác" cho cả 13 bài, trong khi thực tế là trang đọc tĩnh. Gây kỳ vọng sai. Đề xuất đổi thành "Bài đọc + thực hành".
- Bài 14 .md: `> Mục này là bài Quiz / Khảo sát tương tác trực tuyến (không có nội dung văn bản offline).` Bản HTML chỉ có đúng câu đó. Người học offline **không có bài kiểm tra nào** trong cả khóa.
- Bản .md và .html cùng nội dung (số ảnh bằng nhau 3/3, 2/2, …; HTML ngắn hơn chỉ do bỏ ký tự markup). Lỗi code fence lồng nhau ở bài 08 (xem mục 5) có ở cả hai bản.

## 2. Ảnh: dung lượng, tồn tại, nội dung

- Tổng assets 11 MB, **36 ảnh PNG, tất cả 1920x1080**, ảnh nặng nhất 733 KB (`09_02`), nhỏ nhất 46 KB. **Không có video**, không có file lớn bất thường. 11 MB là chấp nhận được cho học offline; có thể giảm còn 3–4 MB bằng chuyển WebP/giảm palette nếu muốn, không bắt buộc.
- Mọi `src` ảnh (md + html) đều trỏ tới file tồn tại; không có ảnh mồ côi (36 file đều được dùng); không có ảnh ngoài mạng.
- Đã xem 24 ảnh: `01_01, 01_02, 02_01, 02_02, 03_01, 03_02, 04_01, 05_01, 05_03, 06_01, 06_02, 07_01, 08_01, 08_02, 09_01, 09_02, 10_02, 10_03, 11_01, 11_04, 12_01, 12_02, 13_01, 13_02`.
- Nhận xét chung: ảnh là khung hình cắt từ video gốc tiếng Anh. **Chữ trong ảnh 100% tiếng Anh** (slide "Extended thinking use cases", "Four patterns for managing context", terminal, UI demo). Alt-text tiếng Việt mô tả khá tốt, bù được phần nào.

Chi tiết các ảnh có vấn đề:

| Ảnh | Vấn đề |
|---|---|
| `03_01` | Chỉ có 3 thẻ Haiku/Sonnet/Opus, thiếu Fable (bài có ghi chú thừa nhận). Alt-text nói "Claude Fable 5.1" trong khi chuẩn bạn nêu là 5-2. |
| `03_02` | Terminal in `claude-opus-4-7`, `claude-sonnet-4-6`, `claude-haiku-4-5`, nhưng code ngay phía trên là `claude-opus-5-5`... → ảnh không khớp code. Bài có chú thích chung nhưng người học vẫn sẽ thấy lệch. |
| `05_01` | Ảnh JSON dùng `model: "claude-opus-4-5"`, tool tên `lookupBuildingCode` (camelCase) và `input: { section: ... }`, trong khi ví dụ ngay trên là `lookup_building_code` (snake_case). Dễ gây nhầm quy ước đặt tên. |
| `06_01` | Chỉ có "Your App → robot → You'd have 6.5 apples." **Không thấy câu hỏi đếm táo** → ảnh một mình không giải thích được lỗi. Và logic sư phạm kỳ lạ: bài lấy "6.5 táo" làm ví dụ sai, nhưng sơ đồ chain-of-thought ngay sau cũng kết thúc "You'd have 6.5 apples" (xem mục 5). |
| `07_01` | Ảnh chụp tài liệu bị **làm mờ ở nửa trên** và cắt mất hàng đầu bảng. Đọc được nửa dưới. Bài có bảng gõ lại bằng chữ nên không mất thông tin. |
| `09_02` | Danh sách chỉ hiện dòng 9–30 (đã cuộn mất 8 dòng đầu), và dùng tiền tố `external_`; ổn vì bài giải thích. |
| `10_02` | Alt-text nói "bốn mô hình" nhưng ảnh chỉ làm nổi bật 1 thẻ (Just-in-time), 3 thẻ còn lại bị mờ → là khung giữa chừng của animation. |
| `10_03` | Khung bên phải là các **thanh skeleton đang tải**, không có nội dung. Ảnh gần như vô nghĩa. Nên thay. |
| `11_04` | Dashboard ở trạng thái "Pending/Waiting..." cả bốn khung: không minh họa được điều bài đang mô tả (3 agent chuyên trách chạy song song). |
| `05_03`, `11_01`, `12_03` (chưa xem `12_03`) | Là ứng dụng demo "Meridian ..." (localhost:3001, :8002...), **người học không có mã nguồn các app này** nên chỉ xem được, không thể tái tạo. |
| `01_02` | Cắt lệch (sidebar mất chữ bên trái, nền cam bên phải), vẫn đọc được. |

Ảnh tốt: `01_01` (sơ đồ ba tầng, rõ), `06_02`, `08_01`, `09_01` (slide so sánh rõ), `04_01`, `12_02`, `08_02` (terminal rõ chữ), `02_01` (khóa đã che `xxx`, không lộ key thật).

Không có ảnh hỏng. Nhưng có ~4/24 ảnh đã xem là khung dở dang hoặc thiếu ngữ cảnh (`06_01`, `10_02`, `10_03`, `11_04`).

## 3. Kiểm tra code mẫu

### 3.1 Tên model (lỗi thời / lẫn lộn)

Thống kê ID xuất hiện trong lessons/*.md:

- `claude-opus-4-7`: bài 01 (x3), 03 (x2), 06 (x3), 13.
- `claude-sonnet-4-6`: bài 02, 03, 04, 07 (x4), 09, 10 (x4), 11 (x2), 12, 13 (x2).
- `claude-haiku-4-5`: bài 01 (x2), 03; còn `claude-haiku-4-5-20251001` ở bài 03.
- `claude-sonnet-5` và `claude-opus-5` (không có hậu tố `-5`): bài 02, 04, 05, 06, 07, 08, 09, 10, 12. Cần kiểm chứng: đây có phải alias hợp lệ không. Theo chuẩn bạn nêu thì ID phải là `claude-sonnet-5-5`/`claude-opus-5-5`.
- `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`: **chỉ xuất hiện đúng 1 lần** trong bài 03 (script compare), kèm câu "phiên bản mới nhất vào tháng 11 năm 2026".
- `claude-fable-*`: **không có ID nào** trong code. Bài 03 mô tả Fable nhưng không cho ví dụ gọi.

Các chỗ lẫn trong cùng một bài (đều là lỗi nhất quán):
- Bài 03: script compare dùng 5-5, nhưng 20 dòng sau `classify()` dùng `claude-haiku-4-5` và `draftRfpResponse()` dùng `claude-opus-4-7`. Mục Workbench lại dùng `claude-sonnet-4-6`, `claude-opus-4-7`.
- Bài 04: Python dùng `claude-sonnet-5`, TypeScript dùng `claude-sonnet-4-6`.
- Bài 06: nói "Claude Opus 5"; Python `claude-opus-5`; TypeScript `claude-opus-4-7`; ví dụ tối giản dùng `claude-opus-4-7` rồi ghi chú gượng "cấu trúc này cũng áp dụng cho `claude-opus-5`".
- Bài 07: Python `claude-opus-5`, TypeScript `claude-sonnet-4-6`; kết quả mẫu in ra "Claude Opus 4.7 là bản mới nhất" (câu trả lời cũ, trái với dòng 5.x hiện hành, và truy vấn "2025").
- Bài 13 (phần cuối) lại dùng `claude-opus-4-7`.

Hậu quả: người học chạy code với ID 4.x hoặc ID không tồn tại sẽ hoặc dùng model cũ, hoặc nhận lỗi 404 `model not found`. **Đề xuất:** thống nhất một bảng ID ở đầu khóa (hoặc 1 file `MODELS.md`), dùng `claude-sonnet-5-5` cho phần lớn ví dụ, `claude-haiku-5-5` cho classify, `claude-opus-5-5` cho phần suy luận sâu; sửa lại ảnh `03_02`/`07` hoặc thêm chú thích rõ.

### 3.2 Chạy được hay không, theo từng bài

| Bài | Đánh giá |
|---|---|
| 01 | Snippet minh họa. Phần "Pydantic Invoice" chỉ có class + JSON, **không có đoạn gọi API** (không có `messages.parse`/`output_config`...) → nói "nhận lại đúng đối tượng JSON" nhưng không dạy cách. Next.js route dùng biến chưa định nghĩa (`tickets`, `knowledgeBase`, `tone`); Python dùng `TONE_AND_GUIDELINES`/`ticket_content` chưa định nghĩa. Chấp nhận được là minh họa. |
| 02 | Chạy được (`review.mts`, Node 24). Snippet hội thoại nhiều lượt có chuỗi cắt "Japa...", chỉ minh họa. |
| 03 | `compare.mts` chạy được nếu đã làm bài 02. |
| 04 | Python chạy được, có nhánh `else` chống lặp vô hạn rất tốt. **Bản TypeScript KHÔNG có nhánh else** (chỉ xử lý `end_turn` và `tool_use`) trong khi chính bài viết "Đừng bao giờ bỏ sót nhánh else" → tự mâu thuẫn; gặp `max_tokens` sẽ lặp vô hạn/lỗi. |
| 05 | JS dùng lại `client` từ bài 02 (có nói rõ). Tool runner: `betaZodTool`, `client.beta.messages.toolRunner`, `inputSchema`, `run` khớp cú pháp TS SDK theo hiểu biết của tôi (cần kiểm chứng phiên bản Zod/beta). Kết quả mẫu in `{"temp_f":54,...}` và JSON dự báo dạng mảng, **không khớp code hiển thị** (code trả chuỗi `"34F, snow flurries"`). |
| 06 | Python chạy được (cần kiểm chứng `thinking={"type":"adaptive","display":"summarized"}` và `output_config.effort`). **Bản TypeScript bị cắt: vòng `while (true) {` không có `}` đóng, kết thúc bằng comment `// ... xử lý tool_use và nối tool_result vào messages`** → lỗi cú pháp, copy vào là hỏng (cả .md dòng 211 và .html dòng 258). |
| 07 | Python dùng `web_search_20260209` + `code_execution_20260120`; TypeScript cùng bài lại dùng `code_execution_20250825` và đọc block `code_execution_tool_result` thay vì `bash_code_execution_tool_result` → hai nhánh khác nhau không giải thích. Đoạn client tools: `betas: ["computer-use-2025-01-24", "context-management-2025-06-27"]` cho bash+memory (cần kiểm chứng: bash không cần beta computer-use) và `messages` chưa khai báo, thiếu phần thực thi tool → không chạy được độc lập. |
| 08 | `SKILL.md` đầy đủ, script upload + gắn skill có sẵn. Cần kiểm chứng: `client.skills.create(display_name=...)` (GA, không beta) trong khi cùng bài nói TS dùng `client.beta.skills.create` + `display_title` + `betas`; `container={"skills":[...]}` + `code_execution_20250825` trong bài dùng `claude-opus-5` (bài 07 dùng `20260120`). Cú pháp Python `from anthropic.lib import files_from_dir` cần kiểm chứng. |
| 09 | Python ổn (cần kiểm chứng: Linear MCP có nhận personal API key qua `authorization_token` không, vì bài chỉ dựa vào đường link ngoài; `betas=["mcp-client-2025-11-20"]` khớp bảng bài 07). **TypeScript có dòng `if (!MCP_SERVER_URL) { ... }` → lỗi cú pháp** (dấu `...` trần trong khối). Python dùng biến `LINEAR_MCP_TOKEN` trong `.env.local`, TypeScript dùng `MCP_SERVER_URL`/`MCP_AUTH_TOKEN` trong `.env` → hai bộ biến khác nhau, dễ rối. |
| 10 | Chỉ là đoạn trích: thiếu import (`readFileSync`), thiếu `client`, `messages`, `handleMemory()`, tệp `./fixtures/codebook-excerpt.md` → **không thể chạy lại**. Compaction/caching mô tả đúng ý (cần kiểm chứng tên beta `compact-2026-01-12`/`compact_20260112`, ngưỡng 150k/50k). Bài thiếu hai lưu ý quan trọng: ngưỡng token tối thiểu để cache có tác dụng và thời hạn cache (TTL). |
| 11 | Không có code (toàn bộ là mô tả demo). Cần kiểm chứng: URL MCP `https://mcp.slack.com/sse`/`https://mcp.asana.com/sse` (SSE có thể đã bị thay bằng endpoint khác); "8 quyền công cụ" nhưng chỉ liệt kê 5 tool. |
| 12 | Python + TypeScript đầy đủ, mạch 5 bước rõ ràng. Cần kiểm chứng: có cần header beta cho `client.beta.agents/environments/sessions` hay SDK tự thêm. Không nhất quán: **văn bản khuyên `networking: limited`**, nhưng bản TypeScript dùng **`unrestricted`** không giải thích; Python dùng `claude-opus-5`, TS dùng `claude-sonnet-4-6`; Python không có `load_dotenv`. Câu "Bạn có thể xem code mẫu tại Reconnect without missing events." là **tham chiếu mồ côi** (không link, không nội dung). ID trong khối kết quả TS bị gõ sai so với ảnh `12_02` (ví dụ `agent_011Camioy68MS9Z4...` trong md, ảnh là `agent_011Camioy6BM59Z4...`). |
| 13 | Stub `src/weather.ts` có sẵn trong bài; code sinh ra đầy đủ. Nhưng listing "kết quả" bắt đầu từ dòng `import Anthropic...` và **thiếu `import "dotenv/config"`** (ảnh `13_02` đánh số dòng từ 2 → dòng 1 bị bỏ). Stub dùng `tempC`, kết quả đổi sang `temp_f` (bài có nhắc). Dùng `runner.untilDone()` trong khi bài 05 nói `await runner` hoặc `runUntilDone()` → ba tên khác nhau (cần kiểm chứng tên đúng). |

### 3.3 Tham số deprecated / mâu thuẫn khái niệm

- Bài 13 viết `thinking: { type: 'enabled', budget_tokens: 4096 }` như khuôn mẫu chung, trong khi bài 06 dạy `adaptive` + `effort` và nói không cần đặt hạn mức token. Cần kiểm chứng: `budget_tokens` có còn hợp lệ trên dòng 5.x không; dù sao hai bài nói hai cách khác nhau.
- Bài 03 hướng dẫn "vào **Build → Workbench**" và tab **Evaluate**, trong khi bài 01 ghi "Workbench phiên bản cũ… đã ngừng hoạt động vào ngày 17 tháng 8 năm 2026" (và hôm nay là 13/12/2026) → **mâu thuẫn trực tiếp**, người học sẽ không tìm thấy mục đó.
- Bài 03: "các model gần đây mặc định bật chế độ suy luận" (cần kiểm chứng) vs bài 06: chỉ nói Opus 5 mặc định adaptive.
- Bài 06: sơ đồ "Chain of Thought" kết luận lại "6.5 apples" (cùng đáp án với ví dụ sai ở ảnh `06_01`). Ví dụ táo mơ hồ (chia đôi 3 quả táo) và không minh họa được lợi ích của thinking. Nên thay bằng bài toán có đáp án đúng/sai rõ ràng.
- Bài 10: "context 1 triệu token (~555k words / ~2.5M unicode characters, bộ tokenizer mới của Opus 4.7, Max output 128k tokens)" – số liệu gắn với Opus 4.7, cần kiểm chứng cho dòng 5.x.
- Bài 10: "Managed Agents đã bật sẵn caching và compaction" – cần kiểm chứng.
- Bài 07: bảng built-in tools và phiên bản `type` (`advisor_20260301`, `tool_search_tool_*_20251119`...) – cần kiểm chứng toàn bảng vì thay đổi nhanh. Nên ghi "tính đến tháng 11/2026".
- Bài 05: "tool runner beta trên TypeScript, Python, Ruby, C#, Go, Java, PHP" – cần kiểm chứng.

### 3.4 API key, cài đặt, biến môi trường

- **Không lộ key**: không có chuỗi `sk-ant-...` thật trong md/html; ảnh `02_01` đã che `xxxx`. Bài 02 dạy rất đúng: `.env.local`, thêm `.gitignore`, không hardcode.
- Thiếu/không nhất quán:
  - Bài 02 tạo `.env.local`, nhưng **TypeScript trong các bài 04, 06, 09, 12, 13 dùng `import "dotenv/config"` — mặc định đọc `.env`, không đọc `.env.local`** → người học làm theo bài 02 rồi chạy các file này sẽ báo thiếu `ANTHROPIC_API_KEY`. (Bài 09 còn tự nói "khai báo trong `.env`".) Cần kiểm chứng bằng cách chạy thử; về logic thư viện dotenv thì như vậy.
  - Python bài 01, 07, 12 không có `load_dotenv`, trong khi bài 04 dặn "nhớ thêm hai dòng tương tự vào các script Python khác".
  - Không có hướng dẫn tạo project Node (`npm init`, `package.json`, `"type": "module"`, cài `typescript`/`tsx`/`dotenv`). Bài 02 chỉ có `npm install @anthropic-ai/sdk` + chạy `.mts`. Từ bài 04 trở đi dùng `npx tsx src/lesson-xx.ts` (thư mục `src/`, file tên `lesson-..`) mà **chưa bao giờ hướng dẫn tạo** cấu trúc này. Top-level `await` dưới `tsx` cần ESM (cần kiểm chứng) mà bài không nhắc.
  - Python có hướng dẫn venv + pip tốt (bài 04) kèm PowerShell (+ điểm cộng cho người dùng Windows), nhưng macOS/Linux/Windows cho Node/dotenv thì không.
  - Không có cảnh báo chi phí khi chạy script (compare 3 model gồm Opus; managed agent chạy container; web search 20 lần). Chỉ nhắc nạp credit ở Billing.
  - Bài 12/11: không nhắc giới hạn/giá của Managed Agents, bảo mật khi `unrestricted`.

## 4. Đánh giá theo các mặt

### 4.1 Kiến thức & độ chính xác kỹ thuật — **6/10**
Điểm mạnh: giải thích đúng bản chất ("Claude không trực tiếp chạy tool — chính mã nguồn của bạn mới là bên thực thi"), agent loop và `stop_reason` chuẩn, ranh giới Tools / Skills / MCP rất rõ ("tools dành cho hệ thống của bạn, skills dành cho quy trình của bạn, còn MCP dành cho dịch vụ của các bên khác"), lưu ý hay (mở stream trước khi gửi message; tên tool không có tiền tố trong `configs`; `max_tokens` quá thấp làm cắt bản tóm tắt compaction).
Điểm trừ: model ID lẫn lộn (mục 3.1), 2 đoạn code lỗi cú pháp, mâu thuẫn Workbench và `budget_tokens`, ví dụ táo của bài thinking phản tác dụng, nhiều thông số beta/ngày tháng "cần kiểm chứng" mà không ghi "tính đến thời điểm...". Bài 01 dài dòng ở phần `Invoice` thiếu code.

### 4.2 Cấu trúc & mạch bài — **7,5/10**
Đi từ nền tảng (01) → gọi API (02) → chọn model (03) → agent loop (04) → tool use (05) → thinking (06) → built-in tools (07) → skills (08) → MCP (09) → context (10) → managed agents (11–12) → dùng Claude Code (13). Rất hợp lý, cùng một ví dụ thời tiết tái sử dụng xuyên suốt giúp thấy tiến triển; mỗi bài có phần "production" và "Tóm tắt". Trừ điểm:
- Bài 12 là bước nhảy lớn (managed agent API) nhưng bài 11 không có code nào để làm quen.
- Bài 09 mở đầu "Chúng ta đã có tools, skills và **connectors** rồi" – connectors chưa được giới thiệu ở đâu trước đó.
- Sơ đồ Managed Agents (Harness) lặp lại ở bài 01, 04, 07, 11 dưới ba kiểu vẽ ASCII khác nhau, dán cuối bài 04/07 không liên quan nội dung → rối. Bài 05 cũng kết thúc bằng đoạn mô tả Console (Sessions) lạc đề.
- "Khoảng 90 phút" (README) không thực tế: ~195 KB chữ tiếng Việt, 14 bài, 3 bài cần cài Python/Node + gọi API; ước tính thực tế 5–8 giờ để làm hết.

### 4.3 Tiếng Việt — **7,5/10**
Văn phong nhìn chung **tự nhiên, không phải dịch máy**: giọng "mình/bạn" thân thiện, nhiều câu có hồn ("hóa đơn API cuối tháng sẽ khiến bạn giật mình", "một cuộc gọi hỏi thăm từ phòng tài chính", "xảy ra như cơm bữa"). Thuật ngữ kỹ thuật giữ tiếng Anh có chú thích Việt lần đầu (agent loop, tool use, stop_reason) là đúng hướng.

Vấn đề:
1. **"Mô hình" bị dùng cho hai nghĩa**: = AI model (bài 01–03: "chọn đúng mô hình") và = pattern (bài 10: "Anthropic đưa ra bốn mô hình (pattern)", "Mô hình 1: Nạp context đúng lúc cần"). Gây nhầm. Đề xuất: pattern = "mẫu thiết kế"/"kiểu"; model giữ "model" hoặc "mô hình".
2. **Thuật ngữ thinking không thống nhất**: "thinking", "suy luận", "tư duy", "suy nghĩ" ("tư duy thích ứng", "độ suy nghĩ sâu", "chain of thought (chuỗi tư duy)", "khối suy luận"). Nên chọn: "thinking (suy luận)".
3. **Harness**: "lớp điều phối trung tâm (Harness)" (bài 01), "thành phần điều vận trung tâm" (bài 11), "Harness làm trung tâm điều phối" (bài 07). Thống nhất một cách gọi; "điều vận" nghe lạ.
4. Tên bài lệch: file 02 tiêu đề H1 "Lần gọi API đầu tiên của bạn" nhưng mục bên trong "Lệnh gọi API đầu tiên của bạn"; bài 03 và 05 tham chiếu hai tên khác nhau. Bài 08 tham chiếu bài bằng **tên tiếng Anh**: `từ bài "The agent loop explained"` (bài 06 lại dùng "Giải thích về agent loop").
5. Rò tiếng Anh nguyên khối: bài 10 "khoảng `~555k words` / `~2.5M unicode characters`... `Max output` là `128k tokens`"; bài 11 "Failed attempt 1 — revising..."; các đoạn trích prompt/lệnh demo (hợp lý khi giữ), nhưng nên có giải nghĩa.
6. Câu tệ nhất (nặng, dịch sát cấu trúc Anh):
   - Bài 06: "Đây là lỗi sai thường gặp mà chúng ta muốn tránh. Khi bạn hỏi một mô hình câu hỏi nhiều bước và bắt nó phải trả lời ngay lập tức, nó rất dễ trả lời sai một cách đầy tự tin" → đề xuất: "Hãy nhìn một lỗi hay gặp: nếu bạn buộc model trả lời ngay một câu hỏi nhiều bước, nó dễ đưa ra đáp án sai mà vẫn rất tự tin."
   - Bài 06 (kết ví dụ): "Quá trình suy luận được hiển thị rõ ràng qua bản tóm tắt — đó chính là điểm mấu chốt của cơ chế này." → mơ hồ; đề xuất: "Bản tóm tắt cho bạn thấy model đã cân nhắc những gì — đây là điểm khác biệt của thinking."
   - Bài 09: "Trong ví dụ này, mình và bạn sẽ dùng Linear MCP server." → "Trong ví dụ này, chúng ta sẽ dùng Linear MCP server."
   - Bài 11: "thành phần điều vận trung tâm (**Harness**) kết nối hai chiều với bốn khối chức năng cốt lõi" → "thành phần điều phối trung tâm (Harness) trao đổi hai chiều với bốn khối chính".
   - Bài 12: "Bạn có thể xem code mẫu tại Reconnect without missing events." → dangling; cần link hoặc nội dung.
   - Bài 07: "Anthropic công bố sẵn các schema chuẩn và huấn luyện Claude hiểu rõ chúng" ổn; nhưng "bốn SDK hiện có cung cấp sẵn một helper" mơ hồ (bốn SDK nào?).
7. Comment trong code: **đa số còn tiếng Anh** (`# loads ANTHROPIC_API_KEY`, `# The agent loop. Each iteration sends messages...`, `// Two hardcoded lookups...`), một số chỗ chèn tiếng Việt lẻ tẻ vào đoạn cắt (`// ... xử lý tool_use và nối tool_result...`, `// Thực thi tool phía client...`) → không nhất quán. **Nên Việt hóa comment** (người học tự học, đọc code nhiều hơn đọc chữ), giữ nguyên system prompt/user prompt tiếng Anh nhưng thêm chú giải; đồng thời giải thích tại sao prompt demo bằng tiếng Anh và gợi ý thử với tiếng Việt (tokenizer tốn token hơn, chất lượng).

### 4.4 Ảnh & minh họa — **6/10**
Đầy đủ (36 ảnh, 0 hỏng, 0 thiếu), nhẹ, chữ rõ, alt-text tiếng Việt rất chi tiết (điểm cộng). Điểm trừ: 100% chữ trong ảnh tiếng Anh; 4/24 ảnh dở dang/mờ/thiếu ngữ cảnh (`06_01`, `10_02`, `10_03`, `11_04`); 3 ảnh trong lệch phiên bản với code (`03_02`, `05_01`, `07` kết quả); khoảng 8–9 ảnh là ứng dụng demo "Meridian" mà người học không có để chạy. Sơ đồ ba tầng, Tools vs Skills vs MCP, bốn mẫu context là đẹp nhưng nên làm lại bản chữ Việt.

### 4.5 Hands-on (tự làm từ đầu tới cuối) — **4,5/10**
Làm theo được trọn vẹn: bài 02, 03, 04 (Python), 05 (JS thủ công), 08 (Python + SKILL.md có sẵn), 12 (cần API có Managed Agents), 13 (có stub).
Không làm được / vướng: bài 06 TS (cắt), bài 09 TS (`{ ... }`), bài 10 (không có `fixtures/`, `handleMemory`, `client`), bài 07b (client tools thiếu phần thực thi), bài 11 (không có code). Cả khóa **không có repo/starter** (thư mục `src/lesson-XX`, `sample-project`, `fixtures/codebook-excerpt.md`, `package.json`, `tsconfig`), và các "ứng dụng thực tế" (Meridian Ops/Compliance/Fileshare, help desk, Kanban) chỉ có ảnh. Người học phải tự ráp project, trong khi ID model/biến môi trường lại lệch nhau. Đề xuất mạnh: cung cấp thư mục `starter/` (package.json, requirements.txt, `.env.example`, từng file `lesson-XX.ts/.py` chạy được) kèm `README` thiết lập 1 lần.

### 4.6 Quiz / kiểm tra — **1/10**
Bài 14 rỗng. Không có câu hỏi tự kiểm tra cuối bài, không có bài tập, không có đáp án. Phần "Tóm tắt" cuối mỗi bài giúp ôn, đó là điểm tốt duy nhất. Đề xuất: viết 20–25 câu trắc nghiệm + đáp án giải thích (agent loop/stop_reason, tool vs skill vs MCP, effort, caching, compaction, thứ tự mở stream), cùng 3 bài tập mini (thêm tool thứ 3, viết SKILL.md riêng, lọc MCP chỉ-đọc).

### 4.7 Trải nghiệm người học — **5,5/10**
Tốt: mở bài có động lực, ví dụ thực tế, tóm tắt cuối bài, điều hướng bài trước/sau trong HTML, hỗ trợ dark mode, link ảnh tương đối chạy offline. Trừ điểm: nhãn "tương tác" sai; không có quiz; không có thanh tiến độ/ước lượng thời gian từng bài; nhiều đoạn mô tả giao diện demo dài (bài 04, 06, 11, 12) khiến người học tưởng phải làm theo nhưng không có app; phụ thuộc mạng (link Linear docs, modelcontextprotocol.io, Console, API); bài 11 gần như toàn mô tả; ID/ngày giả trong output rối (xem 3.2).

## 5. Danh sách vấn đề

### NGHIÊM TRỌNG
1. **`lessons/14_claude_platform_101_quiz.md` / `.html`**: quiz rỗng, chỉ còn thông báo "không có nội dung văn bản offline". → Viết mới bộ quiz tĩnh (có đáp án) hoặc dùng `<details>` HTML để chọn-đáp-án không cần JS; bỏ nhãn "tương tác" ở README/index nếu không làm.
2. **`lessons/06_what_is_thinking.md` dòng ~192–212 (+ `.html` dòng ~258)**: code TypeScript bị cắt giữa `while (true) {`, không đóng ngoặc, comment `// ... xử lý tool_use...`. → Bổ sung phần xử lý tool_use/tool_result và dấu đóng; kiểm tra chạy được.
3. **`lessons/09_mcp.md` dòng 82 (+ `.html` dòng 140)**: `if (!MCP_SERVER_URL) { ... }` là lỗi cú pháp. → Thay bằng `throw new Error("Thiếu MCP_SERVER_URL")`.
4. **Model ID lẫn lộn trong gần như toàn khóa** (mục 3.1): 4-5, 4-6, 4-7, `-5`, `-5-5`, `claude-haiku-4-5-20251001`; cùng bài nhiều ID khác nhau (03, 04, 06, 07, 12). Fable không có ID. → Thống nhất ID dòng 5.x theo bảng ở đầu khóa; cập nhật ảnh `03_02` hoặc chú thích; thêm 1 ví dụ `claude-fable-5-2`.
5. **Mâu thuẫn Workbench**: bài 01 nói đã ngừng 17/8/2026, bài 03 hướng dẫn "Build → Workbench → Evaluate". → Viết lại mục theo giao diện Console hiện hành, hoặc thay bằng script eval nhỏ bằng code.
6. **`dotenv/config` vs `.env.local`** (bài 04, 06, 09, 12, 13 TS): người học làm bài 02 (tạo `.env.local`) sẽ thiếu key khi chạy các TS này; Python bài 01/07/12 lại không nạp dotenv. → Thống nhất một cách (ví dụ `import dotenv from "dotenv"; dotenv.config({ path: ".env.local" })` hoặc luôn dùng `node --env-file=.env.local` / `.env`), và một `.env.example`.
7. **Không có project/starter** (xem 4.5): không có hướng dẫn tạo `src/lesson-XX.ts`, `package.json`, `tsx`, `fixtures/`. → Thêm bài "Chuẩn bị môi trường" hoặc thư mục starter.

### TRUNG BÌNH
8. **Bài 04 bản TS thiếu nhánh `else`** cho `stop_reason` khác, trái chính lời dặn trong bài. → Thêm nhánh `else { console.log(...); break; }`.
9. **Bài 13 vs bài 06**: `thinking: { type: 'enabled', budget_tokens: 4096 }` vs adaptive + `output_config.effort`. → Thống nhất (cần kiểm chứng `budget_tokens` trên 5.x).
10. **Bài 06 ví dụ táo**: cả ví dụ "sai" và sơ đồ "có thinking" đều ra "6.5 apples". → Thay ví dụ khác có đáp án đúng/sai rõ (ví dụ bài toán nhiều bước có đáp án nguyên).
11. **Bài 01 phần structured output**: chỉ có class `Invoice` + JSON, không có code gọi. → Bổ sung ví dụ đầy đủ hoặc bỏ.
12. **Bài 05**: output mẫu (`{"temp_f":54,...}`, forecast dạng mảng) không khớp code (chuỗi `"34F, snow flurries"`). Tên `runner.untilDone()` (bài 13) vs `runUntilDone()`/`await runner` (bài 05). → Đồng bộ.
13. **Bài 07**: Python và TS dùng hai phiên bản `code_execution_*` khác nhau và đọc hai loại block kết quả khác nhau không giải thích; client tools dùng `computer-use-2025-01-24` beta cho bash/memory (cần kiểm chứng); kết quả mẫu nói Opus 4.7 là "mới nhất". → Thống nhất, cập nhật output.
14. **Bài 08**: `client.skills` (GA) vs `client.beta.skills` (TS) và `display_name` vs `display_title`; `code_execution_20250825` vs `20260120` ở bài 07 (cần kiểm chứng). Nested code fence làm vỡ hiển thị `commit-message/SKILL.md` (xem 16).
15. **Bài 10**: các snippet không chạy được (thiếu `client`, `messages`, `handleMemory`, `readFileSync` import, `fixtures/codebook-excerpt.md`); thiếu ngưỡng cache tối thiểu và TTL. → Thêm file đầy đủ + 2 ghi chú.
16. **Bài 12**: văn bản khuyên `limited`, code TS dùng `unrestricted`; tham chiếu mồ côi "Reconnect without missing events"; ID trong output gõ khác ảnh (`agent_011Camioy68MS9Z4…` vs ảnh `6BM59Z4`). → Sửa.
17. **Bài 09**: hai bộ biến môi trường khác nhau (Python `LINEAR_MCP_TOKEN` trong `.env.local`; TS `MCP_SERVER_URL`/`MCP_AUTH_TOKEN` trong `.env`); khẳng định Linear nhận API key làm token chỉ dựa vào link ngoài (cần kiểm chứng). Bài 09 nhắc "connectors" chưa từng định nghĩa.
18. **Nhãn "Bài học tương tác" + "Khoảng 90 phút"** (README.md, index.html, header từng bài): sai kỳ vọng. → Đổi nhãn; ước lượng 5–8 giờ.
19. **Thuật ngữ**: "mô hình" = model/pattern; "thinking/suy luận/tư duy"; "Harness" (mục 4.3).
20. **Ảnh dở dang**: `10_03` (skeleton), `11_04` (Pending), `06_01` (thiếu câu hỏi), `10_02` (chỉ 1/4 thẻ sáng), `05_01` (tên tool/ID khác code), `03_02` (model cũ). → Thay bằng khung đầy đủ hoặc vẽ lại.

### NHỎ
21. `08_skills.md` dòng 54–60: code fence ``` lồng bên trong code fence ```; trong .html thấy ``` literal bị đóng sớm (đoạn `<type>: <short description>` hiển thị lẫn). → Dùng fence 4 backtick hoặc thụt lề.
22. Fence trong .md không có tag ngôn ngữ (13 bài, chỉ 1 chỗ có `python`) → không tô màu cú pháp. Thêm ```python / ```ts / ```bash.
23. `02_your_first_api_call.md`: nói "Node.js 24 trở lên" (type-stripping có ở Node 22.18+ cần kiểm chứng) và `.mts` chưa giải thích vì sao dùng `.mts`.
24. `10_context_management.md`: chú thích số liệu "words/characters" bằng tiếng Anh; nên viết "khoảng 555 nghìn từ".
25. Lặp đoạn sơ đồ Managed Agents ở bài 01, 04, 07, 11 (ba phong cách vẽ) và đoạn Console ở cuối bài 05/07 lạc đề → gom 1 lần ở bài 11.
26. `07_built_in_tools.md`: "bốn SDK hiện có" không nêu tên; ví dụ web_fetch không có code dù được liệt kê.
27. `03_choosing_the_right_model.md`: tên file `.mts` trong thư mục "dự án" nhưng tham chiếu bài bằng "Lệnh gọi API đầu tiên" (tên bài trong index là "Lần gọi").
28. Link ngoài mạng: `https://linear.app/docs/mcp`, `modelcontextprotocol.io` → ghi rõ cần Internet.
29. Không có chú thích "cập nhật tháng 12/2026" ở đầu khóa dù nhiều thông số (beta header, `type` tool có ngày) dễ lỗi thời.

## 6. Điểm tổng hợp

| Mặt | Điểm /10 |
|---|---|
| Kiến thức & độ chính xác kỹ thuật | 6 |
| Cấu trúc & mạch bài | 7,5 |
| Tiếng Việt | 7,5 |
| Ảnh & minh họa | 6 |
| Hands-on | 4,5 |
| Quiz / kiểm tra | 1 |
| Trải nghiệm người học | 5,5 |
| **Tổng (trung bình)** | **~4,9 (làm tròn 5)** |

## 7. Kết luận phát hành & 3 việc đầu tiên

**Chưa ok để phát hành.** Sau khi xử lý 3 việc dưới đây (+ sửa 2 đoạn code lỗi cú pháp), khóa có thể phát hành ở mức "tốt".

1. **Chuẩn hóa model ID + môi trường chạy (xử lý nghiêm trọng #4, #6, #7, #5):** lập bảng ID dòng 5.x duy nhất (`claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, `claude-fable-5-2`), thay toàn bộ 4.x/`-5`; thống nhất cách nạp `.env.local`; thêm thư mục `starter/` (package.json, requirements.txt, `.env.example`, các file `lesson-XX` chạy được, `fixtures/`). Chạy thử từng file một lần để xác nhận các mục "cần kiểm chứng" (tên beta, `budget_tokens`, `client.skills`, header managed agents, Linear token).
2. **Sửa các đoạn code hỏng và mâu thuẫn nội dung (#2, #3, #8, #9, #5):** hoàn thiện TS bài 06, bỏ `{ ... }` bài 09, thêm nhánh `else` bài 04 TS, đồng bộ thinking giữa bài 06 và 13, viết lại mục Workbench bài 03 cho khớp thực tế, làm đầy đủ ví dụ structured output bài 01, thay ví dụ táo.
3. **Viết quiz cuối khóa + bài tập mini (#1) và Việt hóa comment code/nhãn:** 20–25 câu trắc nghiệm có đáp án giải thích (HTML tĩnh dùng `<details>`), 3 bài tập (thêm tool thứ 3, viết `SKILL.md` riêng, lọc MCP chỉ-đọc), đổi nhãn "Bài học tương tác" và "90 phút" cho đúng thực tế; Việt hóa comment trong code và thống nhất thuật ngữ (mô hình/model/pattern, thinking, Harness).

File báo cáo: `/private/tmp/claude-501/s/459152926415/scratchpad/review_05.md`
