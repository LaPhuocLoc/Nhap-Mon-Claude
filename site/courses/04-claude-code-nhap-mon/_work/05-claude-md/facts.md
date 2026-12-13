# Facts: bài 05, CLAUDE.md

Ngày tra: 2026-12-13. Claude Code trên máy soạn: 2.1.339. Lab đọc từ repo `labs/pocket-ledger` (chỉ `git show` / clone tạm), tag `k4-b05-start` (commit `f8f40a6`) và `k4-b05-solution` (commit `77dbb9c`). Nguồn chính: https://code.claude.com/docs/en/memory (tra 2026-12-13).

[F1] Các vị trí CLAUDE.md, theo thứ tự nạp từ rộng đến hẹp (đoạn sau nằm sau trong context nên "gần" hơn): (1) Managed policy (macOS `/Library/Application Support/ClaudeCode/CLAUDE.md`; Linux/WSL `/etc/claude-code/CLAUDE.md`; Windows `C:\Program Files\ClaudeCode\CLAUDE.md`), do IT quản lý, bài chỉ nhắc thoáng; (2) User: `~/.claude/CLAUDE.md`, sở thích cá nhân cho mọi dự án, chỉ bạn thấy; (3) Project: `./CLAUDE.md` hoặc `./.claude/CLAUDE.md`, chia sẻ cho cả nhóm qua source control; (4) Local: `./CLAUDE.local.md`, sở thích cá nhân riêng dự án, nên thêm vào `.gitignore` (CÒN được ghi trong docs hiện hành). Các file ở thư mục cha của thư mục làm việc được nạp lúc khởi động; file trong thư mục con nạp khi Claude đọc/sửa file trong thư mục đó. Tất cả được nối lại, không ghi đè nhau; trong cùng một thư mục, `CLAUDE.local.md` nằm sau `CLAUDE.md`. Claude Code bỏ qua thư mục gốc hệ thống `/` khi tìm file ở thư mục cha. Nguồn: memory docs mục "Choose where to put CLAUDE.md files", "How CLAUDE.md files load" (2026-12-13)

[F2] Đường dẫn KHÔNG tồn tại trong docs: `~/.CLAUDE.md`, `project/.CLAUDE.md` hay `.CLAUDE.md` (bản dịch cũ của khóa đã viết nhầm). Bài chỉ nêu đường dẫn đúng và nói rõ "không có file tên `.CLAUDE.md`". (Nguồn của lỗi bản cũ: `docs/review/review_chi_tiet/review_06.md`, mục N2.)

[F3] CLAUDE.md là context chứ không phải cấu hình bắt buộc: "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration. To block an action regardless of what Claude decides, use a PreToolUse hook instead." Câu càng cụ thể và ngắn thì Claude càng làm theo nhất quán. Best-practices: nếu bạn cứ nhấn mạnh một dòng mà Claude vẫn bỏ qua, dòng đó nên là hook; thêm IMPORTANT/VIẾT HOA thường không giúp. (Hook học ở bài 10 khóa này.) Nguồn: memory docs; https://code.claude.com/docs/en/best-practices (2026-12-13)

[F4] Khi nào thêm vào CLAUDE.md: Claude mắc cùng một lỗi lần hai; code review bắt được điều Claude nên biết về codebase; bạn gõ cùng một chỉnh sửa vào chat ở phiên trước; đồng đội mới cũng cần đúng ngữ cảnh đó. Nên giữ: lệnh build/test và cách chạy một file test, chỗ code dễ gây hiểu nhầm (mẫu cũ còn khắp nơi nhưng code mới không được bắt chước), quyết định không có trong repo, điều bạn đã phải sửa hai lần. Phép thử: (1) Claude có tìm ra điều này bằng cách đọc code không? (2) Nó có thật sự đi tìm không? Nếu cả hai là có thì bỏ ra. Mô tả kiến trúc và cấu trúc thư mục là việc Claude tự đọc được, nên "Describe your architecture and file layout in CLAUDE.md" nằm trong mục "What you can stop doing" của best-practices. Nguồn: memory docs mục "When to add to CLAUDE.md"; best-practices mục "Tell Claude what it can't see", "Keep CLAUDE.md short", "What you can stop doing" (2026-12-13)

[F5] Cách viết: câu đủ cụ thể để kiểm chứng được ("Use 2-space indentation" thay vì "Format code properly"; "Run `npm test` before committing" thay vì "Test your changes"). Mục tiêu dưới 200 dòng mỗi file; file dài hơn tốn context và giảm mức tuân thủ; import (`@...`) giúp tổ chức nhưng KHÔNG giảm chi phí context vì file được import nạp cùng. Nhóm theo tiêu đề và gạch đầu dòng; tránh các chỉ dẫn mâu thuẫn nhau (Claude có thể chọn tùy ý). Bình luận HTML dạng khối `<!-- ... -->` bị bỏ trước khi nạp vào context (dùng ghi chú cho người bảo trì). Nguồn: memory docs mục "Write effective instructions", "How CLAUDE.md files load" (2026-12-13)

[F6] `/init`: "Initialize project with a `CLAUDE.md` guide" (commands). Docs memory: Claude phân tích codebase và tạo file có lệnh build, hướng dẫn test, quy ước tìm được; nếu CLAUDE.md đã có thì `/init` gợi ý cải thiện thay vì ghi đè. Đặt `CLAUDE_CODE_NEW_INIT=1` để có luồng tương tác nhiều bước (hỏi muốn tạo gì: CLAUDE.md, skill, hook; khám phá bằng subagent; đề xuất để bạn duyệt trước khi ghi). Bài chỉ nhắc biến này một câu, không bắt dùng. Sau khi có file, để xác nhận nó đã nạp: gõ `/context all` ở phiên mới và xem mục "Memory files". `/memory` mở danh sách các file CLAUDE.md/CLAUDE.local.md và bật tắt auto memory. `/doctor prompt-audit` (v2.1.283 trở lên) kiểm tra chỉ dẫn cũ, tham chiếu file không tồn tại, chỉ dẫn mâu thuẫn. Nguồn: https://code.claude.com/docs/en/memory ; https://code.claude.com/docs/en/commands (2026-12-13)

[F7] Chạy thật `/init`. Lệnh (BẢN CLONE TẠM của lab ở tag `k4-b05-start`, ngoài repo khóa học, chưa có CLAUDE.md): `claude -p --model claude-sonnet-5-5 --permission-mode acceptEdits --strict-mcp-config --setting-sources "" --output-format stream-json --verbose -- "/init"`. Model claude-sonnet-5-5, Claude Code 2.1.339, 2026-12-13, khoảng 30 giây, 9 lượt. Chuỗi: 3 lần `Bash` đọc (liệt kê file, `AGENTS.md`, `package.json`, `README.md`, danh sách file git, `vitest.config.mts`, `checks/k4-b05.ts`, `actions.ts`, `queries.ts`, `tests/_helpers/db.ts`), rồi `Write` tạo `CLAUDE.md`, rồi vài lần `Bash` kiểm tra (`wc -l`, `pnpm check k4-b05`) mà ở chế độ `acceptEdits` không chạy được vì cần duyệt (nên Claude báo "đang chờ bạn duyệt"). Quan sát (chỉ cho lần chạy này): (a) Claude ĐÃ ĐỌC file `checks/k4-b05.ts` của bài; (b) nó tạo CLAUDE.md có dòng `@AGENTS.md` để không lặp lại nội dung AGENTS.md, và viết phần thêm bằng tiếng Việt; (c) file có 35 dòng (Claude nói "37 dòng" trong câu trả lời, `wc -l` là 35). Nội dung file nguyên văn:

```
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
  Chạy thử `pnpm check k4-b05` trên chính file này (đặt vào clone ở `k4-b05-start`): ✓ đạt cả 5 kiểm tra ("CLAUDE.md dài vừa phải (20–200 dòng) (35 dòng)"). Nghĩa là output `/init` chưa chỉnh tay đã qua check; check chỉ là mức sàn. (Mẫu ở ghi chú: ở lần chạy này `/init` còn chép mô tả quy ước mà Claude tự đọc được như đường đi của form, "kiến trúc cần đọc nhiều file mới thấy"; bài dùng nó làm bài tập cắt tỉa.) File nằm trong F7 là OUTPUT CỦA LẦN CHẠY NÀY; người học sẽ nhận file khác.

[F8] AGENTS.md (v2.1.277 trở lên đọc trực tiếp): nếu repo có `AGENTS.md` và KHÔNG có `CLAUDE.md`/`CLAUDE.local.md` ở thư mục làm việc hoặc thư mục cha thì Claude đọc `AGENTS.md`; nếu có cả hai thì CHỈ đọc các CLAUDE.md; nếu `CLAUDE.md` đã `@AGENTS.md` thì đọc CLAUDE.md kèm AGENTS.md qua import. `~/.claude/CLAUDE.md`, CLAUDE.md quản trị và `.claude/rules/` không tính khi kiểm tra này. Đổi hành vi mặc định: `/config`, mục "Project instructions" (giá trị `claude-md-or-agents-md` mặc định, `claude-md-and-agents-md`, `claude-md`, `managed-only`). Cách chia sẻ một file cho nhiều công cụ: đặt `@AGENTS.md` trong CLAUDE.md rồi thêm phần riêng cho Claude bên dưới:
```markdown
@AGENTS.md

## Claude Code

Use plan mode for changes under `src/billing/`.
```
  Có cả cách symlink nếu không cần nội dung riêng. Lưu ý quan trọng: thêm một `CLAUDE.local.md` cũng làm Claude thôi đọc `AGENTS.md` (vì nó "đếm" như CLAUDE.md). Nguồn: memory docs mục "AGENTS.md" (2026-12-13). => Bản cũ của khóa viết "Claude Code mặc định đọc AGENTS.md để thay thế": đúng một phần (chỉ khi KHÔNG có CLAUDE.md).

[F9] Pocket-ledger: `AGENTS.md` ở gốc lab đã có từ `k4-start` (lệnh, quy tắc tiền/ngày, cấu trúc thư mục, khối "This is NOT the Next.js you know" do Next.js thêm). Ở `k4-b05-start` vẫn còn AGENTS.md và chưa có CLAUDE.md. Lời giải `k4-b05-solution` thêm `CLAUDE.md` (45 dòng) bắt đầu bằng `@AGENTS.md`. Nguồn: `git ls-tree`, `git show k4-b05-solution:CLAUDE.md` (2026-12-13)

[F10] Cú pháp import: `@path/to/import`; cho phép đường dẫn tương đối (tính từ file chứa dòng import, không phải thư mục làm việc) và tuyệt đối; import đệ quy tối đa bốn bước; đường dẫn có dấu cách cần dấu `\` trước mỗi dấu cách; code span và khối code bị bỏ qua khi phân tích import (viết `` `@README.md` `` để nhắc mà không import); import trỏ ra ngoài thư mục làm việc (ví dụ file trong thư mục home) hiện hộp thoại duyệt lần đầu trong dự án. Docs ví dụ: "See @README.md for project overview and @package.json for available npm commands for this project." Nguồn: memory docs mục "Import additional files" (2026-12-13)

[F11] Auto memory vs CLAUDE.md (bảng docs): CLAUDE.md do bạn viết, chứa chỉ dẫn và quy tắc, phạm vi dự án/người dùng/tổ chức, nạp mọi phiên; auto memory do Claude tự ghi, chứa điều học được (sở thích, chỉnh sửa của bạn, ngữ cảnh dự án Claude không suy ra được từ code), phạm vi theo repository, nạp tối đa 200 dòng hoặc 25KB đầu của `MEMORY.md` ở phiên có auto memory bật; lưu ở `~/.claude/projects/<project>/memory/`; thấy thông báo như "Saved 2 memories" / "Recalled 2 memories". Bật/tắt trong `/memory`. Bài chỉ nói tới đây, không dạy sâu. Nguồn: memory docs (2026-12-13)

[F12] `.claude/rules/*.md` cho quy tắc theo phần dự án, có thể có `paths:` (glob) để chỉ nạp khi Claude làm việc với file khớp. Bài chỉ nhắc một câu như đường mở rộng khi CLAUDE.md dài quá 200 dòng. Nguồn: memory docs (2026-12-13)

[F13] Stage k4-b05 (đọc `checks/k4-b05.ts`, chạy thử): không có test Vitest, chỉ 5 kiểm tra tĩnh: (1) có `CLAUDE.md` ở gốc hoặc `.claude/CLAUDE.md`; (2) dài 20 đến 200 dòng (đếm file chính, không đếm file import); (3) nội dung (gồm cả các file được import bằng `@đường/dẫn`, ví dụ `@AGENTS.md`) có `pnpm dev`, `pnpm test`, `pnpm check`; (4) có `formatVnd`, `parseVnd` và "số nguyên" (hoặc "integer"); (5) có `tests/` và một trong `vitest` / `createtestdb` / `_helpers`. So khớp không phân biệt hoa thường. Ở `k4-b05-start`: ✗ cả 5 ("Chưa có CLAUDE.md ở thư mục gốc dự án. Mở Claude Code trong thư mục dự án và gõ /init, hoặc tự tạo file."), cuối: "✗ Chưa đạt stage k4-b05: 5 kiểm tra tĩnh chưa đạt." Ở `k4-b05-solution`: "✓ Đạt stage k4-b05 (0 test, 5 kiểm tra tĩnh)" với "CLAUDE.md dài vừa phải (20–200 dòng) (45 dòng)". Vì AGENTS.md có sẵn các từ khóa, một CLAUDE.md chỉ gồm `@AGENTS.md` cộng đủ 20 dòng cũng qua. Check là mức sàn, không đo chất lượng. Nguồn: đọc file + chạy thử trong clone tạm (2026-12-13)

[F14] Lời giải tham khảo `k4-b05-solution:CLAUDE.md` (45 dòng) gồm: tiêu đề; dòng giới thiệu nói AGENTS.md dùng chung cho mọi công cụ AI; `@AGENTS.md`; các mục: "Lệnh hay dùng" (pnpm dev/test/check/lint/typecheck; không chạy `pnpm db:reset` hay `pnpm db:seed --yes` khi chưa hỏi), "Tiền VND" (số nguyên, không `toFixed`; `Math.round` sau phép chia; `formatVnd`/`<Money />`; `parseVnd`), "Ngày tháng" (YYYY-MM-DD theo giờ máy, không dùng `toISOString()` vì UTC+7 lùi một ngày buổi sáng sớm; lọc tháng bằng `monthRange`), "Test" (Vitest, `tests/<stage>/`, `createSeededTestDb()`, chỉ kiểm hành vi, không sửa test có sẵn để cho qua), "Cách làm việc" (đọc trước khi sửa; chạy `pnpm test`/`lint`/`typecheck`; báo kết quả thật; tiếng Việt; Next.js 16 đọc docs trong `node_modules`; commit nhỏ, lời nhắn tiếng Việt). Đây là các dòng "thứ Claude khó tự suy ra": quy ước tiền và ngày, lệnh nguy hiểm, cách làm việc. Người học so sánh SAU khi tự làm: `git show k4-b05-solution:CLAUDE.md`. Nguồn: đọc file (2026-12-13)

[F15] Chưa xác minh được trong `claude -p` rằng CLAUDE.md/AGENTS.md tự nạp (hai thử nghiệm trên máy soạn, môi trường là phiên con của một ứng dụng, cho kết quả Claude nói không thấy hướng dẫn dự án trong context; có thể do môi trường chạy). Vì vậy bài KHÔNG dùng output `claude -p` để chứng minh việc nạp; cách xác nhận là `/context all` mục "Memory files" (docs) trong phiên tương tác, và một câu hỏi thử. Chưa chụp được màn hình đó (captures-todo).

## Đã bỏ

- Đường dẫn `~/.CLAUDE.md`, `project/.CLAUDE.md` (sai, xem F2).
- Khẳng định "Claude Code mặc định đọc AGENTS.md" không kèm điều kiện (xem F8).
- Mọi con số về tỷ lệ Claude "tuân thủ" CLAUDE.md: docs không nêu.
- Cú pháp `#` thêm nhanh vào memory của bản cũ: chưa tra lại, không dùng; dùng `/memory` đã có trong docs.
- `CLAUDE_CODE_NEW_INIT`: chỉ nhắc một câu, không bắt làm.
- Chi tiết quản trị (managed policy, `claudeMdExcludes`, monorepo): ngoài phạm vi nhập môn.
