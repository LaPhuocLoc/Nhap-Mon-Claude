## Học xong bài này bạn làm được gì

Trong khung **AI Fluency** gồm bốn năng lực (4D), bạn đã đi qua **Delegation** (giao việc), **Description** (mô tả) và **Discernment** (thẩm định). Mảnh ghép thứ tư là **Diligence** — tức là **chịu trách nhiệm**. Nếu ba bước trước giúp bạn dùng Claude làm ra kết quả tốt, thì Diligence là lúc bạn đứng tên phía sau kết quả đó trước khi đưa nó ra thế giới thật.

Anthropic chia năng lực chịu trách nhiệm này thành ba mảng:
- **Khi tạo ra**: bạn làm việc cẩn trọng trong lúc xây dựng sản phẩm cùng AI, không nhắm mắt dán đại thứ mình chưa hiểu.
- **Minh bạch**: bạn trung thực về vai trò của AI với những người cần biết, từ người xem giúp sản phẩm đến người dùng cuối.
- **Khi đưa ra dùng**: bạn chịu trách nhiệm về cách kết quả được sử dụng ngoài thực tế, đặc biệt là dữ liệu người khác giao cho app của bạn.

Sau bài này, bạn sẽ tự lập được một **bản checklist 10 mục** cho một app nhỏ trước khi để người lạ dùng thử. Bản checklist đó bao gồm: dữ liệu thu thập, sự đồng ý của người dùng, bên thứ ba nhận dữ liệu, khóa API, log hệ thống, giấy phép, sự trung thực về AI và phương án dừng kịp thời khi có sự cố.

Một lưu ý nhỏ trước khi mình đi vào phần pháp luật: các tên văn bản và mốc ngày trong bài này được tra cứu vào ngày 13/12/2026 qua bản toàn văn đăng trên trang của bên thứ ba (`hethongphapluat.com` và `luatvietnam.vn`), không phải công báo chính thức. Bài viết không phải tư vấn pháp lý; trước khi ra mắt sản phẩm thật, bạn luôn cần đối chiếu lại văn bản chính thức.

{{BLOCK:callout-khong-phai-tu-van}}

## Dữ liệu cá nhân: luật Việt Nam hiện hành

Khi bạn chỉ làm một trang nhỏ chạy thử trên máy mình, chuyện dữ liệu cá nhân chưa lộ ra. Nhưng ngay khoảnh khắc bạn gửi đường link cho người khác nhập email, số điện thoại hay ghi chú cá nhân, bạn đã bước vào vùng điều chỉnh của pháp luật về bảo vệ dữ liệu.

Tính đến mốc tra cứu cuối năm 2026, khung pháp lý liên quan tại Việt Nam có bốn văn bản bạn cần nắm tên và ngày hiệu lực:
- **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15**: được Quốc hội khóa XV thông qua ngày 26/06/2025 (kỳ họp thứ 9) và có hiệu lực từ **01/01/2026**.
- **Nghị định 356/2025/NĐ-CP**: ban hành ngày 31/12/2025, hiệu lực từ **01/01/2026**, quy định chi tiết thi hành Luật 91 và thay thế hoàn toàn **Nghị định 13/2023/NĐ-CP** (Nghị định 13 hết hiệu lực từ 01/01/2026 theo khoản 2 Điều 42 của Nghị định 356).
- **Luật Trí tuệ nhân tạo số 134/2025/QH15**: thông qua ngày 10/12/2025, có hiệu lực từ **01/03/2026** (với thời gian chuyển tiếp 18 tháng cho y tế, giáo dục, tài chính và 12 tháng cho các lĩnh vực khác).
- **Luật An ninh mạng số 116/2025/QH15**: thông qua ngày 10/12/2025, có hiệu lực từ **01/07/2026** (thay thế Luật 24/2018/QH14).

Nghe tên luật thì hơi khô, nhưng bạn có thể đổi ngay các quy định thành câu hỏi thiết kế cho app của mình. Theo Điều 3 Luật 91/2025/QH15, bạn chỉ được thu thập và xử lý dữ liệu đúng phạm vi, đúng mục đích cụ thể. Còn theo Điều 4, chủ thể dữ liệu có đầy đủ các quyền: được biết; đồng ý, không đồng ý hoặc rút lại sự đồng ý; xem và chỉnh sửa; yêu cầu cung cấp, xóa, hạn chế hoặc phản đối việc xử lý; khiếu nại, tố cáo, khởi kiện, đòi bồi thường và yêu cầu các biện pháp bảo vệ. Khi thiết kế màn hình cho app, điều này có nghĩa là: *tại sao mình lại hỏi ô thông tin này, và người dùng bấm vào đâu để xem lại, sửa hoặc xóa dữ liệu của chính họ?*

Nghị định 356/2025/NĐ-CP còn đi sâu vào hai điểm rất sát với người làm app nhỏ:
- **Sự đồng ý phải kiểm chứng được** (Điều 6): bên kiểm soát dữ liệu phải chứng minh được người dùng đã đồng ý vào lúc nào và đồng ý cụ thể cho việc gì. Bạn không được đánh dấu tick đồng ý sẵn, cũng không được viết câu hỏi theo kiểu gài bẫy gây hiểu nhầm.
- **Danh mục dữ liệu nhạy cảm được mở rộng** (khoản 1 Điều 4): bên cạnh các thông tin riêng tư quen thuộc, danh mục mới có nhắc đến thông tin đăng nhập tài khoản định danh điện tử, hình ảnh căn cước (điểm i), cũng như thông tin tài khoản ngân hàng, thẻ, lịch sử giao dịch và thông tin tài chính, tín dụng (điểm k). Nếu app của bạn đụng đến tiền bạc hay tài chính, khả năng chạm vào nhóm dữ liệu nhạy cảm là rất cao.

Cuối cùng, bạn cũng nên biết khung chế tài tại Điều 8 Luật 91/2025/QH15 để hiểu mức độ nghiêm trọng (còn mức xử phạt hành chính cụ thể do nghị định của Chính phủ quy định):
- Chuyển dữ liệu cá nhân xuyên biên giới trái quy định: phạt tối đa **5% doanh thu** năm trước liền kề.
- Mua bán dữ liệu cá nhân (một trong bảy nhóm hành vi bị cấm tại Điều 7): phạt tối đa **10 lần khoản thu** có được từ hành vi vi phạm; nếu không có khoản thu hoặc mức tính ra thấp hơn thì áp mức tối đa **3 tỷ đồng**.
- Các vi phạm còn lại: tối đa **3 tỷ đồng**.
- Nếu người vi phạm là cá nhân, mức phạt bằng **một nửa** mức áp dụng cho tổ chức.

{{BLOCK:callout-moc-phap-ly}}

{{BLOCK:fig-du-lieu-di-dau}}

{{BLOCK:callout-quyen-chu-the}}

{{BLOCK:callout-nd356}}

{{BLOCK:callout-phat}}

## Hỏi Claude về luật, rồi đối chiếu nguồn

Khi không rành luật, phản xạ tự nhiên là mở Claude lên hỏi thẳng cho nhanh. Mình đã thử đóng vai một người làm app chi tiêu cá nhân bằng VND cho người dùng ở Việt Nam — chỉ thu thập email, số điện thoại và nội dung ghi chú các khoản chi — rồi gửi đúng một câu hỏi cho Claude chạy **hai lần** độc lập xem câu trả lời ra sao.

Ở phần khung lớn, Claude trả lời khá khớp với nguồn chính thức: gọi đúng tên và số hiệu **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** (hiệu lực 01/01/2026), nhắc đúng **Nghị định 356/2025/NĐ-CP** thay thế Nghị định 13/2023/NĐ-CP, và chỉ ra đúng **Luật An ninh mạng số 116/2025/QH15** (hiệu lực 01/07/2026). Các gạch đầu dòng về việc xin đồng ý không tick sẵn, bảo đảm quyền xem/sửa/xóa hay lưu ý khi đặt máy chủ ở nước ngoài cũng đi đúng hướng.

Nhưng khi mình mở toàn văn Luật 91 và Nghị định 356 ra đối chiếu từng dòng, có bốn chỗ bạn nhất định phải đọc kỹ điều kiện thay vì tin nguyên văn câu trả lời của Claude:

1. **Mốc 60 ngày và các mốc 15 ngày, 30 ngày**: Ở cả hai lần chạy, Claude đều nhắc phải nộp hồ sơ đánh giá tác động trong **60 ngày** kể từ khi bắt đầu xử lý. Con số này **khớp** với khoản 1 Điều 21 Luật 91 và khoản 4 Điều 19 Nghị định 356. Còn nếu bạn đọc các bản tóm tắt có nhắc **15 ngày** hay **30 ngày**, thì đó là thời hạn cơ quan có trách nhiệm xem xét, trả kết quả (15 ngày ở khoản 5 Điều 19) và thời hạn tối đa để bổ sung, hoàn thiện hồ sơ (30 ngày ở khoản 6 Điều 19), không hề mâu thuẫn với mốc 60 ngày nộp ban đầu.
2. **Mốc 72 giờ báo cáo sự cố**: Claude viết gọn rằng hễ lộ lọt dữ liệu là phải báo cho cơ quan chuyên trách (A05) trong **72 giờ**. Đối chiếu khoản 1 Điều 23 Luật 91, điều kiện đi kèm là vi phạm đó *có thể gây tổn hại* tới an ninh quốc gia, trật tự xã hội, hoặc tính mạng, sức khỏe, danh dự, tài sản của chủ thể dữ liệu — Claude đã bỏ mất điều kiện này. Ngoài ra, điểm a khoản 1 Điều 29 Nghị định 356 cũng quy định thời hạn 72 giờ để thông báo cho chính người dùng bị ảnh hưởng đối với dữ liệu vị trí và sinh trắc học.
3. **Miễn giảm 5 năm cho doanh nghiệp nhỏ và khởi nghiệp**: Claude nhắc rằng doanh nghiệp nhỏ và startup có thể được miễn một số nghĩa vụ trong 5 năm đầu, trừ khi xử lý dữ liệu nhạy cảm. Khi xem khoản 2 Điều 38 Luật 91 và Điều 41 Nghị định 356, quy định chính xác là họ *có quyền chọn thực hiện hoặc không thực hiện* các nghĩa vụ tại Điều 21, Điều 22 và khoản 2 Điều 33 trong 5 năm kể từ ngày luật có hiệu lực. Ngoại lệ không chỉ nằm ở dữ liệu nhạy cảm, mà còn loại trừ doanh nghiệp kinh doanh dịch vụ xử lý dữ liệu hoặc xử lý dữ liệu số lượng lớn (từ **100.000 chủ thể dữ liệu** trở lên theo Điều 41 Nghị định 356). Hộ kinh doanh và doanh nghiệp siêu nhỏ cũng được miễn theo khoản 3 Điều 38, với cùng các ngoại lệ đó.
4. **Ghi chú chi tiêu tự gõ có phải dữ liệu nhạy cảm không?**: Lần 1 Claude cho rằng ghi chú tự nhập thường chỉ là dữ liệu cơ bản; sang lần 2 Claude lại cảnh báo ô văn bản tự do có thể vô tình chứa thông tin sức khỏe, vị trí hay tài chính. Mở điểm k khoản 1 Điều 4 Nghị định 356, văn bản nhắc tới thông tin tài khoản, thẻ, lịch sử giao dịch và thông tin tài chính, tín dụng, chứ không nói rõ ghi chú chi tiêu tự gõ có thuộc nhóm này hay không. Vì chưa rõ, cách an toàn nhất là đối xử với nó cẩn thận như dữ liệu nhạy cảm.

Một chi tiết nhỏ nữa ở lần chạy 1: Claude viết câu *"Luật 91 thay thế và nâng cấp Nghị định 13"*, điều này chưa chuẩn vì chính Nghị định 356 mới là văn bản thay thế Nghị định 13 theo Điều 42. Nguyên tắc rút ra rất đơn giản: **hãy dùng câu trả lời của model làm bản đồ chỉ đường, còn điều khoản gốc mới là sự thật.**

{{BLOCK:run-kiem-chung-phap-ly}}

{{BLOCK:callout-doi-chieu}}

## Bảo mật cơ bản: khóa, bí mật, log

Kể cả khi bạn không viết code từ đầu mà nhờ Claude viết giúp, bạn vẫn là người giữ chìa khóa của căn nhà đó. Để thấy Claude có thể giúp mình tự kiểm tra bảo mật ra sao, mình đã đưa cho Claude một đoạn mã ngắn cho tính năng phân loại chi tiêu (`POST /api/categorize`) với ba lỗi cố ý: đặt thẳng một khóa API giả (`sk-ant-api03-EXAMPLE-NOT-A-REAL-KEY`) vào code, ghi toàn bộ dữ liệu người dùng gửi lên vào log hệ thống, và không kiểm tra xem ai đang gọi tính năng.

Claude đã chỉ ra ngay **5 điểm cần sửa theo thứ tự ưu tiên**:
1. **Để lộ khóa API trong mã nguồn**: ai xem được code hoặc thấy trên kho lưu trữ công khai là lấy được khóa ngay. Giải pháp là đưa khóa vào biến môi trường (`process.env.ANTHROPIC_API_KEY`) và không bao giờ đẩy file `.env` lên hệ thống quản lý mã nguồn.
2. **Không có xác thực và giới hạn lượt gọi**: bất kỳ ai biết địa chỉ trang web đều có thể bấm gọi liên tục và làm cạn tiền trong tài khoản API của bạn. Cần thêm bước đăng nhập (hoặc tối thiểu là mã truy cập riêng cho nhóm bạn bè), đặt giới hạn số lượt gọi theo người dùng hoặc địa chỉ IP, và bật giới hạn chi tiêu trên bảng điều khiển Anthropic.
3. **Ghi log toàn bộ nội dung yêu cầu**: lệnh ghi nhật ký hệ thống lại lưu nguyên văn mọi ghi chú chi tiêu của người dùng. Đây là rủi ro quyền riêng tư rất lớn; bạn nên xóa dòng đó hoặc chỉ ghi thông số kỹ thuật như thời gian, trạng thái thành công/lỗi và độ dài ký tự — **không ghi văn bản tự do của người dùng vào log**.
4. **Không kiểm tra đầu vào**: nối thẳng chữ người dùng gõ vào câu lệnh gửi cho AI dễ bị lợi dụng bằng cách gài chỉ dẫn lạ (*prompt injection*). Cần kiểm tra đúng kiểu chữ, giới hạn độ dài (ví dụ tối đa 200 ký tự), tách phần hướng dẫn vào `system` prompt và chỉ chấp nhận kết quả trả về nằm trong danh sách danh mục cố định.
5. **Trả nguyên phản hồi thô từ hệ thống bên ngoài và thiếu xử lý lỗi**: nếu mất mạng hoặc lỗi dịch vụ, app dễ bị treo hoặc để lộ chi tiết kỹ thuật không cần thiết cho người dùng; nên bọc kiểm tra lỗi cẩn thận, đặt thời gian chờ tối đa và chỉ trả về đúng tên danh mục đã phân loại. Claude cũng nhắc thêm phải báo rõ cho bạn bè biết ghi chú của họ được gửi sang Anthropic API, không lưu lâu hơn mức cần thiết, và kiểm tra lại tên model đang dùng.

Từ hướng dẫn chính thức của Anthropic về bảo vệ khóa API, bạn hãy nhớ một hình dung rất dễ thuộc: **khóa API giống như mật khẩu có gắn sẵn hạn mức tiền**. Để giữ khóa an toàn, hãy làm theo năm thói quen sau:
- Không chia sẻ khóa và không dán vào code hay file cấu hình; dùng biến môi trường hoặc kho lưu bí mật, luôn giữ file `.env` nằm ngoài nơi lưu trữ mã nguồn.
- Tạo khóa riêng cho từng mục đích và từng môi trường (khóa lúc thử nghiệm tách riêng với khóa khi đưa cho người ngoài dùng).
- Xoay khóa định kỳ, chẳng hạn mỗi **90 ngày**.
- Đặt giới hạn chi tiêu (mức trần chi tiêu với tài khoản tổ chức, hoặc kiểm soát chế độ tự động nạp tiền với các tài khoản khác).
- Bật công cụ quét bí mật như GitHub secret scanning hoặc Gitleaks. Nếu chẳng may khóa lọt lên kho công khai trên GitHub, GitHub sẽ báo cho Anthropic để vô hiệu hóa khóa đó và gửi email cho bạn; khi ấy việc cần làm là xóa khóa bị lộ (không bật lại) và tạo khóa mới.

Và có một quy tắc tuyệt đối trong lúc làm việc hằng ngày với AI: **đừng bao giờ dán khóa API thật vào khung chat**, dù chỉ để nhờ Claude tìm lỗi giúp. Khi cần đưa đoạn code có cấu hình khóa cho Claude xem, hãy thay khóa thật bằng một chuỗi giả như `sk-ant-api03-EXAMPLE-NOT-A-REAL-KEY`. Nếu lỡ tay dán khóa thật vào chat hay đẩy lên mạng, hãy thu hồi khóa đó ngay lập tức và tạo khóa mới.

{{BLOCK:run-ra-soat-bao-mat}}

{{BLOCK:callout-key}}

{{BLOCK:callout-key-khong-dan}}

## Giấy phép và trung thực về việc dùng AI

Khi sản phẩm chạy được rồi, phần Diligence còn đòi hỏi bạn minh bạch về hai thứ: **quyền sử dụng** và **vai trò của AI**.

Về chuyện giấy phép, có hai lớp bạn cần phân biệt rõ:
- **Thư viện mã nguồn mở đi kèm**: Khi Claude viết app giúp bạn, nó thường mượn các gói công cụ có sẵn của cộng đồng, phổ biến là dùng giấy phép **MIT**. Giấy phép MIT rất thông thoáng, cho phép bạn dùng và chỉnh sửa thoải mái, nhưng vẫn có hai điều kiện cốt lõi: bạn phải giữ lại thông báo bản quyền và thông báo cấp phép trong các bản sao hoặc phần đáng kể của phần mềm, và bạn cần hiểu rằng phần mềm được cung cấp nguyên trạng, hoàn toàn không có bảo hành từ tác giả gốc.
- **Quyền của bạn với thứ Claude tạo ra**: Theo Điều khoản thương mại của Anthropic (bản có hiệu lực ngày 17/06/2025 theo kết quả tra cứu — lưu ý trang web có thể đã được cập nhật và điều khoản dành cho gói cá nhân là phần mình chưa tra), khách hàng giữ quyền với phần đầu vào (*Inputs*) và sở hữu phần đầu ra (*Outputs*) trong phạm vi pháp luật cho phép; Anthropic chuyển nhượng quyền (nếu có) với điều kiện bạn tuân thủ điều khoản, và không dùng dữ liệu khách hàng từ các dịch vụ thương mại để huấn luyện mô hình. Đổi lại, bạn phải tự đánh giá xem đầu ra có phù hợp hay không và phải thông báo cho người dùng không dựa vào các khẳng định thực tế trong đầu ra khi chưa kiểm chứng.

Song song với giấy phép là sự trung thực về vai trò của AI (*Transparency Diligence*):
- **Với người xem giúp (người review)**: Khi nhờ một người bạn rành kỹ thuật hay đồng nghiệp kiểm tra hộ app, hãy nói rõ phần nào do AI viết hoặc gợi ý để họ biết chỗ nào cần soi kỹ.
- **Với người dùng**: Hãy nói rõ ở đâu có AI tham gia — chẳng hạn ghi chú chi tiêu của họ được gửi qua API của AI để phân loại, hay câu trả lời họ đang đọc là do AI tạo. Đừng bao giờ dùng câu *"tại AI viết"* như một cái khiên: nó không giải thích được điều gì và càng không làm giảm trách nhiệm của bạn khi app gặp sự cố.

Tại Việt Nam, yêu cầu minh bạch này cũng đã được đưa vào luật. **Điều 11 Luật Trí tuệ nhân tạo số 134/2025/QH15** quy định rõ theo hai vai trò:
- **Nhà cung cấp** phải bảo đảm người dùng biết mình đang tương tác trực tiếp với hệ thống AI (trừ trường hợp luật khác có quy định), và phải gắn dấu ở dạng máy đọc được đối với âm thanh, hình ảnh, video do AI tạo ra.
- **Bên triển khai** phải thông báo khi nội dung văn bản, âm thanh, hình ảnh hoặc video do AI tạo hay chỉnh sửa có thể gây nhầm lẫn về tính xác thực; những nội dung mô phỏng người thật hoặc sự kiện thật cũng phải có nhãn dễ nhận biết.

Điều 3 của Luật này có loại trừ việc sử dụng thuần túy cá nhân, phi thương mại khỏi khái niệm bên triển khai. Dù vậy, ngay cả khi bạn chỉ làm một app nhỏ chia sẻ trong phạm vi hẹp, thói quen nói rõ ngay từ đầu lúc nào cũng giúp người dùng yên tâm và tránh hiểu lầm không đáng có.

{{BLOCK:callout-giay-phep}}

{{BLOCK:callout-trung-thuc}}

## Thử ngay: lập checklist Diligence cho app của bạn

Bây giờ là lúc bạn tự làm bài tập nhỏ cho chính ý tưởng app của mình. Hãy mở Claude, dán prompt mẫu bên dưới vào, rồi điền hai thông tin: mô tả ngắn app của bạn làm gì và danh sách những dữ liệu app dự kiến thu thập.

Trong yêu cầu này, bạn nhờ Claude làm hai việc: thứ nhất là lập một bảng kê dữ liệu (từng loại dữ liệu, mục đích thu thập, nơi lưu trữ hoặc gửi đi, và lưu ý xem có chạm nhóm nhạy cảm không); thứ hai là liệt kê những điều bạn cần xác minh lại với văn bản gốc, kèm yêu cầu bắt buộc Claude phải **nói rõ chỗ nào nó không chắc**.

Khi nhận được câu trả lời, đừng vội gật đầu ngay — hãy làm bước phản biện:
- Đọc lướt toàn bộ phản hồi và đánh dấu mọi chỗ Claude nêu ra **con số, thời hạn, ngày hiệu lực hoặc tên điều khoản** mà không chỉ rõ nguồn.
- Tự tra lại từng chỗ vừa đánh dấu bằng văn bản gốc (giống cách mình vừa đối chiếu mốc 60 ngày, 72 giờ và ngoại lệ 5 năm ở trên).

Sau bước rà soát đó, bạn gộp kết quả với những nguyên tắc bảo mật và minh bạch đã học để chốt thành **bản checklist 10 mục** trước khi mở app cho người lạ dùng: từ mục đích thu thập dữ liệu, sự đồng ý kiểm chứng được, quyền xem/sửa/xóa của người dùng, bên thứ ba nhận dữ liệu, khóa API an toàn, log sạch không chứa chữ tự do, xác thực & kiểm soát đầu vào, giấy phép & điều khoản, sự trung thực về AI, cho đến một nút hoặc phương án giúp bạn **dừng được ngay** tính năng khi phát hiện lỗi.

{{BLOCK:prompt-thu-ngay}}

{{BLOCK:checklist-chiu-trach-nhiem}}

## Tóm tắt và kiểm tra nhanh

**Diligence** — chịu trách nhiệm — là phần việc bạn không bao giờ giao hết cho AI được. Claude có thể viết giúp bạn giao diện, gợi ý cấu trúc hay tóm tắt quy định, nhưng chỉ bạn mới là người phải biết dữ liệu người dùng đang đi đâu, giữ khóa API không bị lộ, trung thực về chỗ nào có AI nhúng tay vào, và tự mở văn bản gốc để kiểm tra từng con số pháp lý mà model đưa ra.

Hãy luôn nhớ rằng các văn bản pháp luật và điều khoản dịch vụ thay đổi rất nhanh: mỗi khi tra cứu lại, việc đầu tiên bạn cần nhìn là ngày ban hành, ngày có hiệu lực và nguồn văn bản chính thức.

{{BLOCK:quickcheck}}
