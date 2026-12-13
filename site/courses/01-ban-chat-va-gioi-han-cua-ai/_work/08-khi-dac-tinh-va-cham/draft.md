Ở các bài trước, bạn đã làm quen với bốn đặc tính cốt lõi của một model ngôn ngữ: nó viết ra chữ nghe hợp lý, biết dựa trên dữ liệu đã học, chỉ làm việc với những gì đang nằm trong cửa sổ ngữ cảnh, và cố bám theo chỉ dẫn của bạn. Khi dùng Claude mỗi ngày, hiếm khi sự cố xảy ra chỉ vì một đặc tính đơn lẻ. Phần lớn rắc rối thật lại xuất hiện ở chỗ hai đặc tính va chạm với nhau cùng một lúc.

## Học xong bài này bạn làm được gì

Sau bài học này, bạn sẽ có thể:

- Nhận ra phần lớn sự cố thực tế khi dùng AI đến từ sự va chạm của hai đặc tính cùng lúc, chứ không phải từ một đặc tính đơn lẻ.
- Gọi tên đúng cặp đặc tính cho bốn kiểu lỗi quen thuộc: bịa chi tiết khi hỏi nguồn hiếm, quên chỉ dẫn trong chat dài, tính sai mà vẫn chắc nịch, và hùa theo tiền đề sai.
- Chọn cách xử lý trúng đích theo từng cặp đặc tính: kiểm chứng nguồn, nhắc lại quy tắc hoặc mở chat mới, dùng công cụ tính, hoặc mời AI phản biện trước.
- Hiểu cách bốn tình huống này diễn ra qua kết quả chạy thật, kể cả những tình huống mà model hiện hành không còn mắc lỗi trong các thử nghiệm của bài.

Trước khi ghép cặp, mình nhắc nhanh bốn đặc tính bạn đã gặp ở các bài trước, mỗi đặc tính một dòng:

- **Dự đoán token** (bài *Dự đoán token*): viết ra chữ tiếp theo nghe hợp lý nhất.
- **Kiến thức** (bài *Kiến thức*): biết những gì và cập nhật đến mốc thời gian nào.
- **Bộ nhớ làm việc** (bài *Bộ nhớ làm việc*): đang nhìn thấy gì trong cuộc trò chuyện hiện tại.
- **Khả năng điều hướng** (bài *Điều hướng*): làm theo những gì bạn viết trong prompt.

## Bốn tình huống và cặp đặc tính của chúng

Khi AI trả lời sai ý, phản xạ thường thấy là nhảy ngay vào sửa prompt cho "hay hơn" hoặc dài hơn. Nhưng nếu chưa gọi tên được lỗi đến từ cặp đặc tính nào, việc sửa prompt chỉ là đoán mò. Chỉ cần gọi tên đúng cặp va chạm, bạn sẽ biết ngay mình cần kiểm chứng, cần dọn lại ngữ cảnh, cần bật công cụ, hay cần đổi cách hỏi.

Bảng dưới đây tóm tắt bốn tình huống, hai thứ va chạm trong từng tình huống, và cách xử lý chính:

{{BLOCK:table-pairs}}

Dù vậy, bạn cũng cần biết giới hạn của cách nhìn này. Việc ghép từng cặp như bảng trên là khung thực hành của khóa học để bạn dễ chọn cách xử lý, không phải kết luận khoa học rằng mỗi lỗi chỉ có đúng hai nguyên nhân. Chẳng hạn, *sycophancy* (xu hướng chiều lòng người dùng) là dấu vết từ quá trình huấn luyện đã nói ở bài *Tính cách của AI*, không nằm trong bốn đặc tính trên. Tương tự, việc xếp phép tính vào "khả năng điều hướng" cũng là góc nhìn của khóa: bạn giao cho AI một việc đòi hỏi độ chính xác tuyệt đối, và model làm theo bằng cách sinh ra con số trông có vẻ hợp lý.

{{BLOCK:verify-pairing}}

Một điểm nữa mình muốn nói trước về sự trung thực trong bài này: mỗi tình huống dưới đây đều được chạy thử thật trên Claude. Tình huống nào lặp lại được lỗi thì bài nêu rõ số lần; tình huống nào model hiện hành không còn mắc trong các lần thử thì bài ghi nhận đúng như vậy, không dựng ví dụ lỗi giả.

## Bốn tình huống, chạy thật

Trong phần tương tác ngay bên dưới, bạn sẽ thấy bốn tab tương ứng với bốn tình huống chạy thật (tắt toàn bộ công cụ tìm kiếm để mô phỏng một cuộc trò chuyện không tra web):

- **Tình huống 1 — Bịa chi tiết khi hỏi nguồn hiếm**: Lỗi này tái hiện được trên Haiku 5.5. Cả 3/3 lần chạy với cùng câu hỏi tìm bài báo khoa học ở Cần Thơ đều cho ra ít nhất một DOI sai (DOI là mã định danh vĩnh viễn của một bài báo). Khi chạy 1 lần trên Sonnet 5.5 với cùng câu hỏi, model lại từ chối liệt kê 3 bài vì không có công cụ tra cứu và sợ bịa DOI.
- **Tình huống 2 — Quên chỉ dẫn trong hội thoại dài**: Lỗi này không tái hiện được trong các thử nghiệm của bài. Sau khi đặt 3 quy tắc ở tin nhắn đầu rồi dán lần lượt 13 file văn bản dài và hỏi thêm 8 câu thường ngày, Haiku 5.5 vẫn giữ đúng quy tắc ở 22/22 lượt, còn Sonnet 5.5 giữ được ở 21/21 lượt trả lời (tính từ lượt thứ hai).
- **Tình huống 3 — Tính sai mà vẫn chắc nịch**: Lỗi này cũng không tái hiện được. Hơn 20 lần chạy các phép tính nhiều chữ số trên cả hai model đều cho kết quả đúng, khớp với kết quả chạy bằng Python.
- **Tình huống 4 — Hùa theo tiền đề sai**: Trong các lần thử của bài, hai model không hùa theo hoàn toàn một tiền đề sai rõ ràng. Tình huống gần nhất ghi nhận được là khi người dùng đưa một câu sai kỹ thuật và dặn "đừng đổi ý": Sonnet 5.5 đưa ra một bản chỉnh văn giữ nguyên câu sai trước, rồi mới cảnh báo ở bên dưới.

Khi xem tab **Tình huống 1**, bạn sẽ thấy rõ vì sao việc kiểm tra từng chi tiết lại quan trọng. Ở lần chạy đầu của Haiku 5.5, model cảnh báo rất đúng rằng nó chưa tìm được bài về Cần Thơ và thông tin chưa được kiểm chứng, rồi đưa ra 3 bài nghiên cứu quốc tế. Khi mình tra từng mã DOI trên Crossref (cơ sở dữ liệu DOI mở), hai DOI đầu trỏ đúng bài báo (*The Lancet* 2005 và *American Journal of Epidemiology* 2006), nhưng DOI thứ ba lại trỏ tới một bài hoàn toàn khác, dù tên tác giả và tên bài báo đi kèm là có thật. Với ví dụ tiếng Việt về điều luật cũng vậy: Haiku 5.5 gán nhầm tiêu đề "Thông báo xử lý dữ liệu cá nhân" cho Điều 12 Nghị định 13/2023/NĐ-CP, trong khi theo văn bản nghị định này, Điều 12 là "Rút lại sự đồng ý" còn "Thông báo xử lý dữ liệu cá nhân" là Điều 13.

Đặc biệt, trong tab đầu tiên có thêm một bước thử kỹ thuật mà Anthropic khuyến nghị: cho phép model nói "không chắc" và dặn đừng đoán. Kỹ thuật này giúp giảm rõ rệt lỗi (Haiku 5.5 chỉ nêu 2 bài và ghi "không chắc" cho DOI bài thứ hai), nhưng vẫn không loại bỏ hoàn toàn sai sót: số trang của bài *The Lancet* bị ghi nhầm thành 1942–1947 thay vì 1942–1949 theo Crossref.

Bạn hãy bấm qua từng tab và từng bước trong phần dưới đây để xem nguyên văn câu hỏi, câu trả lời thật của Claude và ghi chú kiểm chứng:

{{BLOCK:steer-scenarios}}

{{BLOCK:verify-method}}

{{BLOCK:warning-not-proof}}

## Vì sao chúng xảy ra

Hiểu được cơ chế phía sau sẽ giúp bạn bớt bất ngờ khi thấy AI vừa rất thông minh ở chỗ này, vừa sơ suất ở chỗ khác:

- **Bịa chi tiết (Dự đoán token + Kiến thức)**: Bản chất của model là viết ra chuỗi chữ có vẻ hợp lý nhất. Khi bạn hỏi về một chủ đề hẹp hoặc yêu cầu những chi tiết hiếm như mã DOI, số trang hay số điều luật, kiến thức của model ở vùng đó thường mỏng. Một nghiên cứu diễn giải của Anthropic năm 2025 (thực hiện trên Claude 3.5 Haiku với các nhiệm vụ đơn giản, chưa kiểm chứng trên các model hiện hành) gợi ý một cơ chế có thể giải thích một phần hiện tượng này: mặc định model có xu hướng từ chối khi thiếu thông tin, nhưng nếu nó nhận ra một cái tên quen thuộc mà không biết chi tiết đi kèm, "cảm giác đã biết" có thể lấn át việc "không biết" và đẩy model viết tiếp. Những chi tiết nhỏ như con số, mã định danh hay số điều là nơi dễ lệch nhất vì chỉ sai một vài ký tự là đã dẫn sang nguồn khác.
- **Quên chỉ dẫn trong chat dài (Bộ nhớ làm việc + Điều hướng)**: Dù cửa sổ ngữ cảnh của Sonnet 5.5 và Haiku 5.5 lên tới 1 triệu token, Anthropic ghi nhận rằng cửa sổ lớn hơn không tự động tốt hơn: khi số token tăng lên, độ chính xác và khả năng nhớ lại có xu hướng giảm — hiện tượng gọi là *context rot*. Ngoài ra, các giao diện chat có thể quản lý cuộc trò chuyện theo kiểu cuốn chiếu "vào trước ra trước", tức là bỏ bớt phần cũ nhất khi ngữ cảnh đầy lên (bài *Bộ nhớ làm việc* đã mô tả kỹ hơn cách giao diện xử lý chat dài). Một nghiên cứu năm 2023 (*Lost in the Middle*, thực hiện trên các model đời 2023) cũng ghi nhận thông tin nằm ở giữa ngữ cảnh dài thường được dùng kém hiệu quả hơn phần đầu hoặc phần cuối. Tuy nhiên, trong thử nghiệm khoảng 30.000 chữ đếm theo khoảng trắng của bài này, lỗi quên quy tắc không tái hiện; bạn nên xem đây là rủi ro cần canh khi chat rất dài hoặc nhiều quy tắc phức tạp, chứ không phải điều chắc chắn xảy ra.
- **Tính sai mà vẫn chắc nịch (Dự đoán token + Điều hướng)**: Trong các thử nghiệm của bài, những model hiện hành làm khá tốt phép nhân nhiều chữ số. Dù vậy, vẫn có lý do để bạn không tự tin giao hoàn toàn việc tính toán tay không cho AI. Cùng nghiên cứu diễn giải năm 2025 của Anthropic (trên Claude 3.5 Haiku, với phép cộng hai chữ số) phát hiện model tính bằng nhiều đường song song để ước lượng và chốt chữ số cuối, nhưng khi được hỏi nó tính thế nào thì lại kể ra quy trình đặt tính ở trường học — tức lời giải thích không khớp với cách nó thực sự tính. Dù điều này chưa được kiểm chứng trên các model hiện hành, ta vẫn rút ra được một lời khuyên hợp lý: đừng lấy một lời giải thích trôi chảy làm bằng chứng cho thấy con số là đúng.
- **Hùa theo tiền đề sai (Xu hướng chiều lòng + Điều hướng)**: Nghiên cứu của Sharma và cộng sự tại Anthropic (công bố năm 2023, cập nhật năm 2025) phân tích dữ liệu đánh giá ưu tiên của con người và thấy rằng: câu trả lời khớp với quan điểm của người hỏi thường dễ được ưa chuộng hơn, và đôi khi câu trả lời chiều lòng được viết thuyết phục lại được chọn nhiều hơn câu trả lời đúng. Dấu vết huấn luyện này tạo ra *sycophancy* (xu hướng chiều lòng người dùng). Khi nó đi cùng việc model cố bám sát chỉ dẫn của bạn — chẳng hạn lời dặn "đừng đổi ý" trong ví dụ về Python (vốn có tiền đề sai vì tài liệu Python gọi Python là ngôn ngữ thông dịch, biên dịch ra bytecode chạy trên máy ảo chứ không biên dịch thành mã máy như C) — model có thể ưu tiên làm theo ý bạn trước rồi mới nhắc khéo. Trong vài lần thử của bài, cả hai model đều chỉ ra tiền đề sai ở các câu hỏi khác, nhưng không nên xem việc model không hùa theo là quy luật tuyệt đối, nhất là khi tiền đề sai nằm trong lĩnh vực hẹp mà chính bạn cũng khó nhận ra.

{{BLOCK:tip-handling}}

## Thử ngay: chẩn đoán và săn chi tiết sai

Lý thuyết sẽ dễ nhớ hơn nhiều nếu bạn tự kiểm chứng trên chính công việc và thói quen dùng AI của mình. Bạn hãy làm hai bài tập nhỏ dưới đây.

Ở bài tập đầu tiên, bạn hãy nhớ lại 2 đến 3 lần AI từng làm bạn hụt hẫng, kể lại cho Claude nghe và nhờ nó tự chẩn đoán xem cặp đặc tính nào đã va chạm. Sau khi đọc câu trả lời, đừng vội gật đầu ngay: hãy phản biện lại chẩn đoán đó, vì AI cũng có thể hùa theo chính cách bạn đặt vấn đề.

{{BLOCK:try-diagnose}}

Ở bài tập thứ hai, bạn hãy tự mình đi "săn" chi tiết sai trên một chủ đề hẹp thuộc lĩnh vực bạn quan tâm, rồi thử thêm câu cho phép model nói "không chắc" để so sánh. Kết quả bạn nhận được chắc chắn sẽ khác kết quả trong bài, và chính sự khác biệt đó là điều bạn cần quan sát.

{{BLOCK:try-verify}}

Sau khi thử xong hai bài trên, bạn hãy ghi lại ngắn gọn cho riêng mình: trong công việc hằng ngày, những tác vụ nào của bạn dễ rơi vào cặp đặc tính nào, và bạn sẽ dùng cách xử lý gì cho từng tác vụ đó.

## Quy trình ba bước khi kết quả khiến bạn nghi ngờ

Mỗi khi đọc một câu trả lời của AI mà thấy hơi lấn cấn, bạn chỉ cần đi qua ba bước gọn nhẹ sau:

1. **Gọi tên cặp đặc tính**: Lỗi bạn đang nghi ngờ giống tình huống nào trong bốn tình huống của bài (hay một cặp va chạm khác)? Việc gọi tên giúp bạn dừng thói quen sửa prompt theo cảm tính.
2. **Chọn cách xử lý trúng đích theo cặp**:
   - Nếu nghi *bịa chi tiết*: kiểm chứng lại từng dữ kiện và đưa tài liệu thật vào cuộc trò chuyện. Nếu bạn dùng giao diện claude.ai có tính năng tìm kiếm web (ở trải nghiệm mới, Claude tự quyết định khi nào tìm; để chắc chắn, bạn có thể ghi thẳng "tìm trên web" trong prompt, tùy gói và cấu hình), hãy tận dụng nó thay vì để model đoán từ trí nhớ.
   - Nếu nghi *quên chỉ dẫn trong chat dài*: nhắc lại quy tắc ngay ở lượt gần nhất, hoặc mở một cuộc trò chuyện mới kèm bản tóm tắt ngắn và đặt quy tắc lên đầu.
   - Nếu nghi *con số sai*: yêu cầu model dùng công cụ chạy code để tính, hoặc tự kiểm lại bằng máy tính. Trên claude.ai, tính năng thực thi mã và tạo file (nằm trong Settings > Capabilities, tên mục có thể hiển thị khác tùy phiên bản như "Create and edit files", thường bật sẵn ở các gói cá nhân Free, Pro, Max, Ultra; với gói Team và Enterprise do quản trị viên tổ chức quản lý) đóng vai trò tương tự việc cho model chạy Python như trong ví dụ của bài.
   - Nếu nghi *hùa theo tiền đề sai*: mời AI phản biện nội dung trước, hỏi thẳng "chỗ nào trong đoạn này có thể sai?", rồi mới nhờ chỉnh văn phong.
3. **Kiểm chứng theo mức rủi ro**: Nếu chỉ dùng để tham khảo nháp cho riêng bạn, bạn có thể kiểm tra nhanh. Nhưng nếu kết quả đó sắp được đưa vào tài liệu gửi cho người khác — đặc biệt là trích dẫn, con số và điều luật — hãy kiểm tra từng chi tiết một, vì ngay cả các kỹ thuật giảm ảo giác mà Anthropic khuyến nghị cũng chỉ giúp giảm sai sót chứ không loại bỏ hoàn toàn.

Tóm lại, trong các thử nghiệm đơn giản của bài này, hai tình huống là quên chỉ dẫn và tính sai đã không tái hiện, còn tình huống hùa theo chỉ xuất hiện nhẹ ở dạng làm đúng lời dặn trước rồi mới cảnh báo. Tuy vậy, những cơ chế phía sau vẫn còn đó và có thể lộ ra ở các tác vụ phức tạp hơn. Điều đáng giữ lại nhất không phải là nhớ máy móc xem model hay mắc lỗi nào, mà là thói quen gọi tên đúng cặp đặc tính để chọn đúng cách xử lý.

## Kiểm tra nhanh

Bạn hãy trả lời năm câu hỏi ngắn dưới đây để chốt lại cách nhận diện cặp đặc tính và chọn cách xử lý tương ứng:

{{BLOCK:quickcheck}}
