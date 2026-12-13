# Brief chung: biên tập kỹ thuật bài viết của agy (mọi khóa)

Văn xuôi của các bài do agy (Gemini) viết, dựa trên khung và bảng dữ kiện do Claude soạn. Việc của bạn là **kiểm chứng và sửa tối thiểu**, không phải viết lại.

## Với mỗi bài được giao
Bài nằm ở `site/courses/<course>/lessons/<slug>.md`. Nguồn đối chiếu nằm ở `site/courses/<course>/_work/<slug>/`: `outline.md`, `facts.md`, `blocks.md`, `factcheck.md`.

1. Đọc trọn bài. Đối chiếu **mọi câu có nội dung kỹ thuật, con số, tên riêng, mốc thời gian hay khẳng định về Claude** với `facts.md` và `factcheck.md`.
   - Câu nào thêm dữ kiện không có trong facts, nói quá lên (khái quát từ một lần chạy thành quy luật), hoặc sai: sửa bằng thay đổi nhỏ nhất, hoặc xóa câu đó.
   - Không đổi giọng văn, không viết lại đoạn đúng, không "làm cho hay hơn".
2. **Không sửa nội dung bên trong block.** Block là các khối `:::` (callout, figure, widget, quickcheck), các code block và các bảng đến từ `blocks.md`. Chúng phải giữ nguyên từng byte.
3. Khung bài phải khớp outline: đủ các mục `##`, đúng thứ tự. Không được có `# H1` riêng, frontmatter còn nguyên, không còn `[F…]`, không còn `<!-- -->`.
4. Thuật ngữ:
   - dùng "file" (không dùng "tệp"/"tập tin");
   - dùng "prompt" (không dùng "lời nhắc");
   - "ảo giác (hallucination)" ở lần đầu xuất hiện;
   - "công cụ" chấp nhận được khi nói chung chung; khi nói về tool mà Claude gọi thì ưu tiên "tool";
   - "context window" ở lần đầu có giải thích ngắn.
   - Xưng "mình – bạn" nhất quán.
5. Tiếng Việt:
   - sửa lỗi chính tả;
   - sửa câu lủng củng, ra giọng dịch rõ rệt;
   - sửa từ dùng sai nghĩa.

   Chỉ sửa ở mức câu. Văn của agy được tác giả chọn vì tự nhiên, nên hãy tôn trọng.
6. Không bịa công ty, nhân vật hay số liệu. Ví dụ chỉ được là thứ có thật và có nguồn, thứ người học tự làm, hoặc nhãn tối thiểu.

## Sau khi sửa
- Chạy `pnpm lint` ở thư mục gốc repo. Các bài của bạn phải sạch lỗi (bỏ qua lỗi ở bài không phải của bạn).
- Ghi chép vào `.superpowers/<kN>-prep/edit-notes-<nhóm>.md`, mỗi bài:
  - số chỗ đã sửa, kèm 3–5 ví dụ tiêu biểu dạng "trước → sau, lý do";
  - những lỗi agy hay mắc (để cải thiện prompt);
  - chỗ nào bạn còn nghi ngờ mà không tự quyết được.
- Không chạy git add/commit. Chỉ sửa các file bài của mình và file ghi chép.

## Bổ sung (rút kinh nghiệm khóa 1)
- Lỗi agy hay mắc nhất: (1) nói mạnh hơn dữ kiện hoặc khái quát từ một lần chạy; (2) kể lại nội dung của block ngay trước hoặc sau block; (3) hứa nội dung không có; (4) xưng hô lẫn lộn. Ưu tiên soát 4 lỗi này.
- Thuật ngữ 4D: tiếng Anh làm chính — Delegation, Description, Discernment, Diligence — kèm tiếng Việt (giao việc, mô tả, thẩm định, chịu trách nhiệm) trong ngoặc ở lần đầu mỗi bài.
- Nếu một block có lỗi (sai chính tả, sai xưng hô, gãy câu), sửa ở CẢ `_work/<slug>/blocks.md` lẫn bản trong bài, để hai bản giống hệt nhau từng byte. Ghi lại chỗ đã sửa vào file ghi chép.
- Sau khi sửa, chạy `pnpm lint`. Bài của bạn phải sạch lỗi.
