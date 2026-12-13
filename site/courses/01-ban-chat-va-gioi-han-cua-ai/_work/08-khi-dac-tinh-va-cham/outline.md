---
title: "Khi các đặc tính va chạm: bốn tình huống lỗi và cách xử lý"
minutes: 40
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", luôn dùng "file". Ví dụ "Claude trả lời" CHỈ lấy từ widget steer-scenarios (blocks.md); không viết thêm output. TUYỆT ĐỐI không nói "model luôn bịa/luôn quên/luôn hùa": bài nêu rõ 2/4 tình huống model hiện hành KHÔNG còn mắc trong thử nghiệm (quên chỉ dẫn, tính sai) và 1 tình huống chỉ mắc nhẹ (hùa theo). Nhắc các bài khác bằng tên (Dự đoán token, Kiến thức, Bộ nhớ làm việc, Điều hướng, Tính cách của AI), không đánh số bài. KHÔNG nói về 4D. Thuật ngữ: DOI = mã định danh vĩnh viễn của một bài báo, giải thích ngắn lần đầu; Crossref = cơ sở dữ liệu DOI mở; sycophancy = xu hướng chiều lòng người dùng. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Nhận ra phần lớn sự cố thật với AI đến từ hai đặc tính va chạm cùng lúc, không phải từ một đặc tính đơn lẻ.
- Gọi tên cặp đặc tính cho bốn kiểu lỗi: bịa chi tiết khi hỏi nguồn hiếm; quên chỉ dẫn trong chat dài; tính sai mà vẫn chắc nịch; hùa theo tiền đề sai.
- Chọn cách xử lý trúng đích theo cặp đặc tính: kiểm chứng, nhắc lại hoặc mở chat mới, dùng công cụ tính, mời phản biện.
- Hiểu bốn tình huống này qua kết quả chạy thật, kể cả chỗ lỗi không tái hiện được trong các thử nghiệm của bài.
- Nhắc nhanh bốn đặc tính (mỗi đặc tính một dòng): dự đoán token (viết ra chữ nghe hợp lý), kiến thức (biết gì, đến lúc nào), bộ nhớ làm việc (đang nhìn thấy gì), khả năng điều hướng (làm theo chữ bạn viết).

## Bốn tình huống và cặp đặc tính của chúng
<!-- vai trò: giải thích -->
- Ý chính: gọi tên đúng cặp đặc tính thì biết ngay cách xử lý; nhảy vào "sửa prompt cho hay hơn" khi chưa gọi tên lỗi là đoán mò.
- Bảng bốn tình huống: cặp đặc tính, cách xử lý chính.
{{BLOCK:table-pairs}}
- Giới hạn của khung: ghép cặp là cách nhìn của khóa; chiều lòng người dùng là dấu vết huấn luyện (bài Tính cách của AI), không phải một trong bốn đặc tính; xếp phép tính vào điều hướng là cách nhìn của khóa.
{{BLOCK:verify-pairing}}
- Nói trước về trung thực: bài chạy thật từng tình huống; chỗ nào lỗi không tái hiện trong các lần thử thì bài nói đúng như vậy (không so sánh với model cũ).

## Bốn tình huống, chạy thật
<!-- vai trò: ví dụ -->
- Widget có 4 tab. Tình huống 1: bịa chi tiết (tái hiện được ở Haiku 5.5, 3/3 lần có DOI sai, Sonnet 5.5 chạy 1 lần thì từ chối liệt kê) [F12 đến F16]. Tình huống 2: quên chỉ dẫn (không tái hiện được, 22/22 và 21/21 lượt) [F17 đến F19]. Tình huống 3: tính sai (không tái hiện được, hơn 20 lần chạy đều đúng) [F20] [F21]. Tình huống 4: hùa theo (không hùa hoàn toàn; Sonnet 5.5 đánh bóng câu sai trước rồi mới cảnh báo) [F22 đến F24].
- Cách đọc tình huống 1: DOI là mã định danh bài báo; kiểm tra qua Crossref; hai DOI đúng, một DOI trỏ tới bài khác [F10]; điều luật: Điều 12 Nghị định 13/2023/NĐ-CP là "Rút lại sự đồng ý", không phải "Thông báo xử lý dữ liệu cá nhân" [F11].
- Bài nêu rõ kỹ thuật "cho phép nói không chắc" giảm nhưng không loại bỏ lỗi [F7] [F15].
{{BLOCK:steer-scenarios}}
{{BLOCK:verify-method}}
{{BLOCK:warning-not-proof}}

## Vì sao chúng xảy ra
<!-- vai trò: giải thích -->
- Bịa chi tiết: model viết ra chữ có vẻ đúng nhất; Một nghiên cứu diễn giải của Anthropic năm 2025 (trên Claude 3.5 Haiku, chỉ các nhiệm vụ đơn giản; chưa kiểm trên model hiện hành) gợi ý một cơ chế có thể giải thích một phần: khi model nhận ra một cái tên nhưng không biết gì thêm, "cảm giác đã biết" có thể lấn át việc "không biết" [F5]. Chi tiết nhỏ (DOI, số trang, số điều) là chỗ lệch dễ nhất.
- Quên chỉ dẫn: Anthropic ghi nhận khi số token tăng, độ chính xác và khả năng nhớ lại suy giảm (context rot); giao diện chat có thể cuốn chiếu bỏ phần cũ nhất [F3]; thông tin ở giữa ngữ cảnh dài bị dùng kém hơn trong nghiên cứu 2023 [F4]. Nhưng thử nghiệm của bài không tái hiện được; nêu rõ đây là rủi ro cần canh chứ không phải điều chắc chắn [F17 đến F19].
- Tính sai: nghiên cứu diễn giải của Anthropic năm 2025 về phép cộng, trên Claude 3.5 Haiku, thấy lời giải thích của model không khớp cách nó thực sự tính [F6]; suy ra một lời khuyên hợp lý (chưa kiểm trên model hiện hành): đừng lấy lời giải thích trôi chảy làm bằng chứng đúng. Model hiện hành làm tốt phép nhân nhiều chữ số trong thử nghiệm [F20].
- Hùa theo (trong vài lần thử, cả hai model đều nêu tiền đề sai; không nói "hiếm khi hùa" như quy luật): dữ liệu ưu tiên của con người có xu hướng thích câu trả lời khớp quan điểm người hỏi [F8]; kết hợp với việc model làm theo khung bạn đặt (ví dụ "đừng đổi ý"); tiền đề sai về Python [F9].
{{BLOCK:tip-handling}}

## Thử ngay: chẩn đoán và săn chi tiết sai
<!-- vai trò: thử ngay -->
- Thử 1: kể 2 đến 3 sự cố thật của chính bạn cho Claude và nhờ gọi tên cặp đặc tính; rồi phản biện chẩn đoán (nhắc xu hướng chiều lòng: AI dễ hùa theo cách bạn đặt vấn đề).
{{BLOCK:try-diagnose}}
- Thử 2: hỏi Claude 3 nguồn về một chủ đề hẹp, mở từng DOI tại doi.org, ghi số chi tiết sai; rồi thêm lối thoát "ghi không chắc" và so sánh. Kết quả của người học sẽ khác bài.
{{BLOCK:try-verify}}
- Ghi lại: tác vụ nào trong công việc của bạn rơi vào cặp đặc tính nào, và cách xử lý bạn sẽ dùng.

## Quy trình ba bước khi kết quả khiến bạn nghi ngờ
<!-- vai trò: lời khuyên -->
- Bước 1: gọi tên. Lỗi này giống tình huống nào trong bốn tình huống (hoặc cặp nào khác)?
- Bước 2: chọn cách xử lý theo cặp: kiểm chứng và đưa nguồn thật (có tìm kiếm trên claude.ai thì dùng [F26]); nhắc lại hoặc mở chat mới; tính bằng công cụ chạy code [F25] [F21]; mời phản biện.
- Bước 3: kiểm chứng theo mức rủi ro; việc gửi cho người khác (trích dẫn, con số, điều luật) thì kiểm từng cái [F7].
- Tóm tắt: trong các thử nghiệm đơn giản của bài, hai tình huống không tái hiện (không so sánh với model cũ), nhưng cơ chế phía dưới vẫn còn; điều đáng giữ là thói quen gọi tên cặp và chọn đúng cách xử lý.

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
