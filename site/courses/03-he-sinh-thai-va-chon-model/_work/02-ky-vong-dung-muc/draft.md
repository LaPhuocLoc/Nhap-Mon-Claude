## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ nắm được ba điểm cốt lõi để làm việc hiệu quả hơn với Claude:

- Nêu được năm kỳ vọng đúng khi giao việc cho Claude, trong đó mỗi kỳ vọng nối thẳng về phần nền tảng bạn đã học ở khóa 1.
- Nhìn qua một ví dụ chạy thật để thấy rằng cấu hình sẵn (như Project, Memory, hướng dẫn) giúp kết quả đi đúng khung, nhưng câu chữ vẫn khác giữa các lần nên bạn vẫn cần bước soát lại.
- Có sẵn một "quy tắc soát" cho riêng mình: biết việc nào có thể dùng thẳng và việc nào cần kiểm tra trước khi dùng.

## Năm kỳ vọng đúng

**Kỳ vọng 1 — Câu trả lời sẽ khác nhau giữa các lần hỏi.** Nếu bạn hỏi cùng một câu hai lần, Claude có thể đưa ra hai bản trả lời khác nhau mà cả hai đều dùng được, nên đừng xem bản nào là "đáp án duy nhất". Ngay cả khi chỉnh temperature về 0 qua API, kết quả vẫn chưa đảm bảo giống hệt nhau giữa các lần chạy. Bạn có thể nhớ lại điều này từ khóa 1, bài 04 (Dự đoán token).

**Kỳ vọng 2 — Giọng chắc chắn không phải bằng chứng đúng.** Dù thông tin đúng hay sai, Claude vẫn viết mượt mà như nhau, nên một câu trả lời có chứa ảo giác (hallucination) đọc lên vẫn rất tự tin. Vì vậy, giọng văn trôi chảy chưa bao giờ đồng nghĩa với việc thông tin đó chính xác. Đây là điều mình đã trao đổi kỹ ở khóa 1, bài 05 (Kiến thức) và bài 08 (Khi đặc tính va chạm).

**Kỳ vọng 3 — Claude chỉ nhìn thấy những gì nằm trong context window.** Mỗi cuộc trò chuyện mới bắt đầu như một trang giấy trắng, vì Claude chỉ dựa vào phần thông tin đang có trong context window của phiên chat đó. Muốn Claude mang thông tin sang các lần trò chuyện sau, bạn cần dùng những tính năng đưa ngữ cảnh vào có chủ đích như Memory hoặc Projects. Mình đã giới thiệu cơ chế này ở khóa 1, bài 06 (Bộ nhớ làm việc).

**Kỳ vọng 4 — Kiến thức của Claude dừng ở một mốc cố định.** Các model hiện hành có mốc kiến thức dừng ở tháng 6/2026, nên những chuyện mới hơn sẽ không có sẵn trong dữ liệu nền. Để xử lý thông tin mới, Claude cần tìm kiếm web — trên giao diện cũ có công tắc để bật, còn giao diện mới không có công tắc vì Claude tự tìm khi thấy hữu ích — hoặc bạn tự đưa nguồn và file vào. Phần giới hạn kiến thức này cũng đã được nhắc ở khóa 1, bài 05 (Kiến thức).

**Kỳ vọng 5 — Cấu hình sẵn giúp đúng khung nhưng chưa đảm bảo giống hệt từng chữ.** Khi bạn cài sẵn hướng dẫn và tài liệu, câu trả lời sẽ đi đúng khuôn khổ hơn, nhưng vẫn không có gì đảm bảo hai lần chạy sẽ giống nhau từng chữ — tài liệu kỹ thuật của Claude cũng ghi rõ ngay cả temperature 0 vẫn chưa hoàn toàn xác định như mình đã thấy ở khóa 1, bài 04 (Dự đoán token). Vì thế, bước đọc soát lại vẫn rất cần thiết, và ví dụ ở mục ngay sau đây chỉ là kết quả của 3 lần chạy thử để bạn quan sát thực tế.

{{BLOCK:callout-five}}

## Ví dụ chạy thật: ba lần chạy cùng một cấu hình

Để kiểm chứng kỳ vọng 5, mình thiết lập một mô phỏng Project nhỏ: phần hướng dẫn yêu cầu trả lời đúng 3 mục, mỗi mục tối đa 2 gạch đầu dòng; phần kiến thức quy ước rằng việc trễ quá 2 ngày được tính là rủi ro Cao. Sau đó, mình gửi cùng một tin nhắn đầu vào và cho chạy 3 lần.

Lưu ý nhỏ là ví dụ này được mô phỏng bằng Claude Code với system prompt chứ không chạy trực tiếp trên claude.ai, và "Việc A, B, C" chỉ là nhãn giả định chứ không phải dự án thật.

{{BLOCK:run-project-three}}

Điểm đáng chú ý khi bạn nhìn cả 3 lần chạy: cả 3/3 lần đều giữ đúng khung cấu trúc và đều gắn Việc B ở mức Cao theo đúng quy ước. Tuy nhiên, câu chữ giữa các lần vẫn khác nhau, và nhãn mức rủi ro cho Việc C chỉ xuất hiện ở 1/3 lần.

Điều rút ra riêng từ 3 lần chạy này là: "đúng khung" không đồng nghĩa với "giống hệt". Mình chỉ nói dựa trên kết quả của 3 lần chạy thử này chứ không khái quát thành quy luật chung.

{{BLOCK:callout-run-caveat}}

## Việc nào dùng thẳng, việc nào soát lại

Đây là quy tắc ngón tay cái của khóa học để bạn dễ áp dụng hằng ngày, không phải tuyên bố chính thức từ Anthropic.

Cách nhìn đơn giản nhất là đặt câu hỏi về "giá của một lỗi": nếu lỗi rẻ và dễ nhìn ra ngay, bạn có thể dùng thẳng kết quả; ngược lại, nếu lỗi đắt giá hoặc khó phát hiện, bạn cần dành thời gian soát lại.

{{BLOCK:table-trust}}

Khi cần soát, bạn có thể làm gọn theo hai bước: đối chiếu các con số, tên riêng, ngày tháng và trích dẫn với nguồn gốc; còn với file hoặc tài liệu bạn tự đưa vào, hãy hỏi Claude chỉ rõ đoạn nào hỗ trợ cho từng ý rồi tự mở đúng đoạn đó ra kiểm tra. Quan điểm ở đây rất rõ: kỳ vọng đúng không phải là bớt tin vào Claude, mà là biết mình nên đặt niềm tin ở chỗ nào.

## Thử ngay: ba phép thử mười phút

Trước khi đi tiếp, bạn dành khoảng mười phút làm thử ba việc nhỏ sau để tự cảm nhận các kỳ vọng vừa học:

- **Phép thử 1 (kỳ vọng 1):** Gửi cùng một prompt vào hai cuộc chat mới hoàn toàn, rồi so sánh xem hai bản trả lời giống và khác nhau ở điểm nào.
- **Phép thử 2 (kỳ vọng 4):** Hỏi Claude xem dữ liệu của nó dừng ở mốc nào, sau đó hỏi tiếp về một sự kiện gần đây mà bạn biết rõ để xem cách nó phản hồi.
- **Phép thử 3:** Viết xuống một quy tắc soát dài ba dòng cho chính công việc hằng ngày của bạn.

{{BLOCK:try-three-tests}}

## Kiểm tra nhanh

Bạn thử làm nhanh mấy câu dưới đây để chốt lại năm kỳ vọng vừa học nhé.

{{BLOCK:quickcheck}}
