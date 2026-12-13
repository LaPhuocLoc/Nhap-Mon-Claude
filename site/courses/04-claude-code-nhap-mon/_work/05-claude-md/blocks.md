<!-- BLOCK:table-scopes -->
| Phạm vi | Đường dẫn | Dùng cho | Ai thấy |
| --- | --- | --- | --- |
| Người dùng | `~/.claude/CLAUDE.md` | Sở thích cá nhân cho mọi dự án | Chỉ bạn |
| Dự án | `./CLAUDE.md` hoặc `./.claude/CLAUDE.md` | Quy ước chung của dự án, đưa vào git | Cả nhóm |
| Cá nhân trong dự án | `./CLAUDE.local.md` | Sở thích riêng của bạn trong dự án này; thêm vào `.gitignore` | Chỉ bạn |
| Tổ chức (do IT quản lý) | Tùy hệ điều hành | Chính sách chung của công ty | Mọi người trong tổ chức |

Các file được nối lại với nhau chứ không ghi đè nhau; file ở thư mục con chỉ nạp khi Claude đọc hoặc sửa file trong thư mục đó. Nguồn: code.claude.com/docs/en/memory, tra ngày 13/12/2026.
<!-- /BLOCK -->

<!-- BLOCK:callout-wrong-paths -->
::: callout warning Đường dẫn đúng, và hai tên không tồn tại
Cấp dự án là `CLAUDE.md` ở gốc dự án (hoặc `.claude/CLAUDE.md`). Cấp người dùng là `CLAUDE.md` nằm trong thư mục `.claude` của thư mục home: `~/.claude/CLAUDE.md`. Không có file nào tên `.CLAUDE.md` (có dấu chấm đứng đầu) hay `~/.CLAUDE.md`; tạo file theo tên đó thì Claude sẽ không đọc.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-not-enforced -->
::: callout note CLAUDE.md là gợi ý rất mạnh, không phải luật
Tài liệu nói rõ Claude coi CLAUDE.md là context chứ không phải cấu hình bắt buộc. Câu càng cụ thể và ngắn thì Claude càng làm theo nhất quán. Việc gì tuyệt đối không được xảy ra (ví dụ xóa dữ liệu), thì dùng hook (bài 10 của khóa này), vì hook do Claude Code thực thi, không phụ thuộc Claude có nhớ hay không.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-what-to-write -->
| Nên viết | Không cần viết |
| --- | --- |
| Lệnh chạy test, kể cả cách chạy một file test | Mô tả thư mục `src/` có gì (Claude tự đọc được) |
| Chỗ code dễ gây hiểu nhầm: "mẫu cũ này còn nhiều nhưng code mới đừng bắt chước" | Công nghệ nào đang dùng, đã thấy trong `package.json` |
| Quyết định không nằm trong code: cách làm việc, lệnh không được tự chạy | Lời chung chung như "viết code sạch", "nhớ test" |
| Điều bạn đã phải sửa cho Claude hai lần | Hướng dẫn dài từng bước cho một việc hiếm gặp |
<!-- /BLOCK -->

<!-- BLOCK:checklist-two-questions -->
Trước khi giữ một dòng trong CLAUDE.md, hỏi hai câu:

1. Claude có tìm ra điều này bằng cách đọc code không?
2. Nó có thật sự đi đọc để tìm không?

Nếu cả hai câu đều trả lời "có", bỏ dòng đó đi. Dòng nào còn lại, viết cho đủ cụ thể để kiểm chứng được: "Chạy `pnpm check <stage>` sau khi sửa" tốt hơn "nhớ kiểm tra".
<!-- /BLOCK -->

<!-- BLOCK:code-start-b05 -->
```bash
git switch -c bai-05 k4-b05-start
pnpm install
pnpm check k4-b05
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-fail-b05 -->
::: terminal captures/k4-b05-check-fail.txt
Ở điểm xuất phát chưa có `CLAUDE.md`, nên cả năm kiểm tra đều chưa đạt.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-has-agents-md -->
::: callout note Dự án đã có AGENTS.md
Thư mục gốc của pocket-ledger đã có file `AGENTS.md` (lệnh, quy tắc tiền và ngày, cấu trúc thư mục). Khi chưa có `CLAUDE.md`, Claude Code đọc `AGENTS.md` thay cho nó. Nhưng khi bạn thêm `CLAUDE.md`, Claude chỉ đọc `CLAUDE.md`, trừ khi bên trong có dòng `@AGENTS.md`. Mục sau nói rõ.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-init -->
```text
/init
```
<!-- /BLOCK -->

<!-- BLOCK:real-init -->
Mình chạy `/init` trên một bản sao tạm của lab ở tag `k4-b05-start`, ngày 13/12/2026, bằng `claude -p` (chạy một lần rồi thoát) với model Claude Sonnet 5.5 (`claude-sonnet-5-5`), chế độ `acceptEdits`. Đây là file `CLAUDE.md` Claude đã ghi ở lần chạy đó. File của bạn sẽ khác.

```markdown
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

AGENTS.md (nhập ở trên) đã có lệnh chạy, quy tắc về tiền/ngày và cấu trúc thư mục. Phần dưới là những điều cần biết thêm.

## Chạy một phần test

- `pnpm test`: toàn bộ test Vitest (`tests/**/*.test.ts`, bỏ qua `tests/_tooling/fixtures/`)
- `pnpm vitest run tests/k4-b03` hoặc `pnpm vitest run -t "tên test"`: chạy một thư mục / một test
- `pnpm check k4-b03`: chấm đủ một bài = test trong `tests/<stage>/` + kiểm tra tĩnh `checks/<stage>.ts`
- Ở tag `<stage>-start`, `pnpm check` đỏ là bình thường: test chính là đề bài. Đừng sửa test cho xanh, hãy sửa code.
- Mỗi stage có tag git `<stage>-start` và `<stage>-solution` (`git diff k4-b03-start k4-b03-solution` để xem lời giải)

## Viết test

- Test nằm trong `tests/<stage>/`, dùng Vitest môi trường node, import theo alias `@/` (= `src/`)
- Cần cơ sở dữ liệu thì dùng `createTestDb()` trong `tests/_helpers/db.ts` (SQLite trong RAM, có sẵn dữ liệu cố định `FIXTURE_*`). Không chạm vào `data/pocket-ledger.db`.
- Thư mục/file bắt đầu bằng `_` (`tests/_helpers`, `checks/_lib.ts`) là đồ dùng chung, không phải stage

## Kiến trúc cần đọc nhiều file mới thấy

- Hàm trong `src/db/queries.ts` nhận `db` ở tham số cuối (mặc định `getDb()`); giữ quy ước này để test truyền được DB tạm vào
- `src/db/client.ts` tự áp migration trong `drizzle/` khi mở DB; đổi `schema.ts` thì phải `pnpm db:generate`, đừng sửa tay file migration
- Form ghi dữ liệu: `src/components/expenses/expense-form.tsx` → server action `src/app/khoan-chi/moi/actions.ts` → `parseExpenseInput` (`src/lib/expense-input.ts`, dùng `parseVnd`) → `createExpense` trong `queries.ts`. Sau khi ghi thì `revalidatePath` rồi `redirect` (đặt `redirect` ngoài `try/catch`).
- Dữ liệu mẫu (`src/db/seed.ts`) tính theo ngày hôm nay; đặt `SEED_TODAY=YYYY-MM-DD` để cố định ngày

## Dễ sai

- Next.js 16 / React 19 khác bản bạn biết: đọc `node_modules/next/dist/docs/` trước khi dùng API Next.js (xem AGENTS.md). Cache Components đang tắt.
- Đừng chạy `pnpm db:reset` hay `pnpm db:seed --yes` khi chưa hỏi: chúng xóa dữ liệu người dùng tự thêm
- `pnpm dev` giữ file DB mở; tắt nó trước khi `db:reset`
- Toàn bộ chữ trên giao diện và thông báo lỗi là tiếng Việt
```
<!-- /BLOCK -->

<!-- BLOCK:checklist-trim-init -->
Đọc `CLAUDE.md` mà `/init` vừa tạo, rồi tự cắt và bổ sung:

1. Với từng dòng, hỏi hai câu ở trên. Gạch những dòng Claude tự đọc được từ code (ví dụ: mô tả đường đi của form, lặp lại thứ đã có trong `AGENTS.md`).
2. Giữ lại những dòng chỉ bạn hoặc người trong dự án mới biết: lệnh không được tự chạy, chỗ dễ sai, cách làm việc.
3. Thêm hai điều của riêng bạn, ví dụ một quy ước lời nhắn commit ("viết tiếng Việt, một dòng, bắt đầu bằng động từ như Thêm hoặc Sửa") và một lệnh Claude phải hỏi trước khi chạy.
4. Đưa cả file về dưới 200 dòng; càng ngắn càng tốt.
<!-- /BLOCK -->

<!-- BLOCK:callout-init-notes -->
::: callout verify Trong ví dụ trên, hãy để ý ba điều
Một: dòng đầu là câu chung bằng tiếng Anh, không nói gì về dự án. Hai: Claude biết `AGENTS.md` đã có sẵn nên nhập nó bằng `@AGENTS.md` thay vì chép lại. Ba: mục "Kiến trúc" kể lại đường đi của form, thứ mà Claude sẽ tự đọc ra được; đây là loại dòng bạn nên cân nhắc cắt. Mình cũng thấy trong vết chạy rằng Claude đã đọc cả file kiểm tra của bài; nếu bạn nhờ Claude "làm cho `pnpm check` xanh", nó có thể nhắm vào check thay vì vào điều thật sự giúp dự án. Hãy nhờ nó viết điều giúp những phiên sau.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-agents-md -->
| Repo của bạn có | Claude đọc |
| --- | --- |
| `AGENTS.md`, không có `CLAUDE.md` | `AGENTS.md` |
| `AGENTS.md` và `CLAUDE.md` (hoặc `CLAUDE.local.md`) | Chỉ các file CLAUDE |
| `CLAUDE.md` có dòng `@AGENTS.md` | `CLAUDE.md`, kèm nội dung `AGENTS.md` qua dòng nhập |

Đọc `AGENTS.md` trực tiếp cần Claude Code v2.1.277 trở lên. Nguồn: code.claude.com/docs/en/memory, tra ngày 13/12/2026.
<!-- /BLOCK -->

<!-- BLOCK:code-agents-import -->
```markdown
@AGENTS.md

## Dành riêng cho Claude Code

Việc lớn thì dùng plan mode trước khi sửa.
```
<!-- /BLOCK -->

<!-- BLOCK:callout-import-syntax -->
::: callout note Dòng bắt đầu bằng @ là một lệnh nhập file
Trong `CLAUDE.md`, `@đường/dẫn` nạp file đó cùng lúc với `CLAUDE.md`. Đường dẫn tương đối tính từ chính file chứa dòng đó, và file được nhập có thể nhập tiếp, tối đa bốn bước. Muốn nhắc tên một file mà không nhập, đặt nó trong dấu backtick. Lưu ý: nhập file không làm giảm lượng context, vì file được nhập vẫn nạp đầy đủ.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-reference-solution -->
```markdown
# CLAUDE.md: Pocket Ledger

Mô tả dự án, cấu trúc thư mục và quy tắc chung nằm trong AGENTS.md (dùng chung cho mọi công cụ AI):

@AGENTS.md

## Lệnh hay dùng

- `pnpm check <stage>`: chấm một bài của khóa học, ví dụ `pnpm check k4-b03`
- `pnpm lint` và `pnpm typecheck`: chạy cả hai trước khi báo xong việc
- Không chạy `pnpm db:reset` hay `pnpm db:seed --yes` khi chưa hỏi: hai lệnh này xóa dữ liệu người dùng tự nhập

## Ngày tháng

- Ngày là chuỗi `YYYY-MM-DD` theo giờ máy, không phải giờ UTC. Không dùng `toISOString()` để lấy ngày:
  ở Việt Nam (UTC+7) nó lùi một ngày vào buổi sáng sớm.

## Cách làm việc

- Sửa xong: chạy `pnpm test`, `pnpm lint`, `pnpm typecheck`; báo kết quả thật, kể cả khi còn lỗi.
- Commit nhỏ, mỗi commit một việc, lời nhắn commit bằng tiếng Việt.
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-pass-b05 -->
::: terminal captures/k4-b05-check-pass.txt
Khi `CLAUDE.md` đủ ý, cả năm kiểm tra đạt. Lệnh này chỉ xem file có đủ những mục tối thiểu, không chấm chất lượng.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-check-floor -->
::: callout note Check xanh mới là mức sàn
`pnpm check k4-b05` kiểm tra có file `CLAUDE.md`, dài từ 20 đến 200 dòng, nhắc tới các lệnh `pnpm dev`, `pnpm test`, `pnpm check`, quy ước tiền VND (số nguyên, `formatVnd`, `parseVnd`), và chỗ viết test (`tests/`, Vitest hoặc `tests/_helpers/`). Nội dung của các file được nhập bằng `@...`, như `@AGENTS.md`, cũng được tính. Vì `AGENTS.md` của dự án đã có sẵn nhiều từ khóa này, check này đạt khá dễ, kể cả với file `/init` chưa chỉnh tay (mình đã thử ở một lần chạy). Đạt check không có nghĩa file tốt: phép thử thật là dùng nó trong một phiên mới.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-verify-rule -->
```text
Nếu mình commit bây giờ, lời nhắn commit nên viết thế nào theo quy ước của dự án này? Chỉ trả lời, đừng chạy lệnh nào.
```
<!-- /BLOCK -->

<!-- BLOCK:callout-verify-loaded -->
::: callout verify Xác nhận Claude đã nạp file của bạn
Thoát Claude Code rồi mở lại để có phiên mới (CLAUDE.md nạp ở đầu phiên). Gõ `/context all` và tìm mục "Memory files": nó liệt kê các file như `CLAUDE.md` và `AGENTS.md` đã nạp. Nhãn có thể khác giữa các phiên bản. Rồi hỏi câu dưới đây và xem câu trả lời có dùng quy ước bạn vừa viết không.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-memory-vs-claude-md -->
| | CLAUDE.md | Auto memory |
| --- | --- | --- |
| Ai viết | Bạn | Claude, tự ghi |
| Chứa gì | Chỉ dẫn và quy tắc | Điều Claude học được: sở thích, chỉnh sửa của bạn, ngữ cảnh dự án |
| Nạp khi nào | Mọi phiên | Phiên có bật auto memory |
| Xem và sửa | Mở file, hoặc `/memory` | `/memory` |

Nguồn: code.claude.com/docs/en/memory, tra ngày 13/12/2026.
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Đường dẫn nào đúng cho CLAUDE.md cấp dự án và cấp cá nhân (cho mọi dự án)?"
  options:
    - { text: "`./CLAUDE.md` (hoặc `./.claude/CLAUDE.md`) và `~/.claude/CLAUDE.md`", correct: true, explain: "Cấp dự án nằm ở gốc dự án, cấp cá nhân nằm trong thư mục `.claude` của thư mục home." }
    - { text: "`./.CLAUDE.md` và `~/.CLAUDE.md`", correct: false, explain: "Hai tên này không tồn tại trong tài liệu; Claude sẽ không đọc file đặt theo tên đó." }
    - { text: "`./claude.config` và `~/claude.config`", correct: false, explain: "Đây không phải tên file Claude Code đọc làm hướng dẫn." }
- id: q2
  prompt: "Repo có cả `AGENTS.md` lẫn `CLAUDE.md`, và `CLAUDE.md` không nhắc gì tới `AGENTS.md`. Claude đọc gì?"
  options:
    - { text: "Chỉ `CLAUDE.md`; muốn đọc cả `AGENTS.md`, thêm dòng `@AGENTS.md` vào `CLAUDE.md`", correct: true, explain: "AGENTS.md chỉ được đọc trực tiếp khi không có CLAUDE.md. Dòng `@AGENTS.md` nhập nội dung của nó vào." }
    - { text: "Cả hai file, vì Claude luôn đọc mọi file hướng dẫn", correct: false, explain: "Khi đã có CLAUDE.md, mặc định Claude chỉ đọc các file CLAUDE." }
    - { text: "Chỉ `AGENTS.md`, vì nó chung cho mọi công cụ", correct: false, explain: "Ngược lại: có CLAUDE.md thì CLAUDE.md thắng, AGENTS.md bị bỏ qua nếu không được nhập." }
- id: q3
  prompt: "Dòng nào đáng đưa vào CLAUDE.md của pocket-ledger nhất?"
  options:
    - { text: "Không chạy `pnpm db:reset` hay `pnpm db:seed --yes` khi chưa hỏi: hai lệnh này xóa dữ liệu người dùng tự nhập", correct: true, explain: "Đây là điều Claude không thể tự suy ra từ code, và nếu sai thì hậu quả nặng; viết cụ thể, kiểm chứng được." }
    - { text: "Thư mục `src/components` chứa các thành phần giao diện", correct: false, explain: "Claude đọc thư mục là thấy; dòng này tốn context mà không thêm gì." }
    - { text: "Hãy viết code thật tốt và nhớ kiểm tra kỹ", correct: false, explain: "Quá chung chung, không kiểm chứng được nên Claude khó làm theo nhất quán." }
- id: q4
  prompt: "Bạn viết \"không bao giờ xóa dữ liệu thật\" trong CLAUDE.md, nhưng thấy Claude vẫn thỉnh thoảng làm. Nên làm gì?"
  options:
    - { text: "Coi đó là quy tắc không được có ngoại lệ và dùng cơ chế do Claude Code thực thi, như hook hoặc deny rule", correct: true, explain: "CLAUDE.md là context, không phải cấu hình bắt buộc. Việc tuyệt đối cần cơ chế chặn nằm ngoài quyết định của Claude." }
    - { text: "Viết HOA toàn bộ dòng và thêm IMPORTANT", correct: false, explain: "Tài liệu nói thêm nhấn mạnh thường không giải quyết được và có thể làm Claude áp dụng quá tay." }
    - { text: "Làm CLAUDE.md dài hơn với nhiều ví dụ", correct: false, explain: "File dài làm dòng quan trọng dễ bị chìm; nên ngắn, dưới 200 dòng." }
- id: q5
  prompt: "`pnpm check k4-b05` báo đạt cả năm kiểm tra. Kết luận nào hợp lý?"
  options:
    - { text: "File có đủ các mục tối thiểu; chất lượng thì bạn kiểm bằng cách dùng nó trong một phiên mới", correct: true, explain: "Check chỉ tìm các cụm cần có. Bạn xác nhận hiệu quả bằng `/context all` và một câu hỏi thử." }
    - { text: "CLAUDE.md chắc chắn tốt, không cần đọc lại", correct: false, explain: "Một file chưa chỉnh tay cũng có thể qua check dù còn dòng thừa." }
    - { text: "Claude chắc chắn sẽ tuân thủ mọi dòng trong file", correct: false, explain: "Claude coi CLAUDE.md là context, nên không có bảo đảm tuyệt đối." }
:::
<!-- /BLOCK -->
