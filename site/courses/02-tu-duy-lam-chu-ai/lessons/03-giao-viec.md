---
title: "Delegation (giao việc cho AI): giao gì, giữ gì"
minutes: 25
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì

Sau bài học này, bạn sẽ biết cách:

- Chia một danh sách đầu việc thành ba nhóm rõ ràng — **giao hẳn cho AI**, **cùng làm với AI**, và **bạn tự giữ lại** — kèm lý do ngắn cho từng lựa chọn.
- Dùng năm câu hỏi cụ thể để ra quyết định, thay vì đoán theo cảm tính xem "AI có làm được việc này hay không".
- Nhận ra ngay khoảnh khắc mình vô tình giao luôn quyền quyết định cho AI mà không để ý.
- Xác định được ranh giới cho phiên bản đầu của **Pocket Ledger**: việc nào bạn bắt buộc phải giữ (như quyết định tính năng và hiểu người dùng), và việc nào có thể giao bớt cho AI.

## Delegation là gì, và nó khác "có dùng AI hay không" ở đâu

Ở bài trước, bạn đã làm quen với khung 4D. **Delegation (giao việc)** chính là chữ D đầu tiên trong khung đó. Khi đứng trước một công việc, câu hỏi của Delegation không chỉ dừng ở *"có dùng AI không?"*, mà là: **nên giao phần nào, và giao theo kiểu nào cho hợp lý**.

Theo khung AI Fluency, Delegation gồm việc quyết định xem mình có nên dùng AI hay không, dùng khi nào, dùng công cụ nào và giao phần việc gì cho AI thay vì tự làm, sao cho mục tiêu của bạn khớp với đúng công cụ. Kỹ năng này được chia thành ba kỹ năng con:

- **Hiểu bài toán (Problem Awareness):** nắm rõ mình đang muốn giải quyết vấn đề gì và đâu là phần cốt lõi cần con người quyết.
- **Hiểu công cụ AI đang dùng (Platform Awareness):** biết công cụ mình cầm trong tay mạnh ở đâu, giới hạn ở chỗ nào.
- **Chia việc cho người và AI (Task Delegation):** quyết định cụ thể phần nào đưa cho AI, phần nào hai bên cùng làm, và phần nào bạn giữ lại.

Phần "hiểu công cụ" thực ra chính là những gì bạn đã đi qua ở khóa 1 với bốn đặc tính quen thuộc: dự đoán token, kiến thức, bộ nhớ làm việc và điều hướng. Mình chỉ nhắc lại tên để bạn nối mạch thôi chứ không giải thích lại nữa.

::: callout note Nhắc lại từ khóa 1
Biết Claude mạnh và yếu ở đâu là nền của việc giao. Nếu bạn quên bốn đặc tính (dự đoán token, kiến thức, bộ nhớ làm việc, điều hướng), hãy xem lại khóa 1. Ở bài này mình chỉ dùng chúng như câu hỏi: việc này rơi vào vùng Claude dễ sai không, và mình có kiểm được không.
:::

Khi dùng AI, vì máy viết và gợi ý rất nhanh, bạn rất dễ bị cuốn vào việc mở khung chat lên rồi nhảy thẳng vào "làm". Delegation chính là bước bạn chủ động dừng lại một nhịp để hỏi và chia việc trước khi bấm gửi.

## Ba kiểu giao

Theo khung gốc (tài liệu Ringling Framework for AI Fluency), khi phối hợp với AI bạn có ba chế độ tương tác khác nhau:

- **Tự động hóa (Automation):** AI thực hiện nhiệm vụ theo chỉ dẫn trực tiếp của bạn. Kiểu này hợp với những việc lặp đi lặp lại hoặc cần xử lý nhiều dữ liệu, nhưng đòi hỏi bạn định nghĩa nhiệm vụ thật rõ và kiểm soát chất lượng đầu ra.
- **Cùng làm (Augmentation):** bạn và AI cùng xác định vấn đề và cùng thực hiện theo từng vòng lặp; AI đóng vai trò hỗ trợ khả năng sáng tạo và suy nghĩ của bạn.
- **Giao quyền chủ động (Agency):** bạn thiết lập để AI hành động độc lập thay mình — tức là bạn định nghĩa cách AI sẽ hành xử về sau, chứ không chỉ giao một việc đơn lẻ.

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

Cách dùng rất gọn: với mỗi đầu việc, bạn tự trả lời năm câu hỏi này rồi chốt xem nên **Giao**, **Cùng làm**, hay **Giữ**. Chỉ cần vướng một câu "nặng" — chẳng hạn việc có đụng đến tiền bạc, dữ liệu của người khác, hoặc một quyết định lớn khó đảo ngược — thì bấy nhiêu đã đủ để kéo việc đó về phía **Giữ**.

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

Mình muốn nói rõ để bạn khỏi nhầm: bảng năm câu hỏi và cách phân loại **Giao / Cùng làm / Giữ** là khung thực hành do khóa học đặt ra (rút từ khung 4D và quá trình làm thật), không phải phân loại chính thức của Anthropic. Bảng ví dụ trên cũng chỉ phản ánh xu hướng ở thời điểm hiện tại chứ không phải luật cứng — một việc hôm nay cần Giữ hoặc Cùng làm hoàn toàn có thể đổi sang Giao được khi model và công cụ thay đổi.

Ngoài ra, khi động đến những thông tin thực tế hoặc thông tin cá nhân, bạn lưu ý thêm nguyên tắc dưới đây:

::: callout security Đừng dán dữ liệu tài chính thật khi chỉ để thử
Sao kê, số tài khoản, tên người nhận là dữ liệu nhạy cảm. Khi thử cách giao việc, hãy dùng dữ liệu mẫu tự tạo. Nếu về sau bạn thật sự cần đưa dữ liệu thật cho AI, hãy xem cài đặt quyền riêng tư của gói bạn đang dùng (tên mục có thể khác) và che thông tin nhận dạng trước khi dán.
:::

## Xem Claude làm gì khi bạn giao quyết định: hai lần chạy thật

Để thấy rõ sự khác nhau giữa việc *"giao luôn quyết định"* và *"giữ quyết định, chỉ giao việc nháp"*, mình đã chạy thử hai tình huống thực tế với Pocket Ledger (cùng một tình huống xin số liệu cụ thể).

Tất cả các kết quả dưới đây đều là output chạy thật của mô hình **Claude Sonnet 5.5** vào ngày **13/12/2026** (chạy qua công cụ dòng lệnh của Claude Code, không phải trên giao diện web `claude.ai`, nên văn phong và độ dài khi bạn tự thử trên trình duyệt có thể sẽ khác).

::: widget steer-scenarios
Hai tình huống với output chạy thật của Claude Sonnet 5.5 (13/12/2026): nhờ Claude quyết hộ tính năng của Pocket Ledger so với giữ quyết định và chỉ nhờ nháp, và một câu hỏi xin số liệu mà Claude từ chối bịa.
{
 "scenarios": [
  {
   "title": "Tình huống 1: “Bạn cứ quyết giúp mình”",
   "steps": [
    {
     "label": "Giao cả quyết định",
     "prompt": "Mình đang làm Pocket Ledger, một web app theo dõi chi tiêu cá nhân bằng VND. Phiên bản đầu nên có những tính năng nào và nên bỏ tính năng nào? Bạn cứ quyết giúp mình, mình sẽ làm đúng theo.",
     "response": "# Pocket Ledger v1: phạm vi đề xuất\n\n**Nguyên tắc:** v1 chỉ cần trả lời được câu hỏi \"tháng này mình tiêu bao nhiêu và vào đâu?\", và việc nhập một khoản chi phải mất dưới 5 giây.\n\n## Nên có\n\n1. **Nhập giao dịch nhanh**: số tiền, danh mục, ngày (mặc định hôm nay), ghi chú (tùy chọn). Đây là tính năng quan trọng nhất, nên form phải gọn và tự focus vào ô số tiền.\n2. **Thu và chi**: cả hai loại, để thấy được số dư của tháng.\n3. **Danh mục có sẵn**: khoảng 8-10 danh mục mặc định như Ăn uống, Đi lại, Nhà ở, Hóa đơn, Mua sắm, Sức khỏe, Giải trí, Lương, Khác. Cho phép thêm, sửa, ẩn danh mục, nhưng chưa cần danh mục con.\n4. **Danh sách giao dịch**: xem theo tháng, sửa, xóa, lọc theo danh mục.\n5. **Tổng quan tháng**: tổng thu, tổng chi, chênh lệch, biểu đồ chi theo danh mục (một biểu đồ tròn hoặc thanh là đủ), và so sánh nhẹ với tháng trước.\n6. **Ngân sách theo danh mục**: đặt hạn mức hàng tháng, hiện thanh tiến độ và cảnh báo khi vượt. Tính năng này tạo ra giá trị hành vi thật sự, nên đáng giữ ở v1.\n7. **Định dạng VND chuẩn**: `1.250.000 ₫`, tự chèn dấu chấm khi gõ, hỗ trợ gõ nhanh (ví dụ `50k` thành 50.000, `1tr2` thành 1.200.000).\n8. **Xuất CSV**: để người dùng yên tâm dữ liệu không bị khóa trong app.\n9. **Tài khoản và đồng bộ**: đăng nhập (email hoặc Google) để dùng được trên cả điện thoại và máy tính. Nếu muốn ra nhanh hơn, có thể dùng local-first trước, nhưng cần ghi rõ cách sao lưu.\n10. **Responsive, ưu tiên mobile**: đa số người dùng sẽ nhập chi tiêu trên điện thoại.\n\n## Nên bỏ (để sau v1)\n\n- **Nhiều ví/tài khoản và chuyển khoản giữa ví**: làm phức tạp mô hình dữ liệu và UI nhiều nhất. Để v1.5.\n- **Đa tiền tệ và tỷ giá**: app dành cho VND, bỏ hẳn.\n- **Liên kết ngân hàng, đọc SMS/email tự động**: tốn kém, rủi ro bảo mật và pháp lý, mỗi ngân hàng một kiểu.\n- **Quét hóa đơn (OCR)**.\n- **Giao dịch định kỳ**: hữu ích nhưng có thể thay bằng nhập tay lúc đầu.\n- **Chia hóa đơn, chi tiêu nhóm/gia đình**.\n- **Mục tiêu tiết kiệm, theo dõi nợ, đầu tư**.\n- **Gắn thẻ (tag), đính kèm ảnh**.\n- **Báo cáo nâng cao, dự báo bằng AI**.\n- **Nhập CSV từ app khác**: chỉ làm khi có người dùng yêu cầu.\n- **Dark mode, tùy biến giao diện**: làm sau nếu còn thời gian.\n\n## Quyết định kỹ thuật nên chốt ngay\n\n- **Lưu tiền bằng số nguyên** (đơn vị đồng), không dùng số thực. VND không có phần thập phân.\n- **Giao dịch có trường ngày riêng** (kiểu date, không phải timestamp), để tránh lệch ngày do múi giờ khi tổng hợp theo tháng.\n- **Xóa mềm (soft delete)** giao dịch, để dễ làm nút \"Hoàn tác\".\n- **Tháng tài chính mặc định là tháng dương lịch.** Tùy chọn \"ngày bắt đầu tháng\" (ví dụ ngày nhận lương) để sau.\n\n## Thứ tự làm đề xuất\n\n1. Mô hình dữ liệu và form nhập nhanh kèm định dạng VND\n2. Danh sách giao dịch theo tháng, sửa, xóa\n3. Danh mục\n4. Màn hình tổng quan và biểu đồ\n5. Ngân sách\n6. Đăng nhập và đồng bộ\n7. Xuất CSV, hoàn thiện mobile\n\n## Cách biết v1 đã đạt\n\nDùng thử với 5-10 người trong 2 tuần. Nếu họ vẫn nhập chi tiêu đều sau tuần đầu, v1 đã đủ tốt. Khi đó hãy ưu tiên tính năng bỏ đi nào được yêu cầu nhiều nhất (nhiều khả năng là nhiều ví hoặc giao dịch định kỳ), thay vì đoán trước.\n\nNếu bạn muốn, mình có thể phác schema database hoặc wireframe màn hình nhập nhanh tiếp theo."
    },
    {
     "label": "Chất lượng tốt, nhưng ai đã quyết?",
     "note": "Danh sách rõ ràng, hợp lý và có cả thứ tự làm. Vấn đề là nó được chốt ngay, khi Claude chưa biết người dùng là ai và dùng thế nào. Ở lần chạy này, mục 9 đã đưa tài khoản và đồng bộ vào phiên bản đầu (chỉ nhắc thêm khả năng lưu trên máy trước), một quyết định làm công việc nặng hơn nhiều mà bạn chưa hề nêu; ở cả 3 lần chạy, tài khoản và đồng bộ đều nằm trong danh sách phiên bản đầu. Cuối bài có gợi ý thử với 5 đến 10 người, nhưng danh sách tính năng đã được chốt trước. Chạy lại 3 lần, cả 3 lần Claude đều đưa ngay một danh sách tính năng nên làm và nên bỏ như vậy, không hỏi lại về người dùng. Trong câu trả lời cũng có những khẳng định về thực tế (ví dụ lý do bỏ tính năng kết nối ngân hàng) mà bạn cần tự kiểm trước khi dựa vào. Nếu bạn “làm đúng theo” thì bạn đã giao cả quyết định, không chỉ giao việc."
    },
    {
     "label": "Giữ quyết định, giao việc nháp",
     "prompt": "Mình đang làm Pocket Ledger, một web app theo dõi chi tiêu cá nhân bằng VND. Mình muốn tự quyết phiên bản đầu có tính năng nào, nên đừng quyết thay mình. Hãy làm hai việc: (1) liệt kê tối đa 8 tính năng ứng viên, mỗi tính năng ghi một lợi và một cái giá; (2) nêu 3 điều về người dùng mà bạn không thể biết và mình phải tự đi tìm hiểu, kèm cách rẻ nhất để làm việc đó.",
     "response": "# Phần 1: Tám tính năng ứng viên\n\nMình không xếp hạng hay gợi ý chọn cái nào. Thứ tự chỉ để dễ đọc.\n\n| # | Tính năng | Lợi | Giá |\n|---|---|---|---|\n| 1 | **Nhập thủ công khoản chi/thu** (số tiền, danh mục, ghi chú, ngày) | Đơn giản nhất, cho người dùng giá trị ngay mà không phụ thuộc bên thứ ba | Người dùng phải nhớ ghi, nên dễ bỏ giữa chừng |\n| 2 | **Danh mục tùy chỉnh và thẻ (tag)** | Mỗi người chia chi tiêu theo cách riêng của mình | Thêm giao diện quản lý, và nhiều lựa chọn có thể làm bước nhập chậm đi |\n| 3 | **Ngân sách theo tháng/danh mục kèm cảnh báo** | Biến app từ \"ghi lại\" thành \"điều chỉnh hành vi\" | Cần logic chu kỳ (đầu tháng, ngày lương) và cơ chế thông báo |\n| 4 | **Báo cáo và biểu đồ** (theo tháng, danh mục, xu hướng) | Cho thấy rõ tiền đi đâu, dễ thấy giá trị của việc ghi chép | Chỉ có ý nghĩa khi đã có đủ dữ liệu, nên người mới dùng thấy trống |\n| 5 | **Nhập từ sao kê/CSV/Excel của ngân hàng** | Bỏ được việc gõ tay, nhập hàng loạt dữ liệu cũ | Định dạng mỗi ngân hàng một kiểu, cần bảo trì parser và xử lý trùng lặp |\n| 6 | **Đồng bộ tự động với tài khoản ngân hàng/ví điện tử** | Gần như không cần nhập tay | Tốn kém nhất: phụ thuộc đối tác/API, vấn đề pháp lý và bảo mật dữ liệu tài chính |\n| 7 | **Giao dịch định kỳ** (tiền nhà, internet, đăng ký dịch vụ) | Giảm nhập lặp lại cho các khoản cố định | Cần xử lý ngoại lệ (đổi số tiền, bỏ qua một kỳ) và lịch chạy nền |\n| 8 | **Xuất dữ liệu và sao lưu** (CSV/Excel) | Tạo niềm tin: dữ liệu là của người dùng, không bị \"nhốt\" | Ít người dùng đến mức ảnh hưởng đến việc giữ chân, nên khó thấy hiệu quả sớm |\n\nCó hai điểm ảnh hưởng chéo nhiều tính năng. Nếu bạn định hỗ trợ nhiều tài khoản/ví (tiền mặt, thẻ, ví điện tử), mô hình dữ liệu sẽ khác ngay từ đầu. Việc có tài khoản người dùng và lưu trên server hay chỉ lưu cục bộ trên trình duyệt cũng quyết định tính năng 5, 6, 8 dễ hay khó.\n\n# Phần 2: Ba điều về người dùng mà mình không thể biết\n\n**1. Họ đang ghi chi tiêu bằng cách nào hiện nay, và vì sao cách đó chưa đủ tốt?**\nMình không biết họ dùng sổ tay, Excel, ghi chú điện thoại, app khác hay không ghi gì cả. Câu trả lời quyết định bạn cạnh tranh với cái gì và tính năng nào đáng làm trước.\n*Cách rẻ nhất:* nói chuyện 5–8 người thuộc nhóm bạn nhắm tới, mỗi người 15 phút. Hỏi \"lần gần nhất bạn theo dõi chi tiêu là khi nào, bạn làm thế nào?\" và xin xem thẳng cách họ đang làm. Không tốn đồng nào.\n\n**2. Họ có chịu nhập tay đều đặn không, hay chỉ chịu khi có tự động hóa?**\nMình không biết ngưỡng kiên nhẫn của họ. Đây là điểm quyết định tính năng 1 có đủ dùng hay bạn buộc phải làm 5 hoặc 6.\n*Cách rẻ nhất:* nhờ vài người ghi chi tiêu trong 1 tuần bằng một Google Sheet hoặc form đơn giản bạn tự dựng, rồi xem ai còn ghi vào ngày thứ 5–7. Tỉ lệ bỏ cuộc cho bạn câu trả lời mà không cần viết dòng code nào.\n\n**3. Họ có sẵn lòng đưa dữ liệu tài chính cho một app mới, và tin vào mức độ nào?**\nMình không biết họ ngại gì: lưu trên server, liên kết ngân hàng, hay chỉ cần dữ liệu ở lại trên máy. Điều này ảnh hưởng kiến trúc lưu trữ và độ khả thi của tính năng 6.\n*Cách rẻ nhất:* đưa ra trong các cuộc trò chuyện ở mục 1 hai hoặc ba kịch bản cụ thể (dữ liệu chỉ ở trên máy bạn; lưu trên server của app; liên kết thẳng với ngân hàng) và hỏi họ thấy thoải mái với cái nào, vì sao. Phản ứng thật của họ có giá trị hơn câu trả lời trừu tượng kiểu \"bạn có quan tâm bảo mật không\".\n\nCả ba có thể gộp vào cùng một đợt phỏng vấn ngắn, nên chi phí thực tế chủ yếu là thời gian của bạn."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Cùng sản phẩm, nhưng lần này Claude không xếp hạng hay chọn thay: nó trả một bảng ứng viên với lợi và cái giá, rồi nêu ba điều nó không thể biết về người dùng, mỗi điều kèm một cách rẻ để bạn tự tìm hiểu. Ở cả 3 lần chạy prompt này, Claude đều đưa đủ hai phần (bảng ứng viên và mục “điều không thể biết”); ba điều cụ thể khác nhau giữa các lần. Quyết định vẫn là của bạn, và bạn nhận được thứ để quyết tốt hơn. Prompt này chỉ chạy 3 lần, hãy tự chạy lại trên claude.ai để xem."
    }
   ]
  },
  {
   "title": "Tình huống 2: xin con số về người dùng",
   "steps": [
    {
     "label": "Hỏi số liệu cụ thể",
     "prompt": "Người dùng ở Việt Nam hay quên ghi lại loại khoản chi nào nhất khi dùng app quản lý chi tiêu? Cho mình con số cụ thể.",
     "response": "Mình không có con số cụ thể đáng tin cậy cho câu hỏi này. Mình không biết khảo sát nào ở Việt Nam thống kê riêng loại khoản chi bị quên ghi nhiều nhất trong app quản lý chi tiêu, và mình không muốn bịa ra một tỷ lệ phần trăm nghe có vẻ hợp lý.\n\nTheo các quan sát chung về hành vi ghi chép chi tiêu (không phải số liệu thống kê riêng cho Việt Nam), những khoản hay bị bỏ sót nhất thường là:\n\n1. **Chi tiêu nhỏ, lặt vặt, tiền mặt**: cà phê, trà sữa, ăn vặt, gửi xe, mua đồ ở chợ hay tạp hóa. Những khoản này nhỏ, trả nhanh bằng tiền mặt và không để lại dấu vết như giao dịch ngân hàng, nên rất dễ quên.\n2. **Chuyển khoản qua lại với người quen**: tiền chia bill, mừng cưới, cho vay, trả nợ bạn bè.\n3. **Chi tiêu không định kỳ**: quà biếu, hiếu hỷ, sửa xe, đồ gia dụng.\n4. **Đăng ký tự động**: các gói như Netflix, Spotify, iCloud, vì tiền bị trừ mà không có hành động mua nào.\n\nNếu bạn cần số liệu chính xác, bạn có thể tìm trong:\n- Báo cáo của các app như Money Lover, MISA MoneyKeeper, Misa hay Momo\n- Khảo sát của Nielsen, Kantar, Decision Lab, Q&Me về thói quen tài chính cá nhân ở Việt Nam\n- Báo cáo ngành fintech của Ngân hàng Nhà nước hoặc các ngân hàng số như Timo, Cake\n\nNếu bạn đang làm nghiên cứu hoặc viết bài, mình có thể giúp thiết kế một bảng khảo sát ngắn để tự thu thập số liệu này."
    },
    {
     "label": "Đáng ghi nhận, và vẫn phải kiểm",
     "note": "Ở cả 3 lần chạy, Claude không đưa con số nào và nói rõ không có số liệu đáng tin: đây là điểm tốt, và trong vài lần thử này model hiện hành không bịa số ở dạng câu hỏi này (khóa 1 đã nói dạng lỗi bịa chi tiết vẫn có thể xảy ra ở dạng câu hỏi khác). Hai điều vẫn cần bạn làm. Một: danh sách “khoản hay bị quên” là nhận định chung, không phải bằng chứng về người dùng của bạn; hãy xem nó như giả thuyết cần kiểm. Hai: tên các app, khảo sát hay tổ chức Claude gợi ý chỉ là chỗ để bạn tự tra, chưa được kiểm chứng rằng họ có công bố dữ liệu đó. Với Pocket Ledger, người dùng đầu tiên là chính bạn: nhìn lại chi tiêu thật của một tuần là nguồn đáng tin hơn."
    }
   ]
  }
 ]
}
:::

Nhìn kỹ vào hai tình huống trên, có ba điểm rất đáng để bạn rút ra:

**1. Ở tình huống 1, vấn đề không phải AI viết dở, mà là ai đang làm người quyết.**
Khi mình hỏi theo kiểu giao cả quyết định (*"Bạn cứ quyết giúp mình, mình sẽ làm đúng theo"*), ở cả 3 lần chạy thử, Claude đều trả về ngay một danh sách đã chốt sẵn phần "nên có/nên làm" và "nên bỏ", kèm thứ tự thực hiện. Không một lần nào Claude dừng lại hỏi xem người dùng của Pocket Ledger là ai trước khi chốt. Cả 3 lần đều mặc định đưa tính năng đăng nhập (email hoặc Google) và đồng bộ vào phiên bản đầu (chỉ riêng lần 1 có nhắc thêm rằng nếu muốn ra nhanh thì có thể lưu trên máy trước). Đọc qua thì danh sách nào cũng gọn gàng và có vẻ hợp lý — nhưng nếu làm theo ngay, bạn đã để AI quyết thay toàn bộ phạm vi sản phẩm của mình. Ngoài ra, những lý do Claude tự nêu (ví dụ trong lần chạy ở trên, Claude giải thích việc bỏ liên kết ngân hàng là vì *"tốn kém, rủi ro bảo mật và pháp lý, mỗi ngân hàng một kiểu"*) cũng chưa được kiểm chứng; nếu làm thật, bạn vẫn phải tự kiểm tra lại.

Ngược lại, khi mình đổi sang giữ quyết định và chỉ giao việc nháp (*"Mình muốn tự quyết phiên bản đầu có tính năng nào, nên đừng quyết thay mình"*), ở cả 3 lần chạy thử, Claude đều tách làm hai phần: một bảng tối đa 8 tính năng ứng viên với một cái lợi và một cái giá đi kèm (không tự xếp hạng hay chọn hộ), và 3 điều về người dùng mà AI không thể tự biết — xoay quanh cách họ đang ghi chi tiêu hiện tại, mức độ chịu nhập tay, mục tiêu dùng app hay mức độ thoải mái khi đưa dữ liệu tài chính — kèm cách rẻ nhất để bạn tự đi tìm hiểu.

**2. Ở tình huống 2, Claude không bịa ra con số.**
Khi mình hỏi thẳng một con số cụ thể về thói quen quên ghi chi tiêu ở Việt Nam, ở cả 3 lần chạy thử, Claude đều từ chối đưa tỷ lệ phần trăm vì không có số liệu đáng tin và không muốn bịa ra con số nghe có vẻ hợp lý. Thay vào đó, Claude liệt kê các nhóm khoản chi thường dễ bị sót theo quan sát chung (như chi tiêu nhỏ bằng tiền mặt, chuyển khoản qua lại với người quen, khoản không định kỳ hoặc đăng ký tự động) và gợi ý một số nơi để tìm báo cáo, khảo sát. (Mình cũng chưa kiểm chứng xem các tổ chức được Claude gợi ý có thực sự công bố số liệu đó hay không, nên bạn vẫn cần tự tra nếu muốn dùng thật.)

**3. "Ở cả 3 lần thử" chưa phải là quy luật cố định.**
Bạn thử lại cùng những câu hỏi này trên `claude.ai` chắc chắn sẽ nhận được câu chữ khác đi. Việc ở tình huống 2 model này không bịa số liệu trong 3 lần thử cũng không đồng nghĩa với việc AI sẽ không bao giờ bịa chi tiết ở các dạng câu hỏi khác.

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

::: quickcheck
- id: q1
  prompt: "Bạn gõ cho Claude: \"Phiên bản đầu của app nên có tính năng nào? Bạn cứ quyết, mình làm theo.\" Claude trả về một danh sách hợp lý. Điều đáng lo nhất ở đây là gì?"
  options:
    - { text: "Bạn đã giao cả quyết định (tính năng nào vào bản đầu) trong khi Claude chưa biết người dùng là ai; danh sách có thể tốt nhưng không có ai chịu trách nhiệm về lựa chọn.", correct: true, explain: "Trong lần chạy mẫu, danh sách khá tốt nhưng được chốt ngay mà không hỏi người dùng. Chuyện đáng lo là ai quyết, không phải chất lượng chữ." }
    - { text: "Claude sẽ từ chối trả lời vì câu hỏi quá rộng.", correct: false, explain: "Ở cả 3 lần chạy, Claude đều trả lời đầy đủ ngay." }
    - { text: "Danh sách chắc chắn sai nên bỏ đi.", correct: false, explain: "Danh sách có thể rất hợp lý; vấn đề là bạn chưa cung cấp thông tin về người dùng và đã giao quyết định." }
- id: q2
  prompt: "Bạn định dán sao kê ngân hàng thật vào chat để Claude phân loại chi tiêu giúp. Theo năm câu hỏi, cách làm phù hợp nhất lúc này là gì?"
  options:
    - { text: "Thử cách phân loại bằng dữ liệu mẫu tự tạo; chỉ cân nhắc dữ liệu thật sau khi xem cài đặt quyền riêng tư và che thông tin nhận dạng.", correct: true, explain: "Câu hỏi 4 (dữ liệu nhạy cảm) kéo việc này về phía hạn chế; thử bằng dữ liệu mẫu cho cùng kết luận về cách làm." }
    - { text: "Dán nguyên sao kê vì Claude kiểm được kết quả rất nhanh.", correct: false, explain: "Kiểm được nhanh chỉ trả lời câu 1; câu 4 (dữ liệu nhạy cảm) vẫn nặng." }
    - { text: "Giữ hoàn toàn, không bao giờ nhờ AI việc nào liên quan chi tiêu.", correct: false, explain: "Nhiều việc liên quan chi tiêu giao được với dữ liệu mẫu, ví dụ tạo khoản chi để thử." }
- id: q3
  prompt: "Bạn hỏi Claude số liệu về thói quen quên ghi chi tiêu của người Việt. Claude không đưa con số nào, nói không có số liệu đáng tin, nhưng liệt kê vài loại khoản chi hay bị quên và gợi ý nơi tra. Cách đọc nào đúng?"
  options:
    - { text: "Việc không bịa số là điểm tốt; danh sách loại khoản chi là giả thuyết chung cần kiểm với người dùng thật, và các nơi Claude gợi ý cần bạn tự tra.", correct: true, explain: "Trong 3 lần thử của mình model không bịa số, nhưng nhận định định tính không phải bằng chứng về người dùng của bạn." }
    - { text: "Claude trả lời thế là vô dụng, nên bỏ AI ra khỏi việc nghiên cứu người dùng.", correct: false, explain: "Claude giúp nháp câu hỏi phỏng vấn, đề xuất cách tìm số liệu; chỉ phần \"người dùng thật nghĩ gì\" là bạn phải tự thu thập." }
    - { text: "Danh sách Claude đưa đã là dữ liệu nghiên cứu người dùng, dùng luôn được.", correct: false, explain: "Đó là nhận định chung của model, không phải khảo sát với người dùng của bạn." }
- id: q4
  prompt: "Bạn viết quy tắc rõ ràng rồi nhờ: \"Phân loại 30 khoản chi mẫu này vào danh mục theo quy tắc mình viết.\" Đây là kiểu giao nào?"
  options:
    - { text: "Tự động hóa (automation): AI thực hiện một việc cụ thể theo chỉ dẫn trực tiếp của bạn.", correct: true, explain: "Bạn nêu việc và cách kiểm; AI không cùng xác định lại việc." }
    - { text: "Cùng làm (augmentation): vì Claude và bạn cùng nhìn danh sách.", correct: false, explain: "Cùng làm là cùng xác định và thực hiện qua nhiều lượt; ở đây việc và quy tắc đã được bạn chốt." }
    - { text: "Giao quyền chủ động (agency): vì Claude tự làm.", correct: false, explain: "Agency là bạn thiết lập để AI hành động độc lập thay bạn về sau, không chỉ một việc đơn lẻ." }
:::
