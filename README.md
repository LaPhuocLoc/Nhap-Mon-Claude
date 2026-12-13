# Làm chủ Claude thực chiến

Bộ khóa tự học tiếng Việt về Claude, miễn phí. Nội dung tham khảo từ Anthropic Academy, viết lại bằng tiếng Việt. Đây không phải tài liệu chính thức của Anthropic.

> **Trạng thái: TẠM DỪNG (13/12/2026).** Bản mới đang soạn dở. Xem tiến độ và cách làm tiếp ở [docs/TIEN-DO.md](docs/TIEN-DO.md).

## Mở nhanh

- **Bản đang soạn:** nhấp đúp [MO-KHOA-HOC-DANG-SOAN.html](MO-KHOA-HOC-DANG-SOAN.html), hoặc mở `khoa-hoc/index.html`. Chạy offline được, không cần server.
- **Bản cũ** (bản dịch ban đầu, 11 khóa): mở `ban-cu/index.html`.

## Cấu trúc thư mục

| Thư mục | Nội dung |
|---|---|
| `khoa-hoc/` | Site đã build của **bản mới**: HTML tĩnh, người học mở trực tiếp. Không sửa tay; build lại bằng `pnpm build`. |
| `site/` | **Nguồn** của bản mới: `courses/<khóa>/lessons/*.md`, `_work/` (khung bài, dữ kiện, block), `quiz.yaml`, `diagrams/`; `guides/` (trang hướng dẫn); `design/` (giao diện); `widgets/` (phần tương tác); `shared/` (quy ước, thuật ngữ, model). |
| `tools/` | Công cụ build, lint, viết bài với agy (`pnpm write`), capture terminal, đóng gói lab. |
| `labs/` | `pocket-ledger.bundle`: toàn bộ lịch sử git của web app thực hành (khóa 4–8), kèm tag từng bài. Làm việc với app: `git clone labs/pocket-ledger.bundle labs/pocket-ledger`. |
| `docs/` | Thiết kế, kế hoạch, review, quyết định, tiến độ (`TIEN-DO.md`), tài liệu soạn thảo lưu lại khi tạm dừng (`tam-dung/`). |
| `ban-cu/` | **Bản cũ**: bản dịch ban đầu gồm 11 khóa, giữ nguyên để tham khảo. |

## Lệnh thường dùng (cần Node 22+ và pnpm)

```bash
pnpm install
pnpm build      # dựng lại khoa-hoc/
pnpm test       # chạy test
pnpm lint       # kiểm tra nội dung
pnpm typecheck
```
