# facts.md — 04-du-doan-token

Ngày tra: 2026-12-13. Mọi URL Anthropic là trang tài liệu hiện hành tại ngày tra.

[F1] Pretraining: model ngôn ngữ của Claude được huấn luyện trước (pretrain) để "dự đoán từ tiếp theo, dựa vào đoạn văn đứng trước". Model sau pretrain chưa tự nhiên biết trả lời câu hỏi hay làm theo chỉ dẫn; fine-tuning và RLHF (học tăng cường từ phản hồi của con người) tinh chỉnh nó thành trợ lý hữu ích.
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Pretraining, Fine-tuning, RLHF). Tra 2026-12-13.

[F2] Token: "đơn vị nhỏ nhất của model ngôn ngữ", có thể tương ứng một từ, một phần của từ (subword), một ký tự, thậm chí byte. Với Claude, số ký tự mà một token đại diện phụ thuộc vào model và ngôn ngữ. Token lớn giúp xử lý hiệu quả hơn; token nhỏ giúp xử lý từ lạ/hiếm chưa từng thấy. Cách chia token (tokenization) ảnh hưởng đến hiệu năng và kích thước từ vựng của model.
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Tokens). Tra 2026-12-13.

[F3] Tokenizer mới: Claude từ bản 4.7 trở đi (gồm Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) dùng tokenizer mới, cùng một văn bản cho ra nhiều hơn khoảng 30% token so với các model trước 4.7 (khoảng 30%, tùy nội dung; không phải con số cố định; bốn model 5.x chung tokenizer nên 30% không phải chênh lệch giữa chúng); ở các model trước đó, một token tương đương khoảng 3,5 ký tự tiếng Anh. Muốn đếm chính xác phải dùng công cụ đếm token với đúng model sẽ dùng. Số token đếm trước chỉ là ước lượng (có thể lệch nhẹ). Chưa có nguồn nói tỷ lệ 30% áp dụng cho tiếng Việt: không suy ra.
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary ; https://platform.claude.com/docs/en/build-with-claude/token-counting . Tra 2026-12-13.
GHI CHÚ CHO NGƯỜI VIẾT: Claude KHÔNG công bố bảng chia token. Không được nói "câu này bị chia thành các token X, Y, Z" cho tokenizer của Claude. Hình `token-hoa.svg` chỉ minh họa khái niệm và đã ghi rõ như vậy.

[F4] Quy đổi quy mô: 1M token xấp xỉ 555 nghìn từ hoặc 2,5 triệu ký tự Unicode trên tokenizer hiện tại; 200K token xấp xỉ 150 nghìn từ. Tài liệu không nêu ngôn ngữ của "từ"; có lẽ tính cho tiếng Anh (suy luận của người soạn, tài liệu không nói). Xem F6: trong một phép đo mẫu, tiếng Việt tốn nhiều token hơn.
Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview (chú thích dòng "Context window"). Tra 2026-12-13.

[F5] CHẠY THẬT — cùng một yêu cầu, chạy 3 lần, kết quả khác nhau nhưng giống nhau ở phần lớn ý.
Lệnh (chạy từ thư mục tạm mới, model claude-sonnet-5-5, ngày 2026-12-13, CLI Claude Code 2.1.339, bỏ công cụ và cài đặt người dùng để tránh nhiễu):
```
cd "$(mktemp -d)"
claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Bạn là trợ lý, trả lời bằng tiếng Việt." --no-session-persistence --setting-sources "" 'Hoàn thành câu sau bằng đúng một câu ngắn, không giải thích: "Sáng nay trời mưa nên mình quyết định"'
```
Output nguyên văn (3 lần chạy liên tiếp):
- Lần 1: `ở nhà pha một ly cà phê nóng và đọc sách cả buổi.`
- Lần 2: `ở nhà ngồi uống cà phê và đọc sách thay vì ra ngoài.`
- Lần 3: `ở nhà pha một tách cà phê nóng và đọc sách cả buổi.`
Quan sát (của người soạn, có thể kiểm chứng ngay trong output): cả 3 lần đều bắt đầu "ở nhà", đều có "cà phê" và "đọc sách"; khác nhau ở cách diễn đạt ("ly"/"tách", "pha"/"ngồi uống", "cả buổi"/"thay vì ra ngoài"). Lưu ý: Claude Code có system prompt riêng; kết quả trong claude.ai có thể khác về chi tiết, nhưng hiện tượng "cùng câu hỏi, câu trả lời khác nhau" thì tương tự (xem F9).

[F6] CHẠY THẬT — đo số token của cùng một ý bằng tiếng Việt và tiếng Anh, trên claude-sonnet-5-5.
Cách đo: chạy `claude -p ... --output-format json`, cộng `input_tokens + cache_creation_input_tokens + cache_read_input_tokens` trong trường `usage`, rồi trừ đi tổng của prompt nền chỉ gồm một dấu chấm ".". Hiệu số mới là số token của câu thử (chênh nhau ±2 giữa các lần chạy do token hệ thống tự thêm).
Lệnh mẫu: `claude -p --model claude-sonnet-5-5 --tools "" --system-prompt "Trả lời đúng một chữ: ok" --no-session-persistence --setting-sources "" --output-format json "<câu thử>"`
Kết quả (2 lần đo, ngày 2026-12-13):
- Prompt nền "." : 923 và 921.
- Câu tiếng Việt có dấu (122 ký tự, 27 chữ đếm theo khoảng trắng, tức âm tiết; không phải 27 từ): "Hôm nay mình đi làm sớm hơn thường lệ vì muốn hoàn thành báo cáo trước giờ họp. Buổi sáng trời mưa nhẹ nên đường khá vắng." → 996 và 994, tức khoảng 71–73 token.
- Cùng câu viết không dấu (lần đo đầu): 983, tức khoảng 60 token.
- Bản tiếng Anh cùng ý (161 ký tự, 29 từ): "I went to work earlier than usual today because I wanted to finish the report before the meeting. It rained lightly this morning, so the roads were fairly empty." → 970 và 968, tức khoảng 45–47 token.
Kết luận được phép nói: với MỘT câu mẫu này trên model này, bản tiếng Việt tốn khoảng 1,5 lần token của bản tiếng Anh cùng ý (khoảng 72 so với 46). Không được khái quát thành quy luật cho mọi văn bản. Không đưa ra ranh giới token.

[F7] Temperature: tham số điều khiển độ ngẫu nhiên của dự đoán khi sinh văn bản. Temperature cao: kết quả sáng tạo, đa dạng hơn, nhiều cách diễn đạt. Temperature thấp: bảo thủ, xác định hơn, bám vào cách diễn đạt/đáp án có xác suất cao nhất. Ngay cả khi đặt temperature = 0, kết quả vẫn không hoàn toàn xác định; cùng đầu vào có thể ra đầu ra khác nhau giữa các lần gọi API.
Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Temperature). Tra 2026-12-13.

[F8] Top-p (nucleus sampling): ở mỗi bước, sắp các token ứng viên theo xác suất giảm dần, cộng dồn xác suất, và cắt ngay khi đạt ngưỡng p; chọn ngẫu nhiên trong nhóm còn lại. Nhóm lớn hay nhỏ tùy mức tự tin của model (tự tin cao thì nhóm hẹp). Đề xuất bởi Holtzman, Choi và cộng sự năm 2019. Top-k: chỉ xét K ứng viên đứng đầu, K cố định.
Nguồn: https://en.wikipedia.org/wiki/Top-p_sampling ; mô tả top_p theo tài liệu SDK của Anthropic: https://rubydoc.info/github/anthropics/anthropic-sdk-ruby/main/Anthropic%2FModels%2FCompletionCreateParams:top_p (chỉ thấy qua kết quả tìm kiếm, chưa mở trang đầy đủ). Tra 2026-12-13. Mức tin cậy: khái niệm chuẩn; không dùng để nói về giá trị mặc định.

[F9] Claude 5 hiện hành KHÔNG cho chỉnh temperature/top_p/top_k qua API. Cụ thể: trên Fable 5.2, Opus 5.5, Sonnet 5.5 và Haiku 5.5, giá trị temperature/top_p/top_k khác mặc định trả lỗi 400; mặc định top_p của các model này là 0,99; từ phiên bản API 2026-10-21, gửi các tham số này ở bất kỳ giá trị nào đều trả lỗi 400 trên mọi model. Tài liệu hướng dẫn: bỏ các tham số này đi. Sắc thái chính xác: (a) top_p mặc định là 0,99 nên đặt top_p = 1 cũng bị lỗi; (b) gửi cả temperature lẫn top_p cùng lúc cũng lỗi dù ở mặc định; (c) từ API version 2026-10-21, gửi bất kỳ tham số nào trong ba tham số ở bất kỳ giá trị nào đều lỗi 400 trên mọi model. Anthropic không nêu lý do.
Nguồn: https://platform.claude.com/docs/en/build-with-claude/thinking (mục "Sampling parameters") ; https://platform.claude.com/docs/en/models/sonnet-5-5/overview ("Setting `temperature`, `top_p`, or `top_k` returns a 400 error") ; https://platform.claude.com/docs/en/models/haiku-5-5/overview và https://platform.claude.com/docs/en/models/fable-5-2/overview ("Omit `temperature`, `top_p`, and `top_k`"). Tra 2026-12-13.
GHI CHÚ CHO NGƯỜI VIẾT: bài phải nói thẳng điều này. Lý do vẫn dạy temperature/top-p: (1) đó là cách giải thích vì sao đầu ra thay đổi; (2) người học sẽ gặp trong các công cụ AI khác, mã nguồn cũ và tài liệu cũ; (3) Anthropic không nêu lý do gỡ bỏ trong các trang đã đọc, nên KHÔNG được suy đoán lý do.

[F10] Lịch sử Markov: năm 1913 (trình bày ngày 23/01/1913) Andrey Markov trình bày phân tích 20.000 chữ cái đầu của tiểu thuyết thơ "Eugene Onegin" (bỏ dấu câu và khoảng trắng), phân loại từng chữ là nguyên âm hay phụ âm, và cho thấy chữ cái sau phụ thuộc vào chữ cái trước; kỹ thuật này sau gọi là chuỗi Markov. Đặc điểm cốt lõi của mô hình: xác suất chỉ phụ thuộc vào trạng thái hiện tại, không phụ thuộc lịch sử trước đó.
Nguồn: https://www.americanscientist.org/node/3483 (First Links in the Markov Chain), qua kết quả tìm kiếm; chưa mở toàn văn. Tra 2026-12-13. Con số cụ thể (số cặp nguyên âm) các nguồn khác nhau, KHÔNG dùng.

[F11] Context window: toàn bộ văn bản model có thể tham chiếu khi sinh câu trả lời, gồm cả chính câu trả lời đang viết. Nghĩa là Claude (và LLM nói chung) đọc cả đoạn trước đó để chấm điểm token kế tiếp; còn mô hình Markov trong widget chỉ nhìn một từ cuối cùng (đó là cách widget được thiết kế: chuỗi Markov bậc 1).
Nguồn: https://platform.claude.com/docs/en/build-with-claude/context-windows . Tra 2026-12-13.

[F12] Best-of-N: chạy cùng một prompt nhiều lần và so sánh; nếu các lần trả lời mâu thuẫn nhau, đó có thể là dấu hiệu model đang bịa. (Kỹ thuật này giảm rủi ro, không loại bỏ hoàn toàn.)
Nguồn: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations (mục Advanced techniques). Tra 2026-12-13.

[F13] SỐ LIỆU TÍNH TỪ 13 TIN NHẮN CỦA WIDGET `markov` (người soạn tự tính bằng script, ngày 2026-12-13; widget sẽ tự tính lại y hệt): 13 tin nhắn, 25 từ riêng biệt, 64 lượt chuyển tiếp.
- Sau "mình" (10 lượt): nghĩ 4/10, sẽ 4/10, đến 2/10.
- Sau "chắc" (5 lượt): là 5/5.
- Sau "là" (5 lượt): mình 2/5, mai 1/5, ổn 1/5, họp 1/5.
- Sau "nghĩ" (4 lượt): mai 2/4, nên 1/4, chắc 1/4.
- Sau "sẽ" (4 lượt): đến 2/4, gửi 2/4.
- Sau "đến" (4 lượt): sớm 3/4, muộn 1/4.
- Sau "họp" (5 lượt): lúc 3/5, sang 1/5, nhé 1/5.
Dùng các số này khi viết ví dụ "đọc bảng tần suất" (ví dụ: chuỗi "mình" → "nghĩ" → "mai" → "họp" → "lúc" rất hay gặp).

[F14] Nguyên nhân bịa thông tin gắn với cơ chế dự đoán: tài liệu Anthropic nêu model "đôi khi" sinh văn bản sai sự thật hoặc không nhất quán với ngữ cảnh, gọi là hallucination (ảo giác), và các kỹ thuật giảm thiểu "không loại bỏ hoàn toàn". Ví dụ cụ thể về ảo giác nằm ở bài 05 (chạy thật), bài này chỉ cần đặt nền: dự đoán chữ nghe-hợp-lý khác với tra cứu sự thật.
Nguồn: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations . Tra 2026-12-13.

## Ý đã BỎ vì không kiểm chứng được (không được đưa vào bài)
- Mốc "1906", "SwiftKey 2010", "QuickType", "RNN khoảng 2015" của bản cũ: chưa tra được nguồn tin cậy trong lần này, bỏ. (Chỉ giữ năm 1913 với Eugene Onegin, có nguồn.)
- Sơ đồ cũ gán bước chọn từ cho "HUMAN PREFERENCE" (sai: chọn từ là lấy mẫu từ phân phối xác suất, F5/F7). Không dùng.
- Con số "222 tin nhắn mẫu" của bản cũ: không còn dữ liệu; thay bằng 13 tin nhắn mới (F13).
- Lý do Anthropic gỡ tham số lấy mẫu: không tìm thấy trong tài liệu, không suy đoán.
