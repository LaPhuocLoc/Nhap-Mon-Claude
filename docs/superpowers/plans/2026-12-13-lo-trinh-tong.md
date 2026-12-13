# Lộ trình tổng: làm lại bộ khóa (hướng C)

> Spec: `docs/2026-12-13-lam-lai-khoa-hoc-design.md`. Mỗi giai đoạn có kế hoạch chi tiết riêng, viết khi bắt đầu giai đoạn đó. Kinh nghiệm của giai đoạn trước được ghi trong `docs/pilot-retro.md` và đưa vào kế hoạch giai đoạn sau.

| GĐ | Nội dung | Đầu ra kiểm được | Kế hoạch chi tiết |
|---|---|---|---|
| 1 | **Nền chung + khóa 1 (pilot mốc 1)**: design tokens, build md→html, component, quiz, lint, công cụ viết bài (agy), widget khóa 1, nội dung khóa 1 | `pnpm build && pnpm lint` sạch; khóa 1 mở được qua `file://`, widget chạy, quiz có từ 15 câu | `2026-12-13-gd1-nen-va-khoa-1.md` |
| 2 | **Web app `pocket-ledger` + khóa 4 (pilot mốc 2)**: scaffold Next.js, trang cài đặt, khối terminal, tab macOS/Windows, `capture`, test-là-đề-bài, tag `k4-*`, workflow CI | app chạy từ zip trên máy sạch; `pnpm check k4-*` đúng; CI macOS xanh ở local, Windows chờ push | viết khi bắt đầu |
| 3 | **Khóa 2 + khóa 3** (thuần nội dung). Khóa 2 viết brief cho app | build/lint sạch, quiz | viết khi bắt đầu |
| 4 | **Khóa 5** (Claude Code thực chiến): hook, permission, headless, CI cho app | tag `k5-*`, check xanh | viết khi bắt đầu |
| 5 | **Khóa 6** (MCP server TypeScript cho dữ liệu app) | tag `k6-*`, Inspector chạy được | viết khi bắt đầu |
| 6 | **Khóa 7** (Agent Skills, plugin cho app) | tag `k7-*`, `claude plugin validate` đạt | viết khi bắt đầu |
| 7 | **Khóa 8** (Claude API: chatbot, replay provider, MCP client, Agent SDK) | tag `k8-*`, replay chạy không cần key | viết khi bắt đầu |
| 8 | **Khóa 9** (doanh nghiệp, gộp 10+11) | build/lint sạch | viết khi bắt đầu |
| 9 | **Hoàn thiện**: trang chủ mới, gỡ 11 thư mục cũ, README, review toàn nhánh | toàn site sạch, link 0 lỗi | viết khi bắt đầu |

Thứ tự trên bám thứ tự học. GĐ 3 có thể làm song song với GĐ 2 vì không đụng repo lab.
