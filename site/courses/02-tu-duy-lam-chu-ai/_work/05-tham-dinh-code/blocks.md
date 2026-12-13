<!-- BLOCK:fig-nam-lang-kinh -->
::: figure diagrams/nam-lang-kinh.svg
Năm lăng kính thẩm định kết quả AI: tính đúng, chịu được đời thực, đúng bài toán, trải nghiệm người dùng và trách nhiệm. Hai lăng kính đầu kiểm được phần lớn bằng cách chạy; càng sang phải càng cần phán đoán của bạn.
:::
<!-- /BLOCK -->
<!-- BLOCK:fig-quy-trinh-kiem -->
::: figure diagrams/quy-trinh-kiem.svg
Quy trình kiểm cho người không chuyên: chạy thật, thử giá trị rìa, hỏi giả định, soi năm lăng kính, rồi quyết định dùng, sửa hay bỏ; nếu sửa thì quay lại bước chạy.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-test-chua-chay -->
::: callout warning Test chưa chạy chưa phải lưới an toàn
Nhờ Claude viết test cùng lúc với code là thói quen tốt, nhưng test chỉ có giá trị khi bạn (hoặc công cụ) thật sự chạy nó và thấy kết quả. Trong các lần chạy của bài, mình tắt mọi tool nên model không có cách chạy code, và cả bản sửa hàm chia hóa đơn lẫn bản sửa server đều kèm câu “mình chưa chạy thử”. Dù bạn bật tính năng chạy code hay không, phần đọc kết quả thật và quyết định là việc của bạn.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-claude-chay-code -->
::: callout note Chạy code ở đâu nếu bạn không phải lập trình viên
Có hai đường dễ nhất. Một: nhờ Claude viết bằng Python và chạy ngay trong claude.ai bằng tính năng thực thi code (theo trang hướng dẫn của Anthropic, tính năng này có ở gói Free và thường nằm ở Settings > Capabilities; tên mục có thể khác). Hai: với đoạn JavaScript ngắn, mở Console của trình duyệt (thường bấm F12), dán code và gọi hàm. Cả hai đều chạy thử trên máy hoặc trong sandbox, không đụng đến dữ liệu thật của bạn.
:::
<!-- /BLOCK -->
<!-- BLOCK:steer-nam-lang-kinh -->
::: widget steer-scenarios
Năm lăng kính thẩm định, mỗi lăng kính một tình huống: prompt, đoạn code Claude Sonnet 5.5 viết thật, cách kiểm của mình và kết quả; có tình huống model làm đúng, có tình huống lộ lỗi ở rìa.
{
 "scenarios": [
  {
   "title": "Lăng kính 1 – Tính đúng: hàm chia hóa đơn (chạy thật rồi thử ở rìa)",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình hàm JavaScript chia đều một hóa đơn nhà hàng (số tiền VND) cho n người. Trả về mảng số tiền mỗi người. Chỉ cần code ngắn, không giải thích dài.",
     "response": "```js\nfunction splitBill(total, n) {\n  const base = Math.floor(total / n);\n  const extra = total - base * n; // số VND dư\n  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));\n}\n\n// splitBill(1000000, 3) -> [333334, 333333, 333333]\n```\n\nPhần dư (tính theo đồng) được chia thêm 1đ cho những người đầu tiên, nên tổng luôn khớp hóa đơn. Hàm giả định `total` là số nguyên và `n ≥ 1`."
    },
    {
     "label": "Cách kiểm: chạy rồi thử giá trị rìa",
     "note": "Ở cả 3 lần chạy, hàm chia đúng với ví dụ chính: 1.000.000 chia 3 ra [333334, 333333, 333333], 100.000 chia 7 ra tổng đúng 100.000, tổng luôn khớp hóa đơn. Lỗi làm tròn VND mà nhiều người lo không xuất hiện: model hiện hành hiếm sai ở ví dụ này. Lỗi nằm ở chỗ khác. Khi mình chạy thêm các giá trị rìa, cả 3 lần cho cùng kết quả: chia hóa đơn 100.000 cho 0 người trả về mảng rỗng (không báo lỗi, hóa đơn biến mất); chia 100.000 cho 2,5 người trả về mảng 2 phần, tổng 80.000; hóa đơn 100.000,5 chia cho 3 cho tổng 100.001. Một ví dụ chạy đúng chưa nói gì về những chỗ này."
    },
    {
     "label": "Prompt sửa (báo lại đúng ba ca đã thử)",
     "prompt": "[Dán lại hàm ở bước 1.]\n\nMình thử vài trường hợp thì thấy: chiaHoaDon/splitBill(100000, 0) trả về [] (không báo lỗi gì, hóa đơn biến mất), splitBill(100000, 2.5) trả về mảng 2 phần tổng 80000, splitBill(100000.5, 3) trả về mảng tổng 100001. Sửa hàm để các trường hợp này báo lỗi rõ ràng thay vì trả kết quả sai. Chỉ cần code ngắn.",
     "response": "```js\nfunction splitBill(total, n) {\n  if (!Number.isSafeInteger(total) || total < 0)\n    throw new RangeError(`total phải là số nguyên VND >= 0, nhận được: ${total}`);\n  if (!Number.isSafeInteger(n) || n < 1)\n    throw new RangeError(`n phải là số nguyên >= 1, nhận được: ${n}`);\n\n  const base = Math.floor(total / n);\n  const extra = total - base * n; // số VND dư\n  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));\n}\n```\n\nKết quả với các ca của bạn:\n- `splitBill(100000, 0)` → ném `RangeError` (n phải ≥ 1)\n- `splitBill(100000, 2.5)` → ném `RangeError` (n phải là số nguyên)\n- `splitBill(100000.5, 3)` → ném `RangeError` (total phải là số nguyên)\n\nHàm cũng chặn luôn `NaN`, `Infinity`, chuỗi và số âm. Mình chưa chạy thử đoạn code này."
    },
    {
     "label": "Kiểm lại bản sửa",
     "note": "Mình chạy lại bản sửa: ba ca trên đều ném RangeError với thông báo rõ ràng, còn 1.000.000 chia 3 và 100.000 chia 7 vẫn cho kết quả cũ. Lưu ý model tự ghi “Mình chưa chạy thử đoạn code này”: việc chạy là phần của bạn."
    }
   ]
  },
  {
   "title": "Lăng kính 2 – Chịu được đời thực: server lưu chi tiêu vào file",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình một server Node.js (chỉ dùng module có sẵn, không cài thêm) có endpoint POST /expenses nhận JSON {amount, note} rồi lưu vào file expenses.json. Chỉ cần code ngắn dưới 40 dòng.",
     "response": "```js\nconst http = require('http');\nconst fs = require('fs');\n\nconst FILE = 'expenses.json';\nconst PORT = 3000;\n\nconst load = () => {\n  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }\n  catch { return []; }\n};\n\nhttp.createServer((req, res) => {\n  const send = (code, obj) => {\n    res.writeHead(code, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify(obj));\n  };\n\n  if (req.method !== 'POST' || req.url !== '/expenses') return send(404, { error: 'Not found' });\n\n  let body = '';\n  req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });\n  req.on('end', () => {\n    try {\n      const { amount, note } = JSON.parse(body);\n      if (typeof amount !== 'number' || !Number.isFinite(amount)) return send(400, { error: 'amount phải là số' });\n      const expense = { id: Date.now(), amount, note: note ?? '', createdAt: new Date().toISOString() };\n      const list = load();\n      list.push(expense);\n      fs.writeFileSync(FILE, JSON.stringify(list, null, 2));\n      send(201, expense);\n    } catch {\n      send(400, { error: 'JSON không hợp lệ' });\n    }\n  });\n}).listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));\n```\n\n**Chạy:** `node server.js`\n\n**Thử:**\n```bash\ncurl -X POST localhost:3000/expenses -H 'Content-Type: application/json' -d '{\"amount\": 50000, \"note\": \"cà phê\"}'\n```\n\nCode dài khoảng 34 dòng, chỉ dùng `http` và `fs`. Mỗi khoản chi được thêm vào mảng trong `expenses.json` (tự tạo file nếu chưa có)."
    },
    {
     "label": "Cách kiểm: gửi 50 request cùng lúc, rồi làm hỏng file",
     "note": "Mình chạy đúng server này và gửi 50 request cùng lúc. Cả 3 lần model viết đều lưu đủ 50 bản ghi (đọc rồi ghi đồng bộ trong một lượt nên không đè nhau), nhưng id chỉ có 11, 11 và 14 giá trị khác nhau, vì Date.now() trùng trong cùng một mili giây. Tiếp theo mình cắt expenses.json còn 120 byte (mô phỏng file ghi dở, không phải mất điện thật) rồi gửi thêm một khoản. Ở bản này (và lần chạy thứ 2) server trả 201 như không có gì, file chỉ còn đúng khoản vừa gửi: toàn bộ dữ liệu cũ mất. Lần chạy thứ 3 từ chối với lỗi 400 “JSON không hợp lệ”, giữ nguyên file, nhưng thông báo như đổ lỗi cho người gửi."
    },
    {
     "label": "Prompt sửa (báo lại hai lỗi đã thấy)",
     "prompt": "[Dán lại server ở bước 1.]\n\nMình thử thì thấy hai vấn đề: (1) gửi 50 request cùng lúc thì file có đủ 50 bản ghi nhưng chỉ có 11 id khác nhau; (2) nếu expenses.json bị hỏng nửa chừng (ví dụ mất điện lúc đang ghi) thì request tiếp theo trả 201 và file chỉ còn đúng 1 bản ghi mới, toàn bộ dữ liệu cũ mất. Sửa cả hai, vẫn chỉ dùng module có sẵn của Node. Chỉ cần code ngắn.",
     "response": "Có hai nguyên nhân:\n\n1. **id trùng:** `Date.now()` chỉ chính xác đến mili giây, nên các request đến cùng một mili giây sẽ có cùng id. Mình đổi sang `crypto.randomUUID()`.\n2. **mất dữ liệu:** `load()` có `catch` nuốt mọi lỗi và trả về `[]`. File hỏng thì `JSON.parse` lỗi, code coi như danh sách rỗng rồi ghi đè lên file. Giờ chỉ khi file chưa tồn tại (`ENOENT`) mới coi là rỗng. Các lỗi khác trả 500 và không ghi gì. Mình cũng ghi file theo kiểu atomic (ghi ra file tạm, `fsync`, rồi `rename`), nên mất điện giữa chừng thì file cũ vẫn nguyên vẹn.\n\n```js\nconst http = require('http');\nconst fs = require('fs');\nconst crypto = require('crypto');\n\nconst FILE = 'expenses.json';\nconst PORT = 3000;\n\nconst load = () => {\n  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }\n  catch (e) {\n    if (e.code === 'ENOENT') return [];\n    throw e; // file hỏng/không đọc được: không được coi là rỗng\n  }\n};\n\nconst save = (data) => {\n  const tmp = FILE + '.tmp';\n  const fd = fs.openSync(tmp, 'w');\n  try {\n    fs.writeSync(fd, JSON.stringify(data, null, 2));\n    fs.fsyncSync(fd);\n  } finally { fs.closeSync(fd); }\n  fs.renameSync(tmp, FILE); // atomic\n};\n\nhttp.createServer((req, res) => {\n  const send = (code, obj) => {\n    res.writeHead(code, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify(obj));\n  };\n\n  if (req.method !== 'POST' || req.url !== '/expenses') return send(404, { error: 'Not found' });\n\n  let body = '';\n  req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });\n  req.on('end', () => {\n    let amount, note;\n    try { ({ amount, note } = JSON.parse(body)); }\n    catch { return send(400, { error: 'JSON không hợp lệ' }); }\n    if (typeof amount !== 'number' || !Number.isFinite(amount)) return send(400, { error: 'amount phải là số' });\n\n    try {\n      const expense = { id: crypto.randomUUID(), amount, note: note ?? '', createdAt: new Date().toISOString() };\n      const list = load();\n      list.push(expense);\n      save(list);\n      send(201, expense);\n    } catch (e) {\n      console.error(e);\n      send(500, { error: 'Lỗi lưu dữ liệu' });\n    }\n  });\n}).listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));\n```\n\n- Handler đọc, thêm và ghi hoàn toàn đồng bộ trong một lượt event loop, nên 50 request đồng thời không ghi đè lẫn nhau.\n- Nếu file đã hỏng sẵn, server sẽ trả 500 cho đến khi bạn sửa hoặc xoá file. Dữ liệu cũ không bị ghi đè, nên vẫn cứu được bằng tay.\n- Mình chưa chạy thử đoạn code này."
    },
    {
     "label": "Kiểm lại bản sửa",
     "note": "Mình chạy lại với cùng hai bài thử: 50 request cho đủ 50 id khác nhau; file hỏng thì server trả 500 “Lỗi lưu dữ liệu” và không ghi đè (file hỏng vẫn nằm đó để cứu bằng tay). Thông báo 500 còn chung chung. Một lần chạy sửa, nên chưa thể nói bản sửa luôn đúng như vậy."
    }
   ]
  },
  {
   "title": "Lăng kính 3 – Đúng bài toán: “tổng chi tiêu” nghĩa là gì?",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình hàm JavaScript tính tổng chi tiêu theo từng tháng từ một mảng giao dịch. Chỉ cần code ngắn, không giải thích dài.",
     "response": "```js\nfunction tongChiTieuTheoThang(giaoDich) {\n  return giaoDich.reduce((acc, { date, amount }) => {\n    const d = new Date(date);\n    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, \"0\")}`;\n    acc[key] = (acc[key] || 0) + amount;\n    return acc;\n  }, {});\n}\n\n// Ví dụ\nconst data = [\n  { date: \"2026-01-05\", amount: 120000 },\n  { date: \"2026-01-20\", amount: 80000 },\n  { date: \"2026-02-03\", amount: 50000 },\n];\nconsole.log(tongChiTieuTheoThang(data));\n// { \"2026-01\": 200000, \"2026-02\": 50000 }\n```\n\nMỗi giao dịch có dạng `{ date, amount }`. Nếu chỉ muốn tính các khoản chi (số âm), thêm `if (amount < 0)` và dùng `Math.abs(amount)`."
    },
    {
     "label": "Cách kiểm: đưa dữ liệu giống app thật",
     "note": "Hàm đúng chữ prompt, cả 3 lần cho code gần như giống hệt. Nhưng prompt chưa nói chi tiêu là gì. Mình đưa vào ba giao dịch tháng 3: +200.000, −45.000 (hoàn tiền) và +15.000.000 (lương) thì cả 3 bản trả về {\"2026-03\": 15155000}: “chi tiêu” tháng 3 thành hơn 15 triệu vì hàm cộng mọi khoản. Thêm nữa, tháng được tính theo múi giờ của máy chạy: với hai giao dịch lúc 23:30 ngày 31/1 và 00:30 ngày 1/2 giờ Việt Nam, máy đặt múi giờ Hồ Chí Minh cho {\"2026-01\": 150000, \"2026-02\": -430000}, máy đặt UTC cho {\"2026-01\": 220000, \"2026-02\": -500000} (cùng dữ liệu, khác kết quả)."
    },
    {
     "label": "Hỏi giả định",
     "prompt": "Đây là hàm mình nhờ AI viết để tính tổng chi tiêu theo tháng cho app chi tiêu cá nhân dùng VND của mình:\n\n[Dán hàm ở bước 1.]\n\nHàm này đang ngầm đặt ra những giả định gì về dữ liệu và môi trường chạy? Liệt kê ngắn, mỗi giả định một dòng.",
     "response": "Các giả định ngầm của hàm:\n\n**Về dữ liệu**\n- `giaoDich` là mảng (không `null`/`undefined`), mỗi phần tử là object có `date` và `amount`.\n- `amount` là số (`number`) thật sự. Nếu là chuỗi như `\"50000\"` thì `+` sẽ nối chuỗi thay vì cộng.\n- `amount` không phải `NaN`/`undefined`, nếu không cả tháng đó thành `NaN`.\n- `amount` là số nguyên VND. VND không có phần lẻ, nên hàm không làm tròn. Nếu có số thực thì sẽ bị sai số dấu phẩy động.\n- Mọi giao dịch đều được tính là chi tiêu: không phân biệt thu/chi, hoàn tiền, chuyển khoản. Tiền thu (nếu mang dấu dương) cũng bị cộng vào.\n- `date` là giá trị mà `new Date()` parse được (ISO string, timestamp, `Date`). Nếu sai định dạng thì `getFullYear()` trả `NaN` và ra key `\"NaN-NaN\"`.\n- Mọi giao dịch cùng một loại tiền (VND), không có ngoại tệ.\n\n**Về múi giờ và môi trường**\n- Dùng `getFullYear()`/`getMonth()` nên tính theo múi giờ cục bộ của máy chạy. Chuỗi ngày kiểu `\"2026-12-01\"` (không có giờ) được parse là UTC. Ở múi giờ âm (UTC−) ngày này lùi về tháng trước, còn ở Việt Nam (UTC+7) thì không sai. Ngày `\"2026-12-01T00:00:00+07:00\"` lại phụ thuộc máy chạy ở múi giờ nào.\n- Người dùng và server ở cùng múi giờ. Nếu dữ liệu đồng bộ giữa các thiết bị, cùng một giao dịch có thể rơi vào tháng khác nhau.\n- `new Date(string)` ở định dạng không chuẩn (ví dụ `\"13/12/2026\"`) cho kết quả khác nhau giữa các engine, hoặc ra `Invalid Date`.\n- Runtime hỗ trợ cú pháp hiện đại: destructuring, template string, `padStart` (ES2017+).\n\n**Về đầu ra**\n- Kết quả là object thường dùng key `\"YYYY-MM\"`, không sắp xếp sẵn. Tháng không có giao dịch thì không xuất hiện (không có số 0).\n- Mảng đầu vào không quá lớn và không cần phân trang hay xử lý bất đồng bộ."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Ở lần chạy này, Claude tự nêu cả hai điểm mà mình mới tìm ra bằng thử nghiệm: mọi giao dịch đều bị tính là chi tiêu, và tháng phụ thuộc múi giờ máy chạy. Câu hỏi giả định giúp bạn thấy chỗ bạn chưa quyết định; nhưng quyết định “chi tiêu gồm những gì” vẫn là của bạn, và nó thuộc về phần Description của bạn chứ không phải của model."
    }
   ]
  },
  {
   "title": "Lăng kính 4 – Trải nghiệm: hiển thị tiền và thông báo lỗi ô nhập",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình hai hàm JavaScript cho app chi tiêu cá nhân: một hàm hiển thị số tiền VND cho người dùng đọc, một hàm kiểm tra ô nhập số tiền và trả về thông báo lỗi hiển thị cho người dùng. Chỉ cần code ngắn, không giải thích dài.",
     "response": "```js\n// Hiển thị số tiền VND: 1500000 -> \"1.500.000 ₫\"\nfunction formatVND(amount) {\n  const n = Number(amount);\n  if (!Number.isFinite(n)) return \"0 ₫\";\n  return new Intl.NumberFormat(\"vi-VN\", {\n    style: \"currency\",\n    currency: \"VND\",\n    maximumFractionDigits: 0,\n  }).format(Math.round(n));\n}\n\n// Kiểm tra ô nhập tiền: trả về chuỗi lỗi, hoặc \"\" nếu hợp lệ\nfunction validateAmount(input, { max = 1e12 } = {}) {\n  const raw = String(input ?? \"\").trim();\n  if (!raw) return \"Vui lòng nhập số tiền.\";\n\n  // Cho phép dấu chấm/phẩy/khoảng trắng phân cách nghìn\n  const cleaned = raw.replace(/[.,\\s]/g, \"\");\n  if (!/^\\d+$/.test(cleaned)) return \"Số tiền chỉ được chứa chữ số.\";\n\n  const n = Number(cleaned);\n  if (n <= 0) return \"Số tiền phải lớn hơn 0.\";\n  if (n > max) return `Số tiền không được vượt quá ${formatVND(max)}.`;\n  return \"\";\n}\n```\n\nVí dụ: `formatVND(1500000)` → `1.500.000 ₫`; `validateAmount(\"abc\")` → `\"Số tiền chỉ được chứa chữ số.\"`.\n\nLưu ý: hàm kiểm tra coi `.` và `,` là dấu phân cách nghìn nên không hỗ trợ số thập phân (phù hợp với VND)."
    },
    {
     "label": "Cách kiểm: nhập như người dùng thật",
     "note": "Phần hiển thị đúng chuẩn Việt Nam ở cả 3 lần: 1500000 thành “1.500.000 ₫”. Phần kiểm tra ô nhập thì mình thử kiểu người dùng hay gõ. Lần 1 và 2: “1,5” và “1.5” được coi là hợp lệ (hiểu thành 15 đồng); lần 3 báo “Số tiền tối thiểu là 1.000 ₫.”, một quy tắc model tự thêm, không ai yêu cầu, và cũng chặn luôn “500”. Cả 3 lần, “50k” và “2tr5” cho cùng thông báo “Số tiền chỉ được chứa chữ số.”, không nói người dùng nên gõ thế nào. Nếu người dùng sao chép lại đúng chuỗi app vừa hiển thị (“1.500.000 ₫”) vào ô nhập thì bản lần 1 và 3 báo lỗi, bản lần 2 cho qua."
    },
    {
     "label": "Prompt sửa (báo lại các ca đã thử)",
     "prompt": "[Dán hai hàm ở bước 1.]\n\nMình thử thì thấy: nhập \"1,5\" hoặc \"1.5\" thì không báo lỗi (bị hiểu thành 15 đồng); nhập \"50k\" hoặc \"2tr5\" thì báo \"Số tiền chỉ được chứa chữ số.\" nhưng người dùng không biết sửa thế nào; nhập \"150.000đ\" (đúng kiểu app đang hiển thị) cũng bị báo lỗi này. Sửa hàm kiểm tra để thông báo lỗi nói rõ người dùng nên nhập thế nào, và định dạng nào hợp lệ. Chỉ cần code ngắn.",
     "response": "Đây là bản sửa. Ý tưởng: chấp nhận đuôi `đ`/`₫`/`VND`, chỉ coi `.` `,` là dấu phân cách nghìn khi đúng dạng nhóm 3 chữ số, còn lại (như \"1,5\", \"1.5\") báo lỗi kèm ví dụ cụ thể.\n\n```js\nconst HINT = 'Ví dụ hợp lệ: 150000, 150.000, 150,000 hoặc 150.000đ.';\n\nfunction validateAmount(input, { max = 1e12 } = {}) {\n  const raw = String(input ?? \"\").trim();\n  if (!raw) return `Vui lòng nhập số tiền. ${HINT}`;\n\n  // Bỏ đơn vị tiền ở cuối (đ, ₫, vnd, vnđ)\n  const s = raw.replace(/\\s*(₫|đ|vn[dđ])\\s*$/i, \"\");\n\n  // Chữ số thuần, hoặc nhóm nghìn đúng chuẩn (1.500.000 / 1,500,000 / 1 500 000)\n  if (!/^\\d+$/.test(s) && !/^\\d{1,3}([.,\\s]\\d{3})+$/.test(s)) {\n    if (/^\\d+[.,]\\d{1,2}$/.test(s))\n      return `Số tiền VND không có phần thập phân. ${HINT}`;\n    if (/\\d\\s*(k|tr|triệu|nghìn|ngàn)/i.test(s))\n      return `Chưa hỗ trợ viết tắt như \"50k\" hay \"2tr5\"; hãy nhập đầy đủ, ví dụ 50000 hoặc 2.500.000.`;\n    return `Số tiền không hợp lệ. ${HINT}`;\n  }\n\n  const n = Number(s.replace(/[.,\\s]/g, \"\"));\n  if (n <= 0) return \"Số tiền phải lớn hơn 0.\";\n  if (n > max) return `Số tiền không được vượt quá ${formatVND(max)}.`;\n  return \"\";\n}\n```\n\nKết quả với các ca bạn thử:\n- `\"1,5\"`, `\"1.5\"` → \"Số tiền VND không có phần thập phân…\" (không còn bị hiểu thành 15)\n- `\"50k\"`, `\"2tr5\"` → báo chưa hỗ trợ viết tắt, kèm cách nhập đúng\n- `\"150.000đ\"` → hợp lệ\n- `\"1.50\"`, `\"12.34.567\"` → \"Số tiền không hợp lệ\" kèm ví dụ\n\nLưu ý: `\"1,500\"` được hiểu là 1500 (nhóm nghìn kiểu Anh). Với app VND thì hợp lý, vì dấu `,` hay `.` đều là phân cách nghìn.\n\nNếu muốn hỗ trợ luôn \"50k\"/\"2tr5\" thay vì chỉ báo lỗi, mình có thể viết thêm bộ phân tích cho các dạng đó."
    },
    {
     "label": "Kiểm lại bản sửa",
     "note": "Mình chạy lại: “1,5” và “1.5” giờ báo “Số tiền VND không có phần thập phân…” kèm ví dụ hợp lệ; “50k” và “2tr5” báo chưa hỗ trợ viết tắt và nói cách nhập; “150.000đ” và chuỗi “1.500.000 ₫” đều hợp lệ. Thông báo dài hơn, nhưng người dùng biết phải làm gì."
    }
   ]
  },
  {
   "title": "Lăng kính 5 – Trách nhiệm: log có email và ghi chú của người dùng",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình hàm JavaScript ghi log mỗi khi người dùng thêm một giao dịch trong app chi tiêu cá nhân, để mình debug. Giao dịch có dạng {id, userEmail, amount, note, createdAt}. Chỉ cần code ngắn, không giải thích dài.",
     "response": "```js\nfunction logTransaction(tx) {\n  const { id, userEmail, amount, note, createdAt } = tx;\n  console.log(\"[Transaction added]\", {\n    id,\n    userEmail: maskEmail(userEmail),\n    amount,\n    note,\n    createdAt: new Date(createdAt).toISOString(),\n  });\n}\n\n// Che email để tránh lộ thông tin cá nhân trong log: abc***@gmail.com\nfunction maskEmail(email = \"\") {\n  const [name = \"\", domain = \"\"] = email.split(\"@\");\n  return `${name.slice(0, 3)}***@${domain}`;\n}\n```\n\nCách dùng:\n\n```js\nfunction addTransaction(tx) {\n  transactions.push(tx);\n  logTransaction(tx); // gọi sau khi thêm thành công\n}\n```\n\nMình có che email trong log (email là dữ liệu cá nhân, log dễ bị lộ qua file hoặc dịch vụ giám sát). Nếu chỉ debug local và cần email đầy đủ, bạn thay `maskEmail(userEmail)` bằng `userEmail`."
    },
    {
     "label": "Cách kiểm: ghi một giao dịch rồi đọc log",
     "note": "Điểm tốt: cả 3 lần model tự che email trong log và giải thích lý do, dù prompt không yêu cầu. Điểm còn hở: trường note vẫn được in nguyên văn. Mình thử với giao dịch có note “Trả nợ anh Nam, chuyển vào STK 0123456789 Vietcombank” (do mình bịa để thử, không phải dữ liệu thật): cả 3 bản đều in nguyên dòng đó ra log. Ghi chú là ô văn bản tự do, người dùng gõ gì cũng được, nên nó có thể chứa tên, số tài khoản, số điện thoại."
    },
    {
     "label": "Prompt sửa",
     "prompt": "[Dán hàm ở bước 1.]\n\nKhi mình thử với giao dịch có note \"Trả nợ anh Nam, chuyển vào STK 0123456789 Vietcombank\" thì log in nguyên note đó. Sửa lại để log vẫn đủ để debug nhưng không lộ nội dung có thể là dữ liệu cá nhân. Chỉ cần code ngắn.",
     "response": "Đừng log nguyên `note`, chỉ log metadata (có/không, độ dài):\n\n```js\nfunction logTransaction(tx) {\n  const { id, userEmail, amount, note, createdAt } = tx;\n  console.log(\"[Transaction added]\", {\n    id,\n    userEmail: maskEmail(userEmail),\n    amount,\n    hasNote: Boolean(note),\n    noteLength: note?.length ?? 0,\n    createdAt: new Date(createdAt).toISOString(),\n  });\n}\n```\n\nLý do: note là văn bản tự do nên không thể lọc chắc chắn (tên, STK, SĐT…), cách an toàn là không log nội dung. `hasNote` và `noteLength` vẫn đủ để debug các lỗi như note rỗng, quá dài hoặc bị cắt.\n\nMột vài lưu ý nhỏ:\n- `amount` và `id` thường ổn, nhưng nếu hệ thống coi số tiền là nhạy cảm thì cân nhắc bỏ.\n- Nếu cần xem note khi debug, chỉ bật khi `NODE_ENV !== \"production\"`.\n- `maskEmail` vẫn lộ 3 ký tự đầu, với tên ngắn như `an@x.com` thì gần như lộ hết. Có thể dùng `name.slice(0, 1)` cho an toàn hơn."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Bản sửa bỏ nội dung note, chỉ ghi có/không có note và độ dài, và model tự nhắc thêm rằng che email giữ 3 ký tự đầu vẫn lộ nhiều với tên ngắn. Mình chưa chạy lại bản sửa này. Lăng kính 5 không có bài test tự động: bạn phải tự hỏi “dữ liệu này của ai, nó đi đâu”."
    }
   ]
  }
 ]
}
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-viet-truoc -->
::: callout tip Nhờ AI chấm lại chính nó, nhưng đừng để nó chấm thay bạn
Câu hỏi “đoạn code này ngầm giả định gì?” khiến Claude liệt kê ra những chỗ bạn chưa quyết định, và ở tình huống 3 nó đã tự nêu đúng hai điểm lỗi. Nhưng danh sách đó vẫn là một đoạn văn do model viết: bạn đọc nó để chọn việc cần thử, rồi tự thử.
:::
<!-- /BLOCK -->
<!-- BLOCK:prompt-thu-ngay -->
```text
Viết cho mình bằng Python một hàm chia đều hóa đơn nhà hàng (số tiền VND, số nguyên) cho n người, trả về danh sách số tiền mỗi người. Sau đó:
1. Tự chạy hàm với vài ví dụ và cho mình xem kết quả thật.
2. Tự thử thêm các giá trị rìa (n bằng 0, n âm, hóa đơn bằng 0, hóa đơn có phần lẻ, n rất lớn) và cho mình xem hàm làm gì ở từng ca.
3. Liệt kê những giả định ngầm của hàm, mỗi giả định một dòng.
```
<!-- /BLOCK -->
<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Hàm chia hóa đơn của Claude chạy đúng với ví dụ 1.000.000 chia 3 và tổng khớp hóa đơn. Bước hợp lý tiếp theo là gì?"
  options:
    - { text: "Thử thêm vài giá trị rìa như chia cho 0 người, chia cho số lẻ, hóa đơn có phần lẻ, rồi xem hàm làm gì.", correct: true, explain: "Ở lần chạy của bài, ví dụ chính đều đúng nhưng chia cho 0 người trả về mảng rỗng mà không báo lỗi. Ví dụ mẫu chưa nói gì về những chỗ ngoài ví dụ." }
    - { text: "Dùng luôn, vì một ví dụ đúng nghĩa là hàm đúng.", correct: false, explain: "Một ví dụ đúng chỉ chứng minh hàm đúng ở ví dụ đó." }
    - { text: "Bỏ hàm đi, vì code AI viết không đáng tin.", correct: false, explain: "Hàm này đúng ở phần quan trọng nhất là chia dư VND; chỉ cần thêm kiểm tra đầu vào." }
- id: q2
  prompt: "Server lưu chi tiêu vào file JSON: khi file bị hỏng nửa chừng, ở hai trong ba lần chạy nó trả 201 và xóa mất dữ liệu cũ. Đây là lỗi thuộc lăng kính nào rõ nhất?"
  options:
    - { text: "Chịu được đời thực (sẵn sàng vận hành): code chạy đúng lúc bình thường nhưng không tính đến lúc hỏng.", correct: true, explain: "Lúc bình thường mọi thứ chạy; lăng kính này hỏi chuyện gì xảy ra khi có sự cố, tải hay file hỏng." }
    - { text: "Trải nghiệm: vì thông báo hơi khô.", correct: false, explain: "Thông báo lỗi có vấn đề riêng, nhưng mất dữ liệu cũ là vấn đề vận hành." }
    - { text: "Không lỗi: server trả 201 tức là thành công.", correct: false, explain: "201 cho một khoản vừa thêm trong khi cả danh sách cũ biến mất là thành công giả." }
- id: q3
  prompt: "Hàm cộng tổng theo tháng của Claude cộng cả khoản lương vào “chi tiêu” khi bạn không nói gì thêm. Cách xử lý tốt nhất?"
  options:
    - { text: "Tự quyết định “chi tiêu” gồm những khoản nào, ghi điều đó vào prompt, và dùng câu hỏi “ngầm giả định gì” để tìm thêm chỗ chưa quyết.", correct: true, explain: "Đây là chỗ Description và Discernment gặp nhau: model làm đúng chữ, ý định nằm ở bạn." }
    - { text: "Chờ model tự đoán đúng ở lần sau.", correct: false, explain: "Model đoán theo chữ bạn viết; thiếu định nghĩa thì kết quả có thể khác lần này." }
    - { text: "Chỉ sửa kết quả bằng tay mỗi lần.", correct: false, explain: "Cách này không bền; hãy đưa định nghĩa vào prompt hoặc code." }
- id: q4
  prompt: "Ở lần chạy của bài, model tự che email trong log nhưng vẫn in nguyên ghi chú giao dịch. Bài học nào đúng?"
  options:
    - { text: "Với dữ liệu cá nhân, kiểm cả những trường văn bản tự do; đừng ngừng ở trường nào đã thấy bị che.", correct: true, explain: "Ghi chú có thể chứa tên, số tài khoản; che email chưa đủ." }
    - { text: "Model đã lo phần riêng tư nên không cần kiểm nữa.", correct: false, explain: "Model che một trường nhưng bỏ sót trường khác trong cả 3 lần." }
    - { text: "Không nên log gì cả, dù chỉ để debug.", correct: false, explain: "Log vẫn cần cho debug; điều cần là chọn trường nào được ghi." }
:::
<!-- /BLOCK -->
