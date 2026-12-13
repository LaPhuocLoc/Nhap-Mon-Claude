<!-- BLOCK:callout-setup-first -->
::: callout note Chưa cài xong công cụ?
Làm theo [hướng dẫn cài đặt](../../../guides/cai-dat.md) trước, rồi quay lại đây. Trang đó lo Git, Node.js, pnpm, Claude Code và đăng nhập, nên bài này không lặp lại các bước ấy.
:::
<!-- /BLOCK -->

<!-- BLOCK:check-versions -->
```bash
claude --version
node -v
pnpm -v
git --version
```
<!-- /BLOCK -->

<!-- BLOCK:os-unzip -->
:::: os-tabs
@macos chưa kiểm thử
Tải file `pocket-ledger.zip` (link ở trên) về thư mục Downloads, rồi giải nén vào một thư mục thường như `~/code`:

```bash
mkdir -p ~/code
unzip ~/Downloads/pocket-ledger.zip -d ~/code
cd ~/code/pocket-ledger
```

@windows chưa kiểm thử
Tải file `pocket-ledger.zip` về thư mục Downloads, rồi giải nén vào một thư mục thường như `Documents\code` hoặc `code` trong thư mục người dùng. Chạy trong PowerShell:

```powershell
New-Item -ItemType Directory -Force "$HOME\code" | Out-Null
Expand-Archive -Path "$HOME\Downloads\pocket-ledger.zip" -DestinationPath "$HOME\code"
cd "$HOME\code\pocket-ledger"
```
::::
<!-- /BLOCK -->

<!-- BLOCK:callout-sync-folder -->
::: callout warning Đừng để dự án trong thư mục đồng bộ
Không giải nén vào thư mục đang đồng bộ OneDrive, iCloud hay Dropbox. Phần mềm đồng bộ hay khóa file, làm `pnpm install` hoặc cơ sở dữ liệu SQLite của app bị lỗi.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-checkout -->
```bash
git checkout k4-b02-start
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-checkout -->
::: terminal captures/k4-b02-git-checkout.txt
Git báo "detached HEAD" khi bạn checkout một tag. Với bài này, điều đó bình thường.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-detached -->
::: callout note "detached HEAD" nghĩa là gì
Tag `k4-b02-start` là một điểm cố định trong lịch sử, không phải một branch, nên Git báo bạn đang "tách khỏi" branch nào. Bài 02 bạn chỉ xem và chạy app, chưa commit, nên không sao. Từ bài 03 bạn sẽ tạo branch riêng từ tag (`git checkout -b ...`) để commit của mình không bị mất.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-install-dev -->
```bash
pnpm install
pnpm dev
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-install -->
::: terminal captures/k4-b02-pnpm-install.txt
Lần đầu `pnpm install` cần có mạng và mất vài phút. Số liệu trên máy bạn sẽ khác.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-dev -->
::: terminal captures/k4-b02-pnpm-dev.txt
`pnpm dev` giữ cửa sổ này chạy liên tục. Để dừng, nhấn Ctrl+C.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-two-terminals -->
::: callout tip Mở thêm một cửa sổ terminal cho Claude
`pnpm dev` chiếm cửa sổ hiện tại. Mở một cửa sổ (hoặc tab) terminal thứ hai, vào cùng thư mục `pocket-ledger`, và chạy `claude` ở đó. Cửa sổ đầu cứ để app chạy.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-port -->
::: callout tip Cổng 3000 đang bận?
Nếu `pnpm dev` báo cổng 3000 đã có chương trình khác dùng, chạy `pnpm dev --port 3001` rồi mở http://localhost:3001. Nếu Windows báo không chạy được script `pnpm.ps1`, xem mục xử lý lỗi PowerShell trong [hướng dẫn cài đặt](../../../guides/cai-dat.md).
:::
<!-- /BLOCK -->

<!-- BLOCK:code-start-claude -->
```bash
claude --permission-mode manual
```
<!-- /BLOCK -->

<!-- BLOCK:callout-trust -->
::: callout note Hộp thoại hỏi tin cậy thư mục
Lần đầu mở Claude Code trong một thư mục, nó có thể hỏi bạn có tin thư mục này không. Đây là thư mục bạn vừa giải nén từ file của khóa học, nên chọn đồng ý. Nếu `claude` yêu cầu đăng nhập, làm theo hướng dẫn cài đặt, rồi gõ `/status` để xem đang dùng tài khoản nào.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-explain -->
```text
Giải thích ngắn gọn codebase này cho người mới: app làm gì, các thư mục chính, dữ liệu đi từ đâu tới trang Tổng quan. Chỉ đọc, không sửa file nào. Trả lời tiếng Việt, tối đa 12 dòng.
```
<!-- /BLOCK -->

<!-- BLOCK:real-explain -->
Ví dụ dưới đây là câu trả lời thật mình nhận được khi chạy đúng prompt trên bằng `claude -p` (chế độ chạy một lần rồi thoát), trong một bản sao tạm của lab, ngày 13/12/2026, model Claude Sonnet 5.5 (`claude-sonnet-5-5`). Câu trả lời của bạn sẽ khác về từng chữ.

```text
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
<!-- /BLOCK -->

<!-- BLOCK:callout-verify-answer -->
::: callout verify Đọc câu trả lời của Claude bằng con mắt kiểm chứng
Hai chi tiết trong câu trả lời mẫu ở trên cho thấy vì sao bạn nên đối chiếu với code. Một: mình dặn "tối đa 12 dòng" nhưng ở lần chạy này câu trả lời dài hơn. Hai: nó viết Dashboard gọi "5 hàm" nhưng chỉ kể tên bốn hàm. Claude đọc code thật nên phần lớn đúng, nhưng chi tiết vẫn cần bạn mở file ra xem. Cách làm: chọn một ý Claude nói (ví dụ "`parseVnd` nằm ở `src/lib/money.ts`"), mở file đó và tự xác nhận.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompts-followup -->
```text
Hàm parseVnd trong src/lib/money.ts hiểu những kiểu viết số tiền nào? Cho mình 3 ví dụ và nói chúng ra bao nhiêu đồng.
```

```text
Trang /khoan-chi/moi hiện đang làm gì, và comment TODO trong file của nó nói cần làm gì tiếp?
```

```text
Nếu mình muốn thêm trang Ngân sách, dựa vào code hiện có thì chỗ nào sẽ phải sửa hoặc thêm? Chưa sửa gì cả.
```
<!-- /BLOCK -->

<!-- BLOCK:callout-permission-prompt -->
::: callout note Khi Claude xin quyền chạy lệnh
Ở Manual, nếu Claude muốn chạy một lệnh shell không thuộc nhóm chỉ đọc, nó dừng lại và hiện hộp thoại cho bạn thấy đúng lệnh đó, kèm ba hướng: đồng ý một lần, đồng ý và đừng hỏi lại, hoặc từ chối. Với lệnh shell, "đừng hỏi lại" được nhớ theo từng repo và từng lệnh; với sửa file thì chỉ đến hết phiên. Nhãn nút chính xác có thể khác giữa các phiên bản. Khi khám phá code như ở bài này, có thể bạn gần như không gặp hộp thoại nào, vì các lệnh chỉ đọc không cần hỏi. Hộp thoại sẽ xuất hiện nhiều hơn ở bài 03, khi Claude bắt đầu sửa file và chạy test.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-git-status -->
::: terminal captures/k4-b02-git-status.txt
`git status` cho biết file nào đã đổi. Sau một phiên chỉ hỏi và đọc, không có file nào trong `src/` bị sửa.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-exit -->
::: callout tip Thoát và quay lại
Gõ `/exit` hoặc nhấn `Ctrl+D` hai lần để thoát Claude Code. Lần sau, `claude --continue` mở lại cuộc trò chuyện gần nhất trong thư mục này, còn `claude --resume` cho bạn chọn một phiên cũ.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-check -->
```bash
pnpm check k4-b02
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-check -->
::: terminal captures/k4-b02-check.txt
`pnpm check` in ✓ cho từng kiểm tra đạt, ✗ kèm gợi ý cho kiểm tra chưa đạt.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-check-explain -->
::: callout note pnpm check chấm cái gì
Lệnh này chạy các kiểm tra của riêng bài này, không gọi AI và không cần mạng. Ở bài 02 nó xem app còn nguyên vẹn không: có migration, đủ ba trang chạy được, TypeScript không báo lỗi, và các test dữ liệu của điểm xuất phát vẫn đạt. Vì bạn không sửa code, nó phải đạt ngay. Nếu ✗, có thể bạn đã lỡ sửa gì đó: đọc gợi ý tiếng Việt in kèm và chạy `git status` để xem file nào đã đổi. Hai nguyên nhân khác hay gặp là chưa chạy `pnpm install` và đang không ở đúng tag.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Vì sao nên mở một cửa sổ terminal thứ hai để chạy `claude`?"
  options:
    - { text: "Vì `pnpm dev` giữ cửa sổ đầu chạy liên tục để phục vụ app", correct: true, explain: "Server phát triển chạy cho tới khi bạn nhấn Ctrl+C. Nếu gõ `claude` vào cùng cửa sổ, bạn phải dừng app." }
    - { text: "Vì Claude Code không chạy được khi có `pnpm dev`", correct: false, explain: "Hai chương trình độc lập, chạy song song được." }
    - { text: "Vì mỗi dự án chỉ được mở một cửa sổ", correct: false, explain: "Không có giới hạn như vậy; bạn có thể mở nhiều cửa sổ terminal." }
- id: q2
  prompt: "Bạn đang ở tag `k4-b02-start` và thấy Git báo \"detached HEAD\". Điều nào đúng?"
  options:
    - { text: "Bình thường khi checkout một tag; ở bài này chưa commit nên chưa sao, và từ bài 03 nên tạo branch từ tag", correct: true, explain: "Tag là điểm cố định, không phải branch. Commit tạo khi đang detached có thể mất nếu bạn chuyển đi mà không đặt branch cho nó." }
    - { text: "Repo bị hỏng, cần tải lại file zip", correct: false, explain: "Đây chỉ là thông báo, không phải lỗi." }
    - { text: "Bạn phải chạy `git reset --hard` để sửa", correct: false, explain: "Không cần và có thể làm mất thay đổi chưa commit; thông báo này không đòi hỏi hành động nào." }
- id: q3
  prompt: "Sau phiên đầu tiên (chỉ hỏi và đọc), bạn chạy `git status` để chắc Claude không sửa code. Kết quả nào khớp?"
  options:
    - { text: "Không có file nào trong `src/` hiện `modified`", correct: true, explain: "Phiên đầu chỉ hỏi và đọc, nên mã nguồn không đổi. `git status` là cách nhanh nhất để tự xác nhận." }
    - { text: "Có vài file hiện `modified` ở `src/`", correct: false, explain: "Nghĩa là có file đã bị sửa, ví dụ do bạn hoặc Claude đã chỉnh. Xem `git diff` để biết là gì." }
    - { text: "Git báo chưa có repository", correct: false, explain: "Nghĩa là bạn đang đứng sai thư mục, không phải kết quả đúng của bài này." }
- id: q4
  prompt: "Claude trả lời cho bạn rằng một hàm nằm ở một file. Việc nào nên làm?"
  options:
    - { text: "Mở file đó và tự xác nhận, vì câu trả lời có thể sai chi tiết dù phần lớn đúng", correct: true, explain: "Claude đọc code thật nên thường đúng, nhưng ở lần chạy mẫu của bài nó vẫn có chi tiết lệch (dài hơn giới hạn dòng, đếm hàm chưa khớp)." }
    - { text: "Tin hoàn toàn vì nó vừa đọc code", correct: false, explain: "Việc đọc code không bảo đảm mọi chi tiết đúng; kiểm chứng là thói quen cần có." }
    - { text: "Chỉ cần hỏi lại cùng câu, nếu hai lần giống nhau thì đúng", correct: false, explain: "Hai câu trả lời giống nhau vẫn có thể cùng sai; đối chiếu với file thật mới chắc." }
:::
<!-- /BLOCK -->
