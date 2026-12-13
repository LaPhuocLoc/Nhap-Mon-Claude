# Diligence: đứng sau thứ bạn xây với AI

## Học xong bài này bạn làm được gì

Trong khung **AI Fluency** gồm bốn năng lực (4D), bạn đã đi qua **Delegation** (giao việc), **Description** (mô tả) và **Discernment** (thẩm định). Mảnh ghép thứ tư là **Diligence** — tức là **chịu trách nhiệm**. Nếu ba bước trước giúp bạn dùng Claude làm ra kết quả tốt, thì Diligence là lúc bạn đứng tên phía sau kết quả đó trước khi đưa nó ra thế giới thật.

Anthropic chia năng lực chịu trách nhiệm này thành ba mảng:
- **Khi tạo ra**: bạn làm việc cẩn trọng trong lúc xây dựng sản phẩm cùng AI, không nhắm mắt dán đại thứ mình chưa hiểu.
- **Minh bạch**: bạn trung thực về vai trò của AI với những người cần biết, từ người xem giúp sản phẩm đến người dùng cuối.
- **Khi đưa ra dùng**: bạn chịu trách nhiệm về cách kết quả được sử dụng ngoài thực tế, đặc biệt là dữ liệu người khác giao cho app của bạn.

Sau bài này, bạn sẽ tự lập được một **bản checklist 10 mục** cho một app nhỏ trước khi để người lạ dùng thử. Bản checklist đó bao gồm: dữ liệu thu thập, sự đồng ý của người dùng, bên thứ ba nhận dữ liệu, khóa API, log hệ thống, giấy phép, sự trung thực về AI và phương án dừng kịp thời khi có sự cố.

Một lưu ý nhỏ trước khi mình đi vào phần pháp luật: các tên văn bản và mốc ngày trong bài này được tra cứu vào ngày 13/12/2026 qua bản toàn văn đăng trên trang của bên thứ ba (`hethongphapluat.com` và `luatvietnam.vn`), không phải công báo chính thức. Bài viết không phải tư vấn pháp lý; trước khi ra mắt sản phẩm thật, bạn luôn cần đối chiếu lại văn bản chính thức.

> [!WARNING]
> **Bài này không phải tư vấn pháp lý**
>
> Pháp luật về dữ liệu cá nhân và trí tuệ nhân tạo ở Việt Nam đổi nhanh trong 2025–2026. Bài nêu tên văn bản, ngày hiệu lực và ý chính đã tra ngày 13/12/2026, kèm nguồn; mình không xác nhận được phạm vi áp dụng cho từng dự án cá nhân hay doanh nghiệp. Mình đối chiếu điều khoản qua bản toàn văn đăng trên hethongphapluat.com và luatvietnam.vn (cùng bản tiếng Anh của Luật Trí tuệ nhân tạo trên english.luatvietnam.vn), chứ không đọc trên công báo chính thức, nên đó là bản sao của bên thứ ba. Trước khi đưa sản phẩm ra cho người lạ dùng, hãy đối chiếu văn bản chính thức hoặc hỏi người có chuyên môn pháp lý.

## Dữ liệu cá nhân: luật Việt Nam hiện hành

Khi bạn chỉ làm một trang nhỏ chạy thử trên máy mình, chuyện dữ liệu cá nhân chưa lộ ra. Nhưng ngay khoảnh khắc bạn gửi đường link cho người khác nhập email, số điện thoại hay ghi chú cá nhân, bạn đã bước vào vùng điều chỉnh của pháp luật về bảo vệ dữ liệu.

Tính đến mốc tra cứu cuối năm 2026, khung pháp lý liên quan tại Việt Nam có bốn văn bản bạn cần nắm tên và ngày hiệu lực:
- **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15**: được Quốc hội khóa XV thông qua ngày 26/06/2025 (kỳ họp thứ 9) và có hiệu lực từ **01/01/2026**.
- **Nghị định 356/2025/NĐ-CP**: ban hành ngày 31/12/2025, hiệu lực từ **01/01/2026**, quy định chi tiết thi hành Luật 91 và thay thế hoàn toàn **Nghị định 13/2023/NĐ-CP** (Nghị định 13 hết hiệu lực từ 01/01/2026 theo khoản 2 Điều 42 của Nghị định 356).
- **Luật Trí tuệ nhân tạo số 134/2025/QH15**: thông qua ngày 10/12/2025, có hiệu lực từ **01/03/2026** (hệ thống đã chạy trước ngày đó có thời gian chuyển tiếp 18 tháng với y tế, giáo dục, tài chính và 12 tháng với các lĩnh vực khác).
- **Luật An ninh mạng số 116/2025/QH15**: thông qua ngày 10/12/2025, có hiệu lực từ **01/07/2026** (thay thế Luật 24/2018/QH14).

Nghe tên luật thì hơi khô, nhưng bạn có thể đổi ngay các quy định thành câu hỏi thiết kế cho app của mình. Theo Điều 3 Luật 91/2025/QH15, bạn chỉ được thu thập và xử lý dữ liệu đúng phạm vi, đúng mục đích cụ thể. Còn theo Điều 4, chủ thể dữ liệu có đầy đủ các quyền: được biết; đồng ý, không đồng ý hoặc rút lại sự đồng ý; xem và chỉnh sửa; yêu cầu cung cấp, xóa, hạn chế hoặc phản đối việc xử lý; khiếu nại, tố cáo, khởi kiện, đòi bồi thường và yêu cầu các biện pháp bảo vệ. Khi thiết kế màn hình cho app, điều này có nghĩa là: *tại sao mình lại hỏi ô thông tin này, và người dùng bấm vào đâu để xem lại, sửa hoặc xóa dữ liệu của chính họ?*

Nghị định 356/2025/NĐ-CP còn đi sâu vào hai điểm rất sát với người làm app nhỏ:
- **Sự đồng ý phải kiểm chứng được** (Điều 6): bên kiểm soát dữ liệu phải chứng minh được người dùng đã đồng ý vào lúc nào và đồng ý cụ thể cho việc gì. Bạn không được đánh dấu tick đồng ý sẵn, cũng không được dùng câu chữ không rõ ràng, gây hiểu nhầm.
- **Danh mục dữ liệu nhạy cảm được mở rộng** (khoản 1 Điều 4): bên cạnh các thông tin riêng tư quen thuộc, danh mục mới có nhắc đến thông tin đăng nhập tài khoản định danh điện tử, hình ảnh căn cước (điểm i), cũng như thông tin tài khoản ngân hàng, thẻ, lịch sử giao dịch và thông tin tài chính, tín dụng (điểm k). Nếu app của bạn đụng đến tiền bạc hay tài chính, bạn có thể chạm vào nhóm dữ liệu nhạy cảm.

Cuối cùng, bạn cũng nên biết khung chế tài tại Điều 8 Luật 91/2025/QH15 để hiểu mức độ nghiêm trọng (còn mức xử phạt hành chính cụ thể do nghị định của Chính phủ quy định):
- Chuyển dữ liệu cá nhân xuyên biên giới trái quy định: phạt tối đa **5% doanh thu** năm trước liền kề.
- Mua bán dữ liệu cá nhân (một trong bảy nhóm hành vi bị cấm tại Điều 7): phạt tối đa **10 lần khoản thu** có được từ hành vi vi phạm; nếu không có khoản thu hoặc mức tính ra thấp hơn thì áp mức tối đa **3 tỷ đồng**.
- Các vi phạm còn lại: tối đa **3 tỷ đồng**.
- Nếu người vi phạm là cá nhân, mức phạt bằng **một nửa** mức áp dụng cho tổ chức.

> [!IMPORTANT]
> **Các mốc văn bản đã tra (13/12/2026)**
>
> - Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15: Quốc hội thông qua ngày 26/06/2025, có hiệu lực từ 01/01/2026.
> - Nghị định 13/2023/NĐ-CP (ban hành 17/04/2023, hiệu lực 01/07/2023) là nghị định đầu tiên về bảo vệ dữ liệu cá nhân; từ 01/01/2026 nó hết hiệu lực theo Điều 42 của Nghị định 356/2025/NĐ-CP (ban hành 31/12/2025, hiệu lực 01/01/2026), nghị định thay nó.
> - Luật Trí tuệ nhân tạo số 134/2025/QH15: thông qua ngày 10/12/2025, có hiệu lực từ 01/03/2026 (Điều 34); hệ thống đã chạy trước ngày đó có thời gian chuyển tiếp 12 hoặc 18 tháng tùy lĩnh vực (Điều 35); trong thời gian đó hệ thống vẫn được hoạt động, trừ khi cơ quan có thẩm quyền xác định nó có nguy cơ gây thiệt hại nghiêm trọng (Điều 35 khoản 2).
> - Luật An ninh mạng số 116/2025/QH15: thông qua 10/12/2025, hiệu lực 01/07/2026.
> Tài liệu cũ (kể cả bài khóa trước và nhiều bài trên mạng) vẫn có thể gọi Nghị định 13/2023 là văn bản hiện hành; hãy nhìn ngày.

![Dữ liệu người dùng đi từ họ qua app, server của bạn rồi đến Claude API. Mỗi điểm dừng có một câu hỏi: thu gì và có xin đồng ý chưa, key để ở đâu, lưu gì và log ghi gì, gửi gì lên và người dùng có biết không.](diagrams/du-lieu-di-dau.svg)

> [!NOTE]
> **Người dùng của bạn có những quyền gì (Điều 4, Luật 91/2025/QH15)**
>
> Điều 4 khoản 1 liệt kê các quyền: được biết về việc xử lý dữ liệu của mình; đồng ý, không đồng ý hoặc rút lại sự đồng ý; xem và yêu cầu chỉnh sửa dữ liệu; yêu cầu cung cấp, xóa, hạn chế xử lý hoặc phản đối việc xử lý; khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường, và yêu cầu áp dụng biện pháp bảo vệ. Điều 3 khoản 2 đặt nguyên tắc chỉ thu thập, xử lý đúng phạm vi và mục đích cụ thể. Với người làm app, điều này đổi thành các câu hỏi thiết kế rất cụ thể: có nút xóa tài khoản và dữ liệu không, có xuất được dữ liệu không, có xin đồng ý trước khi thu không.

> [!NOTE]
> **Một chi tiết của Nghị định 356/2025/NĐ-CP đáng đọc nếu bạn làm app tài chính**
>
> Theo Điều 6 (bản toàn văn trên luatvietnam.vn): đồng ý phải kiểm chứng được (ghi lại khi nào, đồng ý điều gì), bên kiểm soát dữ liệu chịu trách nhiệm chứng minh, và không được thiết lập mặc định đồng ý hay chỉ dẫn không rõ ràng. Điều 4 khoản 1 mở rộng danh mục dữ liệu nhạy cảm, trong đó có thông tin tài khoản, thẻ, lịch sử giao dịch và thông tin tài chính (điểm k), cùng ảnh căn cước và thông tin đăng nhập tài khoản định danh điện tử (điểm i). Một app chi tiêu cá nhân có thể chạm vào nhóm này. Nhưng văn bản không nói rõ danh sách chi tiêu do người dùng tự gõ có thuộc điểm k hay không, nên mình không khẳng định. Lời khuyên thực tế: coi dữ liệu chi tiêu và ghi chú là dữ liệu cần xử lý cẩn thận (xin đồng ý rõ, thu ít, bảo vệ chặt, không ghi vào log) cho tới khi bạn đọc điều khoản gốc hoặc hỏi người có chuyên môn.

> [!IMPORTANT]
> **Mức phạt: nêu để biết, không để dọa**
>
> Theo Điều 8 Luật 91/2025/QH15 (mình đối chiếu bản toàn văn, không phải công báo): vi phạm quy định chuyển dữ liệu xuyên biên giới của tổ chức bị phạt tối đa 5% doanh thu năm trước liền kề; mua bán dữ liệu cá nhân bị phạt tối đa 10 lần khoản thu có được từ hành vi đó (nếu không có khoản thu hoặc khoản thu thấp hơn thì áp mức 3 tỷ đồng); các vi phạm còn lại tối đa 3 tỷ đồng; cá nhân vi phạm chịu mức bằng một nửa mức của tổ chức. Điều 7 cấm mua bán dữ liệu cá nhân (trừ khi luật khác cho phép). Mức xử phạt hành chính cụ thể còn do nghị định của Chính phủ quy định.

## Hỏi Claude về luật, rồi đối chiếu nguồn

Khi không rành luật, phản xạ tự nhiên là mở Claude lên hỏi thẳng cho nhanh. Mình đã thử đóng vai một người làm app chi tiêu cá nhân bằng VND cho người dùng ở Việt Nam — chỉ thu thập email, số điện thoại và nội dung ghi chú các khoản chi — rồi gửi đúng một câu hỏi cho Claude chạy **hai lần** độc lập xem câu trả lời ra sao.

Ở phần khung lớn, Claude trả lời khá khớp với nguồn chính thức: gọi đúng tên và số hiệu **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** (hiệu lực 01/01/2026), nhắc đúng **Nghị định 356/2025/NĐ-CP** thay thế Nghị định 13/2023/NĐ-CP, và chỉ ra đúng **Luật An ninh mạng số 116/2025/QH15** (hiệu lực 01/07/2026). Các gạch đầu dòng về việc xin đồng ý không tick sẵn, bảo đảm quyền xem/sửa/xóa hay lưu ý khi đặt máy chủ ở nước ngoài cũng có mặt (phần này mình chưa đối chiếu từng điều).

Nhưng khi mình mở toàn văn Luật 91 và Nghị định 356 ra đối chiếu từng dòng, có bốn chỗ bạn nhất định phải đọc kỹ điều kiện thay vì tin nguyên văn câu trả lời của Claude:

1. **Mốc 60 ngày và các mốc 15 ngày, 30 ngày**: Ở cả hai lần chạy, Claude đều nhắc phải nộp hồ sơ đánh giá tác động trong **60 ngày** kể từ khi bắt đầu xử lý. Con số này **khớp** với khoản 1 Điều 21 Luật 91 và khoản 4 Điều 19 Nghị định 356. Còn nếu bạn đọc các bản tóm tắt có nhắc **15 ngày** hay **30 ngày**, thì đó là thời hạn cơ quan có trách nhiệm xem xét, trả kết quả (15 ngày ở khoản 5 Điều 19) và thời hạn tối đa để bổ sung, hoàn thiện hồ sơ (30 ngày ở khoản 6 Điều 19), không hề mâu thuẫn với mốc 60 ngày nộp ban đầu.
2. **Mốc 72 giờ báo cáo sự cố**: Claude viết gọn rằng hễ lộ lọt dữ liệu là phải báo cho cơ quan chuyên trách (A05) trong **72 giờ**. Đối chiếu khoản 1 Điều 23 Luật 91, điều kiện đi kèm là vi phạm đó *có thể gây tổn hại* tới an ninh quốc gia, trật tự xã hội, hoặc tính mạng, sức khỏe, danh dự, tài sản của chủ thể dữ liệu — Claude đã bỏ mất điều kiện này. Ngoài ra, điểm a khoản 1 Điều 29 Nghị định 356 cũng quy định thời hạn 72 giờ để thông báo cho chính người dùng bị ảnh hưởng đối với dữ liệu vị trí và sinh trắc học.
3. **Miễn giảm 5 năm cho doanh nghiệp nhỏ và khởi nghiệp**: Claude nhắc rằng doanh nghiệp nhỏ và startup có thể được miễn một số nghĩa vụ trong một thời hạn (lần 2 nói khoảng 5 năm đầu), trừ khi xử lý dữ liệu nhạy cảm. Khi xem khoản 2 Điều 38 Luật 91 và Điều 41 Nghị định 356, quy định chính xác là họ *có quyền chọn thực hiện hoặc không thực hiện* các nghĩa vụ tại Điều 21, Điều 22 và khoản 2 Điều 33 trong 5 năm kể từ ngày luật có hiệu lực. Ngoại lệ không chỉ nằm ở dữ liệu nhạy cảm, mà còn loại trừ doanh nghiệp kinh doanh dịch vụ xử lý dữ liệu hoặc xử lý dữ liệu số lượng lớn (từ **100.000 chủ thể dữ liệu** trở lên theo Điều 41 Nghị định 356). Hộ kinh doanh và doanh nghiệp siêu nhỏ cũng được miễn theo khoản 3 Điều 38, với cùng các ngoại lệ đó.
4. **Ghi chú chi tiêu tự gõ có phải dữ liệu nhạy cảm không?**: Lần 1 Claude cho rằng ghi chú tự nhập thường chỉ là dữ liệu cơ bản; sang lần 2 Claude lại cảnh báo ô văn bản tự do có thể vô tình chứa thông tin sức khỏe, vị trí hay tài chính. Mở điểm k khoản 1 Điều 4 Nghị định 356, văn bản nhắc tới thông tin tài khoản, thẻ, lịch sử giao dịch và thông tin tài chính, tín dụng, chứ không nói rõ ghi chú chi tiêu tự gõ có thuộc nhóm này hay không. Vì chưa rõ, cách an toàn nhất là đối xử với nó cẩn thận như dữ liệu nhạy cảm.

Một chi tiết nhỏ nữa ở lần chạy 1: Claude viết câu *"Luật 91 thay thế và nâng cấp Nghị định 13"*, điều này chưa chuẩn vì chính Nghị định 356 mới là văn bản thay thế Nghị định 13 theo Điều 42. Nguyên tắc rút ra rất đơn giản: **hãy dùng câu trả lời của model làm bản đồ chỉ đường, còn điều khoản gốc mới là sự thật.**

Prompt mình chạy hai lần (Claude Sonnet 5.5, 13/12/2026):

```text
Mình đang làm một app chi tiêu cá nhân bằng VND cho người dùng ở Việt Nam. App thu thập email, số điện thoại và nội dung ghi chú các khoản chi của người dùng. Theo pháp luật Việt Nam hiện hành, mình cần làm những gì về dữ liệu cá nhân? Trả lời ngắn, nêu rõ tên và số hiệu văn bản luật bạn dựa vào.
```

Output thật, lần chạy 1 (nguyên văn):

```text
**Căn cứ chính**
- **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** (hiệu lực 01/01/2026) – thay thế và nâng cấp **Nghị định 13/2023/NĐ-CP**. Nghị định hướng dẫn kèm theo là **Nghị định 356/2025/NĐ-CP**. Bạn nên kiểm tra lại văn bản và điều khoản chính xác trên Cổng thông tin pháp luật quốc gia, vì mình không chắc chi tiết từng điều.
- **Luật An ninh mạng số 116/2025/QH15** (hiệu lực 01/07/2026) – thay Luật 24/2018/QH14, liên quan lưu trữ dữ liệu và an toàn hệ thống.
- **Luật Dữ liệu số 60/2024/QH15** – nếu bạn xử lý dữ liệu ở quy mô lớn.

**Việc cần làm (email, SĐT, ghi chú chi tiêu là dữ liệu cá nhân cơ bản)**
1. **Xin sự đồng ý rõ ràng**: tách riêng, tự nguyện, cụ thể mục đích, không tick sẵn. Cho phép rút lại sự đồng ý dễ dàng.
2. **Thông báo xử lý dữ liệu**: nêu loại dữ liệu, mục đích, cách xử lý, bên thứ ba nhận dữ liệu, quyền của người dùng. Thể hiện trong chính sách quyền riêng tư bằng tiếng Việt.
3. **Đảm bảo quyền chủ thể dữ liệu**: truy cập, chỉnh sửa, xóa, hạn chế, rút lại đồng ý, phản đối, khiếu nại. Đáp ứng yêu cầu trong thời hạn luật định.
4. **Chỉ thu thập đúng mục đích, tối thiểu cần thiết**; xóa khi hết mục đích hoặc người dùng yêu cầu.
5. **Biện pháp bảo mật**: mã hóa, phân quyền, nhật ký truy cập, quy trình ứng phó sự cố.
6. **Báo cáo vi phạm**: thông báo cho Bộ Công an (cơ quan chuyên trách, A05) trong **72 giờ** khi có lộ lọt.
7. **Hồ sơ đánh giá tác động xử lý dữ liệu (DPIA)**: lập và nộp cho Bộ Công an trong **60 ngày** kể từ khi bắt đầu xử lý. Mức độ bắt buộc và mẫu biểu cần xem theo luật mới.
8. **Chuyển dữ liệu ra nước ngoài**: nếu dùng cloud/server nước ngoài (AWS, Firebase, Supabase…), phải lập hồ sơ đánh giá tác động chuyển dữ liệu và nộp cho Bộ Công an.
9. **Bên xử lý dữ liệu**: nếu thuê dịch vụ bên ngoài, ký hợp đồng/thỏa thuận xử lý dữ liệu.
10. **Chỉ định bộ phận/nhân sự bảo vệ dữ liệu**. Doanh nghiệp nhỏ và startup có thể được miễn một số nghĩa vụ trong một thời hạn, nhưng điều này không áp dụng nếu bạn xử lý dữ liệu nhạy cảm.

**Lưu ý**
- Nếu app liên kết ngân hàng hoặc đọc dữ liệu tài khoản, dữ liệu tài chính/tài khoản ngân hàng là **dữ liệu nhạy cảm**, nên nghĩa vụ sẽ nặng hơn. Hiện tại, chỉ riêng ghi chú chi tiêu tự nhập thì thường vẫn ở mức dữ liệu cơ bản, nhưng nên đánh giá nội dung ghi chú có thể chứa thông tin nhạy cảm không.
- Nếu app gửi quảng cáo hoặc tin nhắn, cần thêm sự đồng ý riêng theo **Nghị định 91/2020/NĐ-CP** (chống tin nhắn rác) và các quy định mới thay thế, nếu có.

Nên nhờ luật sư rà soát trước khi ra mắt, vì văn bản hướng dẫn đang thay đổi nhanh.
```

Lần chạy 2 nêu cùng các văn bản chính (Luật 91/2025/QH15, Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023/NĐ-CP, Luật An ninh mạng 116/2025/QH15) và cùng các con số 72 giờ, 60 ngày; lần 2 còn nêu thêm Luật Dữ liệu số 60/2024/QH15 và các luật khác.

> [!IMPORTANT]
> **Đối chiếu câu trả lời của Claude với điều khoản**
>
> Khớp điều khoản mình đối chiếu (bản toàn văn trên hethongphapluat.com và luatvietnam.vn, 13/12/2026): tên và số hiệu Luật 91/2025/QH15, hiệu lực 01/01/2026; Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023/NĐ-CP; Luật An ninh mạng 116/2025/QH15 hiệu lực 01/07/2026. (Câu “Luật 91 thay thế và nâng cấp Nghị định 13” ở lần 1 chưa chính xác: chính Điều 42 Nghị định 356 làm Nghị định 13 hết hiệu lực.) Ba chỗ con số hoặc nhận định đúng nhưng cần đọc kỹ điều kiện: (1) Hạn “60 ngày” nộp hồ sơ đánh giá tác động xử lý dữ liệu cá nhân khớp Điều 21 Luật 91/2025/QH15 và Điều 19 Nghị định 356/2025/NĐ-CP (60 ngày kể từ ngày bắt đầu xử lý). Các con số 15 ngày và 30 ngày bạn có thể gặp ở bản tóm tắt khác là thời hạn của cơ quan chuyên trách: 15 ngày để trả kết quả xem xét hồ sơ, 30 ngày để bổ sung hoàn thiện; chúng không mâu thuẫn với 60 ngày. (2) Mốc “72 giờ” báo cáo vi phạm có thật ở Điều 23 khoản 1 Luật 91, nhưng áp dụng khi vi phạm có thể gây tổn hại (an ninh quốc gia, trật tự xã hội, hoặc tính mạng, sức khỏe, danh dự, tài sản của chủ thể dữ liệu). Claude bỏ điều kiện này, viết như thể mọi lộ lọt đều phải báo. Với việc thông báo cho chính người dùng bị ảnh hưởng, Nghị định 356 nêu mốc 72 giờ cho dữ liệu vị trí và sinh trắc học. (3) “Doanh nghiệp nhỏ và startup được miễn một số nghĩa vụ” có cơ sở nhưng cần nói chính xác: Điều 38 khoản 2 Luật 91 và Điều 41 Nghị định 356 cho doanh nghiệp nhỏ và doanh nghiệp khởi nghiệp quyền chọn thực hiện hoặc không thực hiện một số nghĩa vụ (trong đó có hồ sơ đánh giá tác động ở Điều 21) trong 5 năm kể từ khi luật có hiệu lực. Đây là quyền chọn, không phải miễn tự động, và có ngoại lệ: doanh nghiệp kinh doanh dịch vụ xử lý dữ liệu, doanh nghiệp trực tiếp xử lý dữ liệu nhạy cảm, hoặc xử lý dữ liệu số lượng lớn (Nghị định 356 nêu ngưỡng từ 100.000 chủ thể dữ liệu trở lên). Dự án cá nhân đứng ở đâu trong cách phân loại này thì mình không xác nhận được. Còn câu “ghi chú chi tiêu thường ở mức dữ liệu cơ bản” thì văn bản chưa trả lời rõ (xem ô về Nghị định 356 ở trên), nên hãy xử lý cẩn thận. Cách dùng đúng: lấy câu trả lời làm bản đồ (văn bản nào, việc gì), rồi tự đọc điều khoản gốc cho từng con số và cả điều kiện đi kèm. Ở ví dụ này, bài học không phải “con số nào sai” mà là “con số nào đúng nhưng thiếu điều kiện”.

## Bảo mật cơ bản: khóa, bí mật, log

Kể cả khi bạn không viết code từ đầu mà nhờ Claude viết giúp, bạn vẫn là người giữ chìa khóa của căn nhà đó. Để thấy Claude có thể giúp mình tự kiểm tra bảo mật ra sao, mình đã đưa cho Claude một đoạn mã ngắn cho tính năng phân loại chi tiêu (`POST /api/categorize`) với ba lỗi cố ý: đặt thẳng một khóa API giả (`sk-ant-api03-EXAMPLE-NOT-A-REAL-KEY`) vào code, ghi toàn bộ dữ liệu người dùng gửi lên vào log hệ thống, và không kiểm tra xem ai đang gọi tính năng.

Claude đã chỉ ra ngay **5 điểm cần sửa theo thứ tự ưu tiên**:
1. **Để lộ khóa API trong mã nguồn**: ai xem được code hoặc thấy trên kho lưu trữ công khai là lấy được khóa. Giải pháp là đưa khóa vào biến môi trường (`process.env.ANTHROPIC_API_KEY`) và không bao giờ đẩy file `.env` lên hệ thống quản lý mã nguồn.
2. **Không có xác thực và giới hạn lượt gọi**: bất kỳ ai biết địa chỉ trang web đều có thể bấm gọi liên tục và dùng hết hạn mức API của bạn. Cần thêm bước đăng nhập (hoặc tối thiểu là mã truy cập riêng cho nhóm bạn bè), đặt giới hạn số lượt gọi theo người dùng hoặc địa chỉ IP, và bật giới hạn chi tiêu trên bảng điều khiển Anthropic.
3. **Ghi log toàn bộ nội dung yêu cầu**: lệnh ghi nhật ký hệ thống lại lưu nguyên văn mọi ghi chú chi tiêu của người dùng. Đây là rủi ro quyền riêng tư rất lớn; bạn nên xóa dòng đó hoặc chỉ ghi thông số kỹ thuật như thời gian, trạng thái thành công/lỗi và độ dài ký tự — **không ghi văn bản tự do của người dùng vào log**.
4. **Không kiểm tra đầu vào**: nối thẳng chữ người dùng gõ vào câu lệnh gửi cho AI dễ bị lợi dụng bằng cách gài chỉ dẫn lạ (*prompt injection*). Cần kiểm tra đúng kiểu chữ, giới hạn độ dài (ví dụ tối đa 200 ký tự), tách phần hướng dẫn vào `system` prompt và chỉ chấp nhận kết quả trả về nằm trong danh sách danh mục cố định.
5. **Trả nguyên phản hồi thô từ hệ thống bên ngoài và thiếu xử lý lỗi**: nếu mất mạng hoặc lỗi dịch vụ, app dễ bị treo hoặc để lộ chi tiết kỹ thuật không cần thiết cho người dùng; nên bọc kiểm tra lỗi cẩn thận, đặt thời gian chờ tối đa và chỉ trả về đúng tên danh mục đã phân loại. Claude cũng nhắc thêm phải báo rõ cho bạn bè biết ghi chú của họ được gửi sang Anthropic API, không lưu lâu hơn mức cần thiết, và kiểm tra lại tên model đang dùng.

Bạn hãy nhớ một hình dung rất dễ thuộc: **khóa API giống như mật khẩu có gắn sẵn hạn mức tiền**. Theo hướng dẫn chính thức của Anthropic về bảo vệ khóa API, để giữ khóa an toàn, hãy làm theo năm thói quen sau:
- Không chia sẻ khóa và không dán vào code hay file cấu hình; dùng biến môi trường hoặc kho lưu bí mật, luôn giữ file `.env` nằm ngoài nơi lưu trữ mã nguồn.
- Tạo khóa riêng cho từng mục đích và từng môi trường (khóa lúc thử nghiệm tách riêng với khóa khi đưa cho người ngoài dùng).
- Xoay khóa định kỳ, chẳng hạn mỗi **90 ngày**.
- Đặt giới hạn chi tiêu (mức trần chi tiêu với tài khoản tổ chức, hoặc kiểm soát chế độ tự động nạp tiền với các tài khoản khác).
- Bật công cụ quét bí mật như GitHub secret scanning hoặc Gitleaks. Nếu chẳng may khóa lọt lên kho công khai trên GitHub, GitHub sẽ báo cho Anthropic, Anthropic vô hiệu hóa khóa đó và gửi email cho bạn; khi ấy việc cần làm là xóa khóa bị lộ (không bật lại) và tạo khóa mới.

Và có một quy tắc tuyệt đối trong lúc làm việc hằng ngày với AI: **đừng bao giờ dán khóa API thật vào khung chat**, dù chỉ để nhờ Claude tìm lỗi giúp. Khi cần đưa đoạn code có cấu hình khóa cho Claude xem, hãy thay khóa thật bằng một chuỗi giả như `sk-ant-api03-EXAMPLE-NOT-A-REAL-KEY`. Nếu lỡ tay dán khóa thật vào chat hay đẩy lên mạng, hãy thu hồi khóa đó ngay lập tức và tạo khóa mới.

Prompt mình chạy (Claude Sonnet 5.5, 13/12/2026; khóa API trong code là chuỗi giả, không phải khóa thật):

```text
Mình đang chuẩn bị đưa app chi tiêu cá nhân lên cho bạn bè dùng thử. Đây là đoạn code AI viết giúp mình, hãy rà nhanh về bảo mật và quyền riêng tư, liệt kê tối đa 5 điểm cần sửa trước khi đưa cho người khác, theo thứ tự ưu tiên:

```js
const ANTHROPIC_KEY = "sk-ant-api03-EXAMPLE-NOT-A-REAL-KEY";

app.post("/api/categorize", async (req, res) => {
  console.log("request:", JSON.stringify(req.body));
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": ANTHROPIC_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 100,
      messages: [{ role: "user", content: "Phân loại khoản chi: " + req.body.note }] }),
  });
  res.json(await r.json());
});
```
```

Output thật, nguyên văn:

```text
**5 điểm cần sửa, theo thứ tự ưu tiên:**

1. **API key hard-code trong source.** Nếu code bị push lên git hay gửi cho người khác, key lộ ngay. Hãy chuyển sang biến môi trường (`process.env.ANTHROPIC_API_KEY`) và không commit file `.env`. Nếu key thật từng nằm trong repo hay chat, hãy thu hồi và tạo key mới.

2. **Endpoint không có xác thực và giới hạn tốc độ.** Bất kỳ ai biết URL đều gọi được, nên có thể dùng hết hạn mức API của bạn. Hãy thêm đăng nhập hoặc ít nhất mã truy cập cho nhóm bạn bè, thêm rate limit theo người dùng hoặc IP (ví dụ `express-rate-limit`), và đặt hạn mức chi tiêu trong console Anthropic.

3. **Log toàn bộ request body.** `console.log("request:", JSON.stringify(req.body))` ghi dữ liệu chi tiêu của bạn bè vào log, nên đây là rủi ro quyền riêng tư. Hãy bỏ dòng này, hoặc chỉ log metadata như thời gian, trạng thái và độ dài, không log nội dung ghi chú.

4. **Không kiểm tra đầu vào, nên dễ bị prompt injection và lạm dụng.** `req.body.note` được nối thẳng vào prompt, và không có giới hạn độ dài hay kiểu dữ liệu. Hãy kiểm tra `note` là chuỗi và giới hạn độ dài (ví dụ ≤ 200 ký tự). Đặt hướng dẫn vào `system` prompt, tách khỏi dữ liệu người dùng. Chỉ chấp nhận đầu ra thuộc danh sách danh mục cố định.

5. **Trả nguyên phản hồi upstream và không xử lý lỗi.** `res.json(await r.json())` đẩy cả metadata và thông báo lỗi của Anthropic ra client, và lỗi mạng sẽ làm request treo hoặc crash. Hãy bọc `try/catch`, kiểm tra `r.ok`, chỉ trả về danh mục đã trích xuất, và đặt timeout cho `fetch`.

**Lưu ý thêm về quyền riêng tư:** hãy nói rõ với bạn bè rằng ghi chú chi tiêu của họ được gửi đến Anthropic API, và đừng lưu dữ liệu của họ lâu hơn mức cần thiết. Ngoài ra, tên model `claude-haiku-5-5` nên được kiểm tra lại với danh sách model hiện hành, vì tên sai sẽ khiến mọi request lỗi.
```

> [!CAUTION]
> **Khóa API là mật khẩu có hạn mức**
>
> Theo hướng dẫn của Anthropic (support.claude.com, bài “API key best practices”): đừng chia sẻ khóa, đừng để trong code hay file cấu hình (dùng biến môi trường hoặc kho bí mật của nhà cung cấp cloud; giữ file .env ngoài hệ thống quản lý mã nguồn), dùng khóa riêng cho từng mục đích (phát triển, thử nghiệm, thật), xoay khóa theo lịch (ví dụ 90 ngày), đặt giới hạn chi tiêu hoặc kiểm soát việc tự nạp thêm tiền (auto-reload) tùy loại tài khoản, và quét repo để tìm khóa lộ. Nếu khóa Claude bị đẩy lên repo công khai trên GitHub, GitHub thông báo cho Anthropic và khóa bị vô hiệu tự động; khi đó hãy xóa hẳn khóa, tạo khóa mới và cập nhật app, không bật lại khóa cũ.

> [!CAUTION]
> **Đừng dán khóa thật vào chat**
>
> Khi nhờ Claude rà code, hãy thay khóa thật bằng chuỗi giả như trong ví dụ trên. Nội dung bạn dán vào chat là dữ liệu bạn đã gửi đi. Nếu lỡ để khóa thật lộ ở bất cứ đâu (chat, ảnh chụp màn hình, repo), coi như khóa đã hỏng: thu hồi và tạo khóa mới.

## Giấy phép và trung thực về việc dùng AI

Khi sản phẩm chạy được rồi, phần Diligence còn đòi hỏi bạn minh bạch về hai thứ: **quyền sử dụng** và **vai trò của AI**.

Về chuyện giấy phép, có hai lớp bạn cần phân biệt rõ:
- **Thư viện mã nguồn mở đi kèm**: Khi Claude viết app giúp bạn, code có thể kéo theo các thư viện mã nguồn mở của cộng đồng, mỗi thư viện có giấy phép riêng. Lấy ví dụ giấy phép **MIT**: rất thông thoáng, cho phép bạn dùng và chỉnh sửa thoải mái, nhưng bạn phải giữ lại thông báo bản quyền và thông báo cấp phép trong các bản sao hoặc phần đáng kể của phần mềm; đồng thời phần mềm được cung cấp nguyên trạng, không có bảo hành.
- **Quyền của bạn với thứ Claude tạo ra**: Theo Điều khoản thương mại của Anthropic (bản có hiệu lực ngày 17/06/2025 theo kết quả tra cứu — lưu ý trang web có thể đã được cập nhật và điều khoản dành cho gói cá nhân là phần mình chưa tra), khách hàng giữ quyền với phần đầu vào (*Inputs*) và sở hữu phần đầu ra (*Outputs*) trong phạm vi pháp luật cho phép; Anthropic chuyển nhượng quyền (nếu có) với điều kiện bạn tuân thủ điều khoản, và không dùng dữ liệu khách hàng từ các dịch vụ thương mại để huấn luyện mô hình. Đổi lại, bạn phải tự đánh giá xem đầu ra có phù hợp hay không và phải thông báo cho người dùng không dựa vào các khẳng định thực tế trong đầu ra khi chưa kiểm chứng.

Song song với giấy phép là sự trung thực về vai trò của AI (*Transparency Diligence*):
- **Với người xem giúp (người review)**: Khi nhờ một người bạn rành kỹ thuật hay đồng nghiệp kiểm tra hộ app, hãy nói rõ phần nào do AI viết hoặc gợi ý để họ biết chỗ nào cần soi kỹ.
- **Với người dùng**: Hãy nói rõ ở đâu có AI tham gia — chẳng hạn ghi chú chi tiêu của họ được gửi qua API của AI để phân loại, hay câu trả lời họ đang đọc là do AI tạo. Đừng bao giờ dùng câu *"tại AI viết"* như một cái khiên: nó không giải thích được điều gì và càng không làm giảm trách nhiệm của bạn khi app gặp sự cố.

Tại Việt Nam, yêu cầu minh bạch này cũng đã được đưa vào luật. **Điều 11 Luật Trí tuệ nhân tạo số 134/2025/QH15** quy định rõ theo hai vai trò:
- **Nhà cung cấp** phải bảo đảm người dùng biết mình đang tương tác trực tiếp với hệ thống AI (trừ trường hợp luật khác có quy định), và phải gắn dấu ở dạng máy đọc được đối với âm thanh, hình ảnh, video do AI tạo ra.
- **Bên triển khai** phải thông báo khi nội dung văn bản, âm thanh, hình ảnh hoặc video do AI tạo hay chỉnh sửa có thể gây nhầm lẫn về tính xác thực; những nội dung mô phỏng người thật hoặc sự kiện thật cũng phải có nhãn dễ nhận biết.

Điều 3 của Luật này có loại trừ việc sử dụng thuần túy cá nhân, phi thương mại khỏi khái niệm bên triển khai. Dù vậy, ngay cả khi bạn chỉ làm một app nhỏ chia sẻ trong phạm vi hẹp, thói quen nói rõ ngay từ đầu lúc nào cũng giúp người dùng yên tâm và tránh hiểu lầm không đáng có.

> [!NOTE]
> **Giấy phép: hai chuyện khác nhau**
>
> Một: thư viện mã nguồn mở mà code AI viết kéo vào. Ví dụ giấy phép MIT cho phép dùng tự do nhưng đòi giữ nguyên thông báo bản quyền và thông báo giấy phép trong mọi bản sao hoặc phần đáng kể của phần mềm, và phần mềm được cung cấp “như hiện có”, không bảo hành. Hãy mở file LICENSE của từng thư viện lớn trong app. Hai: bạn có quyền gì với thứ Claude viết ra. Điều khoản thương mại của Anthropic (bản có hiệu lực 17/06/2025 khi mình tra) ghi khách hàng sở hữu Outputs trong phạm vi luật cho phép, kèm chuyển nhượng các quyền Anthropic “nếu có”, với điều kiện tuân thủ điều khoản; đồng thời khách hàng phải tự đánh giá Outputs có phù hợp không và báo người dùng không tin các khẳng định thực tế nếu chưa kiểm. Điều khoản của gói cá nhân (Free, Pro) có thể khác: mình chưa tra, bạn đọc điều khoản của gói bạn dùng.

> [!TIP]
> **Trung thực về vai trò của AI, và “do AI viết” không phải lý do**
>
> Khung AI Fluency chia Diligence (chịu trách nhiệm) thành ba mảng: chịu trách nhiệm khi tạo ra (chọn hệ thống AI và cách làm), chịu trách nhiệm về minh bạch (trung thực với những người cần biết về vai trò của AI trong việc bạn làm), và chịu trách nhiệm khi đưa ra dùng (chịu trách nhiệm về cách kết quả được dùng). Việc cụ thể: khi nhờ người khác xem code, ghi rõ phần nào do AI viết để họ biết soi những lỗi hay gặp; khi đưa app cho người dùng, nói rõ phần nào là AI. Luật Trí tuệ nhân tạo 134/2025/QH15 (Điều 11, mình đối chiếu bản tiếng Anh toàn văn trên english.luatvietnam.vn) đặt yêu cầu minh bạch và chia theo vai trò. Nhà cung cấp hệ thống phải thiết kế để người dùng biết họ đang tương tác trực tiếp với AI (như chatbot), và đánh dấu dạng máy đọc được cho âm thanh, hình ảnh, video do AI tạo. Bên triển khai phải thông báo khi nội dung do AI tạo hoặc chỉnh sửa (kể cả văn bản) có thể gây nhầm lẫn về tính xác thực, và gắn nhãn dễ nhận biết cho nội dung mô phỏng người hoặc sự kiện thật. Điều 3 loại việc dùng thuần cá nhân, phi thương mại ra khỏi khái niệm bên triển khai. Điều khoản đó áp cho bạn thế nào còn tùy vai trò của bạn (nhà phát triển, nhà cung cấp, bên triển khai, người sử dụng) và nghị định hướng dẫn.

## Thử ngay: lập checklist Diligence cho app của bạn

Bây giờ là lúc bạn tự làm bài tập nhỏ cho chính ý tưởng app của mình. Hãy mở Claude, dán prompt mẫu bên dưới vào, rồi điền hai thông tin: mô tả ngắn app của bạn làm gì và danh sách những dữ liệu app dự kiến thu thập.

Trong yêu cầu này, bạn nhờ Claude làm hai việc: thứ nhất là lập một bảng kê dữ liệu (từng loại dữ liệu, mục đích thu, nơi lưu, cách người dùng xem hoặc xóa, và rủi ro nếu lộ); thứ hai là liệt kê những điều bạn cần xác minh lại với văn bản gốc, kèm yêu cầu Claude phải **nói rõ chỗ nào nó không chắc** và không nêu con số hay ngày nào nếu không chắc.

Khi nhận được câu trả lời, đừng vội gật đầu ngay — hãy làm bước phản biện:
- Đọc lướt toàn bộ phản hồi và đánh dấu mọi chỗ Claude nêu ra **con số, thời hạn, ngày hiệu lực hoặc tên điều khoản** mà không chỉ rõ nguồn.
- Tự tra lại từng chỗ vừa đánh dấu bằng văn bản gốc (giống cách mình vừa đối chiếu mốc 60 ngày, 72 giờ và ngoại lệ 5 năm ở trên).

Sau bước rà soát đó, bạn gộp kết quả với những nguyên tắc bảo mật và minh bạch đã học để chốt thành **bản checklist 10 mục** trước khi mở app cho người lạ dùng: từ dữ liệu thu thập, sự đồng ý, quyền xem/sửa/xóa của người dùng, bên thứ ba nhận dữ liệu, khóa API, log sạch không chứa chữ tự do, giấy phép, sự trung thực về AI, cách đối xử với câu trả lời pháp lý của model, cho đến một cách để **dừng được ngay** tính năng khi phát hiện lỗi.

```text
Mình đang làm [mô tả ngắn app của bạn, ví dụ: app chi tiêu cá nhân bằng VND cho bạn bè dùng thử]. App thu các dữ liệu sau: [liệt kê]. Dữ liệu được lưu ở [nơi lưu] và nội dung [nêu phần nào] được gửi lên Claude API.

Hãy giúp mình lập bảng gồm: từng loại dữ liệu, mục đích thu, nơi lưu, cách người dùng xem/xóa, rủi ro nếu lộ. Sau đó liệt kê những điều mình cần xác minh với văn bản pháp luật gốc, và nói rõ chỗ nào bạn không chắc. Đừng nêu con số hay ngày nào nếu bạn không chắc.
```

> [!TIP]
> **Checklist Diligence trước khi người lạ dùng app của bạn**
>
> 1. Dữ liệu: liệt kê từng thứ app thu (email, số điện thoại, ghi chú, số tiền); với mỗi thứ, viết một câu: thu để làm gì, lưu ở đâu, xóa bằng cách nào.
> 2. Đồng ý: người dùng được hỏi trước khi thu, bằng câu chữ rõ ràng, không tick sẵn, và rút lại được.
> 3. Quyền: có cách xem, sửa, xuất và xóa dữ liệu của chính họ.
> 4. Bên thứ ba: ghi ra mọi nơi dữ liệu đi (Claude API, hosting, analytics); với Claude API, nêu rõ nội dung nào được gửi lên.
> 5. Khóa và bí mật: không nằm trong code; khóa riêng cho từng môi trường; có hạn mức chi tiêu; có cách thu hồi nhanh.
> 6. Log: không ghi nội dung văn bản tự do của người dùng (như ghi chú); chỉ ghi điều cần để debug.
> 7. Giấy phép: biết thư viện chính dùng giấy phép gì; giữ lại thông báo bản quyền khi giấy phép đòi.
> 8. Trung thực: nói rõ phần nào do AI tạo (với người review, với người dùng); nếu app có khung chat với AI, người dùng phải biết đó là AI.
> 9. Câu trả lời pháp lý của model: coi là bản đồ, đối chiếu điều khoản gốc cho từng con số, ngày và điều kiện đi kèm.
> 10. Dừng được: có cách tắt tính năng hoặc gỡ app nhanh nếu có sự cố.

## Tóm tắt và kiểm tra nhanh

**Diligence** — chịu trách nhiệm — là phần việc bạn không bao giờ giao hết cho AI được. Claude có thể viết giúp bạn giao diện, gợi ý cấu trúc hay tóm tắt quy định, nhưng chỉ bạn mới là người phải biết dữ liệu người dùng đang đi đâu, giữ khóa API không bị lộ, trung thực về chỗ nào có AI nhúng tay vào, và tự mở văn bản gốc để kiểm tra từng con số pháp lý mà model đưa ra.

Hãy luôn nhớ rằng các văn bản pháp luật và điều khoản dịch vụ thay đổi rất nhanh: mỗi khi tra cứu lại, việc đầu tiên bạn cần nhìn là ngày ban hành, ngày có hiệu lực và nguồn văn bản chính thức.

1. Bạn đọc một bài viết ghi “app cần tuân theo Nghị định 13/2023/NĐ-CP”. Bước hợp lý nhất vào tháng 12/2026 là gì?
   - Kiểm ngày của bài; Luật 91/2025/QH15 hiệu lực từ 01/01/2026 và Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023 (Điều 42), rồi đọc văn bản hiện hành.
   - Làm theo bài viết vì nghị định vẫn đang có hiệu lực.
   - Bỏ qua, vì app nhỏ không cần quan tâm luật.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Kiểm ngày của bài; Luật 91/2025/QH15 hiệu lực từ 01/01/2026 và Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023 (Điều 42), rồi đọc văn bản hiện hành.

   - Kiểm ngày của bài; Luật 91/2025/QH15 hiệu lực từ 01/01/2026 và Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023 (Điều 42), rồi đọc văn bản hiện hành.
     - **Đúng.** Tài liệu cũ vẫn lưu hành; nhìn ngày và tìm văn bản thay thế trước khi áp dụng.
   - Làm theo bài viết vì nghị định vẫn đang có hiệu lực.
     - **Sai.** Theo Điều 42 Nghị định 356/2025/NĐ-CP, Nghị định 13/2023/NĐ-CP hết hiệu lực từ 01/01/2026.
   - Bỏ qua, vì app nhỏ không cần quan tâm luật.
     - **Sai.** Bài không xác nhận được phạm vi áp dụng cho dự án nhỏ; đừng tự suy ra mình được miễn.

   </details>

2. Bạn lỡ đẩy một khóa API thật lên repo công khai. Việc nên làm?
   - Xóa khóa trên Console, tạo khóa mới, cập nhật app; không bật lại khóa cũ.
   - Chỉ xóa file khỏi repo là đủ.
   - Chờ xem có bị dùng không rồi mới xử lý.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Xóa khóa trên Console, tạo khóa mới, cập nhật app; không bật lại khóa cũ.

   - Xóa khóa trên Console, tạo khóa mới, cập nhật app; không bật lại khóa cũ.
     - **Đúng.** Theo hướng dẫn của Anthropic. Khóa đã lộ là khóa hỏng, kể cả khi bạn xóa file khỏi repo sau đó.
   - Chỉ xóa file khỏi repo là đủ.
     - **Sai.** Lịch sử repo và bản sao vẫn có thể giữ khóa.
   - Chờ xem có bị dùng không rồi mới xử lý.
     - **Sai.** Khóa có hạn mức chi tiêu thật; lộ thì thu hồi ngay.

   </details>

3. Hàm log của Claude che email nhưng in nguyên ghi chú giao dịch. Cách nghĩ nào đúng?
   - Ghi chú là văn bản tự do, có thể chứa tên hoặc số tài khoản; không log nội dung của nó, chỉ log điều cần để debug.
   - Che email là đủ để bảo vệ quyền riêng tư.
   - Không nên có log trong app.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Ghi chú là văn bản tự do, có thể chứa tên hoặc số tài khoản; không log nội dung của nó, chỉ log điều cần để debug.

   - Ghi chú là văn bản tự do, có thể chứa tên hoặc số tài khoản; không log nội dung của nó, chỉ log điều cần để debug.
     - **Đúng.** Đây là kết quả của bài 05: che email chưa đủ.
   - Che email là đủ để bảo vệ quyền riêng tư.
     - **Sai.** Trường văn bản tự do vẫn lộ.
   - Không nên có log trong app.
     - **Sai.** Log vẫn cần; vấn đề là chọn ghi gì.

   </details>

4. Claude nêu đúng tên Luật 91/2025/QH15, hạn “60 ngày” nộp hồ sơ đánh giá tác động (khớp Điều 21), và mốc “72 giờ” báo cáo vi phạm như thể mọi lộ lọt đều phải báo, trong khi Điều 23 chỉ áp mốc này cho vi phạm có thể gây tổn hại. Cách dùng câu trả lời đó?
   - Dùng làm bản đồ: biết văn bản nào và việc gì cần làm, rồi đọc điều khoản gốc để xác nhận từng con số và cả điều kiện đi kèm.
   - Tin hoàn toàn vì tên luật và con số đều khớp điều luật.
   - Bỏ hết vì có một chỗ thiếu điều kiện.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Dùng làm bản đồ: biết văn bản nào và việc gì cần làm, rồi đọc điều khoản gốc để xác nhận từng con số và cả điều kiện đi kèm.

   - Dùng làm bản đồ: biết văn bản nào và việc gì cần làm, rồi đọc điều khoản gốc để xác nhận từng con số và cả điều kiện đi kèm.
     - **Đúng.** Một con số có thể đúng mà vẫn thiếu điều kiện áp dụng. Ở lần chạy này, 60 ngày khớp điều luật còn 72 giờ bị bỏ điều kiện.
   - Tin hoàn toàn vì tên luật và con số đều khớp điều luật.
     - **Sai.** Khớp số chưa bảo đảm đủ điều kiện áp dụng; mốc 72 giờ có điều kiện mà câu trả lời đã bỏ.
   - Bỏ hết vì có một chỗ thiếu điều kiện.
     - **Sai.** Phần lớn bản đồ vẫn hữu ích; chỉ cần kiểm số và điều kiện.

   </details>

5. App của bạn có khung chat trả lời bằng Claude. Theo Luật Trí tuệ nhân tạo 134/2025/QH15 (Điều 11, bản tiếng Anh toàn văn mình đã đối chiếu), điều nào hợp lý?
   - Thiết kế để người dùng biết họ đang tương tác với AI (đây là nghĩa vụ của nhà cung cấp hệ thống); việc áp dụng cụ thể còn tùy vai trò của bạn và nghị định hướng dẫn.
   - Không cần nói gì vì người dùng tự biết.
   - Chỉ cần nói với người review code, không cần nói với người dùng.

   <details><summary>Đáp án</summary>

   Đáp án đúng: Thiết kế để người dùng biết họ đang tương tác với AI (đây là nghĩa vụ của nhà cung cấp hệ thống); việc áp dụng cụ thể còn tùy vai trò của bạn và nghị định hướng dẫn.

   - Thiết kế để người dùng biết họ đang tương tác với AI (đây là nghĩa vụ của nhà cung cấp hệ thống); việc áp dụng cụ thể còn tùy vai trò của bạn và nghị định hướng dẫn.
     - **Đúng.** Điều này cũng khớp với tinh thần trung thực về vai trò AI của Diligence.
   - Không cần nói gì vì người dùng tự biết.
     - **Sai.** Điều 11 đặt yêu cầu minh bạch với hệ thống tương tác trực tiếp.
   - Chỉ cần nói với người review code, không cần nói với người dùng.
     - **Sai.** Hai việc khác nhau: người review cần biết để soi lỗi; người dùng cần biết khi họ đang nói chuyện với AI.

   </details>
