# Brief chung v2: chuẩn bị nội dung một khóa (khung + dữ kiện + block + sơ đồ)

Bạn soạn **khung bài, dữ kiện, các block cố định và sơ đồ** cho một số bài của khóa 1 trong bộ khóa tự học tiếng Việt về Claude. Bạn KHÔNG viết văn xuôi hoàn chỉnh: phần văn do một model khác (agy/Gemini) viết dựa trên khung của bạn. Những gì bạn giao phải đủ để người viết văn không cần bịa thêm dữ kiện.

## Người học
Người Việt đi làm, biết dùng máy tính, mới học AI. Đã có tài khoản claude.ai (gói Free là đủ cho khóa 1 đến 3; từ khóa 4 cần gói trả phí Pro trở lên). Đây là khóa ĐẦU TIÊN của lộ trình 9 khóa. Khóa kế tiếp (khóa 2) là "Tư duy làm chủ AI khi xây sản phẩm".

## Nguồn tham khảo (chỉ lấy mục tiêu kiến thức, KHÔNG chép câu chữ)
- Bản dịch cũ: `01_Ban_chat_va_gioi_han_cua_AI/lessons/*.md` (và `.html` cùng tên nếu cần xem dữ liệu widget còn sót).
- Review bản cũ: `docs/review/review_chi_tiet/review_01.md`. Đọc kỹ: nó chỉ ra nội dung bị mất (temperature/sampling, 2 tình huống lỗi, trò nhớ 15 từ…), chỗ sai và chỗ cần kiểm chứng.
- Kiến thức hiện hành (12/2026): dòng model Claude 5 gồm Fable 5.2 (`claude-fable-5-2`), Opus 5.5 (`claude-opus-5-5`), Sonnet 5.5 (`claude-sonnet-5-5`), Haiku 5.5 (`claude-haiku-5-5`). Không dùng tên model khác. Dữ kiện nào bạn không chắc thì tra web (WebSearch/WebFetch) và ghi nguồn. Không tra được thì bỏ hẳn, đừng đưa vào.

## Luật cứng
- Ví dụ chỉ được thuộc một trong ba loại: (a) có thật và có nguồn; (b) do người học tự làm (bài tập trên claude.ai); (c) nhãn tiếng Anh tối thiểu. Không bịa công ty, nhân vật, số liệu.
- **Ví dụ "Claude trả lời thế nào" phải là output chạy thật.** Chạy bằng `claude -p --model claude-sonnet-5-5 "<prompt>"` (hoặc model phù hợp). Ghi vào `facts.md` lệnh đã chạy, model, ngày, và output nguyên văn. Thử tối đa 3 lần. Nếu model hiện tại không còn mắc lỗi mà bài muốn minh họa, thì ghi đúng như vậy: bài sẽ nói "model mới hiếm khi sai ở ví dụ này", rồi mô tả dạng lỗi đó kèm nguồn. Không được dựng output giả.
- Không dùng các chuỗi: CONFIDENTIAL, Meridian, lewis, sjwc, csrf.
- Dùng "file", không dùng "tệp". Thuật ngữ tiếng Anh dân trong nghề vẫn dùng (token, context window, prompt, model…) thì giữ nguyên, lần đầu xuất hiện có giải thích ngắn.

## Đầu ra cho mỗi bài
Ghi vào `.superpowers/k1-prep/<slug>/`:

1. `outline.md`
```
---
title: "<tiêu đề tiếng Việt>"
minutes: <số phút học thực tế>
verified: 2026-12-13
---
## <Tiêu đề mục>
<!-- vai trò: giải thích | ví dụ | thử ngay | lời khuyên | tóm tắt -->
- ý chính 1 (tham chiếu [F3] nếu dùng dữ kiện)
- ý chính 2
{{BLOCK:<id>}}
...
```
   - Mỗi mục có vai trò và 2–5 gạch đầu dòng ý chính. Không viết câu văn hoàn chỉnh dài.
   - Mỗi bài: 4–7 mục. Mục đầu nêu "học xong bạn làm được gì". Có ít nhất một mục "thử ngay" (người học tự làm trên claude.ai, kèm prompt cụ thể). Mục cuối là quickcheck: `{{BLOCK:quickcheck}}`.
2. `facts.md`: danh sách `[F1] …`, mỗi dòng ghi một dữ kiện, nguồn (URL hoặc "chạy thật: lệnh…, model, ngày") và ngày tra.
3. `blocks.md`: các block cố định, mỗi block có dạng
```
<!-- BLOCK:<id> -->
<nội dung markdown>
<!-- /BLOCK -->
```
   Các loại block:
   - Callout:
     ```
     ::: callout tip Tiêu đề
     nội dung
     :::
     ```
     Các loại: note, tip, warning, security, verify.
   - Hình:
     ```
     ::: figure diagrams/<ten>.svg
     Chú thích tiếng Việt.
     :::
     ```
   - Widget:
     ```
     ::: widget <name>
     Một câu fallback mô tả nội dung khi không có JS.
     {"...": "cấu hình JSON"}
     :::
     ```
     Câu đầu là fallback, phần còn lại là JSON.
   - Quickcheck (YAML; mỗi lựa chọn đều có `explain`; có ít nhất 3 lựa chọn; đúng 1 đáp án đúng trừ khi đặt `multi: true`):
     ```
     ::: quickcheck
     - id: q1
       prompt: "…"
       options:
         - { text: "…", correct: true, explain: "…" }
         - { text: "…", correct: false, explain: "…" }
         - { text: "…", correct: false, explain: "…" }
     :::
     ```
   - Prompt mẫu để người học thử, và output chạy thật: đặt trong code block thường.
4. `diagrams/<ten>.svg` (nếu bài có hình). Quy ước:
   - `viewBox` khoảng 720×360, không cố định width/height.
   - Màu dùng biến CSS có fallback: `fill="var(--surface-2, #efe9dc)"`, `stroke="var(--border, #d9d2c3)"`, `fill="var(--text, #1f1d1a)"`, nhấn bằng `var(--accent, #2f6f6a)`.
   - Font: `font-family="var(--font-sans, sans-serif)"`. Chữ tiếng Việt, cỡ ≥ 14.
   - Có `<title>` và `role="img"`. Không ảnh bitmap, không chữ tiếng Anh trừ thuật ngữ.

## Cấu hình JSON của các widget (dùng đúng shape)
- `predict-reveal`: `{"question": str, "choices": [str], "answerIndex": int, "explain": str}`
- `markov`: `{"messages": [str] (8–20 câu ngắn, tiếng Việt không dấu hoặc có dấu đều được, nhưng nhất quán), "start": str, "maxWords": int}`
- `embedding-map`: `{"words": {"<từ>": [x, y], …} (khoảng 24–32 từ tiếng Việt, chia 4–5 cụm nghĩa, tọa độ trong khoảng -1..1 quanh gốc 0), "k": 3}`. Ghi rõ trong bài rằng đây là bản đồ 2D đơn giản hóa, không phải embedding thật.
- `memory-span`: `{"words": [15 từ tiếng Việt], "msPerWord": 1500}`
- `steer-scenarios`: `{"scenarios": [{"title": str, "steps": [{"label": str, "prompt"?: str, "response"?: str, "note"?: str}]}]}`. Mọi `response` phải là output chạy thật đã ghi trong `facts.md`.

## Bổ sung v2 (rút kinh nghiệm từ khóa 1, bắt buộc)
- **Id block** chỉ được dùng `[a-z0-9-]`, không dùng dấu gạch dưới.
- **Quickcheck**: mỗi bài có đúng một block `::: quickcheck`, gồm 1–6 câu, và block đó nằm ở mục cuối bài.
- **Không khái quát từ một lần chạy.** Ghi rõ "ở lần chạy này" hoặc "trong vài lần thử của mình". Không dùng các từ "rõ rệt", "hơn hẳn", "luôn luôn" nếu không có nguồn.
- **Ví dụ "chạy thật"**: chạy lệnh `claude -p --model <id> --tools "" --setting-sources "" --system-prompt "<system prompt ngắn kiểu chat>"` trong một thư mục tạm mới, thêm cờ `--strict-mcp-config` để tool MCP trên máy không lọt vào lần chạy. Ghi lệnh, model, ngày và output nguyên văn vào facts. Đếm độ dài tiếng Việt bằng câu, không bằng `wc -w`, vì lệnh này đếm âm tiết.
- **Widget**: chỉ dùng loại đang có: `predict-reveal`, `markov`, `embedding-map`, `memory-span`, `steer-scenarios`. Cấu hình phải đúng shape đã quy định. Nếu thật sự cần một widget mới thì ghi đề xuất vào cuối `outline.md` dưới mục `## ĐỀ XUẤT WIDGET`, chưa tạo block cho nó.
- **Thuật ngữ**: không dùng "lời nhắc" (dùng "prompt"), không dùng "tệp"/"tập tin" (dùng "file"). Lần đầu nhắc "ảo giác" thì ghi kèm "(hallucination)". "Công cụ" được dùng khi nói chung chung, nhưng khi nói về tool mà Claude gọi thì dùng "tool".
- **Xưng hô**: chỉ dùng "mình", không dùng "chúng mình/tụi mình", kể cả bên trong block.
- **Gói dịch vụ**: khóa 1–3 chỉ cần tài khoản claude.ai, gói Free cũng học được (tính năng có thể khác nhau theo gói). Từ khóa 4 (Claude Code) mới cần gói Pro trở lên. Không mặc định người học có API key.
- **Thông tin sản phẩm** (tính năng claude.ai, gói, giới hạn, model) phải tra ở tài liệu chính thức hiện hành (support.claude.com, docs.claude.com, anthropic.com) tại ngày soạn, và ghi URL kèm ngày tra. Tên mục trên giao diện có thể đổi, nên khi nhắc tới thì thêm "(tên mục có thể khác)".
- **Lộ trình 9 khóa**: 1 Bản chất và giới hạn của AI · 2 Tư duy làm chủ AI khi xây sản phẩm · 3 Hệ sinh thái Claude và chọn model · 4 Claude Code nhập môn · 5 Claude Code thực chiến · 6 MCP · 7 Agent Skills · 8 Xây ứng dụng với Claude API · 9 Triển khai Claude trong doanh nghiệp. Khóa chưa phát hành thì ghi bằng chữ, kèm "(sắp ra mắt)", không đặt link.
- **Web app thực hành** của lộ trình là `pocket-ledger`, app quản lý chi tiêu cá nhân bằng VND do chính người học dựng ở khóa 4, sau đó mở rộng tới khóa 8. Khóa 2 chỉ viết bản mô tả (brief) cho app, chưa code.
- **Đầu ra**: ghi vào `.superpowers/<kN>-prep/<slug>/` theo đúng cấu trúc ở trên. Ngoài ra có `.superpowers/<kN>-prep/course.md` (frontmatter `title`, `description`, `order`, `prerequisites` dạng danh sách slug khóa) và `quiz.yaml` (15 câu tình huống) do agent soạn quiz viết.

- **Thuật ngữ 4D** (khóa 2 trở đi, tác giả chốt): giữ tiếng Anh làm chính, kèm tiếng Việt trong ngoặc ở lần đầu mỗi bài và trong bảng thuật ngữ: Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm). Sau đó dùng tên tiếng Anh. Khung 4D của Rick Dakan & Joseph Feller, tài liệu khóa AI Fluency theo CC BY-NC-SA 4.0 — khóa học này miễn phí; ghi nguồn mỗi khi nhắc.
- **Quiz/quickcheck**: `explain` không được mở đầu bằng "Đúng." hay "Sai." (giao diện đã tự ghi Đúng/Chưa đúng). Có thể dùng code span `` `lệnh` `` trong prompt, text, explain.

## Bổ sung cho khóa kỹ thuật (khóa 4 trở đi)
- **Lệnh** đặt trong `:::: os-tabs`. Có hai phần `@macos <trạng thái>` và `@windows <trạng thái>`. Trạng thái ghi một trong ba dạng: `✓ YYYY-MM-DD`, `✓ CI`, `chưa kiểm thử`. Dùng `::::` khi bên trong có khối `:::`. Nếu lệnh giống hệt nhau trên hai hệ điều hành thì dùng code block thường.
- **Output terminal** dùng `::: terminal captures/<ten>.txt`. Nếu chưa chụp được ngay, ghi lệnh cần chụp vào `.superpowers/<kN>-prep/captures-todo.md` theo dạng `| ten | tag lab để checkout | cwd | lệnh |`. Không được tự bịa output.
- **Lab**: app `pocket-ledger` (Next.js + TypeScript + SQLite), tải về dạng zip từ khóa 4. Mỗi bài có tag `kN-bMM-start` và `kN-bMM-solution`. Người học tự kiểm bằng `pnpm check kN-bMM`. Đọc `labs/pocket-ledger/README.md` và `AGENTS.md`. KHÔNG sửa gì trong `labs/`.
- **Claude Code**: mọi dữ kiện về lệnh, slash command, phím tắt, permission mode, CLAUDE.md, subagent, skill, MCP, hook phải tra ở code.claude.com/docs (ghi URL và ngày tra). Chạy thử `claude --help` hoặc `claude <lệnh> --help` trên máy để xác nhận cờ.
