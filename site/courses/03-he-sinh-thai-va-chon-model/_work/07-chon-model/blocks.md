<!-- BLOCK:w-effort -->
::: widget predict-reveal
Câu hỏi dự đoán: Claude bỏ sót vài chỉ dẫn trong một việc dài; nên chỉnh effort hay đổi model trước?
{"question": "Bạn giao Claude một việc dài. Claude có đủ tài liệu nhưng bỏ sót vài chỉ dẫn của bạn và kết thúc sớm. Bạn nên chỉnh gì trước?", "choices": ["Đổi ngay sang model mạnh nhất", "Tăng effort, giữ nguyên model", "Giảm effort cho đỡ tốn hạn mức"], "answerIndex": 1, "explain": "Theo hướng dẫn của Anthropic tra ngày 13/12/2026, dấu hiệu bỏ sót chỉ dẫn hoặc kết thúc sớm là lúc tăng effort; chỉnh effort trước, model sau, và chỉ đổi một thiết lập mỗi lần để biết cái nào tạo ra khác biệt. Nếu đã tăng effort mà Claude đã có đủ ngữ cảnh vẫn chưa đạt, việc đổi sang model mạnh hơn là bước kế tiếp hợp lý (đây là gợi ý của khóa, cùng hướng với lời khuyên chọn model lớn hơn khi việc thật sự khó). Giảm effort là hướng ngược lại, dành cho lúc câu trả lời dài dòng mà chất lượng không tăng."}
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-models -->
::: figure diagrams/bon-model.svg
Bốn model Claude hiện hành theo tài liệu tra ngày 13/12/2026: mỗi model một vai, độ trễ tương đối, và gói nào có trong claude.ai. Fable 5.2 và Opus 5.5 không có ở gói Free.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-models -->
::: callout note Bốn model hiện hành (tra ngày 13/12/2026)
Theo tài liệu của Anthropic, mô tả chính thức và độ trễ tương đối của bốn model là: Fable 5.2, dành cho việc suy luận đòi hỏi cao và việc dài (độ trễ vừa); Opus 5.5, dành cho lập trình và công việc tri thức chạy lâu (độ trễ vừa); Sonnet 5.5, "sự kết hợp tốt nhất giữa tốc độ và trí thông minh" (nhanh); Haiku 5.5, dành cho việc khối lượng lớn cần độ trễ thấp như phân loại, trích xuất, định tuyến (nhanh nhất). Cả bốn có context window 1 triệu token, và thông tin đáng tin đến khoảng tháng 6/2026. Độ trễ thật còn phụ thuộc độ dài prompt, độ dài câu trả lời và effort. Tên và phiên bản model đổi nhanh; hãy nhìn menu model cạnh nút gửi trên tài khoản của bạn (tên mục có thể khác). Nguồn: platform.claude.com, trang "Models overview".
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-effort -->
::: callout note Effort trong claude.ai (tra ngày 13/12/2026)
Bấm tên model cạnh nút gửi, rồi chọn "Effort" (tên mục có thể khác). Các mức: Low và Medium cho việc thường ngày, giúp dùng được lâu hơn trong hạn mức; High là mức cân bằng tốt giữa chất lượng và tốc độ; Extra high dành cho việc lập trình và tác vụ dài, chỉ hiện ở một số model; Max là kỹ lưỡng nhất. Mỗi model có một mức khuyến nghị được đánh dấu "Default" trong menu, và danh sách mức hiện ra có thể khác nhau tùy model. Anthropic gợi ý dùng mức mặc định cho phần lớn việc, thử thêm một mức thấp hơn trên việc quen thuộc rồi so tốc độ, độ đầy đủ và lượng bạn phải sửa. Dấu hiệu effort quá thấp: Claude bỏ sót chỉ dẫn hoặc dừng sớm. Dấu hiệu effort quá cao: câu trả lời dài hơn mà chất lượng không tăng. Công tắc "Thinking" là thiết lập riêng; trên Fable 5.2 và Opus 5.5, Claude luôn suy nghĩ nên không có công tắc, và muốn giảm thì hạ effort.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-start -->
::: callout tip Bắt đầu từ model nào? Câu trả lời hiện hành, tra ngày 13/12/2026
Bạn có thể từng đọc nơi khuyên "bắt đầu từ Sonnet" và nơi khác khuyên "bắt đầu từ Opus". Hướng dẫn hiện hành của Anthropic không mâu thuẫn, nó phụ thuộc gói và mặc định của bạn:

- Nếu menu của bạn có Opus và Opus là model mặc định (theo Claude Academy, đó là mặc định trên Pro, Max, Ultra và Team; trang này không ghi ngày nên hãy nhìn menu của bạn): bắt đầu với Opus 5.5 ở effort mặc định.
- Nếu mặc định của bạn là Sonnet, hoặc bạn dùng gói Free (chỉ có Sonnet và Haiku): bắt đầu với Sonnet 5.5.
- Việc đơn giản, khối lượng lớn, cần nhanh (phân loại, trích xuất): Haiku 5.5.
- Đã chỉnh effort mà Opus vẫn chưa đạt ở việc khó: thử cùng việc đó trên Fable 5.2 nếu gói cho phép, rồi so kết quả.

Thứ tự chỉnh: giữ mặc định, đổi effort, rồi mới đổi model. Trên gói Free, thay "lên Opus" bằng "tăng effort và chia việc thành các bước nhỏ" vì gói Free không có Opus.
:::
<!-- /BLOCK -->

<!-- BLOCK:fig-matrix -->
::: figure diagrams/ma-tran-chon-model.svg
Ma trận gợi ý khởi điểm: hàng là thời gian bạn mất nếu không có AI, cột là mức rõ ràng của đầu ra; mỗi ô là model nên thử trước. Đây là gợi ý của khóa học, không phải bảng chính thức của Anthropic.
:::
<!-- /BLOCK -->

<!-- BLOCK:table-matrix -->
| Nếu không có AI bạn mất | Đầu ra rõ ràng (có khuôn, kiểm được) | Có vài hướng đi | Mở, cần phán đoán |
| --- | --- | --- | --- |
| Vài phút | Haiku 5.5 hoặc Sonnet 5.5 | Sonnet 5.5 | Opus 5.5 (Free: Sonnet 5.5, effort cao hơn) |
| Khoảng một giờ | Sonnet 5.5; Haiku 5.5 nếu làm hàng loạt | Opus 5.5 (Free: Sonnet 5.5) | Opus 5.5; chưa đạt thì thử Fable 5.2 (Free: Sonnet 5.5, chia nhỏ việc) |
| Nửa ngày trở lên | Sonnet 5.5 hoặc Opus 5.5 | Opus 5.5 (Free: Sonnet 5.5, chia nhỏ việc) | Opus 5.5, rồi Fable 5.2 nếu chưa đạt (Free: Sonnet 5.5, chia nhỏ việc) |

Ví dụ cho từng ô: tách 40 địa chỉ email khỏi một đoạn văn (vài phút, rõ ràng); phân loại 300 email theo ba nhóm (một giờ, rõ ràng, hàng loạt); soạn bản tóm tắt một trang từ ba báo cáo (một giờ, vài hướng đi); phân tích một thị trường mới chưa có khuôn (nửa ngày, mở). Đây là ví dụ của người soạn, không phải số đo.
<!-- /BLOCK -->

<!-- BLOCK:callout-limits -->
::: callout note Hạn mức theo gói (tra ngày 13/12/2026)
Theo trang giá và Help Center của Claude, hạn mức gồm giới hạn phiên đặt lại sau mỗi 5 giờ và giới hạn tuần; claude.ai, Claude Code và Claude Desktop dùng chung một hạn mức. Gói Free: chỉ có Sonnet và Haiku (không có Opus và Fable), hạn mức giới hạn theo 5 giờ và theo tuần. Gói Pro: có thêm Opus, hạn mức nhiều hơn Free; Fable chạy bằng usage credits (không nằm trong hạn mức gói). Gói Max: có cả bốn model, trang giá ghi mức dùng gấp 5 lần Pro, và Fable dùng được tới 50% hạn mức tuần. Gói Ultra: có cả bốn model, mức dùng tuần gấp 10 lần Pro, tài khoản đã xác minh không có giới hạn 5 giờ, Fable cũng tới 50% hạn mức tuần. Một số gói có thêm giới hạn tuần riêng cho Fable. Các trang chính thức không đưa số tin nhắn cụ thể; xem mức dùng của bạn ở Settings > Usage (tên mục có thể khác). Gói Team và Enterprise tính theo loại ghế: ghế standard dùng Fable bằng usage credits như Pro; ghế premium dùng được tới 50% hạn mức tuần như Max và Ultra (Enterprise theo lượng dùng tính giá API). Giá tiền các gói đổi thường xuyên nên bài không nêu.
:::
<!-- /BLOCK -->

<!-- BLOCK:callout-cost -->
::: callout note Hai lớp chi phí: trên mỗi token và trên mỗi tác vụ
Đơn giá API tham khảo (mỗi triệu token output, tra ngày 13/12/2026): Fable 5.2 là 40 đô la, Opus 5.5 là 20 đô la, Sonnet 5.5 là 10 đô la, Haiku 5.5 từ 0,50 đô la. Nghĩa là mỗi token của Fable đắt gấp đôi Opus và gấp bốn Sonnet. Bạn dùng claude.ai nên không trả theo token, nhưng tỉ lệ này phản ánh model nào "ngốn" hạn mức nhanh hơn trên cùng một khối lượng. Mình tính thử cho ví dụ chạy thật ở việc B: nhân số token output với đơn giá thì ra khoảng 0,0005 đô la cho Haiku (1053 token), 0,0055 cho Sonnet (553 token), 0,0144 cho Opus (718 token) và 0,0286 cho Fable (714 token). Đây là phép tính của mình từ giá công bố, chưa tính token input, không phải hóa đơn. Điều nó cho thấy: ở một việc đơn giản, model nhỏ dùng nhiều token hơn vẫn rẻ hơn. Còn câu "model mạnh có thể rẻ hơn trên mỗi tác vụ" của Anthropic chỉ đúng khi model mạnh hơn xong việc khó trong ít lượt hơn; ví dụ chỉ một lượt này không chứng minh được điều đó. Bạn tự kiểm bằng cách đếm số lượt chỉnh ở mục "Thử ngay".
:::
<!-- /BLOCK -->

<!-- BLOCK:run-compare -->
Ví dụ chạy thật (ngày 13/12/2026, qua dòng lệnh Claude Code với `--tools ""`, prompt kiểu chat, không đặt effort nên mỗi model ở mức mặc định của công cụ). Mỗi cấu hình chạy một lần, riêng Haiku ở việc A chạy ba lần. Thời gian là con số công cụ báo cho đúng lần chạy đó.

**Việc A: đầu ra rõ ràng.** Prompt:

```
Phân loại 6 email sau vào đúng một nhóm: "Hóa đơn", "Khiếu nại", "Hỏi thông tin". Chỉ trả về danh sách theo dạng "số thứ tự: nhóm", không giải thích.

1. Anh chị cho em xin bản scan hóa đơn tháng 10 để bên em làm quyết toán.
2. Hàng giao tuần trước bị móp thùng và thiếu 2 bộ, bên mình yêu cầu đổi.
3. Cho mình hỏi cửa hàng có nhận in theo mẫu riêng không, tối thiểu bao nhiêu bộ?
4. Hóa đơn số 0048 ghi sai mã số thuế, nhờ bên chị xuất lại.
5. Đơn hàng của tôi đã trễ 10 ngày mà chưa ai trả lời, tôi rất không hài lòng.
6. Bên anh có làm việc vào thứ Bảy không ạ?
```

Haiku 5.5, lần 1 (1,1 giây):

```
1: Hỏi thông tin
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

Haiku 5.5, lần 2 (2,0 giây) và lần 3 (2,0 giây) cho cùng một kết quả:

```
1: Hóa đơn
2: Khiếu nại
3: Hỏi thông tin
4: Hóa đơn
5: Khiếu nại
6: Hỏi thông tin
```

Sonnet 5.5 (1,1 giây) và Opus 5.5 (1,5 giây), mỗi model một lần, cũng cho đúng kết quả như lần 2 của Haiku.

Email số 1 hơi mơ hồ vì vừa là xin thông tin vừa nói về hóa đơn, và mình xếp nó vào "Hóa đơn". Ở lần đầu, Haiku xếp nó vào "Hỏi thông tin"; hai lần sau thì khác. Mình không kết luận Haiku "kém" hay "tốt" từ ba lần thử: đây chỉ là biến thiên giữa các lần chạy, và lý do để bạn luôn kiểm lại một mẫu kết quả khi làm hàng loạt.

**Việc B: cần đặt giả định.** Prompt:

```
Mình cần chọn một trong hai báo giá để in 500 bộ tài liệu đào tạo nội bộ.
Báo giá A: 48.000 đồng/bộ, đã bao gồm VAT 8%, phí giao hàng 300.000 đồng, giao trong 7 ngày.
Báo giá B: 44.000 đồng/bộ, chưa bao gồm VAT 10%, miễn phí giao hàng, giao trong 5 ngày.
Tính tổng chi phí của mỗi báo giá, nêu rõ giả định nào bạn phải đặt ra, và cho biết mình nên chọn báo giá nào. Trả lời dưới 150 từ.
```

Đáp án chuẩn mình tính: A là 24.300.000 đồng, B là 24.200.000 đồng. Cả bốn model tính đúng hai con số này và cùng khuyên chọn B. Dưới đây là hai câu trả lời nguyên văn để bạn thấy chỗ khác nhau.

Haiku 5.5 (5,3 giây; 1053 token output, trong đó khoảng 600 token là phần suy nghĩ):

```
**Tổng chi phí (500 bộ):**

- **Báo giá A:** 48.000 × 500 = 24.000.000 đồng (đã gồm VAT) + phí giao 300.000 = **24.300.000 đồng**
- **Báo giá B:** 44.000 × 500 = 22.000.000 đồng + VAT 10% (2.200.000) = **24.200.000 đồng**, miễn phí giao hàng

**Giả định:**
1. Giá A đã gồm VAT 8%, và phí giao 300.000 không chịu thêm thuế.
2. VAT 10% của B tính trên toàn bộ 22.000.000 đồng.
3. Không có phát sinh khác (phí thiết kế, giao nhiều điểm, chi phí tăng giá).
4. Chất lượng in hai bên tương đương.

**Nên chọn báo giá B.** Tổng chi phí thấp hơn 100.000 đồng và giao nhanh hơn 2 ngày. Nếu phí giao của A chưa gồm VAT, khoản chênh lệch còn lớn hơn một chút.

Trước khi chốt, bạn nên xác nhận với nhà cung cấp B rằng giá 44.000 chưa gồm VAT và không có phí phát sinh nào khác.
```

Opus 5.5 (7,0 giây; 718 token output, trong đó khoảng 255 token là phần suy nghĩ):

```
# Chọn báo giá B: rẻ hơn 100.000 đồng và giao sớm hơn 2 ngày

**Tổng chi phí cho 500 bộ**
- **A:** 500 × 48.000 + 300.000 = **24.300.000 đồng**
- **B:** 500 × 44.000 × 1,1 = **24.200.000 đồng**

**Giả định mình đặt ra**
1. Phí giao 300.000 đồng của A là số tiền cuối cùng phải trả, không cộng thêm VAT.
2. Hai bên in cùng quy cách: giấy, số trang, màu, đóng gáy.
3. Không có phí ẩn như thiết kế hay phí làm bản in.
4. Hai bên đều xuất hóa đơn VAT.
5. Công ty bạn không khấu trừ VAT đầu vào. Nếu có khấu trừ thì so giá chưa VAT: A khoảng 22,5 triệu, B 22 triệu. B vẫn rẻ hơn.

**Lưu ý:** Chênh lệch chỉ 100.000 đồng, nên hãy kiểm tra giả định 2 và 3 với cả hai nhà in trước khi chốt. Nếu chất lượng A tốt hơn rõ rệt thì khoản chênh này không đáng kể.
```

Sonnet 5.5 (4,4 giây; 553 token output) và Fable 5.2 (6,9 giây; 714 token output) cũng đều nêu trường hợp công ty được khấu trừ VAT; Haiku 5.5 thì không. Ở lần chạy này sự khác biệt giữa các model nằm ở độ đầy đủ của giả định chứ không phải ở phép tính, và đó là một lần chạy cho mỗi model.

Bảng tóm tắt (một lần chạy mỗi cấu hình, riêng việc A của Haiku là ba lần):

| Model | Việc A: thời gian | Việc B: thời gian | Việc B: token output (suy nghĩ) | Việc B: có nêu trường hợp khấu trừ VAT |
| --- | --- | --- | --- | --- |
| Haiku 5.5 | 1,1 / 2,0 / 2,0 giây | 5,3 giây | 1053 (603) | Không |
| Sonnet 5.5 | 1,1 giây | 4,4 giây | 553 (0) | Có |
| Opus 5.5 | 1,5 giây | 7,0 giây | 718 (255) | Có |
| Fable 5.2 | không chạy | 6,9 giây | 714 (330) | Có |

Đừng đọc bảng này như bảng xếp hạng. Tài liệu của Anthropic xếp Haiku nhanh nhất, nhưng ở lần chạy việc B này Sonnet lại xong trước Haiku, và Haiku dùng 603 token suy nghĩ; với một lần chạy, bài chưa kết luận nguyên nhân. Tài liệu cũng nói độ trễ thật phụ thuộc độ dài prompt, độ dài câu trả lời và effort.
<!-- /BLOCK -->

<!-- BLOCK:w-pick -->
::: widget predict-reveal
Câu hỏi dự đoán: mỗi tuần bạn phân loại 300 email khách hàng vào ba nhóm cố định; bạn chọn model nào để bắt đầu?
{"question": "Mỗi tuần bạn phải phân loại khoảng 300 email khách hàng vào ba nhóm cố định (Hóa đơn, Khiếu nại, Hỏi thông tin). Bạn bắt đầu với model nào?", "choices": ["Fable 5.2, vì việc nào quan trọng cũng nên dùng model mạnh nhất", "Haiku 5.5 hoặc Sonnet 5.5, rồi kiểm tra một mẫu kết quả", "Opus 5.5 ở effort Max cho chắc"], "answerIndex": 1, "explain": "Việc có ba nhóm cố định, đầu ra rõ ràng và làm hàng loạt đúng là chỗ Anthropic mô tả cho Haiku 5.5 (phân loại, trích xuất, định tuyến), còn Sonnet 5.5 là lựa chọn an toàn nếu bạn muốn chắc hơn. Fable và Opus ở effort cao tốn nhiều hạn mức hơn mà việc có khuôn cố định thường chưa cần đến chúng; hãy kiểm tra một mẫu để biết chắc. Ví dụ chạy thật ở bài cho thấy vì sao vẫn phải kiểm tra một mẫu: ở một trong ba lần thử, Haiku xếp sai email mơ hồ số 1 so với đáp án của mình, còn hai lần sau thì đúng. Nếu mẫu kiểm tra có nhiều lỗi, hãy tăng effort trước, rồi mới lên model lớn hơn."}
:::
<!-- /BLOCK -->

<!-- BLOCK:try-compare -->
**Việc cần chuẩn bị.** Chọn hai việc thật của bạn (hoặc dùng việc B ở trên làm việc gọn, và một việc dài do bạn tự chọn). Trước khi chạy, viết một dòng "thế nào là đạt" cho mỗi việc.

**Cách chạy.** Mở chat mới cho từng lần chạy, cùng prompt, cùng file, ở effort mặc định. Gói Free: so Haiku 5.5 với Sonnet 5.5. Gói trả phí: so Opus 5.5 với Sonnet 5.5 (muốn thêm Fable 5.2 thì cân nhắc hạn mức của bạn trước). Chọn model ở tên model cạnh nút gửi (tên mục có thể khác).

**Prompt mẫu cho việc gọn** (dán nguyên):

```
Mình cần chọn một trong hai báo giá để in 500 bộ tài liệu đào tạo nội bộ.
Báo giá A: 48.000 đồng/bộ, đã bao gồm VAT 8%, phí giao hàng 300.000 đồng, giao trong 7 ngày.
Báo giá B: 44.000 đồng/bộ, chưa bao gồm VAT 10%, miễn phí giao hàng, giao trong 5 ngày.
Tính tổng chi phí của mỗi báo giá, nêu rõ giả định nào bạn phải đặt ra, và cho biết mình nên chọn báo giá nào. Trả lời dưới 150 từ.
```

**Bảng ghi chép** (chép vào ghi chú của bạn):

```
| Việc | Model | Effort | Số lượt chỉnh để dùng được | Mất khoảng bao lâu | Ghi chú: sót gì, thừa gì |
| ---- | ----- | ------ | -------------------------- | ------------------ | ------------------------ |
```

**Cách đọc kết quả.** Nếu hai model đi tới đích với số lượt tương đương, giữ model nào bạn thấy tiết kiệm hơn cho dạng việc đó. Nếu một bên cần ít lượt hơn hoặc phát hiện ra chi tiết quan trọng hơn, chọn model đó cho dạng việc tương tự. Nhớ rằng lần chạy của bạn có thể khác mình, và mỗi lần chạy lại cũng có thể khác. Sau đó thử thêm: giữ nguyên model, hạ effort một mức, xem chất lượng có giữ được không. Mỗi lần chỉ đổi một thiết lập.
<!-- /BLOCK -->

<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn dùng gói Free và cần soạn một email trả lời khách hàng, việc vài phút. Theo hướng dẫn hiện hành (tra ngày 13/12/2026), bạn nên bắt đầu thế nào?"
  options:
    - { text: "Bắt đầu với Sonnet 5.5 ở mức effort mặc định; nếu chưa đạt thì tăng effort trước, và nếu việc đơn giản khối lượng lớn thì Haiku 5.5 cũng hợp.", correct: true, explain: "Gói Free chỉ có Sonnet và Haiku, và hướng dẫn nói nếu mặc định của bạn là Sonnet thì cứ bắt đầu từ đó." }
    - { text: "Chọn Fable 5.2 vì là model mạnh nhất.", correct: false, explain: "Theo trang giá và Help Center, Fable không có trên gói Free." }
    - { text: "Chọn Opus 5.5 vì tài liệu luôn khuyên bắt đầu từ Opus.", correct: false, explain: "Opus cũng không có ở gói Free; và lời khuyên bắt đầu từ Opus áp dụng khi Opus có trong menu và là mặc định của bạn." }
- id: q2
  prompt: "Claude có đủ tài liệu nhưng bỏ sót vài chỉ dẫn và dừng sớm ở một việc dài. Bước đầu tiên hợp lý theo Anthropic là gì?"
  options:
    - { text: "Tăng effort, giữ nguyên model, rồi kiểm tra lại.", correct: true, explain: "Bỏ sót chỉ dẫn hoặc kết thúc sớm là dấu hiệu effort thấp; chỉnh effort trước, đổi model sau." }
    - { text: "Giảm effort cho Claude làm gọn hơn.", correct: false, explain: "Giảm effort dành cho lúc câu trả lời dài dòng mà chất lượng không tăng." }
    - { text: "Đổi ngay sang Haiku 5.5 để chạy nhanh hơn.", correct: false, explain: "Đổi sang model nhỏ hơn không giải quyết việc bỏ sót chỉ dẫn ở một việc dài." }
- id: q3
  prompt: "Vì sao Anthropic nói model mạnh hơn có thể có chi phí trên mỗi tác vụ thấp hơn dù đơn giá trên mỗi token cao hơn?"
  options:
    - { text: "Ở việc khó, model mạnh thường xong trong ít lượt hơn, nên tổng token cả tác vụ có thể ít hơn; điều này cần tự kiểm trên việc của bạn.", correct: true, explain: "Ở việc đơn giản thì model nhỏ rẻ hơn mà không mất chất lượng, nên không có quy tắc chung." }
    - { text: "Vì model mạnh luôn dùng ít token hơn model nhỏ ở mọi việc.", correct: false, explain: "Ví dụ chạy thật của bài có trường hợp Haiku dùng nhiều token output hơn Sonnet, và cả ví dụ cũng chỉ là một lần chạy." }
    - { text: "Vì model mạnh miễn phí trên mọi gói.", correct: false, explain: "Fable và Opus tiêu hao hạn mức nhiều hơn, và Fable còn chạy bằng usage credits trên một số gói." }
- id: q4
  prompt: "Theo Help Center (tra ngày 13/12/2026), điều nào đúng về Fable 5.2 trên gói Pro?"
  options:
    - { text: "Có, nhưng không nằm trong hạn mức gói; dùng bằng usage credits.", correct: true, explain: "Max và Ultra được dùng Fable tới 50% hạn mức tuần, còn Pro dùng usage credits." }
    - { text: "Không có Fable trên mọi gói trả phí.", correct: false, explain: "Fable có trên Pro, Max, Ultra, Team và Enterprise, chỉ không có trên Free." }
    - { text: "Pro được dùng Fable tới 50% hạn mức tuần như Max.", correct: false, explain: "Quyền 50% hạn mức tuần áp dụng cho Max, Ultra và ghế premium của Team; Pro dùng usage credits." }
- id: q5
  prompt: "Ở ví dụ chạy thật phân loại 6 email, Haiku xếp sai email số 1 ở lần đầu, nhưng đúng ở hai lần sau. Rút ra nào hợp lý nhất?"
  options:
    - { text: "Kết quả có thể khác giữa các lần chạy, nên khi làm hàng loạt hãy kiểm tra một mẫu; ba lần thử chưa đủ để nói Haiku kém hay tốt.", correct: true, explain: "Đây là biến thiên giữa các lần chạy trên một email mơ hồ." }
    - { text: "Haiku không dùng được cho việc phân loại.", correct: false, explain: "Hai trong ba lần Haiku cho kết quả như đáp án, và tài liệu mô tả Haiku cho việc như phân loại." }
    - { text: "Chỉ cần chạy một lần là đủ vì máy tính luôn cho cùng kết quả.", correct: false, explain: "Chính ví dụ cho thấy cùng prompt có thể ra kết quả khác nhau giữa các lần chạy." }
:::
<!-- /BLOCK -->
