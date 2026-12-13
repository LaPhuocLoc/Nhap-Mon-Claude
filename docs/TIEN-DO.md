# Tiến độ dự án (tạm dừng ngày 13/12/2026)

Nhánh: `main` (bản mới đã gộp vào main ngày 13/12/2026). Thiết kế: [2026-12-13-lam-lai-khoa-hoc-design.md](2026-12-13-lam-lai-khoa-hoc-design.md). Lộ trình: [superpowers/plans/2026-12-13-lo-trinh-tong.md](superpowers/plans/2026-12-13-lo-trinh-tong.md).

## Quyết định của tác giả (đã chốt)

- Đi theo hướng C: làm lại có chọn lọc. Lộ trình gồm 9 khóa, khóa sau dựa trên khóa trước. Khóa API xếp thứ 8 và có lối học dạng đọc hiểu (replay) cho người không có API key.
- Khóa học **miễn phí hoàn toàn**. Phần phóng tác từ khung 4D chia sẻ theo CC BY-NC-SA 4.0.
- Người học từ khóa 4 trở đi cần gói Pro trở lên. Không mặc định người học có API key.
- Thuật ngữ giữ tiếng Anh làm chính, lần đầu xuất hiện kèm tiếng Việt. Ví dụ khung 4D: Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm).
- Văn xuôi do agy (Gemini) viết với prompt nhẹ. Claude soạn khung, dữ kiện, code, phần tương tác, sau đó kiểm chứng và biên tập.
- Bỏ hết ảnh gốc, minh họa vẽ lại bằng code. Lệnh viết cho macOS, kèm hướng dẫn Windows. Ví dụ chỉ dùng thứ có thật, thứ người học tự làm, hoặc nhãn tiếng Anh tối thiểu.
- Web app thực hành là `pocket-ledger`: Next.js, Tailwind, shadcn/ui, SQLite; quản lý chi tiêu bằng VND.

## Đã xong

| Hạng mục | Trạng thái |
|---|---|
| Nền chung (build, giao diện, quiz, lint, widget, quy trình viết bài với agy) | Xong. Đã qua review toàn nhánh và đợt sửa. Có 427 test. |
| **Khóa 1** Bản chất và giới hạn của AI | Xong: 9 bài, quiz 15 câu, 5 widget, đã kiểm chứng và biên tập. |
| **Khóa 2** Tư duy làm chủ AI khi xây sản phẩm | Xong: 8 bài, quiz 15 câu, đã kiểm chứng (kể cả phần luật Việt Nam) và biên tập. |
| **Khóa 3** Hệ sinh thái Claude và chọn model | Xong: 10 bài, quiz 15 câu, đã kiểm chứng và biên tập. |
| Thành phần tab macOS/Windows, khối terminal, `pnpm capture` (che thông tin cá nhân) | Xong, đã review. |
| Trang **Hướng dẫn cài đặt** (`site/guides/cai-dat.md`) | Xong, đã review. Các bước cài trên Windows chưa kiểm thử. |
| Web app **pocket-ledger** trạng thái `k4-start` | Xong, đã review. 137 test. |
| Bài tập khóa 4 trong lab (tag `k4-b02` … `k4-b10`, `k5-start`) và `pnpm lab:pack` / `lab:verify` | Xong (16/16 tag kiểm đạt). **Chưa review.** |

## Đang dở (làm tiếp từ đây)

1. **Review Task 4** (bài tập lab và lab:pack). Báo cáo: [tam-dung/so-theo-doi/gd2-task-4-report.md](tam-dung/so-theo-doi/gd2-task-4-report.md). Những điểm agent đã nêu:
   - Zip dùng `k4-b02-start` làm điểm xuất phát (không phải `k4-start`), vì `k4-start` thiếu check của bài 02.
   - Cần ghim phiên bản `@modelcontextprotocol/server-filesystem@2.4.3`. Gói này yêu cầu **Node ≥ 24**, trong khi lab đang ghi Node 22+. Phải chọn: nâng yêu cầu Node cho cả khóa, hoặc xử lý riêng bài 09.
   - CLAUDE.md mẫu ở bài 05 gợi ý trước 2 lỗi cài sẵn của bài 06. Cân nhắc bỏ 2 dòng đó.
   - Check tĩnh của `k4-b03-start` báo đạt sai, vì comment TODO khớp regex.
2. **Khóa 4 – nội dung:** khung 10 bài đã soạn xong tại `site/courses/04-claude-code-nhap-mon/_work/`. File `_course.md` cần đổi tên thành `course.md` khi phát hành. Còn lại:
   - chụp terminal theo `_work/captures-todo.md` bằng `pnpm capture`, trên một bản clone từ bundle;
   - kiểm chứng độc lập;
   - quiz 15 câu;
   - agy viết văn;
   - biên tập.

   Lưu ý từ người soạn:
   - Link tới trang hướng dẫn từ bài học là `../../../guides/cai-dat.md`.
   - Link tải zip (`downloads/`) có thể cần mở rộng link resolver.
3. **GĐ2 Task 5:** workflow CI (macOS + Windows, Node 22 và 24). Chạy được sau khi push.
4. **GĐ2 Task 7:** build, kiểm trên trình duyệt, rút kinh nghiệm mốc 2.
5. **Các giai đoạn sau** theo lộ trình:
   - khóa 5 (Claude Code thực chiến);
   - khóa 6 (MCP);
   - khóa 7 (Agent Skills);
   - khóa 8 (Claude API + replay);
   - khóa 9 (doanh nghiệp);
   - hoàn thiện (trang chủ, README).

## Cách làm tiếp

```bash
pnpm install
git clone labs/pocket-ledger.bundle labs/pocket-ledger   # lấy lại web app (thư mục này bị .gitignore)
pnpm test && pnpm lint && pnpm build
```

- Quy trình viết một khóa:
  1. Soạn khung theo `docs/tam-dung/brief/BRIEF-soan-noi-dung.md`.
  2. Kiểm chứng độc lập.
  3. Áp kết quả kiểm chứng vào khung.
  4. `pnpm write draft <khóa> --all`.
  5. `pnpm write merge <khóa> --all`.
  6. Biên tập theo `docs/tam-dung/brief/EDIT-BRIEF-bien-tap.md`.
  7. `pnpm lint`, rồi `pnpm build`.
- Sổ theo dõi từng giai đoạn, ghi đủ quyết định và lỗi nhỏ để lại: [tam-dung/so-theo-doi/](tam-dung/so-theo-doi/). Quyết định của GĐ1 xem ở [quyet-dinh-gd1.md](quyet-dinh-gd1.md).
- Rút kinh nghiệm: [pilot-retro.md](pilot-retro.md).

## Lưu ý

- Phần cài đặt trên Windows và Node 24/26 chưa kiểm thử. Cần chạy CI.

- Repo chuyển sang public ngày 13/12/2026. Bản dịch cũ (11 khóa) đã gỡ khỏi repo và toàn bộ lịch sử git, vì chứa slide nội bộ ghi CONFIDENTIAL và bản dịch nguyên văn chưa ghi nguồn. Bản sao lưu đầy đủ chỉ nằm trên máy tác giả. Thư mục `docs/review/` vẫn giữ các báo cáo review bản cũ, dùng làm tham khảo mục tiêu kiến thức.
