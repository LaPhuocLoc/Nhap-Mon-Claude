# Facts: bài 02, Cài đặt và chạy lần đầu

Ngày tra: 2026-12-13. Claude Code trên máy soạn: 2.1.339. Lab đọc từ repo `labs/pocket-ledger` (chỉ đọc bằng `git show`/clone vào thư mục tạm). Lúc soạn xong, repo đã có các tag `k4-b02-start` và `k4-b02-solution` (cùng trỏ commit `416d80f`), `k4-b03-*`, `k4-b05-*`... và file `checks/k4-b02.ts`.

[F1] Hướng dẫn cài đặt dùng chung nằm ở `site/guides/cai-dat.md` (link từ bài: `../../../guides/cai-dat.md`, xem ghi chú trong báo cáo về độ sâu thư mục). Nó đã lo: cài Git, Node.js, pnpm, Claude Code, đăng nhập, VS Code tùy chọn, kiểm tra bốn lệnh phiên bản, xử lý PATH/PowerShell/proxy/đăng nhập, cảnh báo `ANTHROPIC_API_KEY`. Bài 02 KHÔNG chép lại các bước đó. Nguồn: đọc file, 2026-12-13.

[F2] Trang hướng dẫn nói: gõ `claude` lần đầu, trình duyệt mở để đăng nhập bằng tài khoản claude.ai có gói Pro trở lên; terminal hiện `Login successful`; khóa 4-7 không cần API key; `/status` cho biết đang dùng cách đăng nhập nào. Tài liệu chính thức: Claude Code nhắc đăng nhập ở lần dùng đầu; `/status` hiển thị version, model, account, connectivity. Nguồn: https://code.claude.com/docs/en/quickstart ; https://code.claude.com/docs/en/commands (2026-12-13)

[F3] Lab: Next.js 16 + TypeScript + SQLite (Drizzle). Từ thư mục gốc dự án (có `package.json`): `pnpm install`, `pnpm dev`; mở http://localhost:3000. `pnpm dev` thực chất chạy `tsx scripts/db-setup.ts && next dev` (package.json). Lần đầu chạy tự tạo `data/pocket-ledger.db` và nạp khoảng 3 tháng dữ liệu mẫu. Cổng khác: `pnpm dev --port 3001`. Cần Node LTS từ 22; Git; pnpm (bật bằng `corepack enable`). Lần đầu cài cần mạng (tải thư viện và font); không mạng thì `pnpm dev` vẫn chạy với font dự phòng nhưng `pnpm build` báo lỗi vì không tải được font. Không nên đặt dự án trong thư mục đồng bộ OneDrive/iCloud/Dropbox. Windows: nếu PowerShell chặn `pnpm.ps1` thì `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` một lần rồi mở lại PowerShell. Nguồn: `labs/pocket-ledger/README.md`, `package.json` (đọc 2026-12-13)

[F4] Trạng thái lab ở `k4-start`: ba trang chạy được (Tổng quan `/`, Khoản chi `/khoan-chi`, Danh mục `/danh-muc`); hai trang "Sắp có": Thêm khoản chi `/khoan-chi/moi` và Ngân sách `/ngan-sach`. Trong code, chỗ làm tiếp được đánh dấu `TODO(khóa 4)` (có ở `src/app/ngan-sach/page.tsx`, `src/app/khoan-chi/page.tsx`, `src/app/khoan-chi/moi/page.tsx`). `src/lib/money.ts` có `formatVnd` (ra `1.250.000 ₫`) và `parseVnd` (hiểu `35k`, `35.000`, `1tr2`, `1,5tr`, `1.250.000đ`, `35 nghìn`; sai thì ném `MoneyParseError` thông báo tiếng Việt). Nguồn: README + đọc code (2026-12-13)

[F5] Tải về và tag: theo kế hoạch GĐ2, người học tải `pocket-ledger.zip` (có thư mục `.git`, không có `node_modules`), giải nén, `git checkout <tag>`; mỗi bài có tag `kN-bM-start` và `kN-bM-solution`. Bài 02 dùng `git checkout k4-b02-start`. Link tải trong bài: `../downloads/pocket-ledger.zip`. Đã xác nhận bằng `git tag`: `k4-b02-start` tồn tại. [CHỜ ĐỐI CHIẾU: zip chưa được dựng lúc soạn, nên chưa biết tên thư mục gốc sau khi giải nén có đúng `pocket-ledger` không; block os-unzip giả định là có]. Nguồn: `docs/superpowers/plans/2026-12-13-gd2-pocket-ledger-va-khoa-4.md` (Task 4, đọc 2026-12-13)

[F6] Chạy thật, "Claude giải thích codebase". Lệnh (BẢN SAO TẠM của lab ở thư mục tạm, ngoài repo khóa học và ngoài labs/; không có node_modules): `claude -p --model claude-sonnet-5-5 --output-format stream-json --verbose --strict-mcp-config --setting-sources "" --allowedTools "Read" "Bash(ls *)" "Bash(cat *)" -- "Giải thích ngắn gọn codebase này cho người mới: app làm gì, các thư mục chính, dữ liệu đi từ đâu tới trang Tổng quan. Chỉ đọc, không sửa file nào. Trả lời tiếng Việt, tối đa 12 dòng."` Model claude-sonnet-5-5, Claude Code 2.1.339, 2026-12-13. Không file nào bị sửa; hai lượt tool call `Bash` rồi trả lời (xem bài 01, F9). Output chữ nguyên văn của câu trả lời (Claude đã vượt giới hạn "tối đa 12 dòng" ở lần chạy này: câu trả lời dài hơn 12 dòng, bài nên nói thẳng điều này nếu nhắc tới, không giấu):

```
**Pocket Ledger** là sổ chi tiêu cá nhân bằng VND, chạy trên máy. Công nghệ: Next.js 16 (App Router), TypeScript, Tailwind + shadcn/ui, SQLite qua Drizzle (better-sqlite3), test bằng Vitest. Đây là app thực hành của khóa học Claude.

**Thư mục chính**
- `src/app/`: các trang `/` (Tổng quan), `/khoan-chi` (kèm `/moi`), `/danh-muc`, `/ngan-sach`.
- `src/components/`: giao diện. `dashboard/` cho trang Tổng quan, `ui/` là shadcn.
- `src/db/`: `schema.ts` (bảng), `client.ts` (mở DB), `queries.ts` (truy vấn), `seed.ts` (dữ liệu mẫu).
- `src/lib/`: `money.ts` (`formatVnd`, `parseVnd`), `dates.ts`, `stats.ts`.
- `drizzle/` (migration), `scripts/` (setup, seed, reset, check), `tests/` và `checks/` (chấm từng bài).
- `data/pocket-ledger.db`: file SQLite cục bộ, không đưa lên git.

**Dữ liệu đi tới trang Tổng quan**
1. `pnpm dev` chạy `scripts/db-setup.ts`, script này tạo DB, chạy migration và nạp dữ liệu mẫu nếu DB còn trống.
2. `src/app/page.tsx` là server component với `force-dynamic`, nên mỗi lần mở trang đều đọc DB mới.
3. Component `Dashboard` gọi 5 hàm trong `src/db/queries.ts` bằng `Promise.all`: `getMonthlyTotal` (tháng này và tháng trước), `getTotalInRange` (cùng kỳ tháng trước), `getCategoryTotals`, `getRecentExpenses(5)`.
4. Trang tính thêm: % thay đổi (`percentChange`), trung bình mỗi ngày và ước tính cả tháng. Nếu chưa có khoản chi nào thì hiện `NoData`.
5. Kết quả đưa vào `StatCard`, `Money`, `ChangeBadge`, `SpendingChart` (recharts) và `RecentExpenses`.

Quy tắc cần nhớ: tiền là số nguyên đồng, giao diện toàn tiếng Việt, ngày lưu `YYYY-MM-DD`.
```
  Ghi chú khi dùng: Claude nói "5 hàm" nhưng liệt kê 4 tên hàm; bài KHÔNG được dùng câu trả lời này như bằng chứng về số hàm; dùng nó để minh họa dạng câu trả lời (tổng quan, thư mục chính, luồng dữ liệu). Output này không dùng để học thuộc; người học sẽ nhận câu trả lời khác.

[F7] Chế độ khi khởi động và đổi chế độ: xem bài 01 F11, F12, F13. Với `claude --permission-mode manual`: `manual` là lựa chọn hợp lệ của cờ (chạy `claude --help` 2.1.339) và best-practices viết "start with `claude --permission-mode manual` from your shell". Thanh trạng thái Manual: `⏸ manual mode on`. Nguồn: https://code.claude.com/docs/en/best-practices ; https://code.claude.com/docs/en/permission-modes (2026-12-13)

[F8] Hộp thoại xin quyền (Manual): đọc file trong thư mục làm việc không hỏi; lệnh Bash hỏi trừ nhóm lệnh chỉ đọc dựng sẵn; sửa/ghi file hỏi. "Yes, and don't ask again" của Bash lưu vĩnh viễn theo từng repo và từng lệnh; của sửa file chỉ đến hết phiên. Trong lần chạy mẫu F6 không có lượt nào cần hỏi. Nguồn: https://code.claude.com/docs/en/permissions (2026-12-13). Không chụp được hộp thoại tương tác (xem captures-todo); bài mô tả bằng lời.

[F9] Claude Code có thể hiện hộp thoại tin cậy thư mục (workspace trust) lần đầu mở trong một thư mục; hộp thoại này bị bỏ qua ở chế độ không tương tác (`-p`). Nguồn: `claude --help` (mô tả `-p`) và https://code.claude.com/docs/en/best-practices ("trust dialog"), 2026-12-13. Chưa chụp giao diện; bài chỉ nói "nếu Claude Code hỏi bạn có tin thư mục này không, chọn đồng ý vì đây là thư mục bạn vừa giải nén".

[F10] Lệnh thoát và tiếp tục: `/exit` hoặc `Ctrl+D` hai lần để thoát; `claude --continue` (hoặc `claude -c`) tiếp tục cuộc trò chuyện gần nhất ở thư mục hiện tại; `claude -r`/`/resume` chọn phiên cũ; `/help` liệt kê lệnh. Nguồn: https://code.claude.com/docs/en/quickstart ; `claude --help` (2026-12-13)

[F11] Prompt gợi ý đầu tiên trong quickstart chính thức: "what does this project do?", "explain the folder structure". Docs khuyên "Let Claude explore first": hiểu code trước khi sửa. Nguồn: https://code.claude.com/docs/en/quickstart (2026-12-13)

[F12] `git checkout <tag>` đưa repo vào trạng thái "detached HEAD". Chạy thật trong bản sao tạm (Git trên máy soạn, 2026-12-13), tag thử `demo-start`: Git in "Note: switching to 'demo-start'. You are in 'detached HEAD' state. ..." và gợi ý "git switch -c <new-branch-name>". `git switch -c bai-03 demo-start` tạo branch mới từ tag thành công. Ở bài 02 người học chưa commit nên detached HEAD không gây hại; bài 03 dùng `git checkout -b <branch> <tag>` để commit không bị mất. Output nguyên văn ở captures (cần chụp bằng `pnpm capture` trên lab thật).

[F13] `pnpm check`: chạy test trong `tests/<stage>/` bằng Vitest, chạy kiểm tra tĩnh trong `checks/<stage>.ts` (nếu có), in ✓/✗ kèm gợi ý tiếng Việt; thoát mã 0 nếu đạt, mã 1 nếu chưa; chỉ chấm hành vi, không so code với đáp án; không gọi AI, không cần mạng. `pnpm check` (không đối số) liệt kê các stage; `--chi-tiet` in thêm tên từng test. Nguồn: `labs/pocket-ledger/README.md`, `scripts/check.ts` (2026-12-13)

[F14] Stage k4-b02 (đọc `checks/k4-b02.ts` ở tag `k4-b02-start`, chạy thử `pnpm check k4-b02` trong bản clone tạm ngày 2026-12-13): KHÔNG build. Gồm 4 kiểm tra tĩnh: có migration; có đủ trang Tổng quan, Khoản chi, Danh mục; TypeScript không báo lỗi (next typegen + tsc); test dữ liệu của k4-start vẫn đạt (tiền, ngày, truy vấn, dữ liệu mẫu). Kết quả chạy thử: "✓ Đạt stage k4-b02 (0 test, 4 kiểm tra tĩnh)". Bài này không sửa code nên check đạt ngay; check chỉ nhằm phát hiện nếu lỡ tay sửa hỏng app ("chạy `git status` để xem file nào đã đổi"). Output chính thức vẫn lấy từ `pnpm capture` (captures-todo).

[F15] `pnpm check` (pnpm 12.18.0 trên máy soạn) có thể in thêm vài dòng của bước kiểm tra/cài thư viện của pnpm trước khi chạy check (quan sát khi chạy trong bản clone có node_modules ghép tay); không ảnh hưởng kết quả. Người viết đừng quote các dòng đó.

## Đã bỏ

- Hướng dẫn cài từng công cụ (đã nằm ở trang hướng dẫn).
- "Claude Desktop/VS Code là cách khác để chạy": đã ở bài 01.
- Ảnh chụp hộp thoại xin quyền với tên nút cụ thể: không chụp được tự động, chưa tra nguyên văn nhãn nút; bài chỉ mô tả ý nghĩa ba lựa chọn.
- Mọi output của `pnpm install`/`pnpm dev`/`pnpm check`: không tự viết; xem captures-todo.
