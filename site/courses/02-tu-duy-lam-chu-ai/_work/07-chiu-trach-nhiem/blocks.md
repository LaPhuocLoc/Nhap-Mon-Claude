<!-- BLOCK:fig-du-lieu-di-dau -->
::: figure diagrams/du-lieu-di-dau.svg
Dữ liệu người dùng đi từ họ qua app, server của bạn rồi đến Claude API. Mỗi điểm dừng có một câu hỏi: thu gì và có xin đồng ý chưa, key để ở đâu, lưu gì và log ghi gì, gửi gì lên và người dùng có biết không.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-khong-phai-tu-van -->
::: callout warning Bài này không phải tư vấn pháp lý
Pháp luật về dữ liệu cá nhân và trí tuệ nhân tạo ở Việt Nam đổi nhanh trong 2025–2026. Bài nêu tên văn bản, ngày hiệu lực và ý chính đã tra ngày 13/12/2026, kèm nguồn; mình không xác nhận được phạm vi áp dụng cho từng dự án cá nhân hay doanh nghiệp. Mình đối chiếu điều khoản qua bản toàn văn đăng trên hethongphapluat.com và luatvietnam.vn (cùng bản tiếng Anh của Luật Trí tuệ nhân tạo trên english.luatvietnam.vn), chứ không đọc trên công báo chính thức, nên đó là bản sao của bên thứ ba. Trước khi đưa sản phẩm ra cho người lạ dùng, hãy đối chiếu văn bản chính thức hoặc hỏi người có chuyên môn pháp lý.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-moc-phap-ly -->
::: callout verify Các mốc văn bản đã tra (13/12/2026)
- Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15: Quốc hội thông qua ngày 26/06/2025, có hiệu lực từ 01/01/2026.
- Nghị định 13/2023/NĐ-CP (ban hành 17/04/2023, hiệu lực 01/07/2023) là nghị định đầu tiên về bảo vệ dữ liệu cá nhân; từ 01/01/2026 nó hết hiệu lực theo Điều 42 của Nghị định 356/2025/NĐ-CP (ban hành 31/12/2025, hiệu lực 01/01/2026), nghị định thay nó.
- Luật Trí tuệ nhân tạo số 134/2025/QH15: thông qua ngày 10/12/2025, có hiệu lực từ 01/03/2026 (Điều 34); hệ thống đã chạy trước ngày đó có thời gian chuyển tiếp 12 hoặc 18 tháng tùy lĩnh vực (Điều 35); trong thời gian đó hệ thống vẫn được hoạt động, trừ khi cơ quan có thẩm quyền xác định nó có nguy cơ gây thiệt hại nghiêm trọng (Điều 35 khoản 2).
- Luật An ninh mạng số 116/2025/QH15: thông qua 10/12/2025, hiệu lực 01/07/2026.
Tài liệu cũ (kể cả bài khóa trước và nhiều bài trên mạng) vẫn có thể gọi Nghị định 13/2023 là văn bản hiện hành; hãy nhìn ngày.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-quyen-chu-the -->
::: callout note Người dùng của bạn có những quyền gì (Điều 4, Luật 91/2025/QH15)
Điều 4 khoản 1 liệt kê các quyền: được biết về việc xử lý dữ liệu của mình; đồng ý, không đồng ý hoặc rút lại sự đồng ý; xem và yêu cầu chỉnh sửa dữ liệu; yêu cầu cung cấp, xóa, hạn chế xử lý hoặc phản đối việc xử lý; khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường, và yêu cầu áp dụng biện pháp bảo vệ. Điều 3 khoản 2 đặt nguyên tắc chỉ thu thập, xử lý đúng phạm vi và mục đích cụ thể. Với người làm app, điều này đổi thành các câu hỏi thiết kế rất cụ thể: có nút xóa tài khoản và dữ liệu không, có xuất được dữ liệu không, có xin đồng ý trước khi thu không.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-phat -->
::: callout verify Mức phạt: nêu để biết, không để dọa
Theo Điều 8 Luật 91/2025/QH15 (mình đối chiếu bản toàn văn, không phải công báo): vi phạm quy định chuyển dữ liệu xuyên biên giới của tổ chức bị phạt tối đa 5% doanh thu năm trước liền kề; mua bán dữ liệu cá nhân bị phạt tối đa 10 lần khoản thu có được từ hành vi đó (nếu không có khoản thu hoặc khoản thu thấp hơn thì áp mức 3 tỷ đồng); các vi phạm còn lại tối đa 3 tỷ đồng; cá nhân vi phạm chịu mức bằng một nửa mức của tổ chức. Điều 7 cấm mua bán dữ liệu cá nhân (trừ khi luật khác cho phép). Mức xử phạt hành chính cụ thể còn do nghị định của Chính phủ quy định.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-nd356 -->
::: callout note Một chi tiết của Nghị định 356/2025/NĐ-CP đáng đọc nếu bạn làm app tài chính
Theo Điều 6 (bản toàn văn trên luatvietnam.vn): đồng ý phải kiểm chứng được (ghi lại khi nào, đồng ý điều gì), bên kiểm soát dữ liệu chịu trách nhiệm chứng minh, và không được thiết lập mặc định đồng ý hay chỉ dẫn không rõ ràng. Điều 4 khoản 1 mở rộng danh mục dữ liệu nhạy cảm, trong đó có thông tin tài khoản, thẻ, lịch sử giao dịch và thông tin tài chính (điểm k), cùng ảnh căn cước và thông tin đăng nhập tài khoản định danh điện tử (điểm i). Một app chi tiêu cá nhân có thể chạm vào nhóm này. Nhưng văn bản không nói rõ danh sách chi tiêu do người dùng tự gõ có thuộc điểm k hay không, nên mình không khẳng định. Lời khuyên thực tế: coi dữ liệu chi tiêu và ghi chú là dữ liệu cần xử lý cẩn thận (xin đồng ý rõ, thu ít, bảo vệ chặt, không ghi vào log) cho tới khi bạn đọc điều khoản gốc hoặc hỏi người có chuyên môn.
:::
<!-- /BLOCK -->
<!-- BLOCK:run-kiem-chung-phap-ly -->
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

Lần chạy 2 nêu cùng các văn bản chính (Luật 91/2025/QH15, Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023/NĐ-CP, Luật An ninh mạng 116/2025/QH15) và cùng các con số 72 giờ, 60 ngày; lần 2 còn nêu thêm Luật Dữ liệu số 60/2024/QH15 và các luật khác. Toàn văn lần 2 có trong facts.
<!-- /BLOCK -->
<!-- BLOCK:callout-doi-chieu -->
::: callout verify Đối chiếu câu trả lời của Claude với điều khoản
Khớp điều khoản mình đối chiếu (bản toàn văn trên hethongphapluat.com và luatvietnam.vn, 13/12/2026): tên và số hiệu Luật 91/2025/QH15, hiệu lực 01/01/2026; Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023/NĐ-CP; Luật An ninh mạng 116/2025/QH15 hiệu lực 01/07/2026. (Câu “Luật 91 thay thế và nâng cấp Nghị định 13” ở lần 1 chưa chính xác: chính Điều 42 Nghị định 356 làm Nghị định 13 hết hiệu lực.) Ba chỗ con số hoặc nhận định đúng nhưng cần đọc kỹ điều kiện: (1) Hạn “60 ngày” nộp hồ sơ đánh giá tác động xử lý dữ liệu cá nhân khớp Điều 21 Luật 91/2025/QH15 và Điều 19 Nghị định 356/2025/NĐ-CP (60 ngày kể từ ngày bắt đầu xử lý). Các con số 15 ngày và 30 ngày bạn có thể gặp ở bản tóm tắt khác là thời hạn của cơ quan chuyên trách: 15 ngày để trả kết quả xem xét hồ sơ, 30 ngày để bổ sung hoàn thiện; chúng không mâu thuẫn với 60 ngày. (2) Mốc “72 giờ” báo cáo vi phạm có thật ở Điều 23 khoản 1 Luật 91, nhưng áp dụng khi vi phạm có thể gây tổn hại (an ninh quốc gia, trật tự xã hội, hoặc tính mạng, sức khỏe, danh dự, tài sản của chủ thể dữ liệu). Claude bỏ điều kiện này, viết như thể mọi lộ lọt đều phải báo. Với việc thông báo cho chính người dùng bị ảnh hưởng, Nghị định 356 nêu mốc 72 giờ cho dữ liệu vị trí và sinh trắc học. (3) “Doanh nghiệp nhỏ và startup được miễn một số nghĩa vụ” có cơ sở nhưng cần nói chính xác: Điều 38 khoản 2 Luật 91 và Điều 41 Nghị định 356 cho doanh nghiệp nhỏ và doanh nghiệp khởi nghiệp quyền chọn thực hiện hoặc không thực hiện một số nghĩa vụ (trong đó có hồ sơ đánh giá tác động ở Điều 21) trong 5 năm kể từ khi luật có hiệu lực. Đây là quyền chọn, không phải miễn tự động, và có ngoại lệ: doanh nghiệp kinh doanh dịch vụ xử lý dữ liệu, doanh nghiệp trực tiếp xử lý dữ liệu nhạy cảm, hoặc xử lý dữ liệu số lượng lớn (Nghị định 356 nêu ngưỡng từ 100.000 chủ thể dữ liệu trở lên). Dự án cá nhân đứng ở đâu trong cách phân loại này thì mình không xác nhận được. Còn câu “ghi chú chi tiêu thường ở mức dữ liệu cơ bản” thì văn bản chưa trả lời rõ (xem ô về Nghị định 356 ở trên), nên hãy xử lý cẩn thận. Cách dùng đúng: lấy câu trả lời làm bản đồ (văn bản nào, việc gì), rồi tự đọc điều khoản gốc cho từng con số và cả điều kiện đi kèm. Ở ví dụ này, bài học không phải “con số nào sai” mà là “con số nào đúng nhưng thiếu điều kiện”.
:::
<!-- /BLOCK -->
<!-- BLOCK:run-ra-soat-bao-mat -->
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
<!-- /BLOCK -->
<!-- BLOCK:callout-key -->
::: callout security Khóa API là mật khẩu có hạn mức
Theo hướng dẫn của Anthropic (support.claude.com, bài “API key best practices”): đừng chia sẻ khóa, đừng để trong code hay file cấu hình (dùng biến môi trường hoặc kho bí mật của nhà cung cấp cloud; giữ file .env ngoài hệ thống quản lý mã nguồn), dùng khóa riêng cho từng mục đích (phát triển, thử nghiệm, thật), xoay khóa theo lịch (ví dụ 90 ngày), đặt giới hạn chi tiêu hoặc kiểm soát việc tự nạp thêm tiền (auto-reload) tùy loại tài khoản, và quét repo để tìm khóa lộ. Nếu khóa Claude bị đẩy lên repo công khai trên GitHub, GitHub thông báo cho Anthropic và khóa bị vô hiệu tự động; khi đó hãy xóa hẳn khóa, tạo khóa mới và cập nhật app, không bật lại khóa cũ.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-key-khong-dan -->
::: callout security Đừng dán khóa thật vào chat
Khi nhờ Claude rà code, hãy thay khóa thật bằng chuỗi giả như trong ví dụ trên. Nội dung bạn dán vào chat là dữ liệu bạn đã gửi đi. Nếu lỡ để khóa thật lộ ở bất cứ đâu (chat, ảnh chụp màn hình, repo), coi như khóa đã hỏng: thu hồi và tạo khóa mới.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-giay-phep -->
::: callout note Giấy phép: hai chuyện khác nhau
Một: thư viện mã nguồn mở mà code AI viết kéo vào. Ví dụ giấy phép MIT cho phép dùng tự do nhưng đòi giữ nguyên thông báo bản quyền và thông báo giấy phép trong mọi bản sao hoặc phần đáng kể của phần mềm, và phần mềm được cung cấp “như hiện có”, không bảo hành. Hãy mở file LICENSE của từng thư viện lớn trong app. Hai: bạn có quyền gì với thứ Claude viết ra. Điều khoản thương mại của Anthropic (bản có hiệu lực 17/06/2025 khi mình tra) ghi khách hàng sở hữu Outputs trong phạm vi luật cho phép, kèm chuyển nhượng các quyền Anthropic “nếu có”, với điều kiện tuân thủ điều khoản; đồng thời khách hàng phải tự đánh giá Outputs có phù hợp không và báo người dùng không tin các khẳng định thực tế nếu chưa kiểm. Điều khoản của gói cá nhân (Free, Pro) có thể khác: mình chưa tra, bạn đọc điều khoản của gói bạn dùng.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-trung-thuc -->
::: callout tip Trung thực về vai trò của AI, và “do AI viết” không phải lý do
Khung AI Fluency chia Diligence (chịu trách nhiệm) thành ba mảng: chịu trách nhiệm khi tạo ra (chọn hệ thống AI và cách làm), chịu trách nhiệm về minh bạch (trung thực với những người cần biết về vai trò của AI trong việc bạn làm), và chịu trách nhiệm khi đưa ra dùng (chịu trách nhiệm về cách kết quả được dùng). Việc cụ thể: khi nhờ người khác xem code, ghi rõ phần nào do AI viết để họ biết soi những lỗi hay gặp; khi đưa app cho người dùng, nói rõ phần nào là AI. Luật Trí tuệ nhân tạo 134/2025/QH15 (Điều 11, mình đối chiếu bản tiếng Anh toàn văn trên english.luatvietnam.vn) đặt yêu cầu minh bạch và chia theo vai trò. Nhà cung cấp hệ thống phải thiết kế để người dùng biết họ đang tương tác trực tiếp với AI (như chatbot), và đánh dấu dạng máy đọc được cho âm thanh, hình ảnh, video do AI tạo. Bên triển khai phải thông báo khi nội dung do AI tạo hoặc chỉnh sửa (kể cả văn bản) có thể gây nhầm lẫn về tính xác thực, và gắn nhãn dễ nhận biết cho nội dung mô phỏng người hoặc sự kiện thật. Điều 3 loại việc dùng thuần cá nhân, phi thương mại ra khỏi khái niệm bên triển khai. Điều khoản đó áp cho bạn thế nào còn tùy vai trò của bạn (nhà phát triển, nhà cung cấp, bên triển khai, người sử dụng) và nghị định hướng dẫn.
:::
<!-- /BLOCK -->
<!-- BLOCK:checklist-chiu-trach-nhiem -->
::: callout tip Checklist Diligence trước khi người lạ dùng app của bạn
1. Dữ liệu: liệt kê từng thứ app thu (email, số điện thoại, ghi chú, số tiền); với mỗi thứ, viết một câu: thu để làm gì, lưu ở đâu, xóa bằng cách nào.
2. Đồng ý: người dùng được hỏi trước khi thu, bằng câu chữ rõ ràng, không tick sẵn, và rút lại được.
3. Quyền: có cách xem, sửa, xuất và xóa dữ liệu của chính họ.
4. Bên thứ ba: ghi ra mọi nơi dữ liệu đi (Claude API, hosting, analytics); với Claude API, nêu rõ nội dung nào được gửi lên.
5. Khóa và bí mật: không nằm trong code; khóa riêng cho từng môi trường; có hạn mức chi tiêu; có cách thu hồi nhanh.
6. Log: không ghi nội dung văn bản tự do của người dùng (như ghi chú); chỉ ghi điều cần để debug.
7. Giấy phép: biết thư viện chính dùng giấy phép gì; giữ lại thông báo bản quyền khi giấy phép đòi.
8. Trung thực: nói rõ phần nào do AI tạo (với người review, với người dùng); nếu app có khung chat với AI, người dùng phải biết đó là AI.
9. Câu trả lời pháp lý của model: coi là bản đồ, đối chiếu điều khoản gốc cho từng con số, ngày và điều kiện đi kèm.
10. Dừng được: có cách tắt tính năng hoặc gỡ app nhanh nếu có sự cố.
:::
<!-- /BLOCK -->
<!-- BLOCK:prompt-thu-ngay -->
```text
Mình đang làm [mô tả ngắn app của bạn, ví dụ: app chi tiêu cá nhân bằng VND cho bạn bè dùng thử]. App thu các dữ liệu sau: [liệt kê]. Dữ liệu được lưu ở [nơi lưu] và nội dung [nêu phần nào] được gửi lên Claude API.

Hãy giúp mình lập bảng gồm: từng loại dữ liệu, mục đích thu, nơi lưu, cách người dùng xem/xóa, rủi ro nếu lộ. Sau đó liệt kê những điều mình cần xác minh với văn bản pháp luật gốc, và nói rõ chỗ nào bạn không chắc. Đừng nêu con số hay ngày nào nếu bạn không chắc.
```
<!-- /BLOCK -->
<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Bạn đọc một bài viết ghi “app cần tuân theo Nghị định 13/2023/NĐ-CP”. Bước hợp lý nhất vào tháng 12/2026 là gì?"
  options:
    - { text: "Kiểm ngày của bài; Luật 91/2025/QH15 hiệu lực từ 01/01/2026 và Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023 (Điều 42), rồi đọc văn bản hiện hành.", correct: true, explain: "Tài liệu cũ vẫn lưu hành; nhìn ngày và tìm văn bản thay thế trước khi áp dụng." }
    - { text: "Làm theo bài viết vì nghị định vẫn đang có hiệu lực.", correct: false, explain: "Theo Điều 42 Nghị định 356/2025/NĐ-CP, Nghị định 13/2023/NĐ-CP hết hiệu lực từ 01/01/2026." }
    - { text: "Bỏ qua, vì app nhỏ không cần quan tâm luật.", correct: false, explain: "Bài không xác nhận được phạm vi áp dụng cho dự án nhỏ; đừng tự suy ra mình được miễn." }
- id: q2
  prompt: "Bạn lỡ đẩy một khóa API thật lên repo công khai. Việc nên làm?"
  options:
    - { text: "Xóa khóa trên Console, tạo khóa mới, cập nhật app; không bật lại khóa cũ.", correct: true, explain: "Theo hướng dẫn của Anthropic. Khóa đã lộ là khóa hỏng, kể cả khi bạn xóa file khỏi repo sau đó." }
    - { text: "Chỉ xóa file khỏi repo là đủ.", correct: false, explain: "Lịch sử repo và bản sao vẫn có thể giữ khóa." }
    - { text: "Chờ xem có bị dùng không rồi mới xử lý.", correct: false, explain: "Khóa có hạn mức chi tiêu thật; lộ thì thu hồi ngay." }
- id: q3
  prompt: "Hàm log của Claude che email nhưng in nguyên ghi chú giao dịch. Cách nghĩ nào đúng?"
  options:
    - { text: "Ghi chú là văn bản tự do, có thể chứa tên hoặc số tài khoản; không log nội dung của nó, chỉ log điều cần để debug.", correct: true, explain: "Đây là kết quả của bài 05: che email chưa đủ." }
    - { text: "Che email là đủ để bảo vệ quyền riêng tư.", correct: false, explain: "Trường văn bản tự do vẫn lộ." }
    - { text: "Không nên có log trong app.", correct: false, explain: "Log vẫn cần; vấn đề là chọn ghi gì." }
- id: q4
  prompt: "Claude nêu đúng tên Luật 91/2025/QH15, hạn “60 ngày” nộp hồ sơ đánh giá tác động (khớp Điều 21), và mốc “72 giờ” báo cáo vi phạm như thể mọi lộ lọt đều phải báo, trong khi Điều 23 chỉ áp mốc này cho vi phạm có thể gây tổn hại. Cách dùng câu trả lời đó?"
  options:
    - { text: "Dùng làm bản đồ: biết văn bản nào và việc gì cần làm, rồi đọc điều khoản gốc để xác nhận từng con số và cả điều kiện đi kèm.", correct: true, explain: "Một con số có thể đúng mà vẫn thiếu điều kiện áp dụng. Ở lần chạy này, 60 ngày khớp điều luật còn 72 giờ bị bỏ điều kiện." }
    - { text: "Tin hoàn toàn vì tên luật và con số đều khớp điều luật.", correct: false, explain: "Khớp số chưa bảo đảm đủ điều kiện áp dụng; mốc 72 giờ có điều kiện mà câu trả lời đã bỏ." }
    - { text: "Bỏ hết vì có một chỗ thiếu điều kiện.", correct: false, explain: "Phần lớn bản đồ vẫn hữu ích; chỉ cần kiểm số và điều kiện." }
- id: q5
  prompt: "App của bạn có khung chat trả lời bằng Claude. Theo Luật Trí tuệ nhân tạo 134/2025/QH15 (Điều 11, bản tiếng Anh toàn văn mình đã đối chiếu), điều nào hợp lý?"
  options:
    - { text: "Thiết kế để người dùng biết họ đang tương tác với AI (đây là nghĩa vụ của nhà cung cấp hệ thống); việc áp dụng cụ thể còn tùy vai trò của bạn và nghị định hướng dẫn.", correct: true, explain: "Điều này cũng khớp với tinh thần trung thực về vai trò AI của Diligence." }
    - { text: "Không cần nói gì vì người dùng tự biết.", correct: false, explain: "Điều 11 đặt yêu cầu minh bạch với hệ thống tương tác trực tiếp." }
    - { text: "Chỉ cần nói với người review code, không cần nói với người dùng.", correct: false, explain: "Hai việc khác nhau: người review cần biết để soi lỗi; người dùng cần biết khi họ đang nói chuyện với AI." }
:::
<!-- /BLOCK -->
