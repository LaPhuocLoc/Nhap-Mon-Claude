<!-- BLOCK:table-workflow -->
| Bước | Bạn làm gì | Chế độ quyền gợi ý | Bạn kiểm tra gì |
| --- | --- | --- | --- |
| 1. Explore (khám phá) | Hỏi Claude đọc code và test liên quan, chưa sửa | Manual hoặc plan | Câu trả lời khớp file thật |
| 2. Plan (lên kế hoạch) | Nhờ Claude đề xuất từng bước, chốt các điểm phải chọn | Plan | Kế hoạch bám đúng đề bài (test) và quy ước dự án |
| 3. Code (viết code) | Cho Claude làm theo kế hoạch, duyệt từng thay đổi | Manual | `pnpm check`, diff, thử trên trình duyệt |
| 4. Commit | Nhờ Claude commit với lời nhắn rõ ràng | Manual | `git log`, nội dung commit |
<!-- /BLOCK -->

<!-- BLOCK:callout-workflow-note -->
::: callout note Bốn bước này là cách bài học tổ chức, không phải luật
Tài liệu của Claude Code mô tả từng tính năng riêng lẻ (khám phá code, plan mode, duyệt thay đổi, làm việc với git), không đặt tên chuỗi bốn bước. Bài ghép chúng lại thành một nhịp làm việc dễ nhớ. Việc rất nhỏ, như đổi một chữ trên giao diện, bạn có thể bỏ qua bước Plan.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-start-b03 -->
```bash
git switch -c bai-03 k4-b03-start
pnpm install
pnpm check k4-b03
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-fail -->
::: terminal captures/k4-b03-check-fail.txt
Ở điểm xuất phát, `pnpm check k4-b03` báo chưa đạt là bình thường. Output khá dài vì mỗi test chưa đạt được liệt kê riêng; bạn chỉ cần đọc vài dòng đầu và dòng cuối.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-red-ok -->
::: callout note Test đỏ lúc đầu chính là đề bài
Ở tag `-start`, các test của bài chưa đạt vì hai hàm `parseExpenseInput` và `createExpense` mới là khung rỗng. Bạn (cùng Claude) sửa code của app, không sửa test. Muốn xem một lời giải sau khi tự làm: `git diff k4-b03-start k4-b03-solution`.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-tests -->
| File test | Kiểm tra hành vi gì |
| --- | --- |
| `tests/k4-b03/expense-input.test.ts` (30 test) | `parseExpenseInput` đọc đúng dữ liệu form: `35k` ra 35.000, `1tr2` ra 1.200.000, `1.250.000` ra 1.250.000; bỏ trống ngày thì lấy hôm nay; ghi chú được cắt khoảng trắng và tối đa 200 ký tự; số tiền, danh mục, ngày sai thì báo lỗi tiếng Việt ở đúng ô |
| `tests/k4-b03/create-expense.test.ts` (5 test) | `createExpense` lưu khoản chi vào cơ sở dữ liệu tạm: có `id`, hiện trong danh sách tháng, tổng chi tăng đúng số tiền, danh mục không tồn tại thì báo lỗi và không lưu gì, và đi trọn đường từ chữ "1tr2" tới 1.200.000 đồng |

Ngoài test, `pnpm check k4-b03` còn ba kiểm tra tĩnh: trong `src/` có thẻ `<form>`, có chỗ gọi `createExpense(`, và TypeScript không báo lỗi. Các test chỉ nhìn kết quả, không nhìn cách bạn đặt tên file hay cách Claude viết code.
<!-- /BLOCK -->

<!-- BLOCK:prompts-explore -->
```text
Đọc src/lib/expense-input.ts và các test trong tests/k4-b03/. Tóm tắt cho mình: form Thêm khoản chi gửi lên những ô nào, mỗi ô có quy tắc gì, và test kiểm tra những tình huống nào. Chưa sửa gì.
```

```text
Trang /khoan-chi hiện lấy danh sách khoản chi bằng hàm nào trong src/db/queries.ts? Danh mục lấy từ đâu để đổ vào ô chọn? Trả lời kèm đường dẫn file.
```

```text
Dự án đã có sẵn thành phần giao diện nào mình dùng lại được cho một form (nút, ô nhập, ô chọn)? Có chỗ nào trong code đã dùng ô chọn danh mục chưa?
```
<!-- /BLOCK -->

<!-- BLOCK:code-plan-mode -->
Bấm `Shift+Tab` cho tới khi thanh trạng thái hiện `⏸ plan mode on`, hoặc gõ `/plan` rồi mô tả việc. Cách khác là khởi động lại bằng:

```bash
claude --permission-mode plan
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-plan -->
```text
Mình muốn làm trang Thêm khoản chi ở /khoan-chi/moi: ô số tiền cho gõ kiểu 35k hoặc 1tr2, chọn danh mục, chọn ngày chi (mặc định hôm nay), ghi chú; bấm Lưu thì thêm vào cơ sở dữ liệu rồi quay về /khoan-chi. Đọc code liên quan rồi lập kế hoạch từng bước, chưa sửa gì. Trả lời tiếng Việt, gọn.
```
<!-- /BLOCK -->

<!-- BLOCK:real-plan -->
Ví dụ dưới đây là phần trả lời cuối thật mình nhận được khi chạy đúng prompt trên bằng `claude -p --permission-mode plan` (chạy một lần rồi thoát, nên không có hộp duyệt tương tác), trên một bản sao tạm của lab ở tag `k4-b03-start`, ngày 13/12/2026, model Claude Sonnet 5.5 (`claude-sonnet-5-5`). Kế hoạch đầy đủ Claude lưu thành một file riêng. Kế hoạch của bạn sẽ khác.

```text
Mình đã đọc code liên quan, chưa sửa gì. Kế hoạch đầy đủ nằm trong file plan của phiên này.

**Hiện trạng:** `/khoan-chi/moi` chỉ là EmptyState "Sắp có". Repo đã có sẵn test (`tests/k4-b03/`), kiểm tra tĩnh (`checks/k4-b03.ts`) và hai hàm khung còn trống: `parseExpenseInput` (`src/lib/expense-input.ts`) và `createExpense` (`src/db/queries.ts`). `parseVnd` đã hiểu `35k` và `1tr2`.

**Các bước:**
1. **`parseExpenseInput`:** đọc số tiền bằng `parseVnd` và báo lỗi nếu sai hoặc ≤ 0. `categoryId` phải là số nguyên dương. Ghi chú được trim và dài tối đa 200 ký tự. Ngày bỏ trống thì lấy hôm nay, và phải là ngày có thật. Nhiều ô sai thì báo đủ các ô.
2. **`createExpense`:** kiểm tra danh mục có tồn tại, rồi `insert(...).returning()`. Danh mục không có thì throw, không ghi gì.
3. **Server action** `src/app/khoan-chi/moi/actions.ts`: parse, và nếu lỗi thì trả lại lỗi cùng giá trị đã nhập. Nếu hợp lệ thì gọi `createExpense`, rồi `revalidatePath("/khoan-chi")` và `"/"`, cuối cùng `redirect("/khoan-chi")`.
4. **Component form** (client, `useActionState`): bốn ô tên `amount`, `categoryId`, `note`, `spentAt`. Ô tiền dùng `type="text"` vì phải gõ được `35k`. Danh mục dùng `<select>` native cho dễ lấy qua FormData. Ngày dùng `type="date"` mặc định hôm nay. Lỗi hiện dưới từng ô, nút Lưu có trạng thái chờ, có nút Hủy.
5. **Trang `moi/page.tsx`:** thêm `force-dynamic`, lấy `getCategories()`, render form thay cho EmptyState. Gỡ các TODO liên quan.
6. Trước khi code, đọc `node_modules/next/dist/docs/app/guides/forms.md`, vì AGENTS.md nói Next.js bản này có thay đổi so với kiến thức cũ.

**Kiểm chứng:** chạy `pnpm test tests/k4-b03`, `pnpm check k4-b03`, `pnpm typecheck` và `pnpm lint`. Sau đó chạy `pnpm dev` và thử thêm "1tr2", rồi thử gõ sai để xem lỗi từng ô và việc giữ lại dữ liệu đã nhập.

Bạn đồng ý thì mình bắt đầu làm theo thứ tự trên. Mình chưa thể thoát chế độ lập kế hoạch từ phía mình, nên bạn cần cho phép bắt đầu sửa code.
```
<!-- /BLOCK -->

<!-- BLOCK:checklist-plan -->
Khi đọc kế hoạch, hỏi từng câu:

1. Kế hoạch có nhắc tới test của bài (`tests/k4-b03/`) và dùng `parseVnd` để đọc số tiền không?
2. Có bước nào đụng tới thứ ngoài phạm vi, như thêm thư viện mới hay sửa file cấu hình? Nếu có, hỏi Claude vì sao cần.
3. Có điểm nào Claude phải chọn giữa hai cách (ví dụ kiểu ô nhập, cách báo lỗi)? Bạn là người chốt, không để mặc định.
4. Có bước kiểm chứng (chạy test, chạy app) ở cuối không? Nếu thiếu, bảo Claude thêm vào.
<!-- /BLOCK -->

<!-- BLOCK:callout-plan-approve -->
::: callout tip Chọn "duyệt thủ công" khi duyệt kế hoạch
Khi kế hoạch xong, Claude Code hiện hộp chọn. Tài liệu liệt kê ba hướng: duyệt và dùng auto mode (hoặc tự chấp nhận mọi lần sửa nếu auto không có), duyệt và tiếp tục duyệt thủ công từng lần sửa, hoặc không duyệt và tiếp tục lập kế hoạch. Ở bài này hãy chọn hướng duyệt thủ công, để bạn thấy và xem từng thay đổi trước khi nó vào file. Nếu muốn sửa kế hoạch, chọn tiếp tục lập kế hoạch rồi nói rõ điều cần đổi. Nhãn nút có thể khác một chút giữa các phiên bản.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompts-code -->
```text
Làm theo kế hoạch vừa duyệt. Sau mỗi bước lớn, chạy `pnpm check k4-b03` và nếu còn đỏ thì sửa code (không sửa test) cho tới khi đạt. Báo mình kết quả thật, kể cả khi còn lỗi.
```

```text
Chạy `pnpm check k4-b03` bị đỏ ở các dòng sau, hãy xem nguyên nhân rồi sửa:
<dán các dòng ✗ vào đây>
```
<!-- /BLOCK -->

<!-- BLOCK:callout-manual-approve -->
::: callout note Ở Manual bạn sẽ được hỏi nhiều lần
Mỗi lần Claude sửa hoặc tạo file, và mỗi lệnh shell không thuộc nhóm chỉ đọc (như `pnpm check`), Claude Code dừng lại cho bạn xem trước khi chạy. Đọc nội dung thay đổi rồi mới đồng ý. Nếu một lệnh bạn đã tin tưởng (ví dụ `pnpm check k4-b03`) bị hỏi lặp lại, bạn có thể chọn "đồng ý và đừng hỏi lại" cho lệnh đó; lựa chọn này được nhớ theo từng repo và từng lệnh. Nếu bạn thấy Claude đang đi sai hướng, nhấn `Esc` để dừng ngay.
:::
<!-- /BLOCK -->

<!-- BLOCK:checklist-diff -->
Trước khi chấp nhận kết quả, xem toàn bộ thay đổi bằng `/diff` trong Claude Code, hoặc `git diff` ở terminal thứ hai. Hỏi từng câu:

1. Tiền có luôn là số nguyên đồng, và số tiền người dùng gõ có đi qua `parseVnd` không (quy tắc trong `AGENTS.md`)?
2. Mọi chữ trên giao diện và thông báo lỗi có là tiếng Việt không?
3. Trang đọc cơ sở dữ liệu có dòng `export const dynamic = "force-dynamic"` không (quy tắc trong `AGENTS.md`)?
4. Có file nào trong `tests/` bị sửa không? Không được sửa test để cho qua.
5. Có file nào bạn không ngờ tới bị đổi, hoặc có thư viện mới trong `package.json`? Hỏi Claude vì sao.
6. Nếu lưu thất bại (ví dụ danh mục không còn), người dùng thấy gì?
<!-- /BLOCK -->

<!-- BLOCK:try-browser -->
Mở http://localhost:3000/khoan-chi/moi (chạy `pnpm dev` ở terminal đầu) và thử lần lượt:

- Số tiền `35k`, chọn danh mục, bấm Lưu: bạn có được đưa về danh sách và thấy khoản chi mới không, với số tiền hiện là 35.000 ₫?
- Số tiền `1tr2`: lưu ra 1.200.000 ₫?
- Số tiền `abc`, rồi `-50k`, rồi để trống: mỗi lần có thông báo lỗi tiếng Việt dưới ô số tiền, và các ô còn lại không bị xóa không?
- Bỏ trống ngày chi: khoản chi được ghi vào ngày hôm nay?
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-pass -->
::: terminal captures/k4-b03-check-pass.txt
Khi mọi thứ đạt, `pnpm check k4-b03` in ✓ cho từng test và từng kiểm tra tĩnh, rồi một dòng kết luận. Số test trên máy bạn có thể khác nếu khóa học cập nhật.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-git-identity -->
::: callout tip Git cần biết bạn là ai để commit
Commit nào cũng ghi tên và email người tạo. Nếu bạn chưa đặt, trên macOS Git tự suy ra từ tên máy và in cảnh báo, trên Windows có thể báo lỗi (phần này chưa kiểm thử). Đặt một lần cho cả máy bằng hai lệnh sau, thay bằng tên và email của bạn:

```bash
git config --global user.name "Tên của bạn"
git config --global user.email "email-cua-ban@example.com"
```
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-commit -->
```text
Xem các file đã đổi bằng git status, rồi commit thay đổi này với lời nhắn commit bằng tiếng Việt, một dòng, nói rõ đã thêm gì. Đừng commit file nào ngoài những file thuộc form Thêm khoản chi.
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-git-log -->
::: terminal captures/k4-b03-git-log.txt
`git log --oneline` liệt kê các commit gần nhất, commit mới nhất nằm trên cùng. Trên máy bạn, dòng trên cùng là commit của chính bạn.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-attribution -->
::: callout note Claude Code có thể thêm dòng ghi nhận vào commit
Theo tài liệu, khi Claude tạo commit hoặc pull request, Claude Code tự thêm dòng ghi nhận (ví dụ một dòng `Co-Authored-By`). Xem đầy đủ commit bằng `git show`. Muốn đổi hay bỏ dòng đó, tài liệu nói dùng cài đặt `attribution`; khóa này không đụng tới.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Ở điểm xuất phát `k4-b03-start`, `pnpm check k4-b03` báo nhiều test chưa đạt. Điều đó có nghĩa gì?"
  options:
    - { text: "Bình thường: test chính là đề bài, hai hàm `parseExpenseInput` và `createExpense` mới là khung rỗng", correct: true, explain: "Bạn (cùng Claude) làm cho test xanh bằng cách sửa code của app. Test không bị sửa." }
    - { text: "Repo bị hỏng, cần tải lại file zip", correct: false, explain: "Test đỏ ở tag `-start` là chủ ý của bài tập, không phải lỗi." }
    - { text: "Cần sửa test cho khớp với code Claude viết", correct: false, explain: "Sửa test để cho qua là đảo ngược mục đích: test mô tả hành vi đúng, code phải theo test." }
- id: q2
  prompt: "Vì sao nên nhờ Claude lập kế hoạch (plan mode) trước khi nó sửa file ở bài này?"
  options:
    - { text: "Để bạn đọc và chốt các điểm phải chọn trước khi có thay đổi nào vào file", correct: true, explain: "Trong plan mode Claude đọc và đề xuất, sửa file thường bị chặn cho tới khi bạn duyệt. Đây là lúc rẻ nhất để chỉnh hướng." }
    - { text: "Vì plan mode chạy nhanh hơn mọi chế độ khác", correct: false, explain: "Tốc độ không phải lý do. Plan mode thêm một bước đọc kế hoạch để bạn kiểm soát." }
    - { text: "Vì plan mode bảo đảm Claude không bao giờ thay đổi file nào", correct: false, explain: "Tài liệu nói sửa file bằng tool của Claude thường bị chặn, nhưng một lệnh shell chạy trong lúc lập kế hoạch vẫn có thể đổi file của bạn." }
- id: q3
  prompt: "Bạn đọc diff và thấy Claude đã sửa một dòng trong `tests/k4-b03/expense-input.test.ts` để test qua. Bạn nên làm gì?"
  options:
    - { text: "Từ chối thay đổi đó và bảo Claude sửa code của app cho đúng test", correct: true, explain: "Test là đề bài. Sửa test để cho qua làm `pnpm check` xanh mà hành vi vẫn sai." }
    - { text: "Chấp nhận, vì check xanh là đủ", correct: false, explain: "Check xanh do test bị nới lỏng không chứng minh app đúng." }
    - { text: "Chạy `git reset --hard` về đầu bài", correct: false, explain: "Quá tay: bạn mất cả phần việc đúng. Chỉ cần từ chối thay đổi sai và nói rõ lý do." }
- id: q4
  prompt: "Bạn gõ `1tr2` vào form và muốn kiểm tra đường đi từ form tới cơ sở dữ liệu đúng. Cách nào bám sát những gì bài kiểm tra?"
  options:
    - { text: "Số tiền lưu ra là 1.200.000 đồng (số nguyên), và khoản chi hiện trong danh sách", correct: true, explain: "Đây là hành vi test kiểm tra: `1tr2` qua `parseVnd` thành 1.200.000 và được lưu, hiện trong danh sách tháng." }
    - { text: "Số tiền lưu là chuỗi `1tr2` để giữ nguyên cách người dùng gõ", correct: false, explain: "Dự án quy ước tiền là số nguyên đồng; chuỗi chỉ để người dùng nhập, không để lưu." }
    - { text: "Số tiền lưu là 1,2 (số thập phân, đơn vị triệu)", correct: false, explain: "Dự án không dùng số thập phân cho tiền." }
- id: q5
  prompt: "Bạn muốn commit nhưng sợ Claude gom cả file không liên quan. Cách nào hợp lý?"
  options:
    - { text: "Bảo Claude chạy `git status` và chỉ commit đúng các file thuộc tính năng này, rồi tự xem lại bằng `git show`", correct: true, explain: "Nói rõ phạm vi trong prompt và kiểm tra kết quả bằng git là cách làm chắc chắn." }
    - { text: "Tin là Claude luôn chọn đúng file", correct: false, explain: "Việc chọn file phụ thuộc prompt và tình huống; bạn là người chịu trách nhiệm về commit." }
    - { text: "Tắt git vì Claude Code không cần git", correct: false, explain: "Git là lưới an toàn: commit nhỏ cho phép bạn quay lại khi cần." }
:::
<!-- /BLOCK -->
