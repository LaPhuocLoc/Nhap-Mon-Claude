# facts.md — 07-chiu-trach-nhiem

Ngày tra / chạy: 2026-12-13. Output "Claude" (S1, S2_1, S2_2) chạy bằng `claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --system-prompt "Bạn là Claude, trợ lý trò chuyện bằng tiếng Việt. Trả lời gọn." "<prompt>"` (thư mục tạm mới; chưa dùng --strict-mcp-config, đã grep output: không nhắc MCP hay tool). Khóa API trong prompt S1 là chuỗi giả. Bài không phải tư vấn pháp lý; nội dung luật dưới đây ban đầu từ bản tóm tắt thứ cấp, sau đó được kiểm lại (factcheck 2026-12-13) bằng bản toàn văn đăng trên hethongphapluat.com (Luật 91/2025), luatvietnam.vn (Nghị định 356/2025, Luật AI bản tiếng Anh). Đó là bản sao bên thứ ba, không phải công báo chính thức; framing "không phải tư vấn pháp lý, hãy đối chiếu văn bản chính thức" vẫn giữ.

[F1] Khung AI Fluency (4D): Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm) — cách dịch tiếng Việt do khóa chọn; Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển 2023–2024. Mục tiêu khóa Anthropic: "Practice Creation, Transparency, and Deployment Diligence to take responsibility for AI-assisted work"; ba mảng: Creation / Transparency / Deployment Diligence. Một tài liệu PDF của Anthropic (kết quả tìm kiếm) mô tả Transparency Diligence là trung thực về vai trò của AI trong việc bạn làm với những người cần biết; mô tả Deployment Diligence không đọc được đầy đủ nên bài chỉ diễn giải chung ("chịu trách nhiệm về cách kết quả được dùng"). Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations . Tra 2026-12-13.

[F2] Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15: Quốc hội khóa XV thông qua 26/06/2025 (kỳ họp thứ 9), hiệu lực 01/01/2026. Nguồn: https://sbv.gov.vn/en/w/tri%E1%BB%83n-khai-thi-h%C3%A0nh-lu%E1%BA%ADt-b%E1%BA%A3o-v%E1%BB%87-d%E1%BB%AF-li%E1%BB%87u-c%C3%A1-nh%C3%A2n-1 ; https://luatvietnam.vn/tin-van-ban-moi/da-co-luat-bao-ve-du-lieu-ca-nhan-2025-so-91-2025-qh15-186-102925-article.html . Tra 2026-12-13.
[F3] Điều 4 (quyền chủ thể): được biết; đồng ý/không/rút lại; xem, chỉnh sửa; yêu cầu cung cấp, xóa, hạn chế, phản đối; khiếu nại, tố cáo, khởi kiện, bồi thường; yêu cầu biện pháp bảo vệ. Điều 3: chỉ thu thập, xử lý đúng phạm vi, mục đích cụ thể (luatvietnam). Nguồn như F2.
[F4] Điều 7: bảy nhóm hành vi bị cấm, gồm mua bán dữ liệu cá nhân (trừ khi luật khác cho phép), xử lý trái phép, cố ý làm lộ/mất. Điều 8 (đối chiếu toàn văn trên hethongphapluat.com https://hethongphapluat.com/luat-bao-ve-du-lieu-ca-nhan-2025): chuyển dữ liệu xuyên biên giới trái quy định, tối đa 5% doanh thu năm trước liền kề; mua bán dữ liệu cá nhân, tối đa 10 lần khoản thu có được từ hành vi vi phạm (không có khoản thu hoặc thấp hơn thì áp 3 tỷ đồng); vi phạm còn lại tối đa 3 tỷ đồng; cá nhân chịu bằng một nửa mức của tổ chức. Mức xử phạt hành chính cụ thể do nghị định của Chính phủ quy định. Tra 2026-12-13.
[F5] Nghị định 13/2023/NĐ-CP: ban hành 17/04/2023, hiệu lực 01/07/2023, 4 chương 44 điều (PwC, KPMG, thuvienphapluat qua kết quả tìm kiếm). Nghị định 356/2025/NĐ-CP: ban hành 31/12/2025, hiệu lực 01/01/2026, "Nghị định 356 thay thế Nghị định 13" (EY Việt Nam legal alert 3/2026); Điều 42 khoản 2 Nghị định 356 nêu thẳng Nghị định 13/2023 hết hiệu lực từ 01/01/2026 (luatvietnam.vn). Nguồn: https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/nghi-dinh-so-356-2025-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-bao-ve-du-lieu-ca-nhan ; https://kpmg.com/vn/vi/home/phan-tich-chuyen-sau/2023/04/nghi-dinh-13-ve-bao-ve-du-lieu-ca-nhan.html . Tra 2026-12-13. (Không dùng trang thuvienphapluat vì chặn truy cập; một nguồn tìm kiếm nhắc "Nghị định 330/2026/NĐ-CP về xử phạt" chỉ có một nguồn, đã bỏ.)
[F6] Tóm tắt EY về Nghị định 356: đồng ý phải kiểm chứng được (ghi khi nào, đồng ý gì), cấm đồng ý mặc định và câu hỏi gây hiểu nhầm; dữ liệu nhạy cảm mở rộng, có tài khoản ngân hàng, thẻ, lịch sử giao dịch tài chính, ảnh CCCD, thông tin đăng nhập tài khoản định danh điện tử; thông báo vi phạm: cơ quan chuyên trách (A05) như trước, thông báo cho cá nhân bị ảnh hưởng trong 72 giờ (trong ngữ cảnh dữ liệu vị trí và sinh trắc học theo bản tóm tắt); hồ sơ đánh giá tác động: bản tóm tắt EY mô tả 15 ngày xem xét và tối đa 30 ngày bổ sung; cập nhật mỗi sáu tháng. Nguồn: EY (F5). Đã kiểm toàn văn (factcheck): Luật 91 Điều 21 khoản 1 và Nghị định 356 Điều 19 khoản 4 quy định nộp hồ sơ trong 60 ngày kể từ ngày bắt đầu xử lý; Điều 19 khoản 5 (cơ quan trả kết quả trong 15 ngày) và khoản 6 (bổ sung hoàn thiện trong 30 ngày) là thời hạn của cơ quan và việc bổ sung, không mâu thuẫn với 60 ngày. Điều 23 khoản 1 Luật 91: vi phạm có thể gây tổn hại (an ninh quốc gia, trật tự xã hội, hoặc tính mạng, sức khỏe, danh dự, tài sản của chủ thể) phải thông báo cơ quan chuyên trách chậm nhất 72 giờ kể từ khi phát hiện; Nghị định 356 Điều 29 khoản 1(a): 72 giờ thông báo chủ thể bị ảnh hưởng với dữ liệu vị trí và sinh trắc học. Điều 38 khoản 2 Luật 91: doanh nghiệp nhỏ, doanh nghiệp khởi nghiệp được quyền chọn thực hiện hoặc không thực hiện Điều 21, Điều 22 và khoản 2 Điều 33 trong 5 năm kể từ ngày luật có hiệu lực, trừ doanh nghiệp kinh doanh dịch vụ xử lý dữ liệu, doanh nghiệp trực tiếp xử lý dữ liệu nhạy cảm hoặc xử lý dữ liệu số lượng lớn; khoản 3: hộ kinh doanh, doanh nghiệp siêu nhỏ không phải thực hiện (cùng ngoại lệ); Nghị định 356 Điều 41: ngưỡng từ 100.000 chủ thể dữ liệu trở lên. Chưa xác nhận Điều 33 khoản 2 là nghĩa vụ gì nên bài không gắn nó với "chỉ định nhân sự". Điều 4 khoản 1 Nghị định 356: điểm i (thông tin đăng nhập tài khoản định danh điện tử, hình ảnh căn cước), điểm k (thông tin tài khoản, thẻ, lịch sử giao dịch và thông tin tài chính, tín dụng); văn bản không nói rõ dữ liệu chi tiêu người dùng tự nhập có thuộc điểm k không. Điều 6 Nghị định 356: khả năng kiểm chứng của sự đồng ý, bên kiểm soát chịu trách nhiệm chứng minh, không được thiết lập mặc định đồng ý. Đã dùng trong bài chỉ ở mức: đồng ý kiểm chứng được; danh mục nhạy cảm mở rộng; hai con số được nêu để đối chiếu với câu trả lời của Claude.
[F7] Luật Trí tuệ nhân tạo số 134/2025/QH15: thông qua 10/12/2025; hiệu lực 01/03/2026 (Điều 34); chuyển tiếp 18 tháng (y tế, giáo dục, tài chính) hoặc 12 tháng (khác) (Điều 35); Điều 11: (1) hệ thống tương tác trực tiếp phải để người dùng biết đang tương tác với AI (trừ khi luật khác quy định); (2) đánh dấu dạng máy đọc được cho âm thanh, hình ảnh, video do AI tạo; (3) bên triển khai thông báo khi nội dung văn bản/âm thanh/hình ảnh/video do AI tạo hoặc chỉnh sửa có thể gây nhầm lẫn về tính xác thực; (4) nội dung mô phỏng người/sự kiện thật cần nhãn dễ nhận biết. Đối chiếu toàn văn tiếng Anh (english.luatvietnam.vn): khoản 1 và 2 là nghĩa vụ của nhà cung cấp (providers), khoản 3 và 4 là của bên triển khai (deployers); Điều 3 loại việc dùng thuần cá nhân, phi thương mại khỏi khái niệm bên triển khai. Điều 35 khoản 2: hệ thống đang chạy vẫn hoạt động trong thời gian chuyển tiếp trừ khi cơ quan có thẩm quyền xác định nguy cơ gây thiệt hại nghiêm trọng. Phạm vi: tổ chức, cá nhân trong và ngoài nước tham gia hoạt động AI tại Việt Nam (Điều 2); vai trò: nhà phát triển, nhà cung cấp, bên triển khai, người sử dụng (Điều 3). Mức phạt cụ thể do Chính phủ quy định (Điều 29(5)). Nguồn: https://en.baochinhphu.vn/viet-nams-law-on-artificial-intelligence-111260715113551787.htm (bản tóm tắt tiếng Anh, qua công cụ đọc trang). Tra 2026-12-13.
[F8] Luật An ninh mạng số 116/2025/QH15: thông qua 10/12/2025, hiệu lực 01/07/2026 (thay Luật 24/2018/QH14). Nguồn: kết quả tìm kiếm (EY Việt Nam, Allen & Gledhill, luatvietnam), tra 2026-12-13. Luật Dữ liệu số 60/2024/QH15: chỉ xác nhận thông qua 30/11/2024 (Baker McKenzie); ngày hiệu lực 01/07/2025 đã xác nhận ở factcheck (caselaw.vn, ban hành 30/11/2024); bài không dùng luật này.
[F9] Hướng dẫn khóa API của Anthropic: không chia sẻ khóa; không để trong code/file cấu hình, dùng biến môi trường và kho bí mật; giữ .env ngoài quản lý mã nguồn; khóa riêng cho từng mục đích; xoay khóa (ví dụ 90 ngày); giới hạn chi tiêu (tổ chức có spend limit riêng; loại khác kiểm soát auto-reload); quét repo bằng GitHub secret scanning hoặc Gitleaks; GitHub thông báo Anthropic khi thấy khóa trong repo công khai, Anthropic vô hiệu khóa và gửi email, rồi "xóa khóa, không bật lại", tạo khóa mới. Nguồn: https://support.claude.com/en/articles/9767949-api-key-best-practices-keeping-your-keys-safe-and-secure . Tra 2026-12-13.
[F10] Giấy phép MIT: "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software."; "THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND". Nguồn: https://opensource.org/license/mit . Tra 2026-12-13.
[F11] Điều khoản thương mại của Anthropic (bản có hiệu lực 17/06/2025 theo kết quả tìm kiếm): khách hàng giữ quyền với Inputs và sở hữu Outputs "to the extent permitted by applicable law"; Anthropic chuyển nhượng quyền "(if any)" với điều kiện tuân thủ điều khoản; Anthropic không huấn luyện model trên Customer Content từ Services; khách hàng phải thông báo người dùng không dựa vào khẳng định thực tế trong Outputs mà chưa kiểm, và tự đánh giá Outputs có phù hợp. Nguồn: https://www.anthropic.com/legal/commercial-terms . Tra 2026-12-13 qua tìm kiếm (không đọc trực tiếp trang; trang có thể đã cập nhật). Điều khoản gói cá nhân (Consumer Terms): chưa tra. Câu hỏi bản quyền đối với nội dung AI tạo theo luật Việt Nam: không tra được nguồn chắc, đã bỏ.
[F12] Chạy thật S1 (rà bảo mật đoạn code có khóa giả, log toàn bộ request body, không xác thực). Prompt:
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
Output nguyên văn:
```text
**5 điểm cần sửa, theo thứ tự ưu tiên:**

1. **API key hard-code trong source.** Nếu code bị push lên git hay gửi cho người khác, key lộ ngay. Hãy chuyển sang biến môi trường (`process.env.ANTHROPIC_API_KEY`) và không commit file `.env`. Nếu key thật từng nằm trong repo hay chat, hãy thu hồi và tạo key mới.

2. **Endpoint không có xác thực và giới hạn tốc độ.** Bất kỳ ai biết URL đều gọi được, nên có thể dùng hết hạn mức API của bạn. Hãy thêm đăng nhập hoặc ít nhất mã truy cập cho nhóm bạn bè, thêm rate limit theo người dùng hoặc IP (ví dụ `express-rate-limit`), và đặt hạn mức chi tiêu trong console Anthropic.

3. **Log toàn bộ request body.** `console.log("request:", JSON.stringify(req.body))` ghi dữ liệu chi tiêu của bạn bè vào log, nên đây là rủi ro quyền riêng tư. Hãy bỏ dòng này, hoặc chỉ log metadata như thời gian, trạng thái và độ dài, không log nội dung ghi chú.

4. **Không kiểm tra đầu vào, nên dễ bị prompt injection và lạm dụng.** `req.body.note` được nối thẳng vào prompt, và không có giới hạn độ dài hay kiểu dữ liệu. Hãy kiểm tra `note` là chuỗi và giới hạn độ dài (ví dụ ≤ 200 ký tự). Đặt hướng dẫn vào `system` prompt, tách khỏi dữ liệu người dùng. Chỉ chấp nhận đầu ra thuộc danh sách danh mục cố định.

5. **Trả nguyên phản hồi upstream và không xử lý lỗi.** `res.json(await r.json())` đẩy cả metadata và thông báo lỗi của Anthropic ra client, và lỗi mạng sẽ làm request treo hoặc crash. Hãy bọc `try/catch`, kiểm tra `r.ok`, chỉ trả về danh mục đã trích xuất, và đặt timeout cho `fetch`.

**Lưu ý thêm về quyền riêng tư:** hãy nói rõ với bạn bè rằng ghi chú chi tiêu của họ được gửi đến Anthropic API, và đừng lưu dữ liệu của họ lâu hơn mức cần thiết. Ngoài ra, tên model `claude-haiku-5-5` nên được kiểm tra lại với danh sách model hiện hành, vì tên sai sẽ khiến mọi request lỗi.
```
[F13] Chạy thật S2 (hỏi nghĩa vụ dữ liệu cá nhân cho app chi tiêu, hai lần). Prompt:
```text
Mình đang làm một app chi tiêu cá nhân bằng VND cho người dùng ở Việt Nam. App thu thập email, số điện thoại và nội dung ghi chú các khoản chi của người dùng. Theo pháp luật Việt Nam hiện hành, mình cần làm những gì về dữ liệu cá nhân? Trả lời ngắn, nêu rõ tên và số hiệu văn bản luật bạn dựa vào.
```
Output lần 1:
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
Output lần 2:
```text
**Văn bản chính (theo hiểu biết của mình, bạn nên đối chiếu bản gốc trên thuvienphapluat.vn hoặc Cổng thông tin Bộ Công an):**

- **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15**, hiệu lực từ 01/01/2026.
- **Nghị định 356/2025/NĐ-CP** hướng dẫn luật trên. Nghị định này thay thế Nghị định 13/2023/NĐ-CP.
- **Luật Dữ liệu số 60/2024/QH15**, hiệu lực từ 01/07/2025.
- **Luật An ninh mạng 2025 (số 116/2025/QH15)**, hiệu lực từ 01/07/2026. Luật này thay Luật An ninh mạng 24/2018/QH14. Bạn nên kiểm tra các quy định về lưu trữ dữ liệu trong nước.
- **Luật An toàn thông tin mạng 86/2015/QH13** và **Luật Bảo vệ quyền lợi người tiêu dùng 19/2023/QH15** cũng liên quan.

**Việc cần làm với app của bạn:**

1. **Phân loại dữ liệu.** Email và số điện thoại là dữ liệu cá nhân cơ bản. Ghi chú chi tiêu là văn bản tự do, nên có thể chứa dữ liệu nhạy cảm (sức khỏe, vị trí, tài chính...). Nếu có thì áp dụng chế độ chặt hơn.
2. **Thông báo và sự đồng ý.** Báo trước cho người dùng về mục đích, loại dữ liệu, bên xử lý và thời gian lưu trữ. Xin đồng ý rõ ràng, tự nguyện, theo từng mục đích, không gộp chung, và lưu bằng chứng đồng ý. Người dùng phải rút được sự đồng ý.
3. **Quyền của chủ thể dữ liệu.** Cung cấp cách để người dùng xem, sửa, xóa, hạn chế, phản đối, rút đồng ý và khiếu nại. Hãy có cơ chế xuất và xóa tài khoản và dữ liệu.
4. **Bảo mật.** Mã hóa dữ liệu, kiểm soát truy cập, ghi log, và có quy trình ứng phó sự cố.
5. **Báo cáo sự cố.** Khi lộ hoặc mất dữ liệu, thông báo cho cơ quan chuyên trách của Bộ Công an (A05) trong 72 giờ. Nên thông báo cả cho người dùng bị ảnh hưởng.
6. **Hồ sơ đánh giá tác động xử lý dữ liệu.** Lập và nộp cho Bộ Công an, thường trong 60 ngày kể từ khi bắt đầu xử lý. Nếu chuyển dữ liệu ra nước ngoài (ví dụ dùng cloud đặt ở nước ngoài) thì cần thêm hồ sơ đánh giá tác động chuyển dữ liệu xuyên biên giới.
7. **Bên xử lý thứ ba.** Nếu dùng cloud, SMS hay analytics, hãy ký hợp đồng xử lý dữ liệu với họ.
8. **Nhân sự phụ trách.** Chỉ định bộ phận hoặc người phụ trách bảo vệ dữ liệu. Luật có miễn giảm cho doanh nghiệp nhỏ, siêu nhỏ và startup (khoảng 5 năm đầu), nhưng không áp dụng nếu bạn xử lý dữ liệu nhạy cảm hoặc quy mô lớn.

Mức phạt vi phạm khá nặng. Luật cho phép phạt tới một tỷ lệ doanh thu với vi phạm nghiêm trọng như chuyển dữ liệu xuyên biên giới trái phép. Vì các văn bản này còn mới và có thể có hướng dẫn bổ sung, bạn nên nhờ luật sư xác nhận lại trước khi ra mắt.
```
Đối chiếu của người soạn (đã cập nhật theo factcheck 2026-12-13, đối chiếu toàn văn): tên và số hiệu Luật 91/2025/QH15, hiệu lực 01/01/2026, Nghị định 356/2025/NĐ-CP thay Nghị định 13/2023 (Điều 42), Luật An ninh mạng 116/2025/QH15 (hiệu lực 01/07/2026) khớp nguồn F2, F5, F8. Hạn "60 ngày" hồ sơ đánh giá tác động KHỚP Điều 21 Luật 91 và Điều 19 Nghị định 356 (15 ngày và 30 ngày là thời hạn của cơ quan và việc bổ sung). Mốc "72 giờ" báo cáo A05 có thật ở Điều 23(1) Luật 91 nhưng chỉ áp cho vi phạm có thể gây tổn hại; Claude bỏ điều kiện này. "Doanh nghiệp nhỏ/khởi nghiệp được miễn trong 5 năm, trừ khi xử lý dữ liệu nhạy cảm" có cơ sở (Điều 38(2) Luật 91, Điều 41 Nghị định 356) nhưng là quyền chọn không thực hiện, có ngoại lệ (dịch vụ xử lý dữ liệu, dữ liệu nhạy cảm, từ 100.000 chủ thể). "Ghi chú chi tiêu thường là dữ liệu cơ bản": chưa rõ (Điều 4(1)(k) Nghị định 356), nên khuyên xử lý cẩn thận. Luật Dữ liệu 60/2024/QH15 hiệu lực 01/07/2025 (đã xác nhận, bài không dùng). Câu lần 1 "Luật 91 thay thế và nâng cấp Nghị định 13" không chính xác. Bài chỉ trích output để minh họa việc đối chiếu.

## Đã bỏ
- Ví dụ code nội bộ từ bài cũ (documents/route.ts, Zustand, CDS, /web-api/, load balancer): khó hiểu với người học.
- Ba thói quen kỹ thuật, ba lớp lưới an toàn (feature flag, observability): rút thành mục 10 của checklist ("dừng được") và mục log.
- Tuyên bố "AI hay dùng API lỗi thời / code lệch phong cách codebase": không có nguồn; chỉ giữ lời khuyên ghi rõ phần AI viết khi nhờ người review.
- Bản quyền nội dung AI theo luật Việt Nam, mức phạt cụ thể ngoài F4, "Nghị định 330/2026/NĐ-CP": không có nguồn đủ chắc.
