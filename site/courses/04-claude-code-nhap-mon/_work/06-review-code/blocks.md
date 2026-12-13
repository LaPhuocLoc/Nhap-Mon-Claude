<!-- BLOCK:callout-diff-checklist -->
::: callout tip Ba thứ nên soi trong mọi diff
- Thay đổi bạn không yêu cầu: một giá trị cấu hình bị sửa, một hàm có sẵn bị viết lại.
- Test bị làm yếu: bị bỏ qua (skip), bị xóa bớt, hoặc nới điều kiện kiểm tra cho "đỗ".
- Thư viện mới và giá trị gắn cứng (hard-code): cài thêm một thư viện chỉ để dùng cho một hàm, hay viết thẳng một địa chỉ, một mã vào code.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-git-log -->
::: terminal captures/k4-b06-git-log.txt
Lịch sử commit và thay đổi gần nhất của stage k4-b06-start (lệnh `git log --stat -3`). Đây là chỗ bạn bắt đầu đọc.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-review -->
Prompt review mẫu (dán vào Claude Code, sửa lại cho hợp việc của bạn):

```text
Hãy review thay đổi gần đây nhất trong repo này (xem git log và git diff). Đây là app sổ chi tiêu bằng VND, nên hãy soi kỹ các chỗ tính tiền, làm tròn, trung bình, và lọc theo ngày/tháng, nhất là ngày đầu và ngày cuối tháng.
Với mỗi vấn đề, cho mình: file và dòng, vì sao sai, và một ví dụ số cụ thể làm lỗi lộ ra.
Chỉ báo các vấn đề ảnh hưởng tới kết quả đúng/sai, bỏ qua chuyện văn phong.
CHƯA sửa gì cả.
```
<!-- /BLOCK -->

<!-- BLOCK:callout-code-review -->
::: callout note Hai cách mở một reviewer mới
Gõ `/code-review` (hoặc `/review`, tên viết tắt của nó) để Claude Code review diff hiện tại trong một phiên con chưa từng thấy cuộc trò chuyện của bạn. Thêm mức sau lệnh nếu muốn: `/code-review low` chỉ báo điều nó chắc nhất, `/code-review high` rà rộng hơn nên dễ có cảnh báo nhầm hơn. Lệnh này cũng tốn lượt dùng như các việc khác, nên để dành cho thay đổi đáng review.
:::
<!-- /BLOCK -->

<!-- BLOCK:prompt-test-first -->
Prompt mẫu sau khi đã có danh sách phát hiện:

```text
Với phát hiện số 1: hãy viết một test thất bại chứng minh lỗi này, chạy nó và cho mình xem output đỏ. Chưa sửa code vội.
Không được sửa test hiện có cho khớp với code sai.
```

Khi test đỏ đúng như dự đoán, nhắn tiếp:

```text
Giờ sửa code cho test này xanh, rồi chạy lại cả bộ test (pnpm test) và cho mình xem output.
```
<!-- /BLOCK -->

<!-- BLOCK:lab-setup -->
Chuyển sang stage của bài này. Nếu bạn đang có code dở ở stage trước, hãy commit hoặc cất nó đi trước khi chuyển (nhờ Claude giúp nếu chưa quen git).

```bash
git checkout k4-b06-start
pnpm install
```

Git sẽ báo "detached HEAD": bình thường khi đứng ở một tag, bạn không làm hỏng gì.
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-fail -->
::: terminal captures/k4-b06-check-fail.txt
Trước khi sửa: `pnpm check k4-b06` báo chưa đạt. Hai dòng ✗ là hai lỗi cài sẵn.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-pass -->
::: terminal captures/k4-b06-check-pass.txt
Sau khi sửa đúng: `pnpm check k4-b06` đạt hết.
:::
<!-- /BLOCK -->

<!-- BLOCK:hint-ladder -->
::: callout tip Gợi ý theo tầng (chỉ mở khi bí)
Tầng 1: hai lỗi nằm ở hai chỗ khác nhau, một chỗ tính tiền, một chỗ lọc theo ngày.
Tầng 2: lỗi tiền liên quan tới làm tròn khi tính trung bình (nhớ rằng tiền là số nguyên đồng); lỗi ngày liên quan tới ngày cuối tháng, sai lệch đúng một ngày.
Tầng 3: nếu vẫn chưa thấy, chạy `pnpm check k4-b06` rồi đưa output thất bại cho Claude, nhờ nó giải thích test đang mong điều gì.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-safety-review -->
::: callout warning Đừng bỏ qua hộp thoại xin quyền khi để Claude sửa
Trong bài này bạn nên để Claude Code hỏi trước khi sửa file và chạy lệnh, rồi đọc từng đề nghị. Không bật `--dangerously-skip-permissions`: cờ này tắt mọi kiểm tra quyền, và Claude Code khuyên chỉ dùng trong môi trường cô lập không có internet.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Claude vừa xong một việc và báo \"tất cả test đều pass\". Bước tiếp theo hợp lý nhất là gì?"
  options:
    - { text: "Mở `/diff` và đối chiếu thay đổi thật với bản tóm tắt, cả test lẫn code.", correct: true, explain: "Bản tóm tắt có thể đúng mà vẫn bỏ sót thay đổi; diff cho thấy file nào bị đụng, test nào bị skip hay nới." }
    - { text: "Tin kết quả vì Claude đã tự chạy test.", correct: false, explain: "Câu \"test pass\" đơn thuần cho biết rất ít; test có thể đã bị làm yếu để pass." }
    - { text: "Chạy `/clear` rồi giao việc lại từ đầu.", correct: false, explain: "`/clear` xóa hội thoại chứ không kiểm tra được code đã đổi." }
- id: q2
  prompt: "Mục đích của việc thêm \"CHƯA sửa gì cả\" vào prompt review là gì?"
  options:
    - { text: "Để bạn đọc và phân loại phát hiện trước khi quyết định cái nào đáng sửa.", correct: true, explain: "Reviewer thường báo cả điều không phải lỗi thật; bạn cần phán xét từng cái trước khi cho đụng vào code." }
    - { text: "Để Claude chạy nhanh hơn.", correct: false, explain: "Câu này không ảnh hưởng tốc độ; nó tách bước tìm lỗi khỏi bước sửa." }
    - { text: "Để Claude không đọc code.", correct: false, explain: "Claude vẫn phải đọc code để review; câu này chỉ cấm sửa." }
- id: q3
  prompt: "Vì sao nên cho Claude viết một test thất bại trước khi sửa một lỗi nghi ngờ?"
  options:
    - { text: "Test đỏ chứng minh lỗi có thật và về sau chặn lỗi quay lại.", correct: true, explain: "Nếu test không đỏ thì phát hiện đó có thể là báo động giả; nếu đỏ thì sửa xong test xanh là bằng chứng." }
    - { text: "Vì Claude Code không sửa được code nếu chưa có test.", correct: false, explain: "Claude sửa được không cần test; test chỉ là bằng chứng để bạn kiểm." }
    - { text: "Vì `pnpm check` chỉ chạy khi có test mới.", correct: false, explain: "`pnpm check` chạy bộ test có sẵn của stage, không liên quan tới test bạn tự thêm." }
- id: q4
  prompt: "`/code-review` khác gì với việc hỏi lại Claude ngay trong phiên vừa viết code?"
  options:
    - { text: "Nó review trong một phiên con chưa thấy cuộc trò chuyện, nên ít mang theo giả định của phiên viết.", correct: true, explain: "Phiên vừa viết code mang theo mọi điều nó đã đọc và quyết định, dễ bỏ qua cùng điểm mù." }
    - { text: "Nó tự động sửa mọi lỗi tìm được.", correct: false, explain: "Chỉ khi thêm `--fix` nó mới áp dụng các phát hiện; mặc định nó báo cáo." }
    - { text: "Nó chạy trên máy chủ của GitHub.", correct: false, explain: "Mặc định nó chạy trong phiên Claude Code của bạn; chỉ mức `ultra` mới là review đám mây." }
:::
<!-- /BLOCK -->
