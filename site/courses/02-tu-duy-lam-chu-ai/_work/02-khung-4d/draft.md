## Học xong bài này bạn làm được gì

Nếu bạn từng nhờ AI làm một việc mà thấy lúc thì kết quả rất ưng, lúc lại sai ý hoàn toàn, vấn đề thường không nằm ở câu lệnh dài hay ngắn, mà ở cách bạn phối hợp với AI. Trong bài này, mình sẽ giới thiệu với bạn khung 4D để việc làm với AI bớt cảm tính hơn.

Học xong bài này, bạn sẽ:

- Gọi tên và giải thích được bốn chữ D: Delegation (giao việc), Description (mô tả), Discernment (thẩm định) và Diligence (chịu trách nhiệm).
- Vẽ lại được vòng lặp 4D từ trí nhớ và biết khi kết quả chưa đạt thì cần quay về bước nào.
- Đặt một việc có thật bạn từng nhờ AI vào khung 4D để nhìn ra chữ D mình làm yếu nhất.
- Hiểu vì sao Discernment là bước rất dễ bị bỏ qua khi AI trả về một sản phẩm trông đã hoàn chỉnh.

## Khung 4D từ đâu ra

Khung 4D xuất phát từ AI Fluency Framework do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) xây dựng. Anthropic hợp tác để giảng dạy khung này trên Anthropic Academy, như mình đã nhắc qua phần ghi nguồn ở bài giới thiệu. Tài liệu và video của khóa AI Fluency được phát hành theo giấy phép CC BY-NC-SA 4.0, và phần phóng tác trong khóa học này cũng được chia sẻ theo giấy phép CC BY-NC-SA 4.0.

Trong khung này, AI fluency được hiểu là khả năng làm việc với AI một cách hiệu quả, hiệu suất, có đạo đức và an toàn. Bốn chữ D không phải bốn bước đứng rời rạc làm xong một lần là hết, mà là bốn năng lực liên kết chặt chẽ với nhau, trong đó mỗi chữ D lại gồm ba kỹ năng con.

Điều quan trọng nhất mình muốn bạn nhớ là: đây không phải một bộ mẹo viết prompt. Khung 4D vẫn giữ nguyên giá trị kể cả khi bạn đổi sang model AI khác, bởi vì nó nói về phần việc và quyết định của con người chứ không phụ thuộc vào câu chữ chiều lòng máy.

## Bốn chữ D: tên tiếng Anh, nghĩa tiếng Việt

Để giữ thống nhất xuyên suốt khóa học, mình sẽ dùng tên tiếng Anh (`Delegation`, `Description`, `Discernment`, `Diligence`) làm tên chính. Nghĩa tiếng Việt tương ứng (`giao việc`, `mô tả`, `thẩm định`, `chịu trách nhiệm`) sẽ được đặt trong ngoặc ở lần xuất hiện đầu tiên trong mỗi bài và trong bảng thuật ngữ; từ các lần sau trong bài, mình sẽ chỉ gọi tên tiếng Anh. Các tên tiếng Việt này được chọn để bám sát nghĩa gốc — chẳng hạn `Diligence` ở đây là chịu trách nhiệm về sản phẩm cuối cùng và cách mình dùng AI, chứ không phải "sự chăm chỉ". Thông tin về giấy phép CC BY-NC-SA 4.0 của tài liệu, video khóa AI Fluency và phần phóng tác trong khóa học này cũng được ghi chú lại ngay bên dưới để bạn tiện tra cứu.

{{BLOCK:note-thuat-ngu}}

Nếu vẽ thành sơ đồ để dễ nhớ, bạn có thể hình dung ba bước `Delegation` → `Description` → `Discernment` nối tiếp nhau thành một vòng lặp: khi kiểm tra thấy kết quả chưa đạt, bạn quay lại `Description` để nói rõ hơn, hoặc quay hẳn về `Delegation` nếu nhận ra việc này không hợp để giao cho AI. Còn `Diligence` bao quanh cả ba bước đó, nhắc mình luôn giữ vai trò chịu trách nhiệm từ đầu đến cuối.

{{BLOCK:fig-khung-4d}}

Bảng dưới đây tóm tắt câu hỏi cốt lõi mà từng chữ D giải quyết, ba kỹ năng hoặc khía cạnh con đi kèm, cùng ví dụ minh họa với sản phẩm Pocket Ledger của khóa học:

- **Delegation**: Quyết định xem có nên dùng AI không, dùng lúc nào và giao phần việc gì cho AI thay vì tự làm; gồm ba kỹ năng con là Problem Awareness, Platform Awareness và Task Delegation.
- **Description**: Truyền đạt rõ ý tưởng, yêu cầu và các ràng buộc cho AI; gồm ba kỹ năng con là Product Description (mô tả sản phẩm cần có), Process Description (mô tả quy trình thực hiện) và Performance Description (mô tả cách AI nên cư xử).
- **Discernment**: Đánh giá có phản biện những gì AI tạo ra ở cả ba khía cạnh là đầu ra, quá trình thực hiện và hành vi của AI.
- **Diligence**: Chịu trách nhiệm về cách mình dùng AI và kết quả cuối cùng; gồm ba kỹ năng con là Creation Diligence, Transparency Diligence và Deployment Diligence.

{{BLOCK:table-4d}}

Trong lộ trình sắp tới, bài 3 sẽ đi sâu vào `Delegation` và bài 4 sẽ đi sâu vào `Description`. Hai chữ D còn lại là `Discernment` và `Diligence` sẽ xuất hiện xuyên suốt các bài và bạn sẽ dùng nhiều hơn nữa ở khóa 4.

## Một việc đi qua cả bốn chữ D

Để bạn dễ hình dung bốn chữ D phối hợp với nhau thế nào trong thực tế, mình cùng thử đặt một việc mẫu vào khung: thêm tính năng ngân sách tháng cho Pocket Ledger. Lưu ý là ví dụ dưới đây được minh họa bằng sản phẩm của khóa học để bạn dễ theo dõi, không phải kết quả chạy thật trên hệ thống.

{{BLOCK:table-vi-du-4d}}

Khi đi qua đủ bốn chữ D, công việc của bạn và phần việc của AI tách bạch rất rõ ràng:

- **Delegation**: Bạn là người tự quyết quy tắc của ngân sách tháng (chẳng hạn chi tiêu chạm mức nào thì báo), còn Claude chỉ nhận nhiệm vụ nháp phương án thực hiện.
- **Description**: Thay vì nói chung chung, bạn mô tả rõ "tháng" ở đây tính như thế nào và thế nào là "sắp hết" để Claude không tự suy đoán.
- **Discernment**: Khi Claude đưa ra phương án, bạn không gật đầu ngay mà tự kiểm tra lại bằng một ví dụ có con số cụ thể xem cách tính có đúng với quy tắc bạn đặt ra không.
- **Diligence**: Khi đưa tính năng này vào Pocket Ledger, bạn là người đứng tên chịu trách nhiệm cuối cùng và ghi rõ phần nào có AI hỗ trợ.

Điểm hay nhất của vòng lặp này nằm ở lúc kết quả chưa ưng ý. Nếu ở bước `Discernment` bạn phát hiện lỗi, bạn có hai đường quay lui rõ ràng: quay về `Description` nếu nhận ra mình mô tả chưa đủ chi tiết, hoặc quay về `Delegation` nếu thấy việc này ngay từ đầu không nên giao cho AI làm thay. Mình không đẩy lỗi cho "AI dở", mà biết chính xác cần chỉnh lại ở bước nào.

## Dữ liệu cho thấy bước nào hay bị bỏ qua

Trong báo cáo *The AI Fluency Index* công bố ngày 23/2/2026, Anthropic đã phân tích 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai diễn ra trong một tuần (từ ngày 20 đến 26/1/2026). Con số rút ra rất đáng suy nghĩ: việc người dùng lặp lại và tinh chỉnh yêu cầu cực kỳ phổ biến (85,7% cuộc trò chuyện), nhưng hành vi kiểm chứng lại các sự kiện và nhận định quan trọng lại rất hiếm, chỉ chiếm 8,7%.

{{BLOCK:predict-reveal-chi-so}}

Thú vị hơn nữa là khi nhìn riêng vào nhóm "builder" — những cuộc trò chuyện tạo ra một sản phẩm cụ thể như code, tài liệu hay công cụ (chiếm 12,3%, tương đương 1.209 cuộc trò chuyện). Nhóm này chỉ dẫn cho AI kỹ hơn rõ rệt: họ làm rõ mục tiêu cao hơn 14,7 điểm phần trăm, nêu định dạng mong muốn cao hơn 14,5 điểm phần trăm và đưa ví dụ cao hơn 13,4 điểm phần trăm. Thế nhưng, họ lại kiểm tra ít hơn: khả năng nhận ra AI thiếu ngữ cảnh thấp hơn 5,2 điểm phần trăm, kiểm chứng sự kiện thấp hơn 3,7 điểm phần trăm và chất vấn lập luận của AI thấp hơn 3,1 điểm phần trăm. Tác giả báo cáo gợi ý rằng có thể khi nhìn thấy một sản phẩm trông bóng bẩy, người dùng dễ tưởng mọi thứ đã xong, hoặc họ tự kiểm tra ở bên ngoài khung chat.

Tuy vậy, khi đọc các con số này, mình cần nhớ rõ giới hạn của dữ liệu để không vội kết luận quan hệ nhân quả. Mẫu chỉ thu thập trong một tuần trên Claude.ai và nghiêng về nhóm người dùng sớm; nghiên cứu chỉ quan sát được 11 trên 24 hành vi của khung 4D (những hành vi liên quan đến sử dụng có trách nhiệm thường diễn ra ngoài khung chat nên không đo được). Ngoài ra, cách chấm có/không có thể bỏ sót các biểu hiện một phần, và cũng không ghi nhận được lúc người dùng tự kiểm tra trong đầu hay mang kết quả ra chạy thử bên ngoài.

{{BLOCK:note-gioi-han-mau}}

Cách đọc đúng nhất là xem đây như bức tranh của một nhóm người dùng tại một thời điểm, chứ không phải bộ mặt của "người dùng AI nói chung". Với riêng bạn, điều đáng rút ra là: hãy thử để ý xem bước `Discernment` của mình có vô tình bị bỏ qua mỗi khi AI trả về một kết quả trông đã hoàn chỉnh và mượt mà hay không.

## Thử ngay: gắn 4D vào một việc có thật của bạn

Bây giờ bạn thử áp dụng ngay khung 4D vào chính trải nghiệm của mình. Hãy chọn một việc gần đây bạn từng nhờ AI làm, hoặc một việc bạn sắp định nhờ. Viết nhanh mỗi chữ D một dòng ngắn: ở bước đó bạn đã làm gì, hoặc bước nào bạn chưa hề làm.

Nếu chưa nghĩ ra việc nào ngay lúc này, bạn có thể dùng luôn tình huống gợi ý: "nhờ Claude viết một email xin dời hạn nộp báo cáo".

Sau khi viết xong bốn dòng, bạn mở `claude.ai`, dán phần ghi chú của mình kèm prompt gợi ý dưới đây để Claude chỉ ra chữ D bạn làm yếu nhất và hỏi lại bạn đúng 3 câu.

{{BLOCK:try-4d}}

Khi Claude đặt 3 câu hỏi, bạn hãy trả lời thẳng thắn rồi tự chọn ra một điều cụ thể mình sẽ làm khác đi ở lần nhờ AI tiếp theo. Bài thực hành này không có "đáp án đúng" hay điểm số; mục tiêu duy nhất là giúp bạn tự nhìn thấy chữ D mình hay bỏ qua nhất.

## Kiểm tra nhanh

{{BLOCK:quickcheck}}
