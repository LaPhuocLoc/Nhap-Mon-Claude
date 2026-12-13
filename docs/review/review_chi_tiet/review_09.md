# Review khóa 09 "Đóng gói kỹ năng cho AI Agent (Agent Skills)"

Phạm vi: README.md, index.html, 6 bài lessons/*.md (đọc hết), so khớp 01 và 03 với .html, xem đủ 12 ảnh, kiểm tra src ảnh. Không sửa file nào trong repo.
Đối chiếu độ chính xác bằng tài liệu chính thức (code.claude.com/docs: skills, sub-agents, plugins-reference, plugin cli-reference; platform.claude.com: agent-skills/overview) tra ngày 2026-12-13. Chỗ không tra được ghi "cần kiểm chứng".

## 0. Kết quả kiểm tra kỹ thuật nhanh

- 6 bài .md + 6 bài .html + index.html: mọi src ảnh (12 ảnh x md và html) đều trỏ tới file tồn tại. Không có ảnh mồ côi, không có link ảnh gãy.
- 12 ảnh đều PNG 1920x1080, 150-550 KB mỗi ảnh, tổng khoảng 4.4 MB trên tổng 4.5 MB của khóa. Phần chữ chỉ ~85 KB.
- Không có <script> nào. Không có quiz, không có phần "Tải xuống" (CSS .downloads-card/.quiz-card có trong template nhưng không có nội dung).
- Mỗi trang HTML còn sót thẻ lạ `<sjwc-lesson-content-item class="course-text-content ...">` từ trang nguồn (vô hại, nhưng là dấu vết scrape).
- Số khối code md = số <pre> html ở cả 6 bài; so khớp thủ công bài 03 thì nội dung giống nhau. HTML chỉ là bản render của md.
- Nhãn "Bài học tương tác" gắn cho cả 6 bài (README, index, đầu mỗi bài) nhưng thực chất là bài đọc tĩnh, không có tương tác nào. Gây hiểu nhầm.
- Thời lượng: README ghi "Khoảng 30 phút", nhưng các bài tự ghi 10 + 10 + 15 + 8 = 43 phút (bài 01 và 04 không ghi). Lệch.
- Mỗi bài đều ghi "Phần: Tổng quan khóa học" (nhãn chung, vô nghĩa) trong khi README xếp khóa vào "Phần 3 · Mở rộng hệ thống & Kỹ năng...".

## 1. Điểm theo từng mặt

| Mặt | Điểm | Tóm tắt |
|---|---|---|
| Kiến thức & độ chính xác | 6.5/10 | Phần lõi đúng và khá cập nhật, nhưng có 1 lỗi sai rõ + 2 chỗ tự mâu thuẫn + vài lệnh sai |
| Cấu trúc & mạch bài | 7.5/10 | 6 bài đủ vòng đời (là gì → tạo → cấu hình → so sánh → chia sẻ → sửa lỗi); thiếu bài thực hành tổng hợp/kiểm tra |
| Tiếng Việt | 7/10 | Đọc được, giọng thân thiện; có câu dịch lủng củng, trộn Anh-Việt, còn ghi chú dịch giả lọt vào nội dung |
| Ảnh & minh họa | 6/10 | Alt text tiếng Việt tốt, ảnh liên quan; nhưng toàn tiếng Anh, lỗi thời, 1 ảnh lệch nội dung, quá nặng, ASCII là minh họa duy nhất của khái niệm cốt lõi |
| Hands-on | 4.5/10 | Tự viết được skill 1 file đơn giản; không tự dựng được skill đa tệp có script; không có skill mẫu tải về |
| Quiz/kiểm tra | 1/10 | Không có. Chỉ có 2 câu "suy ngẫm" mỗi bài |
| Trải nghiệm người học | 5.5/10 | Mạch dễ theo, nhưng người học offline, không Git/Claude Code Pro sẽ khó; nhiều ví dụ phụ thuộc repo FastAPI không có sẵn; Windows/macOS lẫn lộn |

## 2. Chi tiết từng mặt (kèm dẫn chứng)

### 2.1 Kiến thức & độ chính xác (6.5/10)

Đúng, đã đối chiếu docs:
- Cấu trúc thư mục skill = thư mục + `SKILL.md`; vị trí `~/.claude/skills`, `.claude/skills`, plugin `skills/` (đúng).
- Progressive disclosure 3 tầng, "dưới 500 dòng", script chạy chỉ đưa output vào context (đúng, khớp Level 1/2/3 trong docs).
- Giới hạn khi tải lên Claude.ai/API: name ≤ 64 ký tự, chữ thường-số-gạch ngang; description ≤ 1.024 ký tự, không rỗng (03, đúng).
- `allowed-tools` chỉ cấp quyền sẵn, không giới hạn; quyền sẵn hết khi gửi tin nhắn sau lượt gọi skill (đúng theo docs). `model` chỉ áp dụng khi gọi bằng `/name`, auto-invoke giữ model phiên (đúng).
- Có thật trong docs: `disallowed-tools`, `/reload-skills`, `/reload-plugins`, thư mục managed `/etc/claude-code/.claude/skills/`, `claude plugin validate <thư mục skills>`, `skills` của subagent không preload cho built-in, subagent không thấy skill cha đã gọi, `/agents` bỏ wizard từ v2.1.198 (docs: "v2.1.197 and earlier opens wizard"). Chi tiết phiên bản trong khóa này khớp docs.
- Hợp nhất slash command vào skill, `disable-model-invocation: true` (01, đúng).

Sai / mâu thuẫn:
1. NGHIÊM TRỌNG, 02_creating_your_first_skill.md, mục "Cơ chế đối chiếu": "các plugin đã cài đặt (qua file cấu hình `project/.claude-plugin/plugin.json` hoặc thư mục `project/.claude-plugin/skills`)". Sai: skill của plugin nằm ở `skills/` ở gốc plugin, không nằm trong `.claude-plugin/` (docs: "Put every other plugin file at the plugin root, not inside .claude-plugin/. That includes skills/"). Chính bài 06 nói đúng ("không phải bên trong thư mục `.claude-plugin/`"), nên bài 02 tự mâu thuẫn bài 06. Plugin cũng được cài vào cache của user, không nằm ở `project/`.
2. NGHIÊM TRỌNG, thứ tự ưu tiên ba bài nói ba kiểu:
   - 02: "Enterprise → Personal → Project", plugin "nằm ngoài thứ tự ưu tiên này" vì có namespace (đúng với docs).
   - 05: Enterprise "ghi đè lên các skill cá nhân, skill cấp dự án và skill từ plugin nếu bị trùng tên" (sai với docs, plugin có namespace `plugin:skill` nên không đụng tên).
   - 06: "Enterprise > Personal > Project > Plugins" kèm ảnh 06_01 xếp Plugins cuối bảng (sai/mâu thuẫn bài 02).
   Người học sẽ không biết tin bài nào.
3. TRUNG BÌNH, 02 và 06: "Enterprise (cấu hình trong `managed-settings.json`)". `managed-settings.json` là file settings; skill enterprise là thư mục `.claude/skills/` trong thư mục managed settings (bài 05 nói đúng). Ảnh 05_02/06_01 lại để `managed-settings.json` ở `C:\Users\lewis\` (đường dẫn demo của giảng viên, không phải vị trí managed thật) mà không giải thích.
4. TRUNG BÌNH, 05: `skills: accessibility-audit, performance-check` (viết dạng chuỗi phân tách dấu phẩy). Docs chỉ ghi dạng danh sách YAML (`skills:\n  - api-conventions`); dạng chuỗi dấu phẩy không có trong docs (cần kiểm chứng, nên đổi sang danh sách YAML).
5. TRUNG BÌNH, 04: ví dụ `tools` của subagent có `SlashCommand` (tool đã bị gộp vào Skill), docs hiện không còn nhắc `SlashCommand`. Ngoài ra docs khuyên preload skill bằng trường `skills` thay vì liệt kê `Skill` trong `tools` (bài 05 khuyên giữ `Skill` trong `tools`; hai ý hơi lệch nhau, cần làm rõ).
6. TRUNG BÌNH, 05: "Các agent tích hợp sẵn (như Explore, Plan hay Verify)". Docs sub-agents hiện không liệt kê subagent "Verify" (có skill `/verify`), cần kiểm chứng; ý chính "built-in không preload skills" thì đúng.
7. TRUNG BÌNH, 05: `strictKnownMarketplaces` — bài nói ảnh chụp có mục `npm` "nhưng thực tế không khớp với nguồn nào" rồi thay bằng `url`. Không tra được danh sách source hợp lệ (cần kiểm chứng); nếu `npm` hợp lệ thì lời giải thích này sai. Dù sao câu chữ này là ghi chú dịch giả, không nên nằm trong bài.
8. NHỎ, 02: logic `/reload-skills` rối: ở đầu nói "tự nhận diện, không cần khởi động lại", rồi "nếu thư mục mới tạo thì chạy /reload-skills", rồi "nếu trước đó đã chạy /reload-skills thì nhớ chạy lại sau mỗi lần sửa". Lệnh có thật nhưng cách diễn đạt khiến người học không biết lúc nào cần. Docs: skill dir được watch; nếu không hiện thì chạy /reload-skills.
9. NHỎ, 02: ví dụ `git diff main...HEAD` rồi chuyển sang `master` — hay, nhưng mô tả "câu lệnh `git diff` chỉ đối chiếu phần mã nguồn đã được commit" đúng; ví dụ lại minh họa 477 dòng diff có `__pycache__/*.pyc` (repo demo đang commit file pyc) — chỉ là nhiễu.
10. NHỎ, 01: `cd .claude/skills` nên là `cd ~/.claude/skills` (đang nói thư mục cá nhân). Danh sách slash command có `/pr-comments`, `/privacy-settings`: cần kiểm chứng còn tồn tại.
11. NHỎ, 06: `claude plugin validate ~/.claude/skills` yêu cầu "v2.1.233 trở lên": docs xác nhận validate nhận thư mục skills, số phiên bản cần kiểm chứng.

Thiếu so với yêu cầu "Agent Skills tính tới cuối 2026" (đặt tên là "Agent Skills", không chỉ Claude Code):
- Gần như không có Claude.ai và API: chỉ 2 câu về ràng buộc khi tải lên (03). Không hướng dẫn tải zip lên Claude.ai (Pro/Max/Team/Enterprise, cần bật code execution), không có `container.skills`/`/v1/skills`/code execution tool, không nói pre-built skills (pptx/xlsx/docx/pdf), không nói skill KHÔNG đồng bộ giữa Claude.ai, API và Claude Code (docs nêu rõ). Đây là kiến thức quan trọng cho người dùng Việt không phải dev.
- Không có cảnh báo bảo mật "chỉ dùng skill từ nguồn tin cậy, đọc kỹ script trước khi dùng" (docs có hẳn mục Security considerations); bài 05 hướng dẫn cài plugin từ marketplace mà không nhắc rủi ro.
- Trường frontmatter quan trọng không dạy: `when_to_use`, `argument-hint`/`$ARGUMENTS`, `user-invocable`, `context: fork` + `agent`, `paths`, `hooks` trong skill. Đặc biệt "Skill vs Subagent" ở bài 04 bỏ sót `context: fork` (skill chạy trong subagent), nên phần so sánh bị cũ.
- Không nhắc giới hạn 1.536 ký tự của description+when_to_use trong danh sách skill ở Claude Code (docs).
- Không có cảnh báo cú pháp YAML (description chứa dấu hai chấm cần đặt trong ngoặc kép) dù đây là lỗi "không tải được" phổ biến.
- So sánh với MCP chỉ có 1 gạch đầu dòng ("hoàn toàn khác biệt"). Chưa giải thích ý chính: MCP cấp quyền truy cập/công cụ, skill dạy cách làm; thường dùng cùng nhau.
- Bài 04 tách "skill vs custom slash command" vào bài 01 nhưng bài 04 không nhắc lại `.claude/commands/` còn hoạt động.

### 2.2 Cấu trúc & mạch bài (7.5/10)

- 6 bài đủ và thứ tự hợp lý: 01 khái niệm + vị trí → 02 tạo skill + cơ chế match + ưu tiên → 03 frontmatter, description, allowed-tools, đa tệp → 04 so sánh → 05 chia sẻ → 06 sửa lỗi. Mỗi bài có mục tiêu đầu bài, "Điểm cốt lõi", câu hỏi suy ngẫm, "bài tiếp theo" (mạch tốt).
- Trùng lặp: ưu tiên Enterprise/Personal/Project xuất hiện ở 02, 05, 06 (và mâu thuẫn, xem trên). Ví dụ pr-description xuất hiện ở 02, 04, 06 hợp lý, nhưng ví dụ `git diff main...HEAD` lỗi lặp lại ở 02 và 06.
- Thiếu: bài tổng kết/capstone, kiểm tra cuối khóa, và trang tóm tắt ("cheat sheet" frontmatter + checklist viết description). Bài 06 chỉ có đoạn tổng kết 3 câu.
- Mục tiêu bài 01 ("Phân biệt skill, CLAUDE.md và slash commands") được đáp ứng; mục tiêu bài 05 "Cấu hình subagent tùy chỉnh dùng skill" được đáp ứng nhưng ví dụ chỉ có frontmatter, không có thân agent.
- Ví dụ mâu thuẫn gây nhầm: bài 03, `doc-helper` — mô tả "tệ" là "Helps with docs", mô tả "tốt" lại là "Extracts text and tables from PDF files, fills forms and merges documents...", trong khi thân skill vẫn là "Scan the documentation to see if it's up to date." Mô tả "tốt" không liên quan thân skill, nên chính ví dụ về cách viết description tốt lại viết description sai chủ đề. Tương tự bài 02: `backend-review` mô tả "Reviews backend code..." nhưng thân ghi "When testing the backend repository".

### 2.3 Tiếng Việt (7/10)

Điểm tốt: dịch mạch lạc, thuật ngữ giữ nguyên tiếng Anh hợp lý (skill, frontmatter, subagent), xưng hô "mình/bạn" thân thiện và nhất quán.

Vấn đề: trộn "tệp"/"file" (03 dùng "tệp", 01-02 dùng "file"), "nạp"/"tải"/"load", "ngữ cảnh"/"context window", "công cụ"/"tool"; tiêu đề Anh-Việt ("Progressive Disclosure (Nạp thông tin theo nhu cầu)"); câu dài nhiều mệnh đề; nhiều lời đệm.

Các câu tệ nhất:
1. 05: "Ảnh chụp màn hình ở trên có chứa một mục `npm` nhưng thực tế không khớp với nguồn nào, nên ví dụ dưới đây sẽ thay bằng một mục `url`." Mơ hồ, là ghi chú dịch giả. Đề xuất: "Ảnh minh họa dùng nguồn `npm`; để đơn giản, ví dụ bên dưới dùng nguồn `url`."
2. 03: "Với cách viết chung chung dưới đây, khi bạn hỏi `Is the docs right?`, Claude sẽ lúng túng và tự đi đọc tệp nguồn như `auth.py` để đối chiếu số dòng trong `CLAUDE.md` thay vì biết rõ phạm vi xử lý của skill." Quá dài và mơ hồ. Đề xuất: "Với mô tả quá chung chung này, khi bạn hỏi `Is the docs right?` (tài liệu có đúng không?), Claude không biết skill dành cho việc gì, nên tự mò đọc mã nguồn (như `auth.py`) thay vì dùng skill."
3. 02: "Hình ảnh bên dưới minh họa bước xin phép phê duyệt trước đây — vốn đã được phiên bản Claude Code v2.1.19 lược bỏ đối với các skill chỉ có hướng dẫn... Sau khi được xác nhận, phần nội dung ... mới thực sự được đọc vào ngữ cảnh". Logic xoay vòng (nói đã bỏ nhưng vẫn mô tả như hiện hành). Đề xuất: "Ảnh dưới là hộp thoại xin phép ở các phiên bản cũ. Từ v2.1.19, skill chỉ có hướng dẫn được nạp mà không cần hỏi; hộp thoại chỉ còn với skill có `allowed-tools` hoặc hook."
4. 06: "bật chế độ `claude --debug` để bắt bệnh lỗi tải skill" ("bắt bệnh" là cách nói đời thường, hơi sượng). Đề xuất: "để tìm nguyên nhân lỗi tải skill".
5. 04: "mình sẽ cùng bạn phân tích điểm khác biệt cốt lõi giữa từng lựa chọn cũng như cách chúng phối hợp nhịp nhàng với nhau trong một quy trình phát triển phần mềm tiêu chuẩn" (dài dòng). Đề xuất: "Bài này so sánh các tính năng và cách kết hợp chúng."
6. 06: "Công cụ verifier độc lập này là thư viện tham chiếu `skills-ref`..." câu cụt, và 06 "tùy vào hệ điều hành mà các bước cài đặt sẽ khác nhau" nhưng chỉ đưa macOS/Linux.
Khác: nhiều đoạn dài chép nguyên output tiếng Anh của Claude (02, ~30 dòng "Here's the PR description...") không dịch và không giải thích.

### 2.4 Ảnh & minh họa (6/10)

Đã xem đủ 12 ảnh:
- 01_01 VS Code mở SKILL.md pr-review: rõ, khớp bài. 01_02 terminal "Skill(pr-review) Successfully loaded skill": khớp, nhưng chỉ là dòng trạng thái.
- 02_01 VS Code pr-description: ảnh dừng ở dòng 22 `## ` đang gõ dở (con trỏ nhấp nháy), alt text nói "đang mở" nhưng nội dung chưa có Testing; 02_02 danh sách Available Skills: mô tả trong ảnh ("Write pull request descriptions and summarize changes") khác mô tả trong SKILL.md của bài ("Writes pull request descriptions. Use when creating a PR..."), nên người học đối chiếu sẽ thấy lệch. 02_03 slide backend-review kèm hộp thoại "Use backend-review Skill?": minh họa hành vi cũ.
- 03_01: breadcrumb ghi `code-onboarding` trong khi bài và ảnh 03_02 ghi `codebase-onboarding` (alt text của bài nói `codebase-onboarding`). Ảnh crop sát, thấy rõ `allowed-tools: Read, Grep, Glob, Bash`. 03_02: tốt, thấy rõ link tới references.
- 04_01: slide so sánh CLAUDE.md vs Skills, rõ nhưng chữ tiếng Anh, trùng với danh sách chữ bên dưới. 06_01 (slide thứ tự ưu tiên): xung đột với bài 02, xem mục 2.1.
- 05_01 Discover plugins: số lượt cài (68.6K...) sẽ lỗi thời, giao diện có thể đã đổi. 05_02 managed-settings.json: chứa `npm` mà bài nói sai nguồn, đường dẫn `C:\Users\lewis`. 05_03 `/agents` v2.1.31 Opus 4.5: wizard đã bị gỡ, bài tự ghi chú.
- Ảnh là screenshot video gốc tiếng Anh, không có chú thích tiếng Việt chồng lên; trộn Windows (lewis) và macOS; phiên bản Claude Code cũ (v2.1.31) trong khi chữ nhắc v2.1.198, v2.1.233.
- Khái niệm cốt lõi "progressive disclosure/3 tầng nạp" không có sơ đồ (chỉ ASCII ở bài 01 và 1 ảnh code ở 03_02). Thiếu sơ đồ: vòng đời skill (metadata → SKILL.md → tài nguyên), cây chọn "dùng skill/CLAUDE.md/hook/subagent/MCP", sơ đồ phân cấp ưu tiên bằng chữ tiếng Việt.
- Dung lượng: 12 PNG 1920x1080 chiếm 4.4 MB. Ảnh nội dung chủ yếu là chữ nên đổi sang WebP/PNG-8 hoặc thu về 1280 px sẽ giảm mạnh (chưa đo), rất đáng với người học offline.
- Điểm cộng: tất cả 12 ảnh có alt text tiếng Việt mô tả cụ thể.

### 2.5 Hands-on (4.5/10)

Có: bài 02 cho trọn vẹn một SKILL.md `pr-description` (mkdir, frontmatter, thân, phần Testing), cách kiểm thử ("What skills are available?", câu lệnh thử, lưu ý nhánh main/master). Người học có repo git + Claude Code sẽ tự làm được skill cơ bản.

Thiếu:
- Không có skill mẫu tải về, không thư mục `examples/`, không template. Repo khóa chỉ có lessons + assets.
- Skill đa tệp `codebase-onboarding` chỉ thấy frontmatter + sơ đồ thư mục + ảnh một đoạn SKILL.md; không có `architecture-guide.md`, `deep-dive-guide.md`, `check-setup.py`, `list-endpoints.py`. Người học không thể tự dựng lại.
- `pr-review` bị cắt bằng "..." ở bài 03; `commit-message` ở bài 01 chỉ có thân, thiếu frontmatter.
- Ví dụ phụ thuộc "dự án FastAPI" của giảng viên không kèm repo, nên người học không có chỗ thử.
- Không có bài tập có tiêu chí (vd: "viết skill X, test bằng 3 câu lệnh, so với đáp án"), không có capstone gói + chia sẻ 1 skill (zip tải Claude.ai/plugin/marketplace) từ đầu đến cuối. Bài 05 nói "đưa plugin lên marketplace" nhưng không có `marketplace.json`, không có `/plugin marketplace add`, `/plugin install name@marketplace`.
- Không có hướng dẫn dùng skill-creator (skill chính thức giúp tạo/benchmark skill).
Kết luận: sau khóa, người học viết được 1 skill đơn giản; chưa đủ chắc để viết một skill hoàn chỉnh (có references/scripts, đóng gói, kiểm tra, chia sẻ).

### 2.6 Quiz/kiểm tra (1/10)

Không có quiz (grep "quiz" chỉ trúng từ "kiểm tra" thông thường; HTML không có script/form). Chỉ có 2 câu "suy ngẫm" cuối mỗi bài, không có đáp án gợi ý. Không có bài kiểm tra cuối khóa. Với khóa tự học, cần ít nhất 5-8 câu trắc nghiệm mỗi bài (có đáp án + giải thích) in tĩnh hoặc <details>.

### 2.7 Trải nghiệm người học (5.5/10)

- Điểm tốt: mở bài có "Bạn sẽ học được gì", cuối bài có "bài tiếp theo", nội dung hay cập nhật (ghi chú đổi phiên bản), giọng thân thiện, HTML sạch có dark mode, nav bài trước/sau.
- Điểm yếu: nhãn "tương tác" sai; không có phản hồi (quiz); ví dụ phụ thuộc môi trường FastAPI/Git/Claude Code có sẵn; lệnh trộn Windows và macOS không chú thích (06: `C:\Users\lewis\...` cạnh `source .venv/bin/activate`; hooks `protect-files.ps1` ở 04); bài 06 hướng dẫn `skills-ref` mà không nói phải clone repo agentskills trước, cài đặt Cách 1/2 treo lơ lửng (`pip install -e .` ở thư mục nào?), cũng không có bước Windows dù nói "tùy hệ điều hành".
- Không có thuật ngữ/glossary, không có "Yêu cầu trước khi học" (cần Claude Code cài sẵn, gói Pro/Max hay API key, Git).
- Lệnh sai/nguy hiểm trong bài 06: `rm ~/.claude/plugins/cache` (thiếu `-r`, trên macOS/Linux sẽ báo lỗi "is a directory"; lệnh đúng chỉ xuất hiện trong chú thích); `chmod +x .\check-setup.py` "trên Windows PowerShell" (PowerShell không có chmod; Windows không cần quyền thực thi kiểu này, cần ghi `python script.py`).
- Chẩn đoán lệch: "Skill không kích hoạt: nguyên nhân gần như chắc chắn nằm ở phần mô tả" — tuyệt đối quá mức; còn các nguyên nhân khác (disable-model-invocation: true, trùng tên bị đè, thư mục chưa được nạp, quy tắc permission deny Skill(...), danh sách skill quá dài/ngân sách) chưa được nêu.

## 3. Vấn đề theo mức độ

### NGHIÊM TRỌNG
1. 02_creating_your_first_skill.md ("Cơ chế đối chiếu"): sai vị trí skill của plugin (`project/.claude-plugin/skills`). Sửa: "skill của plugin nằm ở thư mục `skills/` ở gốc plugin (cùng cấp `.claude-plugin/`), và plugin cài đặt được Claude Code quản lý, không nằm trong repo dự án".
2. 02 vs 05 vs 06 (+ ảnh 06_01): ba phát biểu thứ tự ưu tiên mâu thuẫn, nói plugin vừa "ngoài hệ thống ưu tiên" vừa "thấp nhất". Sửa: thống nhất theo docs "Enterprise > Personal > Project; plugin có namespace `plugin:skill` nên không xung đột"; thay ảnh 06_01 hoặc bỏ dòng "Plugins" khỏi thứ tự.
3. Không có quiz/kiểm tra và nhãn "Bài học tương tác" sai cho cả 6 bài. Sửa: thêm quiz tĩnh + đáp án, hoặc đổi nhãn thành "Bài đọc".
4. Hands-on thiếu skill mẫu: không có thư mục skill để tải/sao chép; skill đa tệp không tái dựng được. Sửa: thêm `examples/` (pr-description, commit-message, codebase-onboarding đầy đủ references/scripts) + 1 bài tập cuối khóa.
5. Lệnh sai trong 06: `rm ~/.claude/plugins/cache` thiếu `-r`; `chmod +x` "trên PowerShell". Sửa như mục 2.7.

### TRUNG BÌNH
6. 03: ví dụ description `doc-helper` (tốt) không khớp thân skill; 02: `backend-review` mô tả "Reviews" vs thân "When testing". Sửa: viết lại ví dụ cho thống nhất, hoặc ghi rõ đây là lỗi cố ý.
7. 02/06: "Enterprise cấu hình trong managed-settings.json" gây hiểu nhầm; ảnh 05_02 để file ở `C:\Users\lewis`. Sửa: nêu rõ vị trí thư mục managed theo hệ điều hành (docs managed-settings) và skill nằm ở `<managed dir>/.claude/skills/`.
8. 05: `skills: a, b` nên là danh sách YAML; ví dụ plugin `/fastapi-plugin:run-unit-tests` lệch tên skill `fastapi-unit-tester`; "Verify" built-in cần kiểm chứng; đoạn `npm` ghi chú dịch giả.
9. 04: `SlashCommand` trong `tools` cũ; bỏ sót `context: fork`; mục MCP quá mỏng; chỉ có ví dụ hook `.ps1` Windows, không có JSON hook mẫu.
10. Thiếu Claude.ai và API (tải zip, `/v1/skills`, container.skills, pre-built skills, không đồng bộ giữa các nền tảng) trong khi khóa tên "Agent Skills".
11. Thiếu cảnh báo bảo mật khi cài skill/plugin từ nguồn ngoài.
12. Ảnh lệch/lỗi thời: 02_01 chưa hoàn chỉnh, 02_02 mô tả khác bài, 03_01 `code-onboarding` vs `codebase-onboarding`, 05_03 /agents đã gỡ, 05_01 số lượt cài, ảnh phiên bản v2.1.31.
13. 06: hướng dẫn `skills-ref` thiếu bước clone/thư mục, thiếu Windows; ví dụ đường dẫn `C:\Users\lewis\...` (lộ tên máy giảng viên).
14. Trùng lặp/lệch thông tin về thời lượng (README 30 phút vs ~43+ phút).
15. Chẩn đoán "skill không kích hoạt" quá tuyệt đối; thiếu các nguyên nhân khác và lỗi cú pháp YAML.

### NHỎ
16. 01: `cd .claude/skills` thiếu `~/`; `/pr-comments`, `/privacy-settings` cần kiểm chứng còn tồn tại.
17. 02: đoạn `/reload-skills` diễn đạt rối; dump output tiếng Anh dài không giải thích.
18. Thẻ `<sjwc-lesson-content-item>` sót trong HTML; nhãn "Phần: Tổng quan khóa học" lặp ở mọi bài.
19. Thuật ngữ không nhất quán (tệp/file, nạp/tải, công cụ/tool); tiêu đề song ngữ lẫn lộn.
20. Phiên bản Claude Code (v2.1.19, v2.1.198, v2.1.233) rải rác trong bài sẽ nhanh lỗi thời; nên gom vào hộp "Ghi chú phiên bản (cập nhật 12/2026)".
21. Dung lượng ảnh 4.4 MB cho 6 bài.

## 4. Kết luận

Chưa nên phát hành ngay. Khóa có nền tốt (phần lõi về cấu trúc skill, progressive disclosure, `allowed-tools`, cập nhật phiên bản đều đúng), nhưng còn lỗi kiến thức tự mâu thuẫn (plugin path, thứ tự ưu tiên), lệnh sai, và thiếu hai yếu tố của khóa tự học: hands-on có tài nguyên mẫu và quiz. Sau khi xử lý 3 việc dưới đây thì có thể phát hành (khoảng "ok có điều kiện").

3 việc nên làm đầu tiên:
1. Sửa các lỗi/mâu thuẫn kiến thức: bài 02 (plugin path), thống nhất thứ tự ưu tiên ở 02/05/06 + ảnh 06_01, sửa `rm`/`chmod`/`skills:` YAML/`SlashCommand`, ví dụ `doc-helper`, xóa ghi chú dịch giả; gom ghi chú phiên bản.
2. Thêm hands-on: thư mục `examples/` skill mẫu đầy đủ (pr-description, commit-message, codebase-onboarding với references/ + scripts/), bài tập cuối khóa "viết, kiểm thử, đóng gói, chia sẻ 1 skill" có tiêu chí, kèm mini-hướng dẫn tải zip lên Claude.ai/API + cảnh báo bảo mật.
3. Thêm quiz/đáp án mỗi bài + 1 bài kiểm tra cuối khóa; đổi nhãn "Bài học tương tác"; nén ảnh (WebP/giảm kích thước) và thay/chú thích ảnh lỗi thời (02_01, 02_02, 03_01, 05_03, 06_01).

Lưu ý phương pháp: số liệu "đúng theo docs" dựa vào trang tài liệu chính thức tra hôm nay; các mục ghi "cần kiểm chứng" (nguồn `npm` của strictKnownMarketplaces, subagent "Verify", `/pr-comments`, số phiên bản v2.1.233) chưa xác nhận được.
