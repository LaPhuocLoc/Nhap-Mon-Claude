<!-- BLOCK:callout-five -->
::: callout tip Năm kỳ vọng trong một dòng mỗi cái
1. Hai lần hỏi có thể ra hai câu trả lời khác nhau.
2. Văn trôi chảy không chứng minh nội dung đúng.
3. Claude chỉ dựa vào những gì đang nằm trong cuộc trò chuyện (và những gì Memory hay Projects đưa vào).
4. Kiến thức của model dừng ở một mốc; các model hiện hành dừng ở tháng 6/2026.
5. Cài đặt sẵn có thể đưa kết quả về đúng khung hơn, nhưng không bảo đảm giống hệt từng chữ và không thay được bước soát lại.
:::
<!-- /BLOCK -->

<!-- BLOCK:run-project-three -->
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
<!-- /BLOCK -->

<!-- BLOCK:callout-run-caveat -->
::: callout note Chỉ là ba lần chạy
Ở cả ba lần, câu trả lời đúng ba mục và Việc B được gắn mức Cao, nhưng câu chữ thay đổi từ lần này sang lần khác, và nhãn mức rủi ro cho Việc C chỉ xuất hiện ở một lần. Ba lần chạy chưa đủ để kết luận tỉ lệ hay rút ra quy luật; bạn hãy tự chạy trên việc thật của mình. "Việc A, B, C" là nhãn giả định để ví dụ ngắn gọn.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-trust -->
| Loại việc | Gợi ý cách dùng |
| --- | --- |
| Nháp email, gợi ý tiêu đề, ý tưởng để chọn lọc | Dùng thẳng làm nháp, bạn sửa giọng và nội dung |
| Tóm tắt hoặc viết lại tài liệu bạn đã đưa vào | Đối chiếu vài ý chính với bản gốc |
| Số liệu, ngày tháng, tên người, trích dẫn, đường link | Luôn kiểm tra với nguồn gốc trước khi dùng |
| Chuyện xảy ra sau tháng 6/2026 hoặc thông tin hay đổi | Dùng tìm kiếm web (giao diện cũ: bật công tắc; giao diện mới: Claude tự tìm khi thấy hữu ích) rồi mở nguồn, hoặc tự đưa nguồn vào |
| Quyết định lớn về pháp lý, tài chính, sức khỏe | Dùng Claude để hiểu vấn đề và chuẩn bị câu hỏi, rồi hỏi chuyên gia |

Đây là gợi ý của khóa học dựa trên các bài khóa 1, không phải quy định của Anthropic.
<!-- /BLOCK -->

<!-- BLOCK:try-three-tests -->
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
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn đã cấu hình Project với hướng dẫn rõ ràng và chạy cùng một yêu cầu ba lần. Điều nào hợp lý nhất để kỳ vọng?"
  options:
    - { text: "Kết quả gần mục tiêu hơn, nhưng câu chữ vẫn có thể khác nhau giữa các lần", correct: true, explain: "Trong ba lần chạy thật của bài, cả ba đúng khung nhưng câu chữ khác nhau. Docs cũng ghi ngay cả temperature 0 kết quả vẫn không hoàn toàn xác định." }
    - { text: "Ba bản sẽ giống hệt nhau từng chữ vì đã có hướng dẫn", correct: false, explain: "Quá trình sinh văn bản có yếu tố ngẫu nhiên; hướng dẫn không biến nó thành xác định." }
    - { text: "Không cần soát nữa vì Project đã đảm bảo đúng", correct: false, explain: "Project giúp nhất quán bối cảnh, không đảm bảo đúng sự thật." }
- id: q2
  prompt: "Claude trả lời một đoạn có nhiều con số rất chắc chắn, văn phong trôi chảy. Cách xử lý nào hợp lý?"
  options:
    - { text: "Đối chiếu các con số với nguồn gốc trước khi dùng vào báo cáo", correct: true, explain: "Giọng chắc chắn không phải bằng chứng đúng; ảo giác (hallucination) vẫn được viết rất tự tin." }
    - { text: "Tin vì văn phong tự tin và nhất quán", correct: false, explain: "Độ trôi chảy không cho biết nội dung đúng hay sai." }
    - { text: "Hỏi lại cùng câu, nếu hai lần ra giống nhau thì chắc đúng", correct: false, explain: "Hai lần giống nhau chưa chứng minh đúng; model có thể lặp lại cùng một sai sót." }
- id: q3
  prompt: "Bạn cần thông tin về một sự kiện xảy ra sau tháng 6/2026. Hướng nào phù hợp nhất?"
  options:
    - { text: "Dùng tìm kiếm web (hoặc tự đưa nguồn vào), rồi mở nguồn để kiểm tra", correct: true, explain: "Các model hiện hành có mốc kiến thức đến tháng 6/2026, nên chuyện mới hơn cần nguồn bên ngoài." }
    - { text: "Hỏi thẳng và tin câu trả lời, vì model luôn cập nhật", correct: false, explain: "Model không tự cập nhật theo ngày; kiến thức dừng ở mốc huấn luyện." }
    - { text: "Chuyển sang model lớn hơn là đủ", correct: false, explain: "Cả bốn model hiện hành có cùng mốc kiến thức; đổi model không thay được nguồn mới." }
:::
<!-- /BLOCK -->
