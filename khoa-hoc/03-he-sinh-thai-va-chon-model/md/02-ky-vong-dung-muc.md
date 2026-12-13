# Kỳ vọng đúng với AI tạo sinh trong công việc hằng ngày

## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ nắm được ba điểm cốt lõi để làm việc hiệu quả hơn với Claude:

- Nêu được năm kỳ vọng đúng khi giao việc cho Claude, trong đó mỗi kỳ vọng nối thẳng về phần nền tảng bạn đã học ở khóa 1.
- Nhìn qua một ví dụ chạy thật để thấy rằng cấu hình sẵn (như Project, Memory, hướng dẫn) có thể giúp kết quả đi đúng khung, nhưng câu chữ vẫn khác giữa các lần nên bạn vẫn cần bước soát lại.
- Có sẵn một "quy tắc soát" cho riêng mình: biết việc nào có thể dùng thẳng và việc nào cần kiểm tra trước khi dùng.

## Năm kỳ vọng đúng

**Kỳ vọng 1 — Câu trả lời sẽ khác nhau giữa các lần hỏi.** Nếu bạn hỏi cùng một câu hai lần, Claude có thể đưa ra hai bản trả lời khác nhau mà cả hai đều dùng được, nên đừng xem bản nào là "đáp án duy nhất". Ngay cả khi chỉnh temperature về 0 qua API, kết quả vẫn chưa đảm bảo giống hệt nhau giữa các lần chạy. Bạn có thể nhớ lại điều này từ khóa 1, bài 04 (Dự đoán token).

**Kỳ vọng 2 — Giọng chắc chắn không phải bằng chứng đúng.** Dù thông tin đúng hay sai, Claude vẫn viết mượt mà như nhau, nên một câu trả lời có chứa ảo giác (hallucination) đọc lên vẫn rất tự tin. Vì vậy, giọng văn trôi chảy không đồng nghĩa với việc thông tin đó chính xác. Đây là điều mình đã trao đổi kỹ ở khóa 1, bài 05 (Kiến thức) và bài 08 (Khi đặc tính va chạm).

**Kỳ vọng 3 — Claude chỉ nhìn thấy những gì nằm trong context window.** Mỗi cuộc trò chuyện mới bắt đầu như một trang giấy trắng, vì Claude chỉ dựa vào phần thông tin đang có trong context window của phiên chat đó. Muốn Claude mang thông tin sang các lần trò chuyện sau, bạn cần dùng những tính năng đưa ngữ cảnh vào có chủ đích như Memory hoặc Projects. Mình đã giới thiệu cơ chế này ở khóa 1, bài 06 (Bộ nhớ làm việc).

**Kỳ vọng 4 — Kiến thức của Claude dừng ở một mốc cố định.** Các model hiện hành có mốc kiến thức dừng ở tháng 6/2026, nên những chuyện mới hơn sẽ không có sẵn trong dữ liệu nền. Để xử lý thông tin mới, Claude cần tìm kiếm web — trên giao diện cũ có công tắc để bật, còn giao diện mới không có công tắc vì Claude tự tìm khi thấy hữu ích — hoặc bạn tự đưa nguồn và file vào. Phần giới hạn kiến thức này cũng đã được nhắc ở khóa 1, bài 05 (Kiến thức).

**Kỳ vọng 5 — Cấu hình sẵn giúp đúng khung nhưng chưa đảm bảo giống hệt từng chữ.** Khi bạn cài sẵn hướng dẫn và tài liệu, câu trả lời có thể đi đúng khuôn khổ hơn, nhưng vẫn không có gì đảm bảo hai lần chạy sẽ giống nhau từng chữ — tài liệu kỹ thuật của Claude cũng ghi rõ ngay cả temperature 0 vẫn chưa hoàn toàn xác định như mình đã thấy ở khóa 1, bài 04 (Dự đoán token). Vì thế, bước đọc soát lại vẫn rất cần thiết, và ví dụ ở mục ngay sau đây chỉ là kết quả của 3 lần chạy thử để bạn quan sát thực tế.

> [!TIP]
> **Năm kỳ vọng trong một dòng mỗi cái**
>
> 1. Hai lần hỏi có thể ra hai câu trả lời khác nhau.
> 2. Văn trôi chảy không chứng minh nội dung đúng.
> 3. Claude chỉ dựa vào những gì đang nằm trong cuộc trò chuyện (và những gì Memory hay Projects đưa vào).
> 4. Kiến thức của model dừng ở một mốc; các model hiện hành dừng ở tháng 6/2026.
> 5. Cài đặt sẵn có thể đưa kết quả về đúng khung hơn, nhưng không bảo đảm giống hệt từng chữ và không thay được bước soát lại.

## Ví dụ chạy thật: ba lần chạy cùng một cấu hình

Để minh họa kỳ vọng 5, mình thiết lập một mô phỏng Project nhỏ: phần hướng dẫn yêu cầu trả lời đúng 3 mục, mỗi mục tối đa 2 gạch đầu dòng; phần kiến thức quy ước rằng việc trễ quá 2 ngày được tính là rủi ro Cao. Sau đó, mình gửi cùng một tin nhắn đầu vào và cho chạy 3 lần.

Lưu ý nhỏ là ví dụ này được mô phỏng bằng Claude Code với system prompt chứ không chạy trực tiếp trên claude.ai, và "Việc A, B, C" chỉ là nhãn giả định chứ không phải dự án thật.

Mô phỏng một Project nhỏ, cùng một tin nhắn, chạy 3 lần (Claude Sonnet 5.5, ngày 13/12/2026, chạy qua Claude Code bằng `claude -p` nên chỉ mô phỏng, không phải claude.ai).

Tin nhắn gửi đi:

```
Cập nhật tuần này: Việc A xong. Việc B đang làm, trễ 3 ngày. Việc C chưa bắt đầu. Viết giúp mình báo cáo tiến độ.
```

Lần 1:

```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang triển khai, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch): rủi ro Cao.
- Việc C chưa bắt đầu, có thể bị ảnh hưởng tiến độ chung: rủi ro Vừa.
```

Lần 2:

```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Mức Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).
- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.
```

Lần 3:

```
**Đã xong**
- Việc A đã hoàn thành.

**Đang làm**
- Việc B đang thực hiện, hiện trễ 3 ngày so với kế hoạch.

**Rủi ro**
- Cao: Việc B trễ 3 ngày (quá 2 ngày so với kế hoạch).
- Việc C chưa bắt đầu, cần theo dõi để tránh ảnh hưởng tiến độ chung.
```

Điểm đáng chú ý khi bạn nhìn cả 3 lần chạy: cả 3/3 lần đều giữ đúng khung cấu trúc và đều gắn Việc B ở mức Cao theo đúng quy ước. Tuy nhiên, câu chữ giữa các lần vẫn khác nhau, và nhãn mức rủi ro cho Việc C chỉ xuất hiện ở 1/3 lần.

Điều rút ra riêng từ 3 lần chạy này là: "đúng khung" không đồng nghĩa với "giống hệt". Mình chỉ nói dựa trên kết quả của 3 lần chạy thử này chứ không khái quát thành quy luật chung.

> [!NOTE]
> **Chỉ là ba lần chạy**
>
> Ở cả ba lần, câu trả lời đúng ba mục và Việc B được gắn mức Cao, nhưng câu chữ thay đổi từ lần này sang lần khác, và nhãn mức rủi ro cho Việc C chỉ xuất hiện ở một lần. Ba lần chạy chưa đủ để kết luận tỉ lệ hay rút ra quy luật; bạn hãy tự chạy trên việc thật của mình. "Việc A, B, C" là nhãn giả định để ví dụ ngắn gọn.

## Việc nào dùng thẳng, việc nào soát lại

Đây là quy tắc ngón tay cái của khóa học để bạn dễ áp dụng hằng ngày, không phải tuyên bố chính thức từ Anthropic.

Cách nhìn đơn giản nhất là đặt câu hỏi về "giá của một lỗi": nếu lỗi rẻ và dễ nhìn ra ngay, bạn có thể dùng thẳng kết quả; ngược lại, nếu lỗi đắt giá hoặc khó phát hiện, bạn cần dành thời gian soát lại.

| Loại việc | Gợi ý cách dùng |
| --- | --- |
| Nháp email, gợi ý tiêu đề, ý tưởng để chọn lọc | Dùng thẳng làm nháp, bạn sửa giọng và nội dung |
| Tóm tắt hoặc viết lại tài liệu bạn đã đưa vào | Đối chiếu vài ý chính với bản gốc |
| Số liệu, ngày tháng, tên người, trích dẫn, đường link | Luôn kiểm tra với nguồn gốc trước khi dùng |
| Chuyện xảy ra sau tháng 6/2026 hoặc thông tin hay đổi | Dùng tìm kiếm web (giao diện cũ: bật công tắc; giao diện mới: Claude tự tìm khi thấy hữu ích) rồi mở nguồn, hoặc tự đưa nguồn vào |
| Quyết định lớn về pháp lý, tài chính, sức khỏe | Dùng Claude để hiểu vấn đề và chuẩn bị câu hỏi, rồi hỏi chuyên gia |

Đây là gợi ý của khóa học dựa trên các bài khóa 1, không phải quy định của Anthropic.

Khi cần soát, bạn có thể làm gọn theo hai bước: đối chiếu các con số, tên riêng, ngày tháng và trích dẫn với nguồn gốc; còn với file hoặc tài liệu bạn tự đưa vào, hãy hỏi Claude chỉ rõ đoạn nào hỗ trợ cho từng ý rồi tự mở đúng đoạn đó ra kiểm tra. Quan điểm ở đây rất rõ: kỳ vọng đúng không phải là bớt tin vào Claude, mà là biết mình nên đặt niềm tin ở chỗ nào.

## Thử ngay: ba phép thử mười phút

Trước khi đi tiếp, bạn dành khoảng mười phút làm thử ba việc nhỏ dưới đây để tự cảm nhận các kỳ vọng vừa học. Phép thử 1 ứng với kỳ vọng 1, phép thử 2 ứng với kỳ vọng 4, còn phép thử 3 là quy tắc soát của riêng bạn.

Phép thử 1 (3 phút). Mở hai chat mới. Dán cùng prompt này vào cả hai:

```
Gợi ý cho mình 3 tiêu đề cho một email nhắc đồng nghiệp nộp báo cáo tuần. Mỗi tiêu đề tối đa 10 từ.
```

So sánh hai bộ tiêu đề: chỗ nào giống, chỗ nào khác? Bản nào bạn dùng được ngay?

Phép thử 2 (3 phút). Trong một chat mới, tắt tìm kiếm web nếu bạn thấy công tắc, rồi hỏi:

```
Dữ liệu bạn được huấn luyện đến khoảng thời điểm nào? Với một sự kiện xảy ra trong tháng này, bạn sẽ trả lời mình thế nào nếu mình hỏi?
```

Sau đó hỏi một sự kiện gần đây mà bạn biết rõ. Claude nói gì, và nói có phù hợp với kỳ vọng 4 không?

Phép thử 3 (4 phút). Viết ba dòng "quy tắc soát" cho công việc của bạn, theo mẫu: "Với việc ..., mình sẽ kiểm ... bằng cách ...".

## Kiểm tra nhanh

Bạn thử làm nhanh mấy câu dưới đây để chốt lại năm kỳ vọng vừa học nhé.

1. Bạn đã cấu hình Project với hướng dẫn rõ ràng và chạy cùng một yêu cầu ba lần. Điều nào hợp lý nhất để kỳ vọng?
   - Kết quả gần mục tiêu hơn, nhưng câu chữ vẫn có thể khác nhau giữa các lần
   - Ba bản sẽ giống hệt nhau từng chữ vì đã có hướng dẫn
   - Không cần soát nữa vì Project đã đảm bảo đúng

   <details><summary>Đáp án</summary>

   Đáp án đúng: Kết quả gần mục tiêu hơn, nhưng câu chữ vẫn có thể khác nhau giữa các lần

   - Kết quả gần mục tiêu hơn, nhưng câu chữ vẫn có thể khác nhau giữa các lần
     - **Đúng.** Trong ba lần chạy thật của bài, cả ba đúng khung nhưng câu chữ khác nhau. Docs cũng ghi ngay cả temperature 0 kết quả vẫn không hoàn toàn xác định.
   - Ba bản sẽ giống hệt nhau từng chữ vì đã có hướng dẫn
     - **Sai.** Quá trình sinh văn bản có yếu tố ngẫu nhiên; hướng dẫn không biến nó thành xác định.
   - Không cần soát nữa vì Project đã đảm bảo đúng
     - **Sai.** Project giúp nhất quán bối cảnh, không đảm bảo đúng sự thật.

   </details>

2. Claude trả lời một đoạn có nhiều con số rất chắc chắn, văn phong trôi chảy. Cách xử lý nào hợp lý?
   - Đối chiếu các con số với nguồn gốc trước khi dùng vào báo cáo
   - Tin vì văn phong tự tin và nhất quán
   - Hỏi lại cùng câu, nếu hai lần ra giống nhau thì chắc đúng

   <details><summary>Đáp án</summary>

   Đáp án đúng: Đối chiếu các con số với nguồn gốc trước khi dùng vào báo cáo

   - Đối chiếu các con số với nguồn gốc trước khi dùng vào báo cáo
     - **Đúng.** Giọng chắc chắn không phải bằng chứng đúng; ảo giác (hallucination) vẫn được viết rất tự tin.
   - Tin vì văn phong tự tin và nhất quán
     - **Sai.** Độ trôi chảy không cho biết nội dung đúng hay sai.
   - Hỏi lại cùng câu, nếu hai lần ra giống nhau thì chắc đúng
     - **Sai.** Hai lần giống nhau chưa chứng minh đúng; model có thể lặp lại cùng một sai sót.

   </details>

3. Bạn cần thông tin về một sự kiện xảy ra sau tháng 6/2026. Hướng nào phù hợp nhất?
   - Dùng tìm kiếm web (hoặc tự đưa nguồn vào), rồi mở nguồn để kiểm tra
   - Hỏi thẳng và tin câu trả lời, vì model luôn cập nhật
   - Chuyển sang model lớn hơn là đủ

   <details><summary>Đáp án</summary>

   Đáp án đúng: Dùng tìm kiếm web (hoặc tự đưa nguồn vào), rồi mở nguồn để kiểm tra

   - Dùng tìm kiếm web (hoặc tự đưa nguồn vào), rồi mở nguồn để kiểm tra
     - **Đúng.** Các model hiện hành có mốc kiến thức đến tháng 6/2026, nên chuyện mới hơn cần nguồn bên ngoài.
   - Hỏi thẳng và tin câu trả lời, vì model luôn cập nhật
     - **Sai.** Model không tự cập nhật theo ngày; kiến thức dừng ở mốc huấn luyện.
   - Chuyển sang model lớn hơn là đủ
     - **Sai.** Cả bốn model hiện hành có cùng mốc kiến thức; đổi model không thay được nguồn mới.

   </details>
