# Dữ kiện: 06-review-code (tra ngày 2026-12-13)

[F1] Lệnh `/diff`: "Review the changes in your working tree, including the edits Claude has made so far." Nguồn: https://code.claude.com/docs/en/commands (tra 2026-12-13).
[F2] `/code-review` là một skill đi kèm (bundled): review diff hiện tại, hoặc PR/nhánh/đường dẫn truyền vào, để tìm lỗi về tính đúng đắn. Cú pháp: `/code-review [low|medium|high|xhigh|max|ultra] [--fix] [--comment] [--max-findings n|all|default] [pr#|branch|path]`. `--fix` để Claude áp dụng các phát hiện; `--comment` đăng lên PR GitHub/GitLab; `ultra` chạy review đám mây. `/review` là alias. Không cho mức thì dùng lại mức `low`..`max` gõ gần nhất. Nguồn: https://code.claude.com/docs/en/commands (2026-12-13).
[F3] `/code-review` review diff "trong một subagent mới chưa thấy cuộc trò chuyện của bạn" (reviews the diff in a fresh subagent that hasn't seen your conversation). Nguồn: https://code.claude.com/docs/en/best-practices mục "Give Claude a check to run" (2026-12-13).
[F4] Nên cho Claude thứ để tự kiểm tra: một file test, một script so output với fixture, v.v. "All tests pass" đơn thuần cho biết rất ít; hãy đòi bằng chứng (lệnh đã chạy và output). Nguồn: best-practices (như F3).
[F5] Prompt cụ thể tốt hơn prompt chung: ví dụ trên trang best-practices đối chiếu "fix the login bug" với một prompt nêu triệu chứng, chỉ chỗ cần xem, yêu cầu "write a failing test that reproduces it, then fix it". Nguồn: best-practices (2026-12-13).
[F6] Khi nhờ reviewer, nên thêm "skip style": reviewer được bảo đi tìm vấn đề thì luôn tìm ra "cái gì đó"; sửa hết sẽ sinh thêm lớp trừu tượng và test cho trường hợp không thể xảy ra. Nguồn: best-practices (2026-12-13) (diễn giải).
[F7] `/rewind` (alias `/checkpoint`, `/undo`): quay lại hội thoại và/hoặc code về một điểm trước đó. Nguồn: https://code.claude.com/docs/en/commands (2026-12-13).
[F8] Máy soạn: Claude Code 2.1.339 (`claude --version`, 2026-12-13).
[F9] Theo cố định của khóa: tiền là số nguyên đồng; `percentChange`/`percentOf` trong `src/lib/stats.ts` làm tròn tới số nguyên bằng `Math.round`. Nguồn: lab `labs/pocket-ledger/AGENTS.md`, `src/lib/stats.ts` (đọc 2026-12-13).
[F10] Stage `k4-b06-start` chứa 2 lỗi cài sẵn: (1) lỗi làm tròn/trung bình tiền VND, (2) lỗi lệch một ngày (off-by-one) ở bộ lọc cuối tháng. Nguồn: yêu cầu của người giao việc (brief). Chưa có trong lab ở thời điểm soạn (lab mới có `k4-start`).

## Phụ thuộc lab (LAB-DEP), cần người làm lab xác nhận trước khi người viết văn dùng
- LAB-DEP-1: tag `k4-b06-start` và `k4-b06-solution` có tồn tại; cách chuyển stage cho người học (bài dùng `git checkout k4-b06-start`; nếu lab hướng dẫn cách khác thì sửa block `lab-setup`).
- LAB-DEP-2: "thay đổi gần đây" ở stage start là commit gần nhất hay thay đổi chưa commit? Prompt mẫu viết trung tính ("thay đổi gần đây nhất: xem git log và git diff"). Nếu lab chốt một dạng thì thu hẹp prompt.
- LAB-DEP-3: tên file chứa 2 lỗi. Bài KHÔNG nêu đường dẫn, chỉ nêu loại lỗi ở mục gợi ý.
- LAB-DEP-4: `pnpm check k4-b06` thất bại ở start, đạt ở solution (cần cho capture).

[F11] `claude --help` (2.1.339, 2026-12-13): `--dangerously-skip-permissions` "Bypass all permission checks. Recommended only for sandboxes with no internet access."
