# Delegation (giao việc cho AI): giao gì, giữ gì

## Học xong bài này bạn làm được gì

Sau bài học này, bạn sẽ biết cách:

- Chia một danh sách đầu việc thành ba nhóm rõ ràng — **giao hẳn cho AI**, **cùng làm với AI**, và **bạn tự giữ lại** — kèm lý do ngắn cho từng lựa chọn.
- Dùng năm câu hỏi cụ thể để ra quyết định, thay vì đoán theo cảm tính xem "AI có làm được việc này hay không".
- Nhận ra ngay khoảnh khắc bạn vô tình giao luôn quyền quyết định cho AI mà không để ý.
- Xác định được ranh giới cho phiên bản đầu của **Pocket Ledger**: việc nào bạn bắt buộc phải giữ (như quyết định tính năng và hiểu người dùng), và việc nào có thể giao bớt cho AI.

## Delegation là gì, và nó khác "có dùng AI hay không" ở đâu

Ở bài trước, bạn đã làm quen với khung 4D. **Delegation (giao việc)** chính là chữ D đầu tiên trong khung đó. Khi đứng trước một công việc, câu hỏi của Delegation không chỉ dừng ở *"có dùng AI không?"*, mà là: **nên giao phần nào, và giao theo kiểu nào cho hợp lý**.

Theo khung AI Fluency, Delegation gồm việc quyết định xem mình có nên dùng AI hay không, dùng khi nào, dùng công cụ nào và giao phần việc gì cho AI thay vì tự làm, sao cho mục tiêu của bạn khớp với đúng công cụ. Kỹ năng này được chia thành ba kỹ năng con:

- **Hiểu bài toán (Problem Awareness):** nắm rõ mình đang muốn giải quyết vấn đề gì và đâu là phần cốt lõi cần con người quyết.
- **Hiểu công cụ AI đang dùng (Platform Awareness):** biết công cụ mình cầm trong tay mạnh ở đâu, giới hạn ở chỗ nào.
- **Chia việc cho người và AI (Task Delegation):** quyết định cụ thể phần nào đưa cho AI, phần nào hai bên cùng làm, và phần nào bạn giữ lại.

Phần "hiểu công cụ" là chỗ bạn dùng lại những gì đã học ở khóa 1 với bốn đặc tính quen thuộc: dự đoán token, kiến thức, bộ nhớ làm việc và điều hướng. Mình chỉ nhắc lại tên để bạn nối mạch, không giải thích lại.

> [!NOTE]
> **Nhắc lại từ khóa 1**
>
> Biết Claude mạnh và yếu ở đâu là nền của việc giao. Nếu bạn quên bốn đặc tính (dự đoán token, kiến thức, bộ nhớ làm việc, điều hướng), hãy xem lại khóa 1. Ở bài này mình chỉ dùng chúng như câu hỏi: việc này rơi vào vùng Claude dễ sai không, và mình có kiểm được không.

Khi dùng AI, vì máy viết và gợi ý rất nhanh, bạn rất dễ bị cuốn vào việc mở khung chat lên rồi nhảy thẳng vào "làm". Delegation chính là bước bạn chủ động dừng lại một nhịp để hỏi và chia việc trước khi bấm gửi.

## Ba kiểu giao

Theo khung gốc (tài liệu Ringling Framework for AI Fluency), khi phối hợp với AI bạn có ba chế độ tương tác khác nhau:

- **Tự động hóa (Automation):** AI thực hiện nhiệm vụ theo chỉ dẫn trực tiếp của bạn. Kiểu này hợp với những việc lặp đi lặp lại hoặc cần xử lý nhiều dữ liệu, nhưng đòi hỏi bạn định nghĩa nhiệm vụ thật rõ và kiểm soát chất lượng đầu ra.
- **Cùng làm (Augmentation):** bạn và AI cùng xác định vấn đề và cùng thực hiện theo từng vòng lặp; AI đóng vai trò hỗ trợ khả năng sáng tạo và suy nghĩ của bạn.
- **Giao quyền chủ động (Agency):** bạn thiết lập để AI hành động độc lập thay bạn — tức là bạn định nghĩa cách AI sẽ hành xử về sau, chứ không chỉ giao một việc đơn lẻ.

Trong đó, tên tiếng Việt *tự động hóa*, *cùng làm*, và *giao quyền chủ động* là cách dịch riêng của khóa học này để bạn dễ phân biệt.

| Kiểu giao | Nghĩa là | Ví dụ với Pocket Ledger |
| --- | --- | --- |
| Tự động hóa (automation) | AI thực hiện một việc cụ thể theo chỉ dẫn trực tiếp của bạn; bạn nêu rõ việc và cách kiểm | "Phân loại 30 khoản chi mẫu này vào danh mục theo quy tắc mình viết" |
| Cùng làm (augmentation) | Bạn và AI cùng xác định và cùng làm việc, qua nhiều lượt qua lại; AI hỗ trợ tư duy của bạn | Cùng bàn quy tắc ngân sách tháng: Claude nêu ca biên, bạn quyết |
| Giao quyền chủ động (agency) | Bạn thiết lập để AI tự hành động thay bạn trong phạm vi bạn đặt, không phải chỉ một việc đơn lẻ | Ví dụ trong khung gốc là chatbot hoặc gia sư AI; theo cách ghép của khóa, khái niệm này sẽ gặp lại khi cấu hình agent ở các khóa Claude Code; bài này chưa cần làm |

Chọn chế độ nào cũng là một phần của Delegation. Cùng một đầu việc, nếu bạn giao theo kiểu khác nhau thì cách bạn mô tả yêu cầu và cách bạn kiểm tra kết quả cũng sẽ khác theo.

Về chế độ thứ ba (*giao quyền chủ động*), khung gốc lấy ví dụ như nhân vật game, gia sư AI hay chatbot — những trường hợp AI tự hành động và tương tác với người khác theo thiết lập của bạn. Ở lộ trình học này, bạn sẽ gặp lại kiểu giao đó ở các khóa Claude Code (đây là cách ghép mạch học của khóa, không phải ví dụ từ khung gốc). Trong bài hôm nay, bạn chỉ cần nhận biết được tên và hiểu sự khác nhau giữa ba kiểu giao là đủ.

## Năm câu hỏi trước khi giao

Thay vì tự hỏi một câu mơ hồ là *"AI có làm được việc này không?"*, bạn có thể dùng năm câu hỏi kiểm tra trước khi quyết định giao việc cho AI:

1. Kiểm tra kết quả có rẻ không?
2. Nếu AI làm sai thì mất gì, có quay lại sửa được không?
3. Việc đó có cần những điều chỉ bạn hoặc người dùng thật mới biết không?
4. Trong việc đó có dữ liệu nhạy cảm không?
5. Bạn có đủ hiểu để thẩm định kết quả AI trả về không?

| Câu hỏi | Nếu trả lời là... | Thì thường nên |
| --- | --- | --- |
| 1. Mình kiểm được kết quả nhanh và rẻ không (vài phút, bằng mắt hoặc bằng vài ví dụ có số)? | Kiểm được | Giao hoặc cùng làm |
| | Không kiểm được | Đừng giao nguyên; chia nhỏ để kiểm được, hoặc giữ |
| 2. Sai thì mất gì, và có quay lại được không? | Nhẹ, sửa lại dễ | Giao |
| | Nặng hoặc khó quay lại (tiền, dữ liệu của người khác, cam kết với ai đó) | Cùng làm kèm kiểm tra, hoặc giữ |
| 3. Việc này có cần điều chỉ mình hoặc người dùng thật biết (mục tiêu, thói quen, bối cảnh) không? | Có | Mình giữ phần đó; AI chỉ nháp, sắp xếp, hỏi lại |
| 4. Có dữ liệu nhạy cảm hoặc của người khác không? | Có | Dùng dữ liệu mẫu, che thông tin nhận dạng, hoặc giữ |
| 5. Mình có đủ hiểu để thẩm định kết quả không? | Không | Đừng giao nguyên; nhờ Claude giải thích và kiểm bằng cách khác, hoặc học thêm trước |

Cách dùng rất gọn: với mỗi đầu việc, bạn tự trả lời năm câu hỏi này rồi chốt xem nên **Giao**, **Cùng làm**, hay **Giữ**. Chỉ cần vướng một câu "nặng" — chẳng hạn việc có đụng đến tiền bạc, dữ liệu của người khác, hoặc một quyết định lớn khó đảo ngược — thì chừng đó đã đủ để kéo việc đó về phía **Giữ**.

Bây giờ mình thử áp khung năm câu hỏi đó vào tám đầu việc quen thuộc khi làm phiên bản đầu cho **Pocket Ledger** (sản phẩm ví dụ xuyên suốt lộ trình, không phải công ty có thật):

| Việc | Gợi ý | Vì sao (theo năm câu hỏi) |
| --- | --- | --- |
| Tạo 20 khoản chi mẫu (có số tiền, danh mục, ghi chú) để thử app | Giao (tự động hóa) | Đọc lướt là kiểm được, sai thì không mất gì, không có dữ liệu thật |
| Đề xuất danh sách danh mục chi tiêu ban đầu | Cùng làm | Claude gợi ý nhanh, nhưng danh mục phải hợp thói quen thật của người dùng; bạn chọn |
| Quyết định bản đầu có những tính năng nào | Giữ quyết định; nhờ Claude liệt kê lợi và cái giá | Cần điều chỉ bạn biết (người dùng, mục tiêu); xem lần chạy bên dưới |
| Quyết định "tháng" tính từ ngày 1 hay từ ngày nhận lương | Giữ | Là quy tắc sản phẩm, chỉ người dùng thật biết; sai là mọi báo cáo lệch |
| Phân loại sao kê ngân hàng thật vào danh mục | Hạn chế; dùng dữ liệu mẫu để thử | Dữ liệu tài chính thật là dữ liệu nhạy cảm |
| Viết thử các câu thông báo khi sắp vượt ngân sách | Giao hoặc cùng làm | Kiểm bằng mắt, sửa dễ; bạn chọn giọng điệu |
| Viết lại brief cho gọn sau khi bạn đã chốt nội dung | Giao, rồi bạn đối chiếu với bản gốc | Nội dung đã chốt; chỉ cần kiểm Claude có làm rơi ý nào không |
| Chọn cách lưu dữ liệu (trên máy hay trên server) | Cùng làm | Có đánh đổi (đồng bộ, riêng tư, công sức); Claude nêu phương án, bạn quyết |

Mình muốn nói rõ để bạn khỏi nhầm: bảng năm câu hỏi và cách phân loại **Giao / Cùng làm / Giữ** là khung thực hành do khóa học đặt ra (rút từ khung 4D và thực hành), không phải phân loại chính thức của Anthropic. Bảng ví dụ trên cũng chỉ phản ánh xu hướng ở thời điểm hiện tại chứ không phải luật cứng — một việc hôm nay cần Giữ hoặc Cùng làm hoàn toàn có thể đổi sang Giao được khi model và công cụ thay đổi.

Ngoài ra, khi động đến những thông tin thực tế hoặc thông tin cá nhân, bạn lưu ý thêm nguyên tắc dưới đây:

> [!CAUTION]
> **Đừng dán dữ liệu tài chính thật khi chỉ để thử**
>
> Sao kê, số tài khoản, tên người nhận là dữ liệu nhạy cảm. Khi thử cách giao việc, hãy dùng dữ liệu mẫu tự tạo. Nếu về sau bạn thật sự cần đưa dữ liệu thật cho AI, hãy xem cài đặt quyền riêng tư của gói bạn đang dùng (tên mục có thể khác) và che thông tin nhận dạng trước khi dán.

## Xem Claude làm gì khi bạn giao quyết định: hai lần chạy thật

Để thấy rõ sự khác nhau giữa việc *"giao luôn quyết định"* và *"giữ quyết định, chỉ giao việc nháp"*, mình đã chạy thử hai tình huống với Pocket Ledger.

Tất cả các kết quả dưới đây đều là output chạy thật của model **Claude Sonnet 5.5** vào ngày **13/12/2026** (chạy qua công cụ dòng lệnh của Claude Code, không phải trên giao diện web `claude.ai`, nên văn phong và độ dài khi bạn tự thử trên trình duyệt có thể sẽ khác).

> **Phần tương tác:** mở bản HTML của bài này để dùng.

Hai tình huống với output chạy thật của Claude Sonnet 5.5 (13/12/2026): nhờ Claude quyết hộ tính năng của Pocket Ledger so với giữ quyết định và chỉ nhờ nháp, và một câu hỏi xin số liệu mà Claude từ chối bịa.

Nhìn kỹ vào hai tình huống trên, có ba điểm rất đáng để bạn rút ra:

**1. Ở tình huống 1, vấn đề không phải AI viết dở, mà là ai đang làm người quyết.**
Khi mình hỏi theo kiểu giao cả quyết định (*"Bạn cứ quyết giúp mình, mình sẽ làm đúng theo"*), ở cả 3 lần chạy thử, Claude đều trả về ngay một danh sách đã chốt sẵn phần "nên có/nên làm" và "nên bỏ", kèm thứ tự thực hiện. Không một lần nào Claude dừng lại hỏi xem người dùng của Pocket Ledger là ai trước khi chốt. Cả 3 lần đều mặc định đưa tính năng đăng nhập (email hoặc Google) và đồng bộ vào phiên bản đầu (chỉ riêng lần 1 có nhắc thêm rằng nếu muốn ra nhanh thì có thể lưu trên máy trước). Đọc qua thì danh sách nào cũng gọn gàng và có vẻ hợp lý — nhưng nếu làm theo ngay, bạn đã để AI quyết thay toàn bộ phạm vi sản phẩm của mình. Ngoài ra, những lý do Claude tự nêu (ví dụ trong lần chạy ở trên, Claude giải thích việc bỏ liên kết ngân hàng là vì *"tốn kém, rủi ro bảo mật và pháp lý, mỗi ngân hàng một kiểu"*) cũng chưa được kiểm chứng; nếu làm thật, bạn vẫn phải tự kiểm tra lại.

Ngược lại, khi mình đổi sang giữ quyết định và chỉ giao việc nháp (*"Mình muốn tự quyết phiên bản đầu có tính năng nào, nên đừng quyết thay mình"*), ở cả 3 lần chạy thử, Claude đều tách làm hai phần: một bảng tối đa 8 tính năng ứng viên với một cái lợi và một cái giá đi kèm (không tự xếp hạng hay chọn hộ), và 3 điều về người dùng mà AI không thể tự biết — xoay quanh cách họ đang ghi chi tiêu hiện tại, mức độ chịu nhập tay, mục tiêu dùng app hay mức độ thoải mái khi đưa dữ liệu tài chính — kèm cách rẻ nhất để bạn tự đi tìm hiểu.

**2. Ở tình huống 2, Claude không bịa ra con số.**
Khi mình hỏi thẳng một con số cụ thể về thói quen quên ghi chi tiêu ở Việt Nam, ở cả 3 lần chạy thử, Claude đều từ chối đưa tỷ lệ phần trăm vì không có số liệu đáng tin và không muốn bịa ra con số nghe có vẻ hợp lý. Thay vào đó, Claude liệt kê các nhóm khoản chi thường dễ bị sót theo quan sát chung (như chi tiêu nhỏ bằng tiền mặt, chuyển khoản qua lại với người quen, khoản không định kỳ hoặc đăng ký tự động) và gợi ý một số nơi để tìm báo cáo, khảo sát. (Mình cũng chưa kiểm chứng xem các tổ chức được Claude gợi ý có thực sự công bố số liệu đó hay không, nên bạn vẫn cần tự tra nếu muốn dùng thật.)

**3. "Ở cả 3 lần thử" chưa phải là quy luật cố định.**
Bạn thử lại cùng những câu hỏi này trên `claude.ai` nhiều khả năng sẽ nhận được câu chữ khác đi. Việc ở tình huống 2 model này không bịa số liệu trong 3 lần thử cũng không đồng nghĩa với việc AI sẽ không bao giờ bịa chi tiết ở các dạng câu hỏi khác.

Một quan sát nhỏ riêng cho Pocket Ledger: người dùng đầu tiên của ứng dụng này chính là bạn. Vậy nên phần *"điều mình phải tự tìm hiểu"* không cần phải bắt đầu bằng việc gì phức tạp — bạn có thể bắt đầu ngay bằng cách nhìn lại cách chi tiêu và ghi chép thật của chính mình.

## Thử ngay: phân loại tám việc của Pocket Ledger

Giờ đến lượt bạn tự tay thực hành Delegation trước khi bước sang bài sau.

**Bước 1:** Lấy danh sách tám việc của Pocket Ledger ở bên dưới. Với từng việc, bạn nhẩm trả lời năm câu hỏi vừa học rồi tự gán một nhãn **Giao**, **Cùng làm**, hoặc **Giữ**, kèm một câu lý do ngắn.

Tám việc cần phân loại (Giao / Cùng làm / Giữ). Chép ra giấy hoặc ghi chú, mỗi việc một dòng kèm lý do ngắn:

```text
1. Tạo 20 khoản chi mẫu (số tiền, danh mục, ghi chú) để thử app
2. Đề xuất danh sách danh mục chi tiêu ban đầu
3. Quyết định bản đầu của app có những tính năng nào
4. Quyết định "tháng" tính từ ngày 1 hay từ ngày nhận lương
5. Phân loại sao kê ngân hàng thật của bạn vào danh mục
6. Viết thử các câu thông báo khi sắp vượt ngân sách
7. Viết lại brief cho gọn (sau khi bạn đã chốt nội dung)
8. Chọn cách lưu dữ liệu (trên máy hay trên server)
```

Hãy làm trước khi xem cột "Gợi ý" ở bảng ví dụ phía trên; hai bên không cần giống nhau, miễn bạn giải thích được lý do.

**Bước 2:** Dán bảng phân loại bạn vừa làm vào `claude.ai` và nhờ Claude phản biện ngược lại: xem có việc nào bạn đang giao quá tay cho AI, hoặc có việc nào bạn lại giữ quá chặt không cần thiết hay không.

Dán vào claude.ai, thay phần trong ngoặc vuông bằng bảng phân loại của bạn:

```text
Mình đang chuẩn bị làm Pocket Ledger, app quản lý chi tiêu cá nhân bằng VND. Dưới đây là cách mình phân loại 8 việc thành Giao / Cùng làm / Giữ, kèm lý do ngắn. Hãy phản biện: việc nào mình giao quá tay hoặc giữ quá chặt? Với mỗi việc bạn không đồng ý, nói rõ vì sao và đề xuất chế độ khác. Đừng quyết thay mình.

[dán bảng phân loại của bạn]
```

**Bước 3:** Đọc phản biện của Claude rồi tự quyết định xem bạn muốn đổi hay giữ nguyên — nhớ rằng quyền quyết định cuối cùng luôn là của bạn. Sau đó, hãy ghi lại ít nhất **1 việc bạn đã đổi ý** (hoặc quyết định giữ nguyên dù Claude góp ý khác) cùng lý do vì sao.

**Bước 4:** Bạn nhớ lưu lại bảng phân loại này nhé. Ở bài **Description (mô tả)** tiếp theo, bạn sẽ dùng ngay chính nó để viết mục "ngoài phạm vi" và "cách làm việc với Claude" trong bản mô tả (brief) của mình.

## Kiểm tra nhanh

Trước khi khép lại bài học, bạn làm nhanh phần kiểm tra dưới đây để chốt lại những điểm chính vừa đi qua nhé.

1. Bạn gõ cho Claude: "Phiên bản đầu của app nên có tính năng nào? Bạn cứ quyết, mình làm theo." Claude trả về một danh sách hợp lý. Điều đáng lo nhất ở đây là gì?
   - Bạn đã giao cả quyết định (tính năng nào vào bản đầu) trong khi Claude chưa biết người dùng là ai; danh sách có thể tốt nhưng không có ai chịu trách nhiệm về lựa chọn.
   - Claude sẽ từ chối trả lời vì câu hỏi quá rộng.
   - Danh sách chắc chắn sai nên bỏ đi.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Bạn đã giao cả quyết định (tính năng nào vào bản đầu) trong khi Claude chưa biết người dùng là ai; danh sách có thể tốt nhưng không có ai chịu trách nhiệm về lựa chọn.

   - Bạn đã giao cả quyết định (tính năng nào vào bản đầu) trong khi Claude chưa biết người dùng là ai; danh sách có thể tốt nhưng không có ai chịu trách nhiệm về lựa chọn.
     - **Đúng.** Trong lần chạy mẫu, danh sách khá tốt nhưng được chốt ngay mà không hỏi người dùng. Chuyện đáng lo là ai quyết, không phải chất lượng chữ.
   - Claude sẽ từ chối trả lời vì câu hỏi quá rộng.
     - **Sai.** Ở cả 3 lần chạy, Claude đều trả lời đầy đủ ngay.
   - Danh sách chắc chắn sai nên bỏ đi.
     - **Sai.** Danh sách có thể rất hợp lý; vấn đề là bạn chưa cung cấp thông tin về người dùng và đã giao quyết định.

   </details>

2. Bạn định dán sao kê ngân hàng thật vào chat để Claude phân loại chi tiêu giúp. Theo năm câu hỏi, cách làm phù hợp nhất lúc này là gì?
   - Thử cách phân loại bằng dữ liệu mẫu tự tạo; chỉ cân nhắc dữ liệu thật sau khi xem cài đặt quyền riêng tư và che thông tin nhận dạng.
   - Dán nguyên sao kê vì Claude kiểm được kết quả rất nhanh.
   - Giữ hoàn toàn, không bao giờ nhờ AI việc nào liên quan chi tiêu.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Thử cách phân loại bằng dữ liệu mẫu tự tạo; chỉ cân nhắc dữ liệu thật sau khi xem cài đặt quyền riêng tư và che thông tin nhận dạng.

   - Thử cách phân loại bằng dữ liệu mẫu tự tạo; chỉ cân nhắc dữ liệu thật sau khi xem cài đặt quyền riêng tư và che thông tin nhận dạng.
     - **Đúng.** Câu hỏi 4 (dữ liệu nhạy cảm) kéo việc này về phía hạn chế; thử bằng dữ liệu mẫu cho cùng kết luận về cách làm.
   - Dán nguyên sao kê vì Claude kiểm được kết quả rất nhanh.
     - **Sai.** Kiểm được nhanh chỉ trả lời câu 1; câu 4 (dữ liệu nhạy cảm) vẫn nặng.
   - Giữ hoàn toàn, không bao giờ nhờ AI việc nào liên quan chi tiêu.
     - **Sai.** Nhiều việc liên quan chi tiêu giao được với dữ liệu mẫu, ví dụ tạo khoản chi để thử.

   </details>

3. Bạn hỏi Claude số liệu về thói quen quên ghi chi tiêu của người Việt. Claude không đưa con số nào, nói không có số liệu đáng tin, nhưng liệt kê vài loại khoản chi hay bị quên và gợi ý nơi tra. Cách đọc nào đúng?
   - Việc không bịa số là điểm tốt; danh sách loại khoản chi là giả thuyết chung cần kiểm với người dùng thật, và các nơi Claude gợi ý cần bạn tự tra.
   - Claude trả lời thế là vô dụng, nên bỏ AI ra khỏi việc nghiên cứu người dùng.
   - Danh sách Claude đưa đã là dữ liệu nghiên cứu người dùng, dùng luôn được.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Việc không bịa số là điểm tốt; danh sách loại khoản chi là giả thuyết chung cần kiểm với người dùng thật, và các nơi Claude gợi ý cần bạn tự tra.

   - Việc không bịa số là điểm tốt; danh sách loại khoản chi là giả thuyết chung cần kiểm với người dùng thật, và các nơi Claude gợi ý cần bạn tự tra.
     - **Đúng.** Trong 3 lần thử của mình model không bịa số, nhưng nhận định định tính không phải bằng chứng về người dùng của bạn.
   - Claude trả lời thế là vô dụng, nên bỏ AI ra khỏi việc nghiên cứu người dùng.
     - **Sai.** Claude giúp nháp câu hỏi phỏng vấn, đề xuất cách tìm số liệu; chỉ phần "người dùng thật nghĩ gì" là bạn phải tự thu thập.
   - Danh sách Claude đưa đã là dữ liệu nghiên cứu người dùng, dùng luôn được.
     - **Sai.** Đó là nhận định chung của model, không phải khảo sát với người dùng của bạn.

   </details>

4. Bạn viết quy tắc rõ ràng rồi nhờ: "Phân loại 30 khoản chi mẫu này vào danh mục theo quy tắc mình viết." Đây là kiểu giao nào?
   - Tự động hóa (automation): AI thực hiện một việc cụ thể theo chỉ dẫn trực tiếp của bạn.
   - Cùng làm (augmentation): vì Claude và bạn cùng nhìn danh sách.
   - Giao quyền chủ động (agency): vì Claude tự làm.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Tự động hóa (automation): AI thực hiện một việc cụ thể theo chỉ dẫn trực tiếp của bạn.

   - Tự động hóa (automation): AI thực hiện một việc cụ thể theo chỉ dẫn trực tiếp của bạn.
     - **Đúng.** Bạn nêu việc và cách kiểm; AI không cùng xác định lại việc.
   - Cùng làm (augmentation): vì Claude và bạn cùng nhìn danh sách.
     - **Sai.** Cùng làm là cùng xác định và thực hiện qua nhiều lượt; ở đây việc và quy tắc đã được bạn chốt.
   - Giao quyền chủ động (agency): vì Claude tự làm.
     - **Sai.** Agency là bạn thiết lập để AI hành động độc lập thay bạn về sau, không chỉ một việc đơn lẻ.

   </details>
