<!-- BLOCK:fig-loop -->
::: figure diagrams/vong-lap-agent.svg
Vòng lặp agent của Claude Code: prompt của bạn đi vào ba giai đoạn thu thập context, hành động, kiểm chứng. Claude lặp lại cho đến khi xong rồi trả lời. Bạn ngắt được bất kỳ lúc nào, và mọi hành động đều đi qua lớp quyền.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-surfaces -->
| Nơi chạy | Mô tả (theo tài liệu) | Trong khóa này |
| --- | --- | --- |
| Terminal (CLI) | Bản đầy đủ tính năng nhất, chạy ngay trong cửa sổ dòng lệnh | Dùng chính |
| VS Code (cả Cursor) | Tiện ích có diff ngay trong editor, @-mention, xem plan, lịch sử hội thoại | Tùy chọn |
| JetBrains | Plugin cho IntelliJ IDEA, PyCharm, WebStorm...; cần cài CLI riêng | Không dùng |
| Desktop app | Tab Code: xem diff trực quan, chạy nhiều phiên song song; cần gói trả phí | Không dùng |
| Web (claude.ai/code) | Chạy trên trình duyệt, không cần cài; hợp việc dài hoặc repo không có trên máy | Không dùng |

Cả năm nơi nối vào cùng một engine Claude Code, nên CLAUDE.md, settings và MCP server của repo dùng được ở mọi nơi. Nguồn: code.claude.com/docs/en/overview, tra ngày 13/12/2026.
<!-- /BLOCK -->

<!-- BLOCK:table-tools -->
| Nhóm tool | Claude làm được gì | Ví dụ tên tool |
| --- | --- | --- |
| Thao tác file | Đọc file, sửa code, tạo file mới, đổi tên | `Read`, `Edit`, `Write` |
| Tìm kiếm | Tìm file theo mẫu tên, tìm nội dung trong code | Tùy bản; trong lần chạy mẫu bên dưới là `Bash` |
| Chạy lệnh | Chạy lệnh shell, chạy server, chạy test, dùng git | `Bash` |
| Web | Tìm web, lấy tài liệu, tra thông báo lỗi | `WebSearch`, `WebFetch` |
| Hiểu code theo ngôn ngữ | Xem lỗi kiểu sau khi sửa, nhảy tới định nghĩa (cần cài plugin code intelligence) | `LSP` |

Ngoài năm nhóm này, Claude còn có tool để giao việc cho subagent và để hỏi lại bạn. Nguồn: code.claude.com/docs/en/how-claude-code-works và /tools-reference, tra ngày 13/12/2026.
<!-- /BLOCK -->

<!-- BLOCK:trace-demo -->
Mình chạy lệnh dưới đây trong một bản sao tạm của pocket-ledger, ngày 13/12/2026, bằng Claude Sonnet 5.5 (`claude-sonnet-5-5`). Cờ `--output-format stream-json --verbose` làm Claude Code in ra từng bước, nên mình đọc được thứ tự các tool call.

```bash
claude -p --model claude-sonnet-5-5 --output-format stream-json --verbose --strict-mcp-config --setting-sources "" \
  --allowedTools "Read" "Bash(ls *)" "Bash(cat *)" -- \
  "Giải thích ngắn gọn codebase này cho người mới: app làm gì, các thư mục chính, dữ liệu đi từ đâu tới trang Tổng quan. Chỉ đọc, không sửa file nào. Trả lời tiếng Việt, tối đa 12 dòng."
```

Kết quả ở lần chạy này (đã rút gọn các lệnh dài):

| Lượt | Claude làm gì | Giai đoạn |
| --- | --- | --- |
| 1 | Gọi `Bash`: đọc `AGENTS.md`, liệt kê file trong git, đọc `package.json` | Thu thập context |
| 2 | Gọi `Bash`: đọc `src/app/page.tsx`, tìm các hàm export trong `queries.ts` và `stats.ts` | Thu thập context |
| 3 | Không gọi tool nữa, viết câu trả lời | Trả lời |

Không có file nào bị sửa, và không có lần nào bị từ chối quyền. Mỗi lần chạy mỗi khác: trên máy bạn, Claude có thể đọc nhiều hay ít lượt hơn.
<!-- /BLOCK -->

<!-- BLOCK:table-modes -->
| Chế độ (tên trong settings) | Chạy không cần hỏi | Hợp khi |
| --- | --- | --- |
| `default` (tên dùng ở terminal: `manual`) | Đọc file trong thư mục làm việc; còn lại hỏi | Việc nhạy cảm, code lạ |
| `acceptEdits` | Đọc, sửa file, lệnh file thông dụng như `mkdir`, `mv`, `cp` | Bạn duyệt thay đổi bằng diff sau đó |
| `plan` | Chỉ đọc và khám phá, lập kế hoạch rồi chờ bạn duyệt | Tìm hiểu code trước khi sửa |
| `auto` | Gần như mọi thứ, có một model kiểm tra nền chặn hành động rủi ro | Việc dài, đỡ phải bấm duyệt liên tục |
| `dontAsk` | Chỉ tool đã duyệt sẵn; cái gì cần hỏi thì bị từ chối | CI, script |
| `bypassPermissions` | Gần như mọi thứ, không kiểm tra | Chỉ trong container hoặc máy ảo cô lập |

Nguồn: code.claude.com/docs/en/permission-modes, tra ngày 13/12/2026.
<!-- /BLOCK -->

<!-- BLOCK:callout-default-mode -->
::: callout verify Chế độ mặc định: nhiều khả năng máy bạn mở ở auto
Theo tài liệu tra ngày 13/12/2026, từ Claude Code v2.1.283 trở lên, phiên mới ở terminal và VS Code bắt đầu ở auto mode. Vì vậy khi bạn chạy `claude` mà chưa đặt gì, Claude có thể sửa file và chạy nhiều lệnh mà không hỏi bạn từng lần. Trong khóa này, ở các bài đầu, bạn sẽ chủ động chuyển về Manual để nhìn thấy từng hộp thoại xin quyền: nhấn `Shift+Tab` một lần, hoặc khởi động bằng `claude --permission-mode manual`. Thanh trạng thái hiện `⏸ manual mode on` khi đúng chế độ. Tên chế độ và nhãn trên giao diện có thể khác chút giữa các phiên bản.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-bypass -->
::: callout security Đừng bật bypassPermissions trên máy làm việc
`bypassPermissions` (cờ `--dangerously-skip-permissions`) cho Claude chạy gần như mọi thứ mà không hỏi. Tài liệu chỉ khuyên dùng trong container hoặc máy ảo cô lập, không có internet. Lý do: nếu Claude đọc phải nội dung độc hại (ví dụ một file hay trang web chứa chỉ dẫn giấu), không có lớp nào chặn lại. Chỉ các deny rule mới còn chặn được. Khóa này không bao giờ cần chế độ đó.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-esc-undo -->
::: callout tip Có hai lưới an toàn, nhưng khác nhau
Nhấn `Esc` để dừng Claude ngay giữa chừng, mọi thứ đã làm vẫn còn. Nhấn `Esc` hai lần (hoặc gõ `/rewind`) để quay file về mốc trước. Checkpoint chỉ phủ các file Claude sửa bằng tool sửa file, và không thay thế được git. Bài 04 nói kỹ hơn.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-plan-limit -->
::: callout note Gói và hạn mức
Claude Code cần gói trả phí (Pro, Max, Ultra, Team hoặc Enterprise); gói Free không có. Hạn mức dùng Claude Code và claude.ai tính chung một phần. Từ khóa 4 đến 7 bạn đăng nhập bằng tài khoản claude.ai, không cần API key. Nếu máy bạn có biến môi trường `ANTHROPIC_API_KEY`, xem cảnh báo trong hướng dẫn cài đặt, vì Claude Code có thể dùng key đó và tính phí theo API.
:::
<!-- /BLOCK -->

<!-- BLOCK:try-predict -->
::: widget predict-reveal
Bạn gõ "chạy test và sửa test đang đỏ", hãy đoán thứ tự Claude làm; đáp án nằm ở lựa chọn thứ hai.
{"question": "Bạn gõ vào Claude Code: \"chạy test và sửa test đang đỏ\". Thứ tự nào hợp lý nhất với vòng lặp agent?", "choices": ["Sửa luôn mọi file có chữ test, rồi báo xong", "Chạy test để xem cái nào đỏ, đọc lỗi, đọc file liên quan, sửa, rồi chạy lại test", "Đọc toàn bộ repo một lần, sửa một lượt, không chạy lại test", "Hỏi bạn từng dòng cần sửa, vì Claude không tự đọc được code"], "answerIndex": 1, "explain": "Đây gần như đúng ví dụ trong tài liệu: Claude chạy test, đọc output lỗi, tìm và đọc file liên quan, sửa, rồi chạy lại test để kiểm chứng. Mỗi tool call trả về thông tin mới và quyết định bước kế tiếp, nên Claude không cần bạn chỉ từng file. Bước chạy lại test là phần kiểm chứng: thiếu nó, Claude chỉ đang đoán."}
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Vòng lặp agent của Claude Code gồm những giai đoạn nào?"
  options:
    - { text: "Thu thập context, hành động, kiểm chứng; lặp lại cho đến khi xong", correct: true, explain: "Đây là ba giai đoạn tài liệu mô tả. Chúng trộn vào nhau, và Claude dùng tool xuyên suốt cả ba." }
    - { text: "Viết code, chạy một lần, dừng", correct: false, explain: "Claude Code không dừng sau lần chạy đầu. Nó đọc kết quả rồi quyết định bước kế tiếp, và lặp lại khi chưa đạt." }
    - { text: "Chỉ có bước trả lời; tool là phần của app khác", correct: false, explain: "Tool là thứ làm Claude Code thành agent. Không có tool, Claude chỉ trả lời bằng chữ." }
- id: q2
  prompt: "Bạn vừa cài Claude Code, chạy `claude` mà chưa đặt gì. Điều nào đúng theo tài liệu tra ngày 13/12/2026?"
  options:
    - { text: "Phiên có thể đã ở auto mode, nên Claude không hỏi từng lệnh; nhấn `Shift+Tab` một lần để về Manual", correct: true, explain: "Từ v2.1.283, terminal và VS Code mặc định mở ở auto. Từ auto, lần nhấn Shift+Tab đầu tiên chuyển sang Manual, và thanh trạng thái hiện `manual mode on`." }
    - { text: "Phiên luôn ở Manual, mọi lệnh đều phải duyệt", correct: false, explain: "Tài liệu hiện hành nói mặc định của phiên tương tác mới là auto, không phải Manual." }
    - { text: "Phiên ở `bypassPermissions` cho đến khi bạn tắt", correct: false, explain: "Chế độ này không bao giờ là mặc định; nó chỉ xuất hiện sau khi bạn tự bật." }
- id: q3
  prompt: "Khi nào mới nên dùng `--dangerously-skip-permissions` (chế độ `bypassPermissions`)?"
  options:
    - { text: "Chỉ trong container hoặc máy ảo cô lập, không có internet", correct: true, explain: "Đó là khuyến nghị của tài liệu: nếu có sự cố thì máy chủ của bạn không bị ảnh hưởng." }
    - { text: "Khi bạn tin Claude và muốn chạy nhanh hơn trên máy cá nhân", correct: false, explain: "Chế độ này bỏ gần hết kiểm tra, nên prompt injection hoặc hành động ngoài ý muốn không bị chặn. Muốn đỡ bấm duyệt, hãy dùng auto mode hoặc cho phép sẵn từng lệnh tin cậy." }
    - { text: "Khi gặp lỗi xin quyền lặp lại", correct: false, explain: "Lỗi xin quyền lặp lại thì thêm allow rule cho lệnh đó, không cần tắt cả hệ thống an toàn." }
- id: q4
  prompt: "Checkpoint (`Esc` hai lần hoặc `/rewind`) hoàn tác được gì?"
  options:
    - { text: "Các file Claude đã sửa bằng tool sửa file, nhưng không hoàn tác được thay đổi ở hệ thống từ xa như cơ sở dữ liệu hay deploy", correct: true, explain: "Checkpoint là snapshot cục bộ của file, tách biệt với git. Thứ gì tác động ra ngoài máy bạn thì nó không cuộn lại được." }
    - { text: "Mọi thứ Claude đã làm, kể cả lệnh gọi API bên ngoài", correct: false, explain: "Hành động lên hệ thống từ xa không checkpoint được; những thứ đó bạn phải kiểm soát bằng chế độ quyền và permission rule." }
    - { text: "Cả lịch sử commit git", correct: false, explain: "Checkpoint không thay thế git. Lịch sử commit do git quản lý." }
- id: q5
  prompt: "Bạn đã viết CLAUDE.md cho repo và dùng Claude Code ở terminal. Sau đó mở cùng repo bằng tiện ích VS Code. CLAUDE.md có dùng được không?"
  options:
    - { text: "Có, mọi surface nối vào cùng một engine Claude Code nên CLAUDE.md, settings và MCP server của repo dùng chung", correct: true, explain: "Đây là điểm tài liệu nhấn mạnh ở mục \"Use Claude Code everywhere\"." }
    - { text: "Không, mỗi surface có file hướng dẫn riêng", correct: false, explain: "Không có file riêng cho từng surface; CLAUDE.md của repo dùng chung." }
    - { text: "Chỉ dùng được ở terminal", correct: false, explain: "Terminal chỉ là một trong các nơi chạy; engine bên dưới là một." }
:::
<!-- /BLOCK -->
