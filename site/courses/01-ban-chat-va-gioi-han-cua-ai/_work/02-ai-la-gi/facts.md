# Facts: 02-ai-la-gi (tra ngày 2026-12-13)

[F1] Dòng Claude hiện hành và mô tả của Anthropic: Fable 5.2 (`claude-fable-5-2`) cho suy luận khó và công việc agentic dài hơi; Opus 5.5 (`claude-opus-5-5`) cho coding agentic dài và công việc tri thức; Sonnet 5.5 (`claude-sonnet-5-5`) "tổ hợp tốt nhất giữa tốc độ và trí thông minh"; Haiku 5.5 (`claude-haiku-5-5`) cho việc khối lượng lớn, cần độ trễ thấp (phân loại, trích xuất, định tuyến). Độ trễ tương đối: Fable/Opus vừa, Sonnet nhanh, Haiku nhanh nhất. Cả bốn hỗ trợ đầu vào văn bản và hình ảnh, đầu ra văn bản, dùng tool. Nguồn: https://platform.claude.com/docs/en/about-claude/models/overview (tra 2026-12-13).

[F2] Claude là một họ model ngôn ngữ lớn (LLM) do Anthropic phát triển; LLM là model ngôn ngữ có nhiều tham số, huấn luyện trên lượng lớn văn bản, sinh văn bản, trả lời câu hỏi, tóm tắt. Claude dựa trên LLM đã được fine-tune và huấn luyện bằng RLHF. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục LLM) và https://platform.claude.com/docs/en/models/overview (tra 2026-12-13).

[F3] Claude dùng được qua web (claude.ai), Claude Desktop (Mac, Windows), ứng dụng di động (iOS, Android). Model đang dùng hiện dưới ô nhập (web, desktop) hoặc trong ô nhập (di động); bấm vào để mở bộ chọn model, danh sách model tùy tài khoản. Nguồn: https://support.claude.com/en/articles/8114491-what-is-claude (tra 2026-12-13).

[F4] Claude Code là công cụ lập trình agentic: đọc codebase, sửa file, chạy lệnh, tích hợp với công cụ phát triển. Có ở terminal, IDE, ứng dụng desktop và trình duyệt (web). Mọi bề mặt (surface) dùng chung một engine Claude Code. Tab Code trong app desktop cần gói trả phí nếu đăng nhập bằng tài khoản claude.ai. Nguồn: https://code.claude.com/docs/en/overview (tra 2026-12-13).

[F5] Claude API (Messages API): lập trình viên gửi yêu cầu POST đến Messages API, chỉ định `model` (ví dụ `claude-opus-5-5`), `max_tokens` và danh sách `messages`; xác thực bằng API key hoặc đăng nhập CLI; cần tài khoản Claude Console. Nguồn: https://platform.claude.com/docs/en/get-started (tra 2026-12-13).

[F6] Chạy thật, cùng prompt hai model. Lệnh (chạy trong thư mục tạm mới, Claude Code 2.1.339, ngày 2026-12-13, tool tắt): `claude -p --model <model> --tools "" -- "Giải thích 'token' trong AI cho người mới, tối đa 3 câu."`.
- `claude-sonnet-5-5`, output nguyên văn:
```
**Token** là đơn vị nhỏ nhất mà mô hình AI chia văn bản ra để xử lý — có thể là một từ, một phần của từ, hoặc một ký tự (ví dụ "xin chào" có thể được tách thành vài token). AI đọc, hiểu và tạo ra câu trả lời bằng cách xử lý từng token một, giống như ghép từng mảnh Lego. Số token cũng quyết định giới hạn độ dài hội thoại và chi phí khi dùng dịch vụ AI.
```
- `claude-haiku-5-5`, output nguyên văn:
```
**Token** là đơn vị nhỏ nhất mà AI dùng để đọc và xử lý văn bản, thường là một từ, một phần của từ hoặc một dấu câu. Ví dụ, câu "Tôi yêu AI" có thể được tách thành khoảng 4 token. AI tính độ dài đầu vào, đầu ra và chi phí sử dụng dựa trên số lượng token.
```
Lần thử 1/1 cho mỗi model (chạy lại ngày 2026-12-13 sau fact-check; lần chạy đầu dùng prompt "tối đa 40 từ" đã bị bỏ vì đếm "từ" tiếng Việt không kiểm được: `wc -w` đếm theo khoảng trắng, tức âm tiết, không phải từ). Cả hai output đều đúng 3 câu, kiểm được bằng mắt. Lưu ý cho người viết văn: chỉ so sánh cùng ý chính nhưng diễn đạt khác (Sonnet dùng hình ảnh ghép Lego và nhắc giới hạn hội thoại; Haiku đưa ví dụ "Tôi yêu AI"); số "khoảng 4 token" là ước lượng của chính model trong output, không phải số đo. Đây là một lần chạy mỗi model, không rút ra model nào tốt hơn.

[F7] Chạy thật, phân loại năm tính năng. Lệnh: `cd "$(mktemp -d)" && claude -p --model claude-sonnet-5-5 --tools "" -- "Với mỗi tính năng dưới đây, cho mình biết nó là AI tạo sinh (tạo nội dung mới) hay AI phân loại/xếp hạng/dự đoán. Mỗi tính năng trả lời đúng một dòng, dạng: tên tính năng: loại, vì sao (tối đa 12 từ).\n1. Bộ lọc thư rác trong hộp thư\n2. Gợi ý video tiếp theo trên nền tảng xem video\n3. Chatbot viết giúp mình email xin nghỉ phép\n4. Tự động gắn thẻ khuôn mặt trong ảnh\n5. Dịch một đoạn văn từ tiếng Anh sang tiếng Việt"` (xuống dòng thật giữa các mục); Claude Code 2.1.339; claude-sonnet-5-5; 2026-12-13. Output nguyên văn:
```
1. Bộ lọc thư rác: AI phân loại, vì gán nhãn thư là rác hay không.
2. Gợi ý video tiếp theo: AI xếp hạng/dự đoán, vì dự đoán video bạn sẽ thích.
3. Chatbot viết email xin nghỉ phép: AI tạo sinh, vì tạo văn bản mới.
4. Tự động gắn thẻ khuôn mặt: AI phân loại, vì nhận diện khuôn mặt thuộc ai.
5. Dịch đoạn văn Anh sang Việt: AI tạo sinh, vì sinh văn bản mới bằng tiếng Việt.
```
Lần thử 1/1. Ghi chú: mục 5 (dịch thuật) là ví dụ mơ hồ có chủ đích; bài nói thẳng "đường ranh không sắc nét".

[F8] Pretraining: model được luyện để dự đoán từ tiếp theo dựa trên văn bản đứng trước, trên kho văn bản lớn không gán nhãn; model pretrain thô không vốn giỏi trả lời câu hỏi hay làm theo chỉ dẫn; fine-tuning và RLHF dùng để tinh chỉnh. Nguồn: https://platform.claude.com/docs/en/about-claude/glossary (mục Pretraining), tra 2026-12-13.

Ghi chú về phạm vi: tài liệu Anthropic không dùng thuật ngữ "AI phân loại vs AI tạo sinh"; đó là cách phân biệt giảng dạy thông dụng, bài không gán nó cho Anthropic. Các ví dụ spam / gợi ý video / gắn thẻ khuôn mặt là loại tính năng phổ biến, không nêu tên công ty.

Đã bỏ: bảng dải phổ 4 đặc tính kèm ảnh icon (chuyển sang bài 01 và các bài đặc tính); các nhận định về "hallucination" chỉ nêu định nghĩa nhẹ, không số liệu.
