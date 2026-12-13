# Rút kinh nghiệm pilot

## Mốc 1: nền chung + khóa 1 (13/12/2026)

### Kết quả
- Hạ tầng gồm:
  - build md→html chạy qua `file://`;
  - design tokens "mực tím" và font có subset tiếng Việt;
  - component callout/figure/widget/quickcheck;
  - quiz offline có giải thích;
  - lint (banned, model-id, glossary, links, ascii-slug, widget-fallback, svg-ids, quiz);
  - công cụ viết bài với agy (`pnpm write draft|merge`);
  - 5 widget: predict-reveal, markov, embedding-map, memory-span, steer-scenarios.
- Khóa 1 gồm 9 bài, quiz 15 câu tình huống, 8 sơ đồ SVG tiếng Việt và 7 widget. Không còn ảnh gốc nào. 201 test đều qua, lint sạch.
- Đã kiểm trên trình duyệt ở 1280px và 375px:
  - không có cuộn ngang;
  - mọi widget đều mount;
  - quiz chấm đúng;
  - console không có lỗi.
- Đã kiểm bản không JS: mọi widget có fallback, mọi câu hỏi có đáp án trong `<details>`.

### Quy trình nội dung (đo được)
- Claude soạn outline, facts và blocks: 3 agent chạy song song, mỗi agent 8–25 phút cho 3 bài. Mọi ví dụ "Claude trả lời thế nào" đều là output chạy thật bằng `claude -p`, có ghi lệnh, model và ngày.
- Kiểm chứng độc lập: 143 dữ kiện, gồm 113 đúng, 0 sai, 24 cần sửa cách nói, 6 không rõ. Lỗi phổ biến nhất là khái quát từ một lần chạy thành quy luật.
- agy viết văn: 9 bài trong 3 phút 38 giây (chạy 3 bài cùng lúc). Merge chạy một lần là qua.
- Biên tập kỹ thuật sau agy: khoảng 80 chỗ sửa nhỏ trên 9 bài. Văn của agy được giữ nguyên giọng.

### Lỗi agy hay mắc (dùng để chỉnh prompt cho các khóa sau)
1. Nói quá so với facts: "rõ rệt", "hơn hẳn", "rất dễ", "chắc chắn"; đổi "up to" thành "khoảng"; khái quát từ một lần chạy.
2. Diễn đạt lại nội dung block ngay trước hoặc sau block, có chỗ lặp 2–3 lần.
3. Hứa nội dung không có ở mục sau ("thấy tận mắt", "giải thích cặn kẽ").
4. Xưng hô lẫn "chúng mình / tụi mình / mình". Dùng "lời nhắc" thay cho "prompt".

→ Prompt agy cho GĐ2 sẽ thêm 3 câu ngắn:
- "Không nói mạnh hơn dữ kiện; kết quả một lần chạy chỉ là một lần chạy."
- "Block đã tự giải thích thì không nhắc lại nội dung của nó."
- "Chỉ xưng 'mình' và gọi người học là 'bạn'."

Vẫn giữ prompt nhẹ theo ý tác giả.

### Lỗi quy trình đã gặp và cách chặn
- Id block có dấu gạch dưới làm merge thất bại → BRIEF ghi rõ id chỉ dùng `[a-z0-9-]`.
- Glossary cấm cả từ tiếng Việt bình thường ("công cụ", "kỹ năng"), sinh 47 báo lỗi sai → glossary chỉ giữ những từ dịch sai thật.
- JSON widget nằm ngay sau dòng fallback, không cách dòng, nên widget nhận cấu hình rỗng → đã sửa `splitWidget` và có test chạy trên các block thật.
- Lỗi bố cục ở màn rộng (nội dung bị dồn vào cột hẹp) chỉ lộ ra khi mở trình duyệt → GĐ2 phải chụp kiểm ngay sau task build/layout, không đợi tới cuối.
- Dấu "`..`" dư trong phần đáp án không JS (lựa chọn đã có dấu chấm cuối câu) → sửa trong đợt review cuối.

### Việc cho GĐ2
- Viết `shared/setup.md` (Claude Code, git, Node LTS, pnpm cho macOS và Windows) cùng component tab hệ điều hành và khối terminal (`tools/capture`).
- Web app `pocket-ledger`: Next.js + Tailwind + shadcn/ui, thiết kế bằng ui-ux-pro-max. Driver SQLite phải cài được trên Windows mà không cần build tools. Đã kiểm `node:sqlite` trên Node 22: chạy được nhưng in cảnh báo "experimental", nên cần CI Windows xác nhận lựa chọn cuối.
- CI Windows chỉ chạy được sau khi tác giả cho phép push nhánh lên GitHub.
