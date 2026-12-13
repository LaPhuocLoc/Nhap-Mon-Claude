---
title: "AI viết từng mảnh một: token, xác suất và độ ngẫu nhiên"
minutes: 35
verified: 2026-12-13
---
<!-- Ghi chú cho người viết văn: giọng "mình - bạn", luôn dùng từ "file". Gọi tên model đúng: Claude Sonnet 5.5 (claude-sonnet-5-5). Mọi con số, ví dụ phải lấy từ facts.md hoặc blocks.md; không thêm dữ kiện. Bài này KHÔNG dạy cách chia token của Claude (không có nguồn), chỉ dạy khái niệm. -->

## Học xong bài này bạn làm được gì
<!-- vai trò: tóm tắt -->
- Giải thích bằng lời của mình vì sao Claude trả lời "nghe rất trôi chảy" mà vẫn có thể sai: nó viết từng mảnh một, mỗi mảnh là kết quả của việc chấm điểm và chọn, không phải tra cứu [F1] [F14]
- Nói được token là gì, và vì sao cùng một ý tiếng Việt thường tốn nhiều token hơn tiếng Anh (một phép đo thật) [F2] [F6]
- Hiểu vì sao hỏi cùng một câu hai lần cho hai câu trả lời khác nhau, và biết temperature, top-p, top-k là gì [F5] [F7] [F8]
- Biết một sự thật hiện hành: Anthropic khuyên bỏ hẳn ba tham số này; với các model Claude 5, đặt giá trị khác mặc định sẽ bị API báo lỗi; bạn sẽ gặp chúng ở nơi khác [F9]
- Thực hành: tự tay xem một cỗ máy đoán chữ nhỏ và tự kiểm chứng sự biến thiên trên claude.ai

## Đoán trước, rồi xem AI làm gì mỗi lần "nói"
<!-- vai trò: thử ngay -->
- Mở đầu bằng trò đoán: người học đoán từ kế tiếp của một câu dở dang trước khi nghe giải thích
{{BLOCK:w-predict}}
- Điều vừa làm chính là việc Claude làm ở mỗi bước: nhìn phần văn bản đã có, chấm điểm các từ có thể đứng kế tiếp, chọn một [F1]
- Claude được huấn luyện trước (pretraining) bằng đúng nhiệm vụ này trên lượng văn bản rất lớn; sau đó được tinh chỉnh (fine-tuning, RLHF) để trở thành trợ lý biết trả lời câu hỏi, làm theo chỉ dẫn [F1]
- Hệ quả mấu chốt, nói một lần: viết ra chữ nghe hợp lý khác với tra cứu sự thật; bài 05 sẽ cho ví dụ chạy thật
- Tránh: nói "AI chỉ là autocomplete" như một lời chê; chỉ cần nói cơ chế nền là dự đoán, và các bước tinh chỉnh khiến nó hữu ích hơn

## Token: mảnh chữ mà AI đọc và viết
<!-- vai trò: giải thích -->
- Định nghĩa: token là đơn vị nhỏ nhất model xử lý, có thể là một từ, một phần của từ, một ký tự; ranh giới do tokenizer của từng model quyết định [F2]
- Vì sao cần biết: token quyết định mức tiêu hao của "bộ nhớ làm việc" (bài 06) và chi phí; 1 triệu token xấp xỉ 555 nghìn từ, tài liệu không nêu ngôn ngữ (có lẽ tính cho tiếng Anh) [F4]
- Tokenizer mới của Claude (từ 4.7 trở đi, gồm cả bốn model hiện hành) cho ra nhiều hơn khoảng 30% token (tùy nội dung) trên cùng văn bản so với các model trước 4.7; bốn model 5.x chung tokenizer; chưa có nguồn nói 30% áp cho tiếng Việt; muốn đếm đúng phải dùng công cụ đếm với đúng model [F3]
{{BLOCK:fig-token}}
{{BLOCK:warn-token}}
- Ví dụ đo thật: cặp câu tiếng Việt và tiếng Anh cùng ý, khoảng 72 so với 46 token trên Sonnet 5.5 [F6]
{{BLOCK:run-tokens}}
- Lời khuyên nhỏ cho người dùng tiếng Việt: một cuộc trò chuyện tiếng Việt có thể "đầy" nhanh hơn một cuộc trò chuyện cùng ý bằng tiếng Anh; chỉ nêu như gợi ý từ một phép đo mẫu, không khẳng định tỷ lệ chung [F6]

## Tự làm một cỗ máy đoán chữ nhỏ
<!-- vai trò: thử ngay -->
- Câu chuyện nền: năm 1913 Markov đếm chữ cái trong một bài thơ dài và thấy chữ cái sau phụ thuộc chữ cái trước; ý tưởng "đếm cái gì đứng sau cái gì" là tổ tiên đơn giản nhất của dự đoán tiếp theo [F10]
- Hướng dẫn dùng widget theo 3 bước: (1) xem bảng tần suất sau khi "huấn luyện" trên 13 tin nhắn; (2) bấm để nó viết tiếp từng từ từ "mình"; (3) kéo temperature thấp rồi cao và so sánh
{{BLOCK:w-markov}}
- Gợi ý đọc bảng: sau "mình" có ba lựa chọn nghĩ 4/10, sẽ 4/10, đến 2/10; sau "chắc" luôn là "là" (5/5), nên chỗ đó không còn gì để chọn [F13]
- Nhận xét cần rút ra: chỗ nào bảng có một lựa chọn áp đảo thì kết quả gần như cố định; chỗ nào nhiều lựa chọn ngang nhau thì mỗi lần một khác
- Khác biệt then chốt với Claude: cỗ máy này chỉ nhìn một từ cuối; Claude dùng toàn bộ context window để chấm điểm [F11]
{{BLOCK:callout-markov-limit}}

## Chọn mảnh nào? Sampling, temperature, top-p, top-k
<!-- vai trò: giải thích -->
- Sampling (lấy mẫu): sau khi có bảng điểm cho các ứng viên, model không luôn chọn ứng viên cao nhất mà chọn có xác suất theo điểm; nhờ đó câu trả lời đa dạng, và cũng vì thế có lúc lệch
- Temperature: núm xoay độ ngẫu nhiên. Cao: đa dạng, sáng tạo hơn, dễ lạc hơn. Thấp: bảo thủ, bám lựa chọn khả dĩ nhất. Đặt bằng 0 vẫn không đảm bảo kết quả giống hệt nhau giữa các lần [F7]
- Top-p và top-k: hai cách "cắt đuôi", bỏ các ứng viên quá hiếm trước khi chọn. Top-k giữ K ứng viên đứng đầu (K cố định). Top-p giữ nhóm nhỏ nhất có tổng xác suất đạt ngưỡng p, nên nhóm co lại khi model rất tự tin và nở ra khi model phân vân [F8]
- Ví dụ chạy thật: cùng một yêu cầu, ba lần, thấy phần giống và phần khác [F5]. Chỉ nêu quan sát (cả 3 lần mở đầu "ở nhà", có "cà phê", "đọc sách"); giải thích bằng bảng điểm là cách diễn giải, không ai thấy bảng điểm thật của Claude
{{BLOCK:run-sampling}}
{{BLOCK:callout-temperature-api}}
- Không giải thích lý do Anthropic gỡ các tham số này: tài liệu không nêu, không suy đoán [F9]

## Thử ngay trên claude.ai và cách dùng điều này
<!-- vai trò: thử ngay -->
- Người học tự làm: 3 chat mới, cùng prompt, so sánh; rồi hỏi 3 con số bất kỳ ở mỗi chat và xem có trùng không (kỳ vọng: giống ở khung, khác ở chi tiết; đừng hứa trước đáp án cụ thể)
{{BLOCK:try-prompt}}
- Cách đọc bảng kết quả: phần nào lặp lại ở cả 3 lần là "lối mòn" của model; phần nào đổi là chỗ model đang chọn ngẫu nhiên giữa các lựa chọn gần điểm nhau
- Lời khuyên: với việc cần sáng tạo (đặt tên, ý tưởng), chạy lại nhiều lần để lấy nhiều phương án; với việc cần chính xác (con số, tên người, năm), hỏi lại 2 đến 3 lần và xem chi tiết nào đổi [F12]
{{BLOCK:callout-verify-n}}
- Cầu nối sang bài 05: chi tiết cụ thể (tên, số, năm) là nơi sự "nghe hợp lý nhưng sai" dễ xảy ra nhất; bài sau cho ví dụ chạy thật

## Kiểm tra nhanh
<!-- vai trò: tóm tắt -->
{{BLOCK:quickcheck}}
