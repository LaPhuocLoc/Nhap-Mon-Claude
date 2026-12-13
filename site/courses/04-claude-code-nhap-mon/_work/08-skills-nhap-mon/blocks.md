<!-- BLOCK:table-compare -->
| Thứ | Khi nào vào ngữ cảnh | Hợp với |
|---|---|---|
| CLAUDE.md | Luôn nạp khi mở phiên | Quy ước chung, lệnh build/test của dự án |
| Skill | Khi việc khớp mô tả hoặc khi bạn gõ `/tên` | Quy trình nhiều bước hay lặp lại |
| Subagent | Khi được giao việc; có ngữ cảnh riêng | Việc cần tách ngữ cảnh hoặc giới hạn tool |
<!-- /BLOCK -->

<!-- BLOCK:code-skill-layout -->
```text
pocket-ledger/
└── .claude/
    └── skills/
        └── bao-cao-thang/
            └── SKILL.md
```
<!-- /BLOCK -->

<!-- BLOCK:table-skill-fields -->
| Trường | Ý nghĩa |
|---|---|
| `name` | Tên lệnh gõ sau `/`; mặc định là tên thư mục |
| `description` | Skill làm gì và khi nào dùng; Claude đọc để quyết định nạp |
| `disable-model-invocation` | `true`: Claude không tự nạp, chỉ bạn gọi bằng `/tên` |
| `allowed-tools` | Tool được dùng không cần hỏi quyền khi skill đang chạy |
| `argument-hint` | Gợi ý tham số hiện khi gõ lệnh, ví dụ `[YYYY-MM]` |
<!-- /BLOCK -->

<!-- BLOCK:table-description-good-bad -->
| Description | Nhận xét |
|---|---|
| `Báo cáo` | Quá ngắn, Claude không biết khi nào dùng |
| `Chạy script báo cáo chi tiêu theo tháng của Pocket Ledger và tóm tắt kết quả. Dùng khi người dùng hỏi báo cáo tháng, tổng kết chi tiêu một tháng.` | Nói rõ làm gì và khi nào dùng; ý chính ở đầu |
<!-- /BLOCK -->

<!-- BLOCK:code-skill-example -->
Bản nháp để bạn đối chiếu (đừng chép máy móc: tên lệnh báo cáo phải khớp lab của bạn):

```markdown
---
name: bao-cao-thang
description: Chạy script báo cáo chi tiêu theo tháng của Pocket Ledger và tóm tắt kết quả. Dùng khi người dùng hỏi báo cáo tháng hoặc tổng kết chi tiêu một tháng.
argument-hint: "[YYYY-MM]"
allowed-tools: Bash(pnpm report *)
---

Tạo báo cáo chi tiêu cho tháng $ARGUMENTS (dạng YYYY-MM). Nếu người dùng không nêu tháng, hỏi lại tháng nào.

1. Chạy `pnpm report $ARGUMENTS` bằng tool Bash ở thư mục gốc dự án.
2. Đọc kết quả, rồi tóm tắt bằng tiếng Việt: tổng chi, ba danh mục chi nhiều nhất, và một điều đáng chú ý.
3. Số tiền hiển thị theo dạng 1.250.000 ₫. Không tự tính lại số liệu; chỉ dùng số từ script.
```
<!-- /BLOCK -->

<!-- BLOCK:callout-allowed-tools -->
::: callout security Chỉ cho phép đúng lệnh cần thiết
`allowed-tools: Bash(pnpm report *)` cho Claude chạy các lệnh bắt đầu bằng `pnpm report` mà không hỏi lại. Đừng ghi cả `Bash` trần: như vậy skill chạy được mọi lệnh shell không cần hỏi. Skill nằm trong dự án cũng sẽ theo repo tới người khác, nên đọc SKILL.md của người lạ trước khi dùng.
:::
<!-- /BLOCK -->

<!-- BLOCK:lab-spec -->
Yêu cầu của bài tập (stage `k4-b08`):

- File: `.claude/skills/bao-cao-thang/SKILL.md` ở thư mục gốc dự án.
- `description` nhắc tới báo cáo tháng và nói khi nào dùng.
- Thân skill chạy script báo cáo tháng của lab (xem README của stage để biết tên lệnh) và tóm tắt kết quả bằng tiếng Việt.
- Nhận tháng qua `$ARGUMENTS`.
<!-- /BLOCK -->

<!-- BLOCK:prompt-create-skill -->
Nhờ Claude viết giúp, rồi bạn đọc lại và chỉnh:

```text
Tạo giúp mình một skill tên bao-cao-thang tại .claude/skills/bao-cao-thang/SKILL.md. Skill chạy script báo cáo chi tiêu theo tháng của dự án (lệnh trong README), nhận tháng dạng YYYY-MM qua $ARGUMENTS, rồi tóm tắt kết quả bằng tiếng Việt: tổng chi, ba danh mục chi nhiều nhất, một điều đáng chú ý. Phần description phải nói rõ khi nào dùng. Chỉ cho phép chạy đúng lệnh báo cáo, không cho phép Bash nói chung.
```
<!-- /BLOCK -->

<!-- BLOCK:terminal-skill-run -->
::: terminal captures/k4-b08-skill-run.txt
Gọi skill bằng `claude -p "/bao-cao-thang <YYYY-MM>"` ở stage k4-b08-solution. Output tóm tắt có thể khác chữ giữa các lần chạy, số liệu thì lấy từ script.
:::
<!-- /BLOCK -->

<!-- BLOCK:terminal-check-b08 -->
::: terminal captures/k4-b08-check-pass.txt
`pnpm check k4-b08` đạt khi skill đúng yêu cầu.
:::
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn muốn Claude luôn nhớ lệnh `pnpm test` của dự án, và thỉnh thoảng làm một quy trình báo cáo nhiều bước. Cách chia hợp lý?"
  options:
    - { text: "`pnpm test` vào CLAUDE.md; quy trình báo cáo thành một skill.", correct: true, explain: "CLAUDE.md luôn nạp nên hợp cho quy ước ngắn; skill chỉ nạp khi cần nên hợp cho quy trình dài." }
    - { text: "Cả hai vào skill.", correct: false, explain: "Lệnh test là thông tin Claude cần mọi lúc; để trong skill thì chỉ có khi skill được nạp." }
    - { text: "Cả hai vào một subagent.", correct: false, explain: "Subagent là trợ lý có ngữ cảnh riêng, không phải nơi lưu quy ước của dự án." }
- id: q2
  prompt: "Skill `bao-cao-thang` không bao giờ được Claude tự nạp khi bạn hỏi \"báo cáo tháng này\". Cách đầu tiên nên thử là gì?"
  options:
    - { text: "Viết lại `description` cho nói rõ làm gì và khi nào dùng, ý chính ở đầu.", correct: true, explain: "Claude dựa vào description để quyết định nạp skill." }
    - { text: "Thêm `disable-model-invocation: true`.", correct: false, explain: "Trường này làm Claude không bao giờ tự nạp, tức là ngược với điều bạn muốn." }
    - { text: "Đổi tên thư mục thành chữ in hoa.", correct: false, explain: "Tên thư mục chỉ ảnh hưởng tên lệnh, không giúp Claude hiểu khi nào dùng." }
- id: q3
  prompt: "`allowed-tools: Bash(pnpm report *)` làm gì?"
  options:
    - { text: "Cho phép các lệnh bắt đầu bằng `pnpm report` chạy không cần hỏi quyền khi skill đang chạy.", correct: true, explain: "Đây là cấp quyền hẹp cho đúng một nhóm lệnh." }
    - { text: "Cấm mọi lệnh khác ngoài `pnpm report`.", correct: false, explain: "Trường này chỉ bỏ bước hỏi cho lệnh liệt kê; lệnh khác vẫn theo quy tắc quyền thông thường." }
    - { text: "Cài script `pnpm report` vào dự án.", correct: false, explain: "Nó không cài gì; script phải có sẵn trong dự án." }
- id: q4
  prompt: "Đặt một skill ở `~/.claude/skills/ten-skill/SKILL.md` khác gì với `.claude/skills/ten-skill/SKILL.md` trong dự án?"
  options:
    - { text: "Bản trong `~/.claude/skills/` dùng được ở mọi dự án trên máy bạn; bản trong dự án đi theo repo để cả nhóm dùng.", correct: true, explain: "Đây là khác biệt phạm vi: cá nhân và dự án." }
    - { text: "Chỉ bản trong dự án chạy được.", correct: false, explain: "Cả hai vị trí đều được nhận." }
    - { text: "Bản trong `~/.claude/skills/` chỉ chạy ở chế độ plan.", correct: false, explain: "Vị trí không gắn với chế độ làm việc." }
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-next -->
::: callout note Đi sâu hơn ở khóa 7
Bài này chỉ đủ để bạn viết skill đầu tiên. Cách thiết kế skill tốt, file phụ, kiểm thử và chia sẻ skill cho nhóm nằm ở khóa 7 "Agent Skills" (sắp ra mắt).
:::
<!-- /BLOCK -->
