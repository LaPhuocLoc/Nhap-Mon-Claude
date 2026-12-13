<!-- BLOCK:table-context-contents -->
| Thứ nằm trong context | Khi nào vào |
| --- | --- |
| System prompt, thông tin môi trường | Trước khi bạn gõ gì |
| CLAUDE.md (của bạn và của dự án), auto memory | Trước khi bạn gõ gì |
| Tên các MCP tool, mô tả skill | Trước khi bạn gõ gì |
| Prompt của bạn và câu trả lời của Claude | Mỗi lượt |
| Nội dung file Claude đọc, kết quả tìm kiếm | Mỗi lần Claude đọc hoặc tìm |
| Output của lệnh shell (test, build...) | Mỗi lần Claude chạy lệnh |
| Các lần Claude sửa file | Mỗi lần sửa |

Nguồn: code.claude.com/docs/en/context-window, tra ngày 13/12/2026. Mỗi phiên mới bắt đầu với context trống; phiên mới không nhớ phiên trước, trừ phần CLAUDE.md và auto memory.
<!-- /BLOCK -->

<!-- BLOCK:terminal-context -->
::: terminal captures/k4-b04-context.txt
Đây là `/context` chạy ở chế độ không tương tác (`claude -p`) nên in ra bảng chữ. Trong phiên tương tác, `/context` hiện lưới màu. Con số trên máy bạn sẽ khác.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-context-categories -->
| Mục trong `/context` | Nghĩa (theo tên mục) |
| --- | --- |
| System prompt | Hướng dẫn nền của Claude Code |
| System tools | Định nghĩa các tool Claude được dùng |
| System tools (deferred) | Định nghĩa tool chưa nạp, chỉ nạp khi Claude cần |
| Skills | Mô tả các skill đang có |
| Messages | Cuộc trò chuyện của bạn: prompt, câu trả lời, file đã đọc, output lệnh |
| Free space | Chỗ còn trống |
| Autocompact buffer | Phần dành riêng cho việc tự compact |

Trên máy bạn có thể có thêm mục như Memory files (CLAUDE.md đã nạp), Custom agents hay MCP tools, tùy cách bạn cài. Chạy `/context all` để xem danh sách từng mục (ở chế độ fullscreen).
<!-- /BLOCK -->

<!-- BLOCK:table-commands -->
| Tình huống | Lệnh | Làm gì |
| --- | --- | --- |
| Muốn biết context đang bị chiếm bởi thứ gì | `/context` | Hiện mức dùng theo mục, kèm gợi ý nếu có mục nặng |
| Đang giữa một việc dài, context nặng nhưng vẫn cần mạch việc | `/compact` hoặc `/compact focus on ...` | Tóm tắt cuộc trò chuyện, giữ điều bạn chỉ định |
| Chuyển sang việc không liên quan | `/clear` | Mở cuộc trò chuyện mới, context trống |
| Claude đi sai hướng, muốn quay lại mốc trước | `/rewind` (hoặc `Esc` hai lần) | Hoàn tác code, hội thoại, hoặc cả hai tới một prompt cũ |
| Muốn quay lại cuộc trò chuyện cũ | `/resume` | Chọn phiên cũ |
| Hỏi một câu bên lề mà không làm dài cuộc trò chuyện | `/btw câu hỏi` | Trả lời ngoài mạch chính |

Nguồn: code.claude.com/docs/en/commands, tra ngày 13/12/2026. `/clear` còn có tên khác là `/reset` và `/new`; `/rewind` còn có `/checkpoint` và `/undo`.
<!-- /BLOCK -->

<!-- BLOCK:callout-compact-vs-clear -->
::: callout tip Compact hay clear
Hỏi mình: việc tiếp theo có cần mạch của việc vừa rồi không? Cần thì `/compact`, kèm hướng như `/compact focus on queries.ts` để bản tóm tắt giữ đúng thứ bạn cần. Không cần (ví dụ vừa xong form Thêm khoản chi, giờ làm trang Ngân sách) thì `/clear` và bắt đầu sạch. Cuộc trò chuyện cũ vẫn mở lại được bằng `/resume`.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-survive -->
| Thứ gì | Sau khi compact |
| --- | --- |
| System prompt | Vẫn áp dụng |
| CLAUDE.md của dự án, auto memory | Nạp lại từ file |
| Plan bạn đã duyệt trong plan mode | Nạp lại từ file |
| Tối đa năm file Claude đọc hoặc sửa gần nhất | Trả lại một phần (nội dung hoặc đường dẫn) |
| Chỉ dẫn bạn gõ trong cuộc trò chuyện | Nằm trong bản tóm tắt, có thể bị mất chi tiết |

Nguồn: code.claude.com/docs/en/context-window, tra ngày 13/12/2026 (đã rút gọn).
<!-- /BLOCK -->

<!-- BLOCK:callout-rule-in-claude-md -->
::: callout tip Quy tắc phải nhớ lâu thì đặt vào CLAUDE.md
Bản tóm tắt sau compact giữ yêu cầu của bạn và các đoạn code quan trọng, nhưng chỉ dẫn chi tiết từ đầu cuộc trò chuyện có thể mất. CLAUDE.md được nạp lại từ file sau mỗi lần compact, nên đó là chỗ đúng cho quy tắc như "tiền luôn là số nguyên đồng". Bài 05 dạy viết file đó.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-auto-compact -->
::: callout note Bạn ít khi tự chạm giới hạn
Theo tài liệu tra ngày 13/12/2026, các model hiện hành đều có cửa sổ 1 triệu token, và Claude Code mặc định tự compact quanh 400.000 token để phiên dài tốn ít hơn. Vì vậy hết chỗ thường không phải vấn đề của bạn. Lý do chính để `/clear` giữa các việc là: context gọn thì Claude trả lời tập trung hơn và mỗi tin nhắn tốn ít token hơn. Lệnh `/autocompact` cho bạn đổi ngưỡng; bài này không cần.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-rewind-limit -->
::: callout warning /rewind không thay được git
Checkpoint chỉ chụp các file Claude sửa bằng tool sửa file. File chỉ bị lệnh shell đổi thì không được theo dõi, edit của subagent thường không được phục hồi, và khôi phục code có thể xóa thay đổi bạn tự làm sau mốc đó trên file Claude đã sửa. Tài liệu còn nói file symlink và hard link không được khôi phục (pnpm có dùng hard link trong dự án). Việc gì quan trọng, hãy commit trước: git mới là lịch sử lâu dài.
:::
<!-- /BLOCK -->

<!-- BLOCK:code-start-b04 -->
```bash
git switch -c bai-04 k4-b03-solution
pnpm install
claude --permission-mode manual
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-read -->
```text
Đọc @src/db/queries.ts và @src/lib/money.ts, rồi tóm tắt mỗi hàm được export trong một dòng.
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-compact -->
```text
/compact focus on src/db/queries.ts
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-after-compact -->
```text
Hàm nào trong src/db/queries.ts lọc khoản chi theo tháng? Trả lời từ những gì bạn đã đọc, không đọc lại file nếu không cần.
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-edit-rewind -->
```text
Thêm một dòng chú thích `// thử /rewind` ở đầu file src/lib/money.ts. Chỉ làm đúng việc đó.
```
<!-- /BLOCK -->

<!-- BLOCK:prompt-after-clear -->
```text
Ở cuộc trò chuyện trước, mình và bạn đã nói về những file nào?
```
<!-- /BLOCK -->

<!-- BLOCK:code-git-status-short -->
```bash
git status --short
```

Nếu `--short` không in ra dòng nào, nghĩa là không có file nào đang bị sửa.
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn vừa xong form Thêm khoản chi và commit. Giờ bạn muốn Claude làm trang Ngân sách, một việc không liên quan. Nên làm gì?"
  options:
    - { text: "`/clear` rồi mô tả việc mới", correct: true, explain: "Việc mới không cần mạch việc cũ. Context gọn giúp Claude tập trung và mỗi tin nhắn tốn ít token hơn; cuộc trò chuyện cũ vẫn mở lại được bằng `/resume`." }
    - { text: "`/compact` để giữ lại mọi thứ", correct: false, explain: "Compact hợp khi bạn vẫn cần mạch việc cũ. Ở đây bản tóm tắt chỉ chiếm chỗ." }
    - { text: "Cứ gõ tiếp, vì cửa sổ rất lớn", correct: false, explain: "Cửa sổ lớn nhưng context đầy thứ không liên quan vẫn làm câu trả lời kém tập trung và tốn thêm token mỗi tin nhắn." }
- id: q2
  prompt: "Bạn dặn trong chat: \"tiền luôn là số nguyên đồng\". Sau một lần auto-compact, Claude lại dùng số thập phân. Cách sửa gốc rễ là gì?"
  options:
    - { text: "Đưa quy tắc vào CLAUDE.md, vì file này được nạp lại sau mỗi lần compact", correct: true, explain: "Chỉ dẫn gõ trong chat nằm trong bản tóm tắt và có thể mất chi tiết; CLAUDE.md thì nạp lại từ file." }
    - { text: "Nhắc lại sau mỗi lần compact", correct: false, explain: "Làm được nhưng mong manh và bạn phải nhớ mãi; đặt vào CLAUDE.md thì tự động." }
    - { text: "Chuyển sang model khác", correct: false, explain: "Đổi model không đổi việc chỉ dẫn từ cuộc trò chuyện có thể mất sau compact." }
- id: q3
  prompt: "Claude vừa sửa sai ba file bằng tool sửa file. Cách nhanh nhất để đưa cả ba về trạng thái trước prompt đó là gì?"
  options:
    - { text: "`/rewind` (hoặc `Esc` hai lần), chọn prompt đó rồi chọn khôi phục code", correct: true, explain: "Menu rewind liệt kê các prompt đã gửi; khôi phục code hoàn tác các file Claude đã sửa bằng tool sửa file." }
    - { text: "`/clear`", correct: false, explain: "`/clear` mở cuộc trò chuyện mới, không hoàn tác file nào." }
    - { text: "`/compact`", correct: false, explain: "Compact chỉ nén hội thoại, không động tới file." }
- id: q4
  prompt: "Có một file chỉ bị một lệnh shell (không phải tool sửa file) thay đổi, và bạn muốn quay lại bản trước. `/rewind` có làm được không?"
  options:
    - { text: "Không chắc: file chỉ bị lệnh shell đổi thì không được theo dõi; dùng git để khôi phục", correct: true, explain: "Checkpoint chỉ theo dõi file Claude đã sửa bằng tool sửa file. Với phần còn lại, git là chỗ dựa." }
    - { text: "Luôn làm được, vì `/rewind` ghi lại mọi thay đổi trên máy", correct: false, explain: "Tài liệu nói rõ có giới hạn: lệnh shell, subagent và file symlink hay hard link không được phục hồi đầy đủ." }
    - { text: "Chỉ làm được nếu bạn chạy `/compact` trước", correct: false, explain: "Compact và rewind độc lập; compact không làm checkpoint theo dõi thêm gì." }
:::
<!-- /BLOCK -->
