# Dữ kiện: 08-skills-nhap-mon (tra ngày 2026-12-13)
Nguồn chính: https://code.claude.com/docs/en/skills (tra 2026-12-13); https://code.claude.com/docs/en/commands.

[F1] Skill là một thư mục chứa file `SKILL.md`: frontmatter YAML giữa hai dòng `---` (phải bắt đầu ở dòng đầu tiên của file), theo sau là chỉ dẫn Markdown. Nguồn: skills, "Skill file format".
[F2] Vị trí: Personal `~/.claude/skills/<tên>/SKILL.md` (mọi dự án trên máy); Project `.claude/skills/<tên>/SKILL.md` (cho repo, commit để chia sẻ); Nested `<thư mục con>/.claude/skills/...`; Plugin; Enterprise (managed). Nguồn: skills.
[F3] Mọi trường frontmatter đều tùy chọn; docs khuyến nghị `description`. `name` mặc định bằng tên thư mục, là tên lệnh trong menu `/`. `description`: "What the skill does and when to use it. Claude uses this to decide when to load the skill." Nguồn: skills.
[F4] Trường khác dùng ở bài: `disable-model-invocation: true` (Claude không tự nạp, chỉ bạn gọi), `user-invocable: false` (ẩn khỏi menu `/`, chỉ Claude gọi), `allowed-tools` (tool Claude dùng được không cần hỏi quyền khi skill đang chạy; chuỗi cách nhau dấu cách hoặc phẩy, hoặc YAML list; ví dụ docs `allowed-tools: Bash(git add *) Bash(git commit *) Bash(git status *)`), `argument-hint`. Trường lạ bị bỏ qua không báo lỗi. Nguồn: skills.
[F5] Gọi skill: gõ `/ten-skill`, hoặc Claude tự nạp khi yêu cầu khớp `description`. `description` + `when_to_use` bị cắt ở 1.536 ký tự trong danh sách skill, nên đặt ý chính lên đầu. Nguồn: skills.
[F6] Tham số: `$ARGUMENTS` là placeholder cho phần bạn gõ sau tên skill (`/fix-issue 123` -> "123"). Nếu skill không có placeholder, Claude Code nối thêm `ARGUMENTS: <input>` vào cuối nội dung skill. Nguồn: skills.
[F7] Thư mục skill có thể chứa file phụ (`reference.md`, `scripts/`); `SKILL.md` nên dưới 500 dòng. Biến `${CLAUDE_SKILL_DIR}` là thư mục chứa SKILL.md. Nguồn: skills.
[F8] Claude Code theo dõi thư mục skills: thêm, sửa, xóa skill trong `~/.claude/skills/`, `.claude/skills/` được nhận trong phiên hiện tại; nếu skill mới không hiện, chạy `/reload-skills`. Nguồn: skills (2026-12-13).
[F9] `/skills`: liệt kê skill khả dụng, gõ để lọc theo tên/mô tả/nguồn. Nguồn: commands (2026-12-13).
[F10] Custom command đã gộp vào skill: file `.claude/commands/*.md` cũ vẫn chạy; định dạng skill được ưu tiên cho việc mới vì hỗ trợ file đi kèm; chuyển bằng cách đưa `.claude/commands/deploy.md` thành `.claude/skills/deploy/SKILL.md`, vẫn gõ `/deploy`. Nguồn: skills.
[F11] Cú pháp `` !`lệnh` `` chạy lệnh shell trước khi gửi nội dung skill cho Claude; mặc định dùng bash (hoặc PowerShell trên Windows nếu không có Git Bash); trên Windows không có Git Bash, skill `shell: bash` báo lỗi "requires bash ... Git Bash was not found". Có thể tắt bằng `"disableSkillShellExecution": true` trong settings. Bài KHÔNG dùng cú pháp này vì lý do tương thích Windows; thay bằng chỉ dẫn "chạy lệnh ... bằng tool Bash". Nguồn: skills.
[F12] CHẠY THẬT. Thư mục tạm có `.claude/skills/bao-cao-thang/SKILL.md` (frontmatter chỉ có `description` tiếng Việt; thân: "Trả lời đúng một dòng: BAO-CAO-OK, kèm đối số nhận được: $ARGUMENTS"). Lệnh: `claude -p --model claude-haiku-5-5 "/bao-cao-thang 2026-11" </dev/null`, macOS, Claude Code 2.1.339, 2026-12-13. Output nguyên văn: `BAO-CAO-OK, đối số nhận được: 2026-11`. Kết luận dùng được: skill dự án đúng định dạng gọi được bằng `/tên`, `$ARGUMENTS` được thay. Một lần chạy.
[F13] Quan hệ với claude.ai: khóa 3 có bài về Skill và code execution trên claude.ai; bài này chỉ nói Skill của Claude Code, nơi lưu và cách gọi khác. Không khẳng định hai bên dùng chung định dạng (chưa kiểm).
[F14] Bài tập: skill `bao-cao-thang` chạy script báo cáo tháng của lab. Tên lệnh báo cáo là LAB-DEP.

## Phụ thuộc lab (LAB-DEP)
- LAB-DEP-1: tên và cú pháp script báo cáo tháng (trong bài tạm viết `pnpm report <YYYY-MM>`). Cần thay đúng ở: block `code-skill-example`, `prompt-create-skill`, `lab-spec`, `prompt-run-skill`.
- LAB-DEP-2: các tháng có dữ liệu mẫu để người học thử (dữ liệu mẫu ~3 tháng tới ngày chạy seed); bài dùng `<YYYY-MM>`; nếu lab muốn một tháng cố định thì thay.
- LAB-DEP-3: `pnpm check k4-b08` kiểm gì. Bài giả định: có `.claude/skills/bao-cao-thang/SKILL.md`, có `description` nhắc báo cáo tháng, nội dung nhắc tới script. Chỉnh block `lab-spec` nếu khác.
