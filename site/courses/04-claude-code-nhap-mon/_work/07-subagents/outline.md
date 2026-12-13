---
title: "Subagents: giao việc cho trợ lý có ngữ cảnh riêng"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", dùng "file", "prompt". Subagent giới thiệu ở mức nhập môn; bản sâu hơn ở khóa 5 "Claude Code thực chiến" (sắp ra mắt). Không dùng tên tool `Task` ngoài ghi chú đổi tên [F9]. `/agents` hiện chỉ in một dòng nhắc [F8], đừng dạy wizard cũ. Đừng nói subagent "thông minh hơn" [F11]. Thuật ngữ: context window đã giải thích ở bài trước; system prompt giải thích một câu lần đầu. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Nói được subagent là gì và khi nào đáng dùng, khi nào không [F10] [F11]
- Đọc và viết một file subagent `.claude/agents/<tên>.md` đúng định dạng [F1] [F2] [F3]
- Giới hạn tool cho subagent và hiểu giới hạn đó chắc tới đâu [F6] [F12] [F14]
- Tạo subagent `test-runner` cho Pocket Ledger rồi `pnpm check k4-b07` [F13]

## Subagent là gì, và vì sao có
<!-- vai trò: giải thích -->
- Subagent: một trợ lý Claude có system prompt riêng, tool riêng, chạy trong ngữ cảnh riêng; làm xong trả kết quả về hội thoại chính [F1] [F11]
- Ba lý do dùng: giữ output dài ngoài hội thoại chính (chạy toàn bộ test), có reviewer chưa thấy quá trình viết code, giao ít tool hơn phiên chính [F11]
{{BLOCK:fig-subagent-context}}
- Cái giá: tốn token vì mỗi subagent gửi request riêng; có thể chậm hơn vì phải tự thu thập bối cảnh; mặc định cùng model hoặc nhỏ hơn, không "thông minh hơn" [F11]
- Claude Code có sẵn vài subagent: Explore, Plan, general-purpose…; bạn tự thêm của riêng mình [F10]
{{BLOCK:table-builtin-agents}}

## File subagent: vị trí và định dạng
<!-- vai trò: giải thích -->
- Một file Markdown; frontmatter YAML là cấu hình, thân file là system prompt [F1]
- Hai nơi hay dùng: `.claude/agents/` (cho dự án, commit để cả nhóm dùng) và `~/.claude/agents/` (cho mọi dự án của bạn) [F2]
- Bắt buộc `name` và `description`; `description` quyết định lúc nào Claude giao việc cho nó, nên viết rõ "làm gì, dùng khi nào" [F3]
{{BLOCK:code-agent-example}}
- Tên trường viết đúng chính tả (camelCase); trường sai bị bỏ qua mà không báo lỗi [F3] [F5]
{{BLOCK:table-agent-fields}}
- Nếu subagent không xuất hiện: kiểm tra thiếu `name`/`description`, YAML hỏng; `claude --debug` nói lý do [F5]

## Giới hạn tool: viết `tools` đúng
<!-- vai trò: giải thích -->
- Bỏ `tools` thì subagent kế thừa mọi tool; muốn giới hạn thì liệt kê tool được phép, hoặc dùng `disallowedTools` để trừ bớt [F6]
- Subagent chỉ có `Read, Grep, Glob` không sửa được file, và giới hạn đó do Claude Code thực thi chứ không chỉ nhờ prompt [F12]
- Subagent chạy test cần `Bash`, mà Bash vẫn ghi file được: nên vừa giới hạn tool vừa dặn trong prompt "không sửa file" [F14]
{{BLOCK:callout-bash-limit}}

## Tạo và gọi subagent
<!-- vai trò: giải thích -->
- Ba cách tạo: nhờ Claude viết file, tự tạo file, hoặc cờ `--agents` cho một phiên; file đặt đúng chỗ thường được nhận trong vài giây [F7]
- `/agents` bản hiện tại chỉ in một dòng nhắc cách tạo; bản cũ (v2.1.197 trở xuống) mở giao diện tương tác [F8]
- Gọi: Claude tự giao khi việc khớp `description`, hoặc bạn nói rõ trong prompt ("dùng subagent test-runner để…") [F3]
{{BLOCK:prompt-use-agent}}
- Tool nội bộ để mở subagent tên là `Agent` (trước đây là `Task`); thấy `Task(...)` trong tài liệu cũ là cùng một thứ [F9]

## Thử ngay: subagent test-runner cho Pocket Ledger
<!-- vai trò: thử ngay -->
- Yêu cầu: tạo `.claude/agents/test-runner.md` với name `test-runner`, description nhắc tới test, `tools` giới hạn [F14]
{{BLOCK:lab-spec}}
- Cách 1 (khuyên dùng lần đầu): nhờ Claude viết file theo yêu cầu, rồi đọc lại file; cách 2: tự tạo file
{{BLOCK:prompt-create-agent}}
- Kiểm tra: nhờ Claude liệt kê subagent tùy chỉnh; giao việc "chạy test" và quan sát nó gọi subagent
{{BLOCK:terminal-agent-run}}
{{BLOCK:terminal-check-b07}}
- Tự đánh giá: lần này dùng subagent có đáng không so với tự chạy `pnpm test` trong phiên chính? Ghi nhận xét một câu

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
