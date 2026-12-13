---
title: "Điều hướng Claude: câu chữ của bạn và ý định thật"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", luôn dùng "file". Ví dụ "Claude trả lời" CHỈ lấy từ widget steer-scenarios (blocks.md); không tự viết thêm output. Không nêu tên người, công ty. Nhắc đến các bài khác bằng tên bài (Dự đoán token, Kiến thức, Bộ nhớ làm việc), không đánh số bài. KHÔNG nói về 4D ở bài này. Thuật ngữ: steerability = "khả năng điều hướng"; lần đầu nhắc prompt, system prompt, context window, prompt injection thì giải thích ngắn. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: giải thích -->
- Nhận ra khi Claude "làm đúng từng chữ nhưng trật ý", và sửa bằng một câu nêu mục tiêu cộng một câu nêu ranh giới.
- Gọi tên được bốn thứ lái câu trả lời của model: system prompt, chỉ dẫn, ví dụ, ngữ cảnh [F2] [F5].
- Phân biệt chỉ dẫn model bám chặt (ngắn, cụ thể, kiểm tra được bằng mắt) với chỉ dẫn dễ trượt (mơ hồ, chuỗi dài, cần chọn ưu tiên).
- Khái niệm: khả năng điều hướng (steerability) là mức độ model làm theo chỉ dẫn của bạn. Nhắc ngắn: model làm theo chỉ dẫn vì được huấn luyện thêm sau giai đoạn đọc văn bản khổng lồ (đã học ở bài về tính cách của AI); làm theo chỉ dẫn giỏi không có nghĩa là hiểu ý bạn.
- Thời lượng khoảng 35 phút; cần claude.ai cho ba phép thử.

## Bốn thứ lái model
<!-- vai trò: giải thích -->
- Mỗi lần Claude trả lời, nó nhận một "gói chữ" gồm bốn phần; chỉ có chữ, không có ý định trong đầu bạn. Hình minh họa.
{{BLOCK:fig-dieu-huong}}
- System prompt: lời dặn nền giữ xuyên suốt; đặt vai trò, dù chỉ một câu, đã đổi hành vi và giọng điệu [F5]. Ở claude.ai, phần bạn tự đặt là Instructions của tài khoản và Project instructions [F8]. System prompt của ứng dụng bạn không sửa được trong chat; Anthropic có công bố nội dung ở release notes. Không nhắc Styles hay tên cũ "profile preferences".
{{BLOCK:tip-claude-ai-layers}}
- Chỉ dẫn: câu bạn gõ lúc này. Claude phản hồi tốt với chỉ dẫn rõ, tường minh; nếu muốn nó làm nhiều hơn mức tối thiểu thì phải nói [F2].
- Ví dụ: mẫu kết quả mong muốn là cách đáng tin cậy để lái định dạng, giọng điệu; nên 3 đến 5 mẫu, liên quan, đa dạng [F4].
- Ngữ cảnh: file đính kèm và lịch sử chat; mọi thứ đều nằm trong context window [F10]; tài liệu dài nên đặt trên câu hỏi [F6].
- Ẩn dụ của Anthropic: Claude như một nhân viên mới rất giỏi nhưng thiếu ngữ cảnh; phép thử "đưa prompt cho đồng nghiệp ít ngữ cảnh" [F2].

## Đúng chữ, sai tinh thần: ba tình huống chạy thật
<!-- vai trò: ví dụ -->
- Mở bằng nguyên tắc của Anthropic: đọc yêu cầu "không quá theo nghĩa đen, cũng không quá phóng túng" (neither too literally nor too liberally) [F7]. Khi bạn không nói mục tiêu, model phải đoán chỗ nào nên chữ nghĩa, chỗ nào nên linh hoạt.
- Widget có ba tình huống; mỗi tình huống 4 bước: prompt gốc, câu trả lời thật, nhận xét, prompt sửa kèm câu trả lời thật [F12 đến F17].
- Tình huống 1 "5 ý chính": model độn đủ số; tình huống 2 "rút gọn còn 2 câu": nhồi đủ chuyện, không phân biệt ưu tiên; tình huống 3 "hấp dẫn hơn": thêm tính năng không có. Cả ba lặp lại 3/3 lần ở Sonnet 5.5 [F18] [F19] [F20].
- Điểm chung (diễn giải của bài, dùng chữ "có thể vì"): chỉ dẫn dễ kiểm tra (số ý, số câu, "hấp dẫn") được bám chặt; còn "việc nào quan trọng hơn" và "không được tự thêm gì" không ai nói thì không ai làm.
- Haiku 5.5 chạy 1 lần cho thấy lỗi nhẹ hơn ở hai tình huống, nhưng chỉ 1 lần nên không kết luận [F21].
{{BLOCK:steer-scenarios}}
- Nói trung thực về ví dụ cũ (của bản cũ khóa này, không gán cho "nhiều tài liệu"): yêu cầu "tóm tắt ngắn và bắt tai" làm mất phát hiện có điều kiện, 10 lần chạy trên hai model không còn tái hiện [F22]. Bài giữ ba tình huống còn tái hiện được.
{{BLOCK:verify-old-example}}

## Vùng kiểm soát chặt và vùng dễ trượt
<!-- vai trò: giải thích -->
- Dải phổ: một đầu là chỉ dẫn ngắn, cụ thể, kiểm tra được ngay; đầu kia là chỉ dẫn mơ hồ, chuỗi nhiều bước, việc đòi độ chính xác tuyệt đối. Đây là khung của khóa, rút từ các thử nghiệm của bài, không phải thuật ngữ hay phân loại chuẩn ngành. Độ dài chỉ nói bằng số câu hoặc số gạch đầu dòng (bài 03 cho thấy đếm từ tiếng Việt không rõ ràng).
{{BLOCK:table-zones}}
- Chuỗi dài: một sai sót sớm có thể kéo theo các bước sau; cách xử lý là chèn điểm kiểm tra (người học tự thấy trong phép thử 2). Không nêu số liệu mức độ lỗi vì bài không đo.
- Độ chính xác tuyệt đối (phép tính dài, đếm): để bài sau (Khi các đặc tính va chạm) đi sâu và có ví dụ chạy thật.
- Prompt injection: chỉ dẫn nằm trong tài liệu hoặc trang web mà model đọc có thể bị làm theo, dù model hiện hành được huấn luyện để chống lại; không biện pháp nào chắc chắn tuyệt đối; định nghĩa của OWASP, hai dạng trực tiếp/gián tiếp [F9]. Chỉ nói như một lưu ý bảo mật, không đi sâu.
{{BLOCK:sec-injection}}
- Câu hỏi thay cho "prompt mình đã hay chưa?": "khoảng trống giữa điều mình gõ và điều mình muốn đang rộng đến đâu?"

## Thử ngay: ba phép thử trên claude.ai
<!-- vai trò: thử ngay -->
- Người học tự làm, mỗi phép thử mở một cuộc trò chuyện mới; kết quả của họ sẽ khác kết quả trong bài, và chỗ khác là điều cần quan sát.
- Phép thử 1: chỉ dẫn ngắn, kiểm tra được (bảng 3 cột).
{{BLOCK:try1}}
- Phép thử 2: chuỗi nhiều bước, chạy một mạch so với có điểm dừng.
{{BLOCK:try2}}
- Phép thử 3: đúng chữ, sai tinh thần; đối chiếu bản viết lại với đoạn gốc, gạch chân mọi thông tin không có trong bản gốc.
{{BLOCK:try3}}
- Ghi lại: việc nào của bạn nên thêm điểm kiểm tra; việc nào bạn thường chỉ nêu định dạng mà quên mục tiêu.

## Cách viết để thu hẹp khoảng cách
<!-- vai trò: lời khuyên -->
- Nêu mục tiêu ngay cạnh chỉ dẫn; Anthropic ghi rằng giải thích vì sao quan trọng giúp model trả lời trúng đích hơn [F3].
- Nêu ranh giới: "chỉ dùng thông tin dưới đây", "có bao nhiêu ý ghi bấy nhiêu", "chỗ nào thiếu ghi [cần bổ sung]". Ở lần thử này, đây là cách đã đổi kết quả trong ba tình huống (prompt sửa chỉ chạy một lần, nên mời người học tự chạy lại vài lần) [F13] [F15] [F17].
- Việc dài thì chia chặng và dừng để duyệt.
- Đừng nhắc lại chỉ dẫn to hơn; đổi cách nêu mục tiêu.
- Muốn giữ phong cách hay định dạng ổn định: đưa 3 đến 5 ví dụ [F4]; việc lặp lại nhiều lần thì đặt vào Instructions hoặc Project instructions [F8].
{{BLOCK:tip-goal-formula}}
- Tóm tắt ba dòng: model bám chữ chặt; ý định là việc của bạn; một câu mục tiêu cộng một câu ranh giới rẻ hơn nhiều so với việc sửa kết quả sai.

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
