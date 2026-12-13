---
title: "Skills: dạy Claude Code một quy trình lặp lại"
minutes: 30
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file", "prompt". Nhập môn; bản sâu (viết skill tốt, file phụ, đo hiệu quả, chia sẻ) ở khóa 7 "Agent Skills" (sắp ra mắt). KHÔNG dùng cú pháp `!`lệnh`` [F11]. KHÔNG nói định dạng giống skill trên claude.ai [F13]. Tên lệnh báo cáo là LAB-DEP, giữ chỗ `pnpm report`. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Phân biệt skill với CLAUDE.md, subagent và (lệnh tự tạo cũ) custom command [F10]
- Viết `.claude/skills/<tên>/SKILL.md` đúng định dạng và `description` giúp Claude biết khi nào dùng [F1] [F3] [F5]
- Gọi skill bằng `/tên` kèm tham số [F5] [F6]
- Tạo skill `bao-cao-thang` chạy script báo cáo tháng của Pocket Ledger rồi `pnpm check k4-b08` [F12] [F14]

## Skill là gì và khác gì những thứ đã học
<!-- vai trò: giải thích -->
- Skill: một thư mục có `SKILL.md`, ghi lại một quy trình bạn muốn Claude làm đúng cách mỗi lần; Claude nạp khi việc khớp mô tả hoặc khi bạn gõ `/tên` [F1] [F5]
{{BLOCK:table-compare}}
- Dấu hiệu nên làm skill: bạn dặn đi dặn lại cùng một quy trình nhiều bước; CLAUDE.md thì ngắn, luôn nạp, chỉ nên chứa quy ước chung
- Skill trên claude.ai (khóa 3) và skill của Claude Code cùng tên gọi nhưng khác nơi lưu và cách dùng; bài này chỉ nói Claude Code [F13]
- Custom command kiểu cũ (`.claude/commands/*.md`) vẫn chạy nhưng giờ nằm chung dưới skill [F10]

## Cấu trúc và frontmatter
<!-- vai trò: giải thích -->
- Hai chỗ đặt phổ biến: `.claude/skills/<tên>/SKILL.md` trong dự án (commit để cả nhóm dùng) và `~/.claude/skills/<tên>/SKILL.md` cho riêng bạn trên mọi dự án [F2]
{{BLOCK:code-skill-layout}}
- Frontmatter đều tùy chọn nhưng nên có `description`; `name` mặc định lấy từ tên thư mục [F3]
{{BLOCK:table-skill-fields}}
- Thư mục skill còn chứa được file phụ; giữ `SKILL.md` ngắn (dưới 500 dòng) [F7]
- Sửa skill xong thường được nhận ngay trong phiên; không thấy thì `/reload-skills`; `/skills` liệt kê skill hiện có [F8] [F9]

## Viết description để Claude biết khi nào dùng
<!-- vai trò: lời khuyên -->
- Description trả lời hai câu: skill làm gì, và khi nào nên dùng; Claude dựa vào nó để quyết định nạp skill [F3]
- Đặt ý chính lên đầu vì phần quá 1.536 ký tự bị cắt [F5]
{{BLOCK:table-description-good-bad}}
- Skill có tác dụng phụ (đẩy code, xóa dữ liệu) nên có `disable-model-invocation: true` để chỉ bạn gọi được [F4]

## Skill chạy script: viết `bao-cao-thang`
<!-- vai trò: giải thích -->
- Thân skill là chỉ dẫn cho Claude: các bước, và lệnh cần chạy; Claude chạy lệnh bằng tool Bash và đọc kết quả [F11]
- Dùng `$ARGUMENTS` để nhận tháng bạn muốn: `/bao-cao-thang 2026-11` [F6]
- `allowed-tools` cho phép một lệnh cụ thể chạy không cần hỏi mỗi lần; cho đúng lệnh cần, không cho cả `Bash` [F4]
{{BLOCK:code-skill-example}}
{{BLOCK:callout-allowed-tools}}
- Vì sao không dùng cú pháp chèn kết quả lệnh tự động: cần bash, Windows không có Git Bash sẽ lỗi [F11]

## Thử ngay: skill bao-cao-thang
<!-- vai trò: thử ngay -->
{{BLOCK:lab-spec}}
{{BLOCK:prompt-create-skill}}
- Chạy thử: gõ `/bao-cao-thang <YYYY-MM>` với một tháng có dữ liệu, rồi hỏi bằng lời thường "báo cáo tháng này" để xem Claude có tự nạp skill không
{{BLOCK:terminal-skill-run}}
{{BLOCK:terminal-check-b08}}
- Tự đánh giá: description đã đủ để Claude tự nạp chưa? Nếu chưa, sửa description và thử lại
{{BLOCK:callout-next}}

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
