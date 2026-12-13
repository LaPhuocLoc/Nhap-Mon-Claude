---
title: "Description (mô tả): viết brief cho Pocket Ledger"
minutes: 35
verified: 2026-12-13
---

## Học xong bài này bạn làm được gì

Sau bài này, bạn sẽ không cần viết một dòng code nào, nhưng sẽ có trong tay thứ quyết định xem app sau này có dùng được hay không:

- Viết được bản brief một trang cho **Pocket Ledger** (app quản lý chi tiêu cá nhân bằng VND) với bốn phần chính: thêm khoản chi, danh mục, ngân sách tháng và dashboard.
- Nhờ Claude đóng vai người phản biện brief, tự trả lời các câu hỏi nó nêu ra và sửa lại thành bản v0.2.
- Phân biệt được ba lớp của Description (sản phẩm, quy trình, cách AI cư xử) và viết được tiêu chí "thế nào là xong" ở dạng kiểm tra được.

Bạn nhớ giữ lại bản brief này sau khi học xong: sang khóa 4, chúng mình sẽ dùng chính nó để bắt đầu dựng app.

## Description không chỉ là viết prompt

Ở khóa 1 (bài Điều hướng), bạn đã thấy một tính cách rất rõ của Claude: nó bám sát từng chữ bạn viết. Điều gì bạn không viết ra, Claude buộc phải tự đoán. **Description** (mô tả) — chữ D thứ hai trong khung 4D — chính là cách bạn thu hẹp khoảng trống để AI bớt phải đoán mò.

Nhiều người mới nghĩ Description chỉ đơn giản là gõ một câu prompt thật dài. Thực ra, khung AI Fluency chia Description thành ba kỹ năng con tương ứng với ba lớp thông tin bạn cần truyền đạt cho AI: mô tả sản phẩm cần có (Product Description), mô tả quy trình làm việc (Process Description), và mô tả cách AI nên cư xử trong lúc làm (Performance Description).

| Lớp của Description (mô tả) | Bạn nói rõ điều gì | Ví dụ với Pocket Ledger |
| --- | --- | --- |
| Sản phẩm (product) | Thứ cần có: tính năng, ví dụ có số, ca biên, thế nào là xong | "Thêm khoản chi: số tiền (VND, số nguyên), danh mục, ngày; nhập 0 thì báo lỗi" |
| Quy trình (process) | Cách làm: làm theo thứ tự nào, dừng ở đâu để bạn duyệt | "Đề xuất phương án trước, chờ mình chọn rồi mới viết chi tiết" |
| Cách AI cư xử (performance) | Thái độ và hành vi của AI trong lúc làm | "Hỏi lại mình khi thiếu thông tin; nói rõ giả định; không thêm tính năng ngoài danh sách" |

Trong thực tế, người dùng thường bỏ sót những mảnh ghép rất quan trọng của một bản mô tả. Theo báo cáo *The AI Fluency Index* của Anthropic (công bố ngày 23/2/2026, phân tích 9.830 cuộc trò chuyện nhiều lượt trên claude.ai trong một tuần từ 20 đến 26/1/2026):

- 51,1% cuộc trò chuyện có hành vi làm rõ mục tiêu trước khi nhờ giúp.
- 41,1% có đưa ví dụ về kết quả tốt.
- 17,6% xác định đối tượng đọc hoặc sử dụng đầu ra.
- Chỉ 10,1% hỏi Claude về cách tiếp cận trước khi bắt tay vào làm.

Theo cách đọc của khóa, đây đều là những thứ rất nên có trong một bản mô tả đầy đủ (khóa không ghép từng hành vi này vào riêng chữ D nào vì chưa xác minh bảng ghép gốc). Bạn cũng cần lưu ý giới hạn của số liệu: mẫu khảo sát chỉ diễn ra trong một tuần trên claude.ai, nghiêng về nhóm người dùng sớm, và các con số chỉ phản ánh tương quan chứ không chứng minh quan hệ nhân quả.

::: callout verify Vài con số, đọc cho đúng mức
Trong 9.830 cuộc trò chuyện nhiều lượt trên Claude.ai (tuần 20 đến 26/1/2026), Anthropic đếm tỷ lệ các hành vi như làm rõ mục tiêu trước khi nhờ giúp (51,1%), đưa ví dụ về kết quả tốt (41,1%), nêu định dạng và cấu trúc cần có (30%), xác định đối tượng đầu ra (17,6%), hỏi Claude về cách tiếp cận trước khi làm (10,1%). Các tác giả nêu mẫu nghiêng về người dùng sớm, chỉ một tuần, chỉ Claude.ai, và kết quả là tương quan. Khóa dùng chúng để nhắc rằng những thứ nên có trong một bản mô tả (mục tiêu, ví dụ, đối tượng) không phải ai cũng nêu, không phải để nói người khác làm sai.
:::

Nếu mỗi lần mở một cuộc trò chuyện mới bạn lại phải gõ lại từng ấy thứ thì rất mất công. **Brief** chính là bản Description được viết ra giấy một lần để dùng đi dùng lại nhiều lần.

## Chuỗi mô tả: từ lời người dùng đến chỉ dẫn cho AI

Để thấy rõ vì sao một ý tưởng hay đôi khi biến thành một sản phẩm khó dùng, bạn có thể hình dung quá trình đưa ý tưởng thành hiện thực như một **chuỗi mô tả** gồm bốn mắt xích:

1. Lời người dùng
2. Yêu cầu sản phẩm
3. Đặc tả
4. Chỉ dẫn cho AI

Lưu ý nhỏ: "chuỗi mô tả" là cách nhìn của khóa giúp bạn dễ lần tìm vấn đề, không phải thuật ngữ chính thức của Anthropic.

::: figure diagrams/chuoi-mo-ta.svg
Chuỗi mô tả gồm bốn mắt xích: lời người dùng, yêu cầu sản phẩm, đặc tả, chỉ dẫn cho AI. Mỗi lần chuyển từ mắt xích này sang mắt xích kế tiếp có thể làm rơi ý. Khi sản phẩm lệch ý dù code chạy đúng, hãy lần ngược từ mắt xích 4 về mắt xích 1 để tìm chỗ đứt. Đây là cách nhìn của khóa, không phải thuật ngữ chính thức.
:::

Mỗi mắt xích là một lần bạn "dịch" ý định từ dạng này sang dạng khác. Và giống như dịch ngôn ngữ, mỗi lần dịch đều có nguy cơ làm rơi mất ý ban đầu. Hãy xem một ví dụ minh họa với Pocket Ledger (đây là ví dụ do khóa tự soạn để minh họa, không phải kết quả chạy thật):

- **Lời người dùng:** "Cuối tháng mình không biết tiền đi đâu."
- **Yêu cầu sản phẩm:** "Xem tổng chi theo danh mục của tháng này."
- **Đặc tả:** "Mỗi khoản chi có số tiền (số nguyên, VND), danh mục, ngày."
- **Chỉ dẫn cho AI:** Yêu cầu kèm ví dụ có số cụ thể để Claude biết chính xác cần tính và hiển thị thế nào.

Từ góc nhìn này, có một thói quen rất đáng luyện (đây là nhận định của khóa, không dựa trên nguồn ngoài): khi thấy app chạy đúng kỹ thuật mà vẫn không dùng được, hãy nghi ngờ phần mô tả trước khi nghi lỗi kỹ thuật. Bạn chỉ cần lần ngược từ mắt xích 4 về mắt xích 1 để xem ý định đã bị rơi ở khâu dịch nào.

Trong các dạng mô tả, việc viết ra tiêu chí "xong" có thể kiểm tra được theo kiểu đạt hoặc trượt (đạt/không đạt) là dạng chính xác nhất. Bạn sẽ dùng ngay cách viết này ở phần tiếp theo.

## Một bản brief tốt có gì

Một bản brief không cần dài hàng chục trang, nhưng cần trả lời đủ tám phần cơ bản để người đọc — và Claude — không phải đoán những chỗ quan trọng.

| Phần của brief | Trả lời câu hỏi | Lớp Description |
| --- | --- | --- |
| 1. Vấn đề và người dùng | Làm cho ai, vì sao họ cần? | Sản phẩm |
| 2. Mục tiêu | Xong thì người dùng làm được gì? | Sản phẩm |
| 3. Tính năng bản đầu | Mỗi tính năng làm gì, ví dụ có số, ca biên | Sản phẩm |
| 4. Ngoài phạm vi | Cái gì chưa làm, để AI không làm thừa | Sản phẩm và quy trình |
| 5. Ràng buộc | Tiền, thiết bị, dữ liệu | Sản phẩm |
| 6. Khi nào coi là xong | Kiểm tra nào đạt/trượt rạch ròi | Sản phẩm |
| 7. Cách làm việc cùng Claude | Hỏi lại, nói rõ giả định, không làm thừa | Quy trình và cách AI cư xử |
| 8. Câu hỏi còn mở | Điều chưa quyết, để khỏi đoán | Quy trình |

Khi viết brief, bẫy phổ biến nhất của người mới là dùng toàn tính từ cảm tính như "đẹp", "nhanh", "dễ dùng" hay "dữ liệu an toàn". Những từ này nghe thì xuôi tai, nhưng không ai kiểm tra nổi thế nào là đạt. Bạn cần chuyển chúng từ dạng "yếu" sang dạng "mạnh" — tức là kiểm tra được. Các con số xuất hiện trong bảng ví dụ dưới đây chỉ mang tính minh họa; khi viết brief của riêng bạn, bạn tự chọn con số phù hợp với nhu cầu của mình.

| Bản yếu | Vì sao yếu | Bản mạnh hơn |
| --- | --- | --- |
| "App đơn giản, nhanh, đẹp" | Mỗi người hiểu một kiểu, không kiểm được | "Thêm một khoản chi trong tối đa 3 thao tác; tải lại trang thì khoản chi vẫn còn" |
| "Ngân sách tháng, cảnh báo khi sắp hết" | Không nói "tháng" bắt đầu ngày nào, "sắp hết" là bao nhiêu | "Tháng từ ngày 1 đến cuối tháng; đặt 5.000.000 đ, chi đến 80% thì cảnh báo, vượt 100% thì hiện trạng thái vượt" |
| "Dữ liệu an toàn" | Không rõ là không mất, hay không ai xem được | "Dữ liệu còn nguyên sau khi tải lại trang; có nút xuất file để sao lưu" |
| "Dashboard hiển thị tổng quan" | Tổng quan là gì? | "Dashboard trả lời được hai câu: tháng này mình tiêu bao nhiêu, và tiêu nhiều nhất vào danh mục nào" |
| "Khi app chạy ổn và dễ dùng thì xong" | Không ai kiểm được | "Người chưa dùng app thêm được một khoản chi mà không cần hướng dẫn" |

Một nguyên tắc giúp bạn đỡ áp lực khi viết: ở mục **Câu hỏi còn mở**, bạn hoàn toàn được phép ghi thẳng là "chưa quyết". Ghi "chưa quyết" tốt hơn nhiều so với việc đoán đại một câu trả lời rồi viết vào brief như thể bạn đã chốt chắc chắn.

Cuối cùng, nhớ lại bài **Delegation (giao việc)** ở trước: bạn có thể nhờ Claude nháp, gợi ý cấu trúc hoặc sắp xếp lại câu chữ cho gọn, nhưng người quyết định nội dung trong brief phải là bạn.

::: callout tip Nhờ Claude nháp, bạn quyết nội dung
Claude nháp nhanh, sắp xếp gọn và hỏi lại rất tốt. Nhưng "tháng bắt đầu ngày nào", "sắp hết là bao nhiêu phần trăm" là quy tắc sản phẩm của bạn. Nếu để Claude chọn giùm, bạn sẽ có một brief nghe hợp lý mà không phải của bạn.
:::

## Thử ngay (1): viết brief v0.1 theo mẫu

Bây giờ bạn hãy dành khoảng 20 đến 30 phút để điền vào mẫu brief dưới đây, tạo thành bản **Pocket Ledger brief v0.1**.

Chép mẫu này vào một ghi chú hoặc file, rồi điền. Phần trong ngoặc vuông là gợi ý, xóa đi khi điền xong:

```text
# Pocket Ledger: brief v0.1

## 1. Vấn đề và người dùng
- Người dùng chính: [ai? nghề, thói quen; nếu là chính bạn, hãy viết "mình"]
- Hiện họ ghi chi tiêu bằng cách nào (sổ, Excel, ghi chú điện thoại, không ghi)?
- Vì sao cách đó chưa đủ tốt: [1 đến 2 câu, nêu một tình huống cụ thể]

## 2. Mục tiêu
- Sau khi dùng app, người dùng làm được: [một câu, nhìn vào là biết đạt hay chưa]

## 3. Tính năng của bản đầu
(Với mỗi tính năng: hành vi + ít nhất 1 ví dụ có số + ít nhất 1 trường hợp biên)

### 3.1 Thêm khoản chi
- Nhập những gì:
- Ví dụ có số:
- Trường hợp biên (số 0? nhập nhầm? sửa hoặc xóa?):

### 3.2 Danh mục
- Có sẵn những danh mục nào? Người dùng thêm, đổi tên, xóa được không?
- Ví dụ có số:
- Trường hợp biên (xóa danh mục đã có khoản chi thì khoản đó đi đâu?):

### 3.3 Ngân sách tháng
- "Tháng" tính từ ngày nào đến ngày nào?
- Ngân sách đặt theo tổng hay theo từng danh mục?
- "Sắp hết" là bao nhiêu phần trăm? Vượt ngân sách thì app làm gì?
- Ví dụ có số:
- Trường hợp biên (chưa đặt ngân sách? sang tháng mới?):

### 3.4 Dashboard
- Dashboard phải trả lời được những câu hỏi nào của người dùng? (liệt kê 2 đến 3 câu hỏi)
- Ví dụ có số:
- Trường hợp biên (tháng chưa có khoản chi nào thì hiển thị gì?):

## 4. Ngoài phạm vi (bản đầu chưa làm)
- 

## 5. Ràng buộc
- Tiền: VND. Lưu và hiển thị thế nào?
- Thiết bị: [điện thoại / máy tính / cả hai]
- Dữ liệu: [lưu ở đâu? có cần đăng nhập, đồng bộ không? Nếu chưa biết, ghi "chưa quyết" và đưa vào mục 8]

## 6. Khi nào coi là xong
(3 đến 5 kiểm tra mà người khác làm được và trả lời "đạt" hoặc "không đạt")
1. 
2. 
3. 

## 7. Cách mình muốn Claude làm việc cùng mình
- Hỏi lại mình trước khi giả định điều mình chưa nói.
- Khi phải giả định, nói rõ giả định đó.
- Không thêm tính năng ngoài mục 3.

## 8. Câu hỏi còn mở
- 
```

Nếu ngồi trước trang giấy trắng mà thấy bí, bạn có thể dùng lại prompt ở bài giới thiệu để nhờ Claude hỏi ngược lại về ý tưởng của bạn. Bạn trả lời các câu hỏi đó bằng chính lời của mình, rồi chỉ nhờ Claude sắp xếp lại câu chữ cho gọn — đừng nhờ nó quyết định thay bạn xem app nên có tính năng gì.

Khi điền mẫu, bạn giữ giúp mình ba quy tắc nhỏ sau:

- **Với mỗi tính năng (thêm khoản chi, danh mục, ngân sách tháng, dashboard):** ghi rõ hành vi của app, ít nhất một ví dụ có số cụ thể, và ít nhất một trường hợp biên (chẳng hạn người dùng nhập số tiền 0, nhập nhầm số tiền, hoặc bước qua tháng mới).
- **Với mục "Khi nào coi là xong":** viết từ 3 đến 5 kiểm tra cụ thể sao cho một người khác cầm máy lên làm thử là trả lời được ngay "đạt" hoặc "không đạt".
- **Giữ an toàn dữ liệu:** nhớ lại hộp bảo mật ở bài Delegation, bạn tuyệt đối không dán dữ liệu tài chính thật của mình vào brief hay vào khung chat với Claude. Khi cần ví dụ có số, cứ dùng số tự bịa.

## Thử ngay (2): nhờ Claude phản biện, rồi sửa

Viết xong bản nháp đầu tiên chưa phải là hết việc. Giờ là lúc kiểm tra xem bản mô tả của bạn còn kẽ hở nào khiến người làm app phải tự đoán hay không.

**Bước 1: Đọc brief mẫu và tự đoán chỗ yếu.**
Dưới đây là một bản brief mẫu do khóa soạn sẵn cho Pocket Ledger (cố ý để nhiều chỗ còn yếu). Trước khi mở phần giải đáp, bạn thử đọc qua và tự đoán xem nếu đưa cho Claude phản biện, nó sẽ chỉ ra những điểm nào.

Đây là một brief mẫu do khóa soạn, cố ý còn yếu để bạn thấy Claude phản biện thế nào. Đừng dùng nó làm brief của bạn:

```text
# Pocket Ledger: brief (bản nháp)

Pocket Ledger là một web app quản lý chi tiêu cá nhân bằng VND. Mình muốn app đơn giản, nhanh và đẹp, dùng được trên điện thoại lẫn máy tính, không cần đăng nhập.

## Tính năng
- Thêm khoản chi: nhập số tiền, danh mục và ghi chú.
- Danh mục: có các danh mục phổ biến như ăn uống, đi lại, nhà ở. Người dùng có thể thêm danh mục riêng.
- Ngân sách tháng: người dùng đặt ngân sách cho tháng, app cảnh báo khi sắp hết.
- Dashboard: hiển thị tổng quan chi tiêu để người dùng biết mình tiêu vào đâu.

## Yêu cầu
- Giao diện đẹp, hiện đại.
- Chạy nhanh.
- Dữ liệu an toàn.

## Khi nào coi là xong
Khi app chạy ổn và người dùng thấy dễ dùng.
```

::: widget predict-reveal
Câu hỏi dự đoán: với brief mẫu bên trên, một kỹ sư đọc kỹ sẽ vướng điểm nào trước tiên, kèm đáp án và giải thích dựa trên ba lần Claude phản biện.
{"question": "Brief mẫu ghi \"dùng được trên điện thoại lẫn máy tính, không cần đăng nhập\" và \"dữ liệu an toàn\". Theo bạn, một kỹ sư (hoặc Claude) đọc kỹ sẽ vướng gì nhất?", "choices": ["Không vướng gì: ba yêu cầu này hợp nhau.", "Chưa rõ \"dùng được trên cả hai\" là giao diện co giãn hay cùng một dữ liệu trên cả hai thiết bị; nếu là cùng dữ liệu thì khó đi với việc không có tài khoản, và \"an toàn\" chưa nói là chống mất hay chống bị xem.", "Màu sắc và phông chữ chưa được chọn.", "Brief quá dài nên không ai đọc hết."], "answerIndex": 1, "explain": "Trong 3 lần chạy của mình với Claude Sonnet 5.5, cả 3 lần đều nêu đúng điểm này: không đăng nhập thì dữ liệu thường chỉ nằm trên một thiết bị, dễ mất khi xóa dữ liệu trình duyệt, và không thể vừa không có tài khoản vừa đồng bộ hai thiết bị. Cả 3 lần cũng nhận ra brief chỉ có \"thêm\" khoản chi mà không có sửa hoặc xóa, và phần \"xong\" không kiểm tra được."}
:::

**Bước 2: Nhờ Claude phản biện brief của bạn.**
Bây giờ, bạn mở `claude.ai`, dán prompt phản biện dưới đây kèm theo bản **brief v0.1** bạn vừa tự viết ở phần Thử ngay (1).

Dán vào claude.ai, thay dòng cuối bằng brief của bạn. Prompt này nêu vai trò (kỹ sư sẽ làm theo brief), việc cần làm, giới hạn độ dài và điều không được làm (không viết lại brief):

```text
Mình đang viết brief cho một web app chi tiêu cá nhân. Hãy đóng vai kỹ sư sẽ phải làm đúng theo brief này, và phản biện thẳng thắn. Đừng viết lại brief. Chỉ làm 4 việc, mỗi việc tối đa 4 gạch đầu dòng, mỗi gạch một hoặc hai câu:

1. Chỗ mơ hồ khiến bạn phải tự đoán: nói bạn sẽ đoán thế nào và đoán sai thì hậu quả gì.
2. Chỗ mâu thuẫn hoặc khó cùng đúng một lúc.
3. Tình huống biên chưa được nhắc tới.
4. Phần "Khi nào coi là xong": bạn có kiểm tra được không, và nên sửa thế nào.

Cuối cùng, liệt kê đúng 3 câu hỏi quan trọng nhất mình cần trả lời trước khi bắt đầu code.

Brief:

[dán brief của bạn]
```

**Bước 3: Đối chiếu với lần chạy thật trên brief mẫu.**
Để bạn dễ hình dung Claude phản ứng ra sao, dưới đây là kết quả chạy thật khi đưa bản brief mẫu và chính prompt trên cho Claude.

Một lần chạy thật trên brief mẫu ở trên (Claude Sonnet 5.5, 13/12/2026, qua dòng lệnh chứ không phải giao diện claude.ai; prompt đúng như trên, brief mẫu thay vào chỗ "[dán brief của bạn]"). Lần chạy của bạn sẽ khác về câu chữ và có thể khác về ca biên được nêu:

```text
## 1. Chỗ mơ hồ khiến mình phải tự đoán

- **"Không cần đăng nhập" + "dữ liệu an toàn":** mình sẽ đoán là lưu cục bộ trong trình duyệt (localStorage/IndexedDB), không có server. Nếu bạn muốn đồng bộ điện thoại và máy tính, kiến trúc phải làm lại từ đầu (cần backend và danh tính người dùng).
- **"Cảnh báo khi sắp hết":** mình sẽ đoán là banner trong app khi chi tiêu đạt 80% ngân sách, và đổi màu khi vượt 100%. Nếu bạn muốn thông báo đẩy hoặc email, đó là việc khác hẳn (cần service worker hoặc server), còn ngưỡng sai thì cảnh báo thành vô dụng hoặc gây phiền.
- **"Dashboard tổng quan":** mình sẽ đoán là tổng chi tháng này, biểu đồ tròn theo danh mục và danh sách giao dịch gần đây. Nếu bạn cần xu hướng theo thời gian, so sánh tháng, hay lọc theo khoảng ngày, mình sẽ phải dựng lại mô hình truy vấn dữ liệu.
- **"Đẹp, hiện đại, nhanh":** mình sẽ đoán là giao diện sạch, có chế độ sáng, và tải dưới khoảng 2 giây trên mạng 4G. Không có tiêu chí thì mình và bạn sẽ tranh luận cảm tính ở lúc nghiệm thu.

## 2. Mâu thuẫn hoặc khó cùng đúng một lúc

- **Không đăng nhập vs. dữ liệu an toàn:** lưu cục bộ thì xóa cache, đổi máy hoặc dùng chế độ ẩn danh là mất sạch. Muốn "an toàn" thật thì cần ít nhất xuất/nhập file sao lưu, hoặc phải chấp nhận có tài khoản.
- **Dùng được trên điện thoại lẫn máy tính vs. không đăng nhập:** nếu hiểu là "cùng một dữ liệu trên cả hai thiết bị" thì mâu thuẫn trực tiếp với lưu cục bộ. Nếu chỉ hiểu là "giao diện responsive" thì không mâu thuẫn, nhưng brief không nói rõ.
- **Đơn giản vs. thêm danh mục riêng và ngân sách:** mỗi tính năng kéo theo màn hình quản lý (sửa, xóa, đổi tên danh mục). Nếu "đơn giản" nghĩa là ít màn hình thì mình phải cắt bớt phần quản lý đó.
- **Ngân sách tháng vs. danh mục:** brief chỉ nói một ngân sách tổng. Nếu bạn nghĩ tới ngân sách theo từng danh mục thì phạm vi nhân lên đáng kể.

## 3. Tình huống biên chưa được nhắc tới

- **Xóa hoặc đổi tên danh mục đã có giao dịch:** giao dịch cũ sẽ mồ côi, đổi tên hoặc gộp sang "Khác"? Mình sẽ phải chọn một cách và nó ảnh hưởng đến báo cáo.
- **Sửa/xóa khoản chi, và nhập sai:** brief chỉ có "thêm". Không có sửa/xóa thì một lần gõ nhầm số 0 làm hỏng cả ngân sách, vì tiền VND dễ nhầm 50.000 và 500.000.
- **Qua tháng mới, múi giờ và ngày của khoản chi:** ngân sách có tự lặp lại không, khoản chi nhập bù cho ngày cũ tính vào tháng nào, và tháng bắt đầu từ mùng 1 hay ngày nhận lương?
- **Số tiền không hợp lệ:** số âm, số 0, số thập phân, số quá lớn, và hoàn tiền (khoản "chi" âm). VND không có phần lẻ nên mình sẽ chặn thập phân, nhưng hoàn tiền thì chưa biết xử lý ra sao.

## 4. "Khi nào coi là xong"

- **Kiểm tra được không:** không. "Chạy ổn" và "dễ dùng" là cảm nhận, mình không thể tự chứng minh là đã đạt, và bạn có thể bảo chưa xong bất cứ lúc nào.
- **Nên sửa thành tiêu chí kiểm tra được:** ví dụ "thêm một khoản chi trong tối đa 3 lần chạm/10 giây"; "tải lần đầu dưới 2 giây trên 4G giả lập (Lighthouse Performance ≥ 90)"; "dữ liệu còn nguyên sau khi tải lại trang và đóng/mở trình duyệt".
- **Thêm tiêu chí theo tính năng:** "đặt ngân sách 5.000.000, thêm chi 4.000.000 thì hiện cảnh báo, thêm tiếp 1.100.000 thì hiện trạng thái vượt"; "xóa danh mục đang dùng thì giao dịch cũ vẫn hiển thị đúng".
- **Thêm phạm vi thiết bị:** liệt kê trình duyệt và độ rộng màn hình tối thiểu (ví dụ 360px) phải chạy được, và có nút xuất/nhập sao lưu nếu "an toàn" nghĩa là không mất dữ liệu.

## 3 câu hỏi quan trọng nhất cần trả lời trước khi code

1. **Dữ liệu có cần đồng bộ giữa điện thoại và máy tính không?** (Quyết định kiến trúc: chỉ lưu cục bộ, hay cần backend và một dạng danh tính.)
2. **"Dữ liệu an toàn" cụ thể nghĩa là gì?** (Không mất khi xóa cache, có sao lưu/xuất file, hay phải bảo mật khỏi người khác dùng chung máy?)
3. **Phạm vi chính xác của v1:** có sửa/xóa khoản chi không, ngân sách là một tổng hay theo từng danh mục, và dashboard cần những biểu đồ nào?
```

Khi thử chạy 3 lần độc lập trên cùng bản brief mẫu đó, mình quan sát thấy một điểm rất đáng chú ý: cả 3 lần Claude đều chỉ ra đúng ba vấn đề cốt lõi giống nhau:

1. **"Không cần đăng nhập" đi cùng "dữ liệu an toàn" hoặc "dùng được trên điện thoại lẫn máy tính"** rất khó cùng đúng một lúc: lưu cục bộ trên trình duyệt thì dễ mất sạch khi xóa cache hoặc đổi máy, còn muốn đồng bộ giữa hai thiết bị thì lại cần một dạng danh tính.
2. **Brief chỉ có "thêm" khoản chi mà thiếu sửa hoặc xóa** (chỗ này người soạn không cố ý gài vào, nhưng cả 3 lần Claude đều tự phát hiện ra — vì với tiền VND, gõ nhầm giữa 50.000 và 500.000 rất dễ làm hỏng cả ngân sách).
3. **Phần "Khi nào coi là xong" không kiểm tra được** vì "chạy ổn" và "dễ dùng" đều là cảm nhận chủ quan.

Còn câu chữ diễn đạt và các tình huống biên khác (như xóa danh mục đã có khoản chi, qua tháng mới, múi giờ, số âm hoặc hoàn tiền, trạng thái chưa có dữ liệu...) thì mỗi lần chạy Claude nêu một khác. Những con số cụ thể mà Claude gợi ý trong câu trả lời (như tải dưới 2 giây, điểm Lighthouse từ 90 trở lên, tối đa 3 thao tác hay dưới 10 giây) chỉ là ví dụ của Claude, không phải tiêu chuẩn bắt buộc bạn phải theo.

**Bước 4: Tự trả lời và nâng cấp brief lên v0.2.**
Từ phần phản biện Claude vừa trả về cho brief của riêng bạn, hãy đọc kỹ 3 câu hỏi quan trọng nhất ở cuối. Bạn **tự trả lời** cả 3 câu hỏi đó (đừng nhờ Claude trả lời hộ), rồi sửa lại brief thành bản **v0.2** và lưu lại cẩn thận để dùng cho khóa 4.

::: callout verify Phản biện của Claude cũng cần bạn thẩm định
Claude chỉ thấy chữ trong brief, không biết bạn nghĩ gì. Một số con số nó gợi ý (ví dụ ngưỡng tải trang 2 giây, điểm Lighthouse) là ví dụ để bạn tham khảo, không phải chuẩn bạn phải theo. Hãy chọn ngưỡng của chính bạn, và tự trả lời 3 câu hỏi nó nêu. Nếu câu trả lời cần dữ kiện về người dùng mà bạn chưa có, hãy ghi vào mục "câu hỏi còn mở" thay vì đoán.
:::

Cuối cùng, nhớ lấy tinh thần của **Discernment (thẩm định)**: Claude chỉ nhìn thấy những chữ bạn viết ra, nên nó không thể đọc được ý định còn nằm trong đầu bạn. Một lượt phản biện sắc sảo từ AI rất có ích để bịt lỗ hổng logic, nhưng nó không thay thế được việc hỏi người dùng thật — hoặc nhìn lại chính nhu cầu của bạn, vì với Pocket Ledger, chính bạn là người dùng đầu tiên.

## Kiểm tra nhanh

Trước khi khép lại bài học, bạn làm nhanh bài kiểm tra nhỏ dưới đây để chốt lại những điểm cốt lõi về Description nhé.

::: quickcheck
- id: q1
  prompt: "Câu nào dưới đây là một tiêu chí \"xong\" kiểm được (đạt hoặc trượt rạch ròi)?"
  options:
    - { text: "\"Người chưa từng dùng app thêm được một khoản chi trong tối đa 3 thao tác; tải lại trang thì khoản chi vẫn còn.\"", correct: true, explain: "Người khác làm theo được và kết luận đạt hay không đạt ngay." }
    - { text: "\"App chạy ổn và dễ dùng.\"", correct: false, explain: "\"Ổn\" và \"dễ dùng\" là cảm nhận; Claude cũng chỉ ra đây là chỗ không kiểm được." }
    - { text: "\"Giao diện đẹp và hiện đại.\"", correct: false, explain: "Mỗi người hiểu một kiểu; không có ngưỡng để nói đạt hay trượt." }
- id: q2
  prompt: "Tất cả kiểm tra đều đạt nhưng người dùng thử vẫn bực vì không biết tiền đi đâu. Theo chuỗi mô tả, bạn nên làm gì trước?"
  options:
    - { text: "Lần ngược chuỗi: có thể tiêu chí \"xong\" và yêu cầu đã mô tả sai điều người dùng thật cần; quay về lời người dùng và yêu cầu sản phẩm.", correct: true, explain: "Theo cách nhìn của khóa (không phải kết luận có nguồn), nếu kiểm tra đạt mà người dùng vẫn không hài lòng thì nên nghi ngờ phần mô tả trước." }
    - { text: "Viết lại prompt cho Claude dài hơn.", correct: false, explain: "Prompt chỉ là mắt xích cuối; nguyên nhân có thể nằm ở các mắt xích trước." }
    - { text: "Bỏ các kiểm tra và tin vào cảm nhận.", correct: false, explain: "Kiểm tra vẫn cần; vấn đề là chúng đã đo sai mục tiêu." }
- id: q3
  prompt: "Claude phản biện brief và hỏi bạn 3 câu về nơi lưu dữ liệu, ý nghĩa của \"an toàn\" và phạm vi bản đầu. Bạn nên làm gì?"
  options:
    - { text: "Tự trả lời bằng lời của mình; câu nào chưa có đáp án thì ghi vào mục \"câu hỏi còn mở\" thay vì đoán.", correct: true, explain: "Quyết định nội dung là của bạn; phản biện chỉ giúp bạn thấy chỗ cần quyết." }
    - { text: "Nhờ Claude trả lời hộ rồi dán vào brief.", correct: false, explain: "Khi đó bạn có một brief nghe hợp lý nhưng không phải của bạn." }
    - { text: "Bỏ qua và bắt đầu viết code vì brief đã đủ.", correct: false, explain: "Những câu này chính là chỗ Claude sẽ phải tự đoán khi làm theo brief." }
- id: q4
  prompt: "Câu \"Hỏi lại mình trước khi giả định điều mình chưa nói, và nói rõ giả định khi phải đoán\" thuộc lớp nào của Description?"
  options:
    - { text: "Cách AI cư xử (performance): bạn mô tả thái độ và hành vi AI nên có khi làm việc.", correct: true, explain: "Lớp này nói về cách AI làm việc cùng bạn, không phải thứ cần có hay thứ tự các bước." }
    - { text: "Sản phẩm (product): vì nó nói app cần làm gì.", correct: false, explain: "Câu này không nói app có gì mà nói AI nên cư xử ra sao." }
    - { text: "Quy trình (process): vì nó nói thứ tự các bước làm.", correct: false, explain: "Câu này không nêu thứ tự các bước mà nêu thái độ khi thiếu thông tin." }
:::
