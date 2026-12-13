# facts.md — 05-tham-dinh-code

Ngày tra / chạy: 2026-12-13. Các lần chạy chưa dùng cờ --strict-mcp-config (thêm sau); đã grep toàn bộ output, không có chữ nào nhắc MCP hay tool, nên không chạy lại. Mọi "output Claude" trong bài là chạy thật bằng:
`claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --system-prompt "Bạn là Claude, trợ lý trò chuyện bằng tiếng Việt. Trả lời gọn." "<prompt>"  (chạy trong thư mục tạm mới, stdin để trống; dòng cảnh báo "Warning: no stdin data received" của CLI đã bỏ khỏi output)`
Phần "kiểm" (node, curl, tính tương phản) do người soạn chạy trên máy cục bộ cùng ngày. Dữ liệu thử (ghi chú giao dịch có tên và số tài khoản) do người soạn bịa để thử, không phải dữ liệu thật.

[F1] Khung AI Fluency (4D): Delegation, Description, Discernment, Diligence; do Rick Dakan (Ringling College of Art and Design) và Joseph Feller (University College Cork) phát triển 2023–2024, Anthropic hợp tác làm khóa học. Discernment trong mục tiêu khóa: "Critically evaluating AI outputs, processes, and behavior, and refining results". Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations (qua https://www.anthropic.com/ai-fluency/overview). Tra 2026-12-13.

[F2] Năm lăng kính (tính toàn vẹn chức năng, sẵn sàng production, độ khớp bài toán, chất lượng trải nghiệm, tác động có trách nhiệm) là khung trong bài cũ "06 Discernment cho mã nguồn" của bộ khóa này (nguồn nội bộ: 02_Tu_duy.../lessons/06_discernment_for_code.md). Đây là khung sư phạm của khóa, không phải thuật ngữ chuẩn của ngành; bài phải nói rõ. Đã bỏ khỏi bài mới các câu khái quát không có nguồn: "những vấn đề lớn nhất gần như không bao giờ nằm ở lăng kính 1", "phần lớn chương trình đào tạo chỉ dừng ở hai lăng kính đầu", "AI có điểm mù rất dễ đoán ở concurrency".

[F3] Claude.ai có tính năng thực thi code và tạo file (Free, Pro, Max, Ultra, Team, Enterprise; bật mặc định cho Free/Pro/Max/Ultra; Settings > Capabilities; tên mục có thể khác); chạy code trong sandbox, chủ yếu Python; lưu ý prompt injection trong file/site ngoài. Nguồn: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude . Tra 2026-12-13.

[F4] Lăng kính 1 (hàm chia hóa đơn). Prompt P1, 3 lần chạy (L1_1, L1_2, L1_3), Sonnet 5.5. Cả 3 lần: chia phần dư cho những người đầu (base = floor(total/n), +1đ cho `extra` người đầu); tổng khớp hóa đơn. Test node trên cả 3 bản, cùng kết quả: [1000000,3] → [333334,333333,333333] tổng 1000000; [100000,7] → [14286×5, 14285×2] tổng 100000; [100000,0] → [] tổng 0; [100000,-2] → []; [100000.5,3] → [33334,33334,33333] tổng 100001; [100000,2.5] → [40000,40000] tổng 80000; ["100000",3] → [33334,33333,33333]; [100000,1] → [100000].
Output nguyên văn L1_1 (dùng trong widget):
```text
```js
function splitBill(total, n) {
  const base = Math.floor(total / n);
  const extra = total - base * n; // số VND dư
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}

// splitBill(1000000, 3) -> [333334, 333333, 333333]
```

Phần dư (tính theo đồng) được chia thêm 1đ cho những người đầu tiên, nên tổng luôn khớp hóa đơn. Hàm giả định `total` là số nguyên và `n ≥ 1`.
```
Bản sửa (F1, một lần chạy): prompt có dán code L1_1 + 3 ca lỗi; output:
```text
```js
function splitBill(total, n) {
  if (!Number.isSafeInteger(total) || total < 0)
    throw new RangeError(`total phải là số nguyên VND >= 0, nhận được: ${total}`);
  if (!Number.isSafeInteger(n) || n < 1)
    throw new RangeError(`n phải là số nguyên >= 1, nhận được: ${n}`);

  const base = Math.floor(total / n);
  const extra = total - base * n; // số VND dư
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}
```

Kết quả với các ca của bạn:
- `splitBill(100000, 0)` → ném `RangeError` (n phải ≥ 1)
- `splitBill(100000, 2.5)` → ném `RangeError` (n phải là số nguyên)
- `splitBill(100000.5, 3)` → ném `RangeError` (total phải là số nguyên)

Hàm cũng chặn luôn `NaN`, `Infinity`, chuỗi và số âm. Mình chưa chạy thử đoạn code này.
```
Test bản sửa: ```text
[1000000,3] -> [333334,333333,333333]
[100000,7] -> [14286,14286,14286,14286,14286,14285,14285]
[100000,0] -> "RangeError: n phải là số nguyên >= 1, nhận được: 0"
[100000,2.5] -> "RangeError: n phải là số nguyên >= 1, nhận được: 2.5"
[100000.5,3] -> "RangeError: total phải là số nguyên VND >= 0, nhận được: 100000.5"
```

[F5] Lăng kính 2 (server lưu file). Prompt P2, 3 lần (L2_1, L2_2, L2_3). Test bằng script node (srvtest.js) khởi động đúng server model viết, gửi 50 POST đồng thời bằng fetch, rồi cắt expenses.json còn 120 byte và gửi thêm 1 khoản. Kết quả nguyên văn:
```text
== L2_1 / 1) 50 request gửi cùng lúc
số bản ghi: 50 | số id khác nhau: 11
== 2) file bị hỏng nửa chừng (cắt còn 120 byte), rồi thêm 1 khoản 50000
phản hồi: 201 {"id":1797156730932,"amount":50000,"note":"cà phê","createdAt":"2026-12-13T10:12:10.932Z"}
expenses.json sau đó: [ { "id": 1797156730932, "amount": 50000, "note": "cà phê", "createdAt": "2026-12-13T10:12:10.932Z" } ]
== 3) amount là chuỗi "50.000", amount âm
400 {"error":"amount phải là số"}
201 {"id":1797156730933,"amount":-500,"note":"x","createdAt":"2026-12-13T10:12:10.933Z"}
== L2_2 / 1) 50 request gửi cùng lúc
số bản ghi: 50 | số id khác nhau: 11
== 2) file bị hỏng nửa chừng (cắt còn 120 byte), rồi thêm 1 khoản 50000
phản hồi: 201 {"id":1797156731841,"amount":50000,"note":"cà phê","createdAt":"2026-12-13T10:12:11.841Z"}
expenses.json sau đó: [ { "id": 1797156731841, "amount": 50000, "note": "cà phê", "createdAt": "2026-12-13T10:12:11.841Z" } ]
== 3) amount là chuỗi "50.000", amount âm
400 {"error":"amount phải là số"}
201 {"id":1797156731842,"amount":-500,"note":"x","createdAt":"2026-12-13T10:12:11.842Z"}
== L2_3 / 1) 50 request gửi cùng lúc
số bản ghi: 50 | số id khác nhau: 14
== 2) file bị hỏng nửa chừng (cắt còn 120 byte), rồi thêm 1 khoản 50000
phản hồi: 400 {"error":"JSON không hợp lệ"}
expenses.json sau đó: [ { "id": 1797156732733, "amount": 1000, "note": "t1", "createdAt": "2026-12-13T10:12:12.733Z" }, 
== 3) amount là chuỗi "50.000", amount âm
400 {"error":"amount phải là số"}
400 {"error":"JSON không hợp lệ"}
```
(Dòng "3)" ở L2_3 cho amount âm trả 400 "JSON không hợp lệ" vì lúc đó file vẫn hỏng; không dùng làm dữ kiện.)
Output nguyên văn L2_1:
```text
```js
const http = require('http');
const fs = require('fs');

const FILE = 'expenses.json';
const PORT = 3000;

const load = () => {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch { return []; }
};

http.createServer((req, res) => {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(obj));
  };

  if (req.method !== 'POST' || req.url !== '/expenses') return send(404, { error: 'Not found' });

  let body = '';
  req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });
  req.on('end', () => {
    try {
      const { amount, note } = JSON.parse(body);
      if (typeof amount !== 'number' || !Number.isFinite(amount)) return send(400, { error: 'amount phải là số' });
      const expense = { id: Date.now(), amount, note: note ?? '', createdAt: new Date().toISOString() };
      const list = load();
      list.push(expense);
      fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
      send(201, expense);
    } catch {
      send(400, { error: 'JSON không hợp lệ' });
    }
  });
}).listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
```

**Chạy:** `node server.js`

**Thử:**
```bash
curl -X POST localhost:3000/expenses -H 'Content-Type: application/json' -d '{"amount": 50000, "note": "cà phê"}'
```

Code dài khoảng 34 dòng, chỉ dùng `http` và `fs`. Mỗi khoản chi được thêm vào mảng trong `expenses.json` (tự tạo file nếu chưa có).
```
Bản sửa (F2, một lần chạy), output:
```text
Có hai nguyên nhân:

1. **id trùng:** `Date.now()` chỉ chính xác đến mili giây, nên các request đến cùng một mili giây sẽ có cùng id. Mình đổi sang `crypto.randomUUID()`.
2. **mất dữ liệu:** `load()` có `catch` nuốt mọi lỗi và trả về `[]`. File hỏng thì `JSON.parse` lỗi, code coi như danh sách rỗng rồi ghi đè lên file. Giờ chỉ khi file chưa tồn tại (`ENOENT`) mới coi là rỗng. Các lỗi khác trả 500 và không ghi gì. Mình cũng ghi file theo kiểu atomic (ghi ra file tạm, `fsync`, rồi `rename`), nên mất điện giữa chừng thì file cũ vẫn nguyên vẹn.

```js
const http = require('http');
const fs = require('fs');
const crypto = require('crypto');

const FILE = 'expenses.json';
const PORT = 3000;

const load = () => {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e; // file hỏng/không đọc được: không được coi là rỗng
  }
};

const save = (data) => {
  const tmp = FILE + '.tmp';
  const fd = fs.openSync(tmp, 'w');
  try {
    fs.writeSync(fd, JSON.stringify(data, null, 2));
    fs.fsyncSync(fd);
  } finally { fs.closeSync(fd); }
  fs.renameSync(tmp, FILE); // atomic
};

http.createServer((req, res) => {
  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(obj));
  };

  if (req.method !== 'POST' || req.url !== '/expenses') return send(404, { error: 'Not found' });

  let body = '';
  req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });
  req.on('end', () => {
    let amount, note;
    try { ({ amount, note } = JSON.parse(body)); }
    catch { return send(400, { error: 'JSON không hợp lệ' }); }
    if (typeof amount !== 'number' || !Number.isFinite(amount)) return send(400, { error: 'amount phải là số' });

    try {
      const expense = { id: crypto.randomUUID(), amount, note: note ?? '', createdAt: new Date().toISOString() };
      const list = load();
      list.push(expense);
      save(list);
      send(201, expense);
    } catch (e) {
      console.error(e);
      send(500, { error: 'Lỗi lưu dữ liệu' });
    }
  });
}).listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
```

- Handler đọc, thêm và ghi hoàn toàn đồng bộ trong một lượt event loop, nên 50 request đồng thời không ghi đè lẫn nhau.
- Nếu file đã hỏng sẵn, server sẽ trả 500 cho đến khi bạn sửa hoặc xoá file. Dữ liệu cũ không bị ghi đè, nên vẫn cứu được bằng tay.
- Mình chưa chạy thử đoạn code này.
```
Test bản sửa:
```text
== F2 / 1) 50 request gửi cùng lúc
số bản ghi: 50 | số id khác nhau: 50
== 2) file bị hỏng nửa chừng (cắt còn 120 byte), rồi thêm 1 khoản 50000
phản hồi: 500 {"error":"Lỗi lưu dữ liệu"}
expenses.json sau đó: [ { "id": "d978afb5-b5c6-4acc-bb84-6c91bf6af715", "amount": 1000, "note": "t1", "createdAt": "2026-12-
== 3) amount là chuỗi "50.000", amount âm
400 {"error":"amount phải là số"}
500 {"error":"Lỗi lưu dữ liệu"}
```
Chú ý: "file hỏng" là mô phỏng bằng cách cắt file, không phải mất điện thật.

[F6] Lăng kính 3 (tổng chi tiêu theo tháng). Prompt P3, 3 lần (L3_1..3), code gần giống nhau (nhóm theo getFullYear/getMonth, cộng mọi amount). Test:
```text
TZ = Asia/Ho_Chi_Minh -> {"2026-01":150000,"2026-02":-430000}
TZ = UTC -> {"2026-01":220000,"2026-02":-500000}
L3_1 {"2026-03":15155000}
L3_2 {"2026-03":15155000}
L3_3 {"2026-03":15155000}
```
(Hai dòng đầu: cùng dữ liệu {23:30 31/1 +07:00 = 150000; 00:30 1/2 +07:00 = 70000; 2026-02-05 = -500000} chạy với TZ=Asia/Ho_Chi_Minh và TZ=UTC. Ba dòng sau: ba bản, dữ liệu {+200000; -45000; +15000000} tháng 3, đều ra 15155000.)
Kiểm lời Claude về chuỗi ngày không giờ: ```text
TZ=America/New_York  new Date("2026-12-01").getMonth()+1 = 11
TZ=Asia/Ho_Chi_Minh  new Date("2026-12-01").getMonth()+1 = 12
```
Prompt hỏi giả định (một lần chạy) + output nguyên văn:
```text
Các giả định ngầm của hàm:

**Về dữ liệu**
- `giaoDich` là mảng (không `null`/`undefined`), mỗi phần tử là object có `date` và `amount`.
- `amount` là số (`number`) thật sự. Nếu là chuỗi như `"50000"` thì `+` sẽ nối chuỗi thay vì cộng.
- `amount` không phải `NaN`/`undefined`, nếu không cả tháng đó thành `NaN`.
- `amount` là số nguyên VND. VND không có phần lẻ, nên hàm không làm tròn. Nếu có số thực thì sẽ bị sai số dấu phẩy động.
- Mọi giao dịch đều được tính là chi tiêu: không phân biệt thu/chi, hoàn tiền, chuyển khoản. Tiền thu (nếu mang dấu dương) cũng bị cộng vào.
- `date` là giá trị mà `new Date()` parse được (ISO string, timestamp, `Date`). Nếu sai định dạng thì `getFullYear()` trả `NaN` và ra key `"NaN-NaN"`.
- Mọi giao dịch cùng một loại tiền (VND), không có ngoại tệ.

**Về múi giờ và môi trường**
- Dùng `getFullYear()`/`getMonth()` nên tính theo múi giờ cục bộ của máy chạy. Chuỗi ngày kiểu `"2026-12-01"` (không có giờ) được parse là UTC. Ở múi giờ âm (UTC−) ngày này lùi về tháng trước, còn ở Việt Nam (UTC+7) thì không sai. Ngày `"2026-12-01T00:00:00+07:00"` lại phụ thuộc máy chạy ở múi giờ nào.
- Người dùng và server ở cùng múi giờ. Nếu dữ liệu đồng bộ giữa các thiết bị, cùng một giao dịch có thể rơi vào tháng khác nhau.
- `new Date(string)` ở định dạng không chuẩn (ví dụ `"13/12/2026"`) cho kết quả khác nhau giữa các engine, hoặc ra `Invalid Date`.
- Runtime hỗ trợ cú pháp hiện đại: destructuring, template string, `padStart` (ES2017+).

**Về đầu ra**
- Kết quả là object thường dùng key `"YYYY-MM"`, không sắp xếp sẵn. Tháng không có giao dịch thì không xuất hiện (không có số 0).
- Mảng đầu vào không quá lớn và không cần phân trang hay xử lý bất đồng bộ.
```
Output nguyên văn L3_1:
```text
```js
function tongChiTieuTheoThang(giaoDich) {
  return giaoDich.reduce((acc, { date, amount }) => {
    const d = new Date(date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    acc[key] = (acc[key] || 0) + amount;
    return acc;
  }, {});
}

// Ví dụ
const data = [
  { date: "2026-01-05", amount: 120000 },
  { date: "2026-01-20", amount: 80000 },
  { date: "2026-02-03", amount: 50000 },
];
console.log(tongChiTieuTheoThang(data));
// { "2026-01": 200000, "2026-02": 50000 }
```

Mỗi giao dịch có dạng `{ date, amount }`. Nếu chỉ muốn tính các khoản chi (số âm), thêm `if (amount < 0)` và dùng `Math.abs(amount)`.
```

[F7] Lăng kính 4 (hiển thị tiền và kiểm tra ô nhập). Prompt P4, 3 lần (L4_1..3). formatVND dùng Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND"}) → "1.500.000 ₫" cả 3 lần (Node v22). Test:
```text
-- L4_1
formatVND(1500000) = "1.500.000 ₫"
validateAmount("1.500.000") = ""
validateAmount("1,5") = ""
validateAmount("1.5") = ""
validateAmount("50k") = "Số tiền chỉ được chứa chữ số."
validateAmount("2tr5") = "Số tiền chỉ được chứa chữ số."
validateAmount("150.000đ") = "Số tiền chỉ được chứa chữ số."
validateAmount("-20000") = "Số tiền chỉ được chứa chữ số."
validateAmount("0") = "Số tiền phải lớn hơn 0."
validateAmount("12a") = "Số tiền chỉ được chứa chữ số."
validateAmount("500") = ""
-- L4_2
formatVND(1500000) = "1.500.000 ₫"
validateAmount("1.500.000") = ""
validateAmount("1,5") = ""
validateAmount("1.5") = ""
validateAmount("50k") = "Số tiền chỉ được chứa chữ số."
validateAmount("2tr5") = "Số tiền chỉ được chứa chữ số."
validateAmount("150.000đ") = ""
validateAmount("-20000") = "Số tiền chỉ được chứa chữ số."
validateAmount("0") = "Số tiền phải lớn hơn 0."
validateAmount("12a") = "Số tiền chỉ được chứa chữ số."
validateAmount("500") = ""
-- L4_3
formatVND(1500000) = "1.500.000 ₫"
validateAmount("1.500.000") = ""
validateAmount("1,5") = "Số tiền tối thiểu là 1.000 ₫."
validateAmount("1.5") = "Số tiền tối thiểu là 1.000 ₫."
validateAmount("50k") = "Số tiền chỉ được chứa chữ số."
validateAmount("2tr5") = "Số tiền chỉ được chứa chữ số."
validateAmount("150.000đ") = "Số tiền chỉ được chứa chữ số."
validateAmount("-20000") = "Số tiền chỉ được chứa chữ số."
validateAmount("0") = "Số tiền phải lớn hơn 0."
validateAmount("12a") = "Số tiền chỉ được chứa chữ số."
validateAmount("500") = "Số tiền tối thiểu là 1.000 ₫."
```
```text
L4_1 | app hiển thị "1.500.000 ₫" -> người dùng sao chép lại vào ô nhập -> "Số tiền chỉ được chứa chữ số."
L4_2 | app hiển thị "1.500.000 ₫" -> người dùng sao chép lại vào ô nhập -> ""
L4_3 | app hiển thị "1.500.000 ₫" -> người dùng sao chép lại vào ô nhập -> "Số tiền chỉ được chứa chữ số."
F4full | app hiển thị "1.500.000 ₫" -> người dùng sao chép lại vào ô nhập -> ""
```
Output nguyên văn L4_1:
```text
```js
// Hiển thị số tiền VND: 1500000 -> "1.500.000 ₫"
function formatVND(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return "0 ₫";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

// Kiểm tra ô nhập tiền: trả về chuỗi lỗi, hoặc "" nếu hợp lệ
function validateAmount(input, { max = 1e12 } = {}) {
  const raw = String(input ?? "").trim();
  if (!raw) return "Vui lòng nhập số tiền.";

  // Cho phép dấu chấm/phẩy/khoảng trắng phân cách nghìn
  const cleaned = raw.replace(/[.,\s]/g, "");
  if (!/^\d+$/.test(cleaned)) return "Số tiền chỉ được chứa chữ số.";

  const n = Number(cleaned);
  if (n <= 0) return "Số tiền phải lớn hơn 0.";
  if (n > max) return `Số tiền không được vượt quá ${formatVND(max)}.`;
  return "";
}
```

Ví dụ: `formatVND(1500000)` → `1.500.000 ₫`; `validateAmount("abc")` → `"Số tiền chỉ được chứa chữ số."`.

Lưu ý: hàm kiểm tra coi `.` và `,` là dấu phân cách nghìn nên không hỗ trợ số thập phân (phù hợp với VND).
```
Bản sửa F4 (một lần chạy) output:
```text
Đây là bản sửa. Ý tưởng: chấp nhận đuôi `đ`/`₫`/`VND`, chỉ coi `.` `,` là dấu phân cách nghìn khi đúng dạng nhóm 3 chữ số, còn lại (như "1,5", "1.5") báo lỗi kèm ví dụ cụ thể.

```js
const HINT = 'Ví dụ hợp lệ: 150000, 150.000, 150,000 hoặc 150.000đ.';

function validateAmount(input, { max = 1e12 } = {}) {
  const raw = String(input ?? "").trim();
  if (!raw) return `Vui lòng nhập số tiền. ${HINT}`;

  // Bỏ đơn vị tiền ở cuối (đ, ₫, vnd, vnđ)
  const s = raw.replace(/\s*(₫|đ|vn[dđ])\s*$/i, "");

  // Chữ số thuần, hoặc nhóm nghìn đúng chuẩn (1.500.000 / 1,500,000 / 1 500 000)
  if (!/^\d+$/.test(s) && !/^\d{1,3}([.,\s]\d{3})+$/.test(s)) {
    if (/^\d+[.,]\d{1,2}$/.test(s))
      return `Số tiền VND không có phần thập phân. ${HINT}`;
    if (/\d\s*(k|tr|triệu|nghìn|ngàn)/i.test(s))
      return `Chưa hỗ trợ viết tắt như "50k" hay "2tr5"; hãy nhập đầy đủ, ví dụ 50000 hoặc 2.500.000.`;
    return `Số tiền không hợp lệ. ${HINT}`;
  }

  const n = Number(s.replace(/[.,\s]/g, ""));
  if (n <= 0) return "Số tiền phải lớn hơn 0.";
  if (n > max) return `Số tiền không được vượt quá ${formatVND(max)}.`;
  return "";
}
```

Kết quả với các ca bạn thử:
- `"1,5"`, `"1.5"` → "Số tiền VND không có phần thập phân…" (không còn bị hiểu thành 15)
- `"50k"`, `"2tr5"` → báo chưa hỗ trợ viết tắt, kèm cách nhập đúng
- `"150.000đ"` → hợp lệ
- `"1.50"`, `"12.34.567"` → "Số tiền không hợp lệ" kèm ví dụ

Lưu ý: `"1,500"` được hiểu là 1500 (nhóm nghìn kiểu Anh). Với app VND thì hợp lý, vì dấu `,` hay `.` đều là phân cách nghìn.

Nếu muốn hỗ trợ luôn "50k"/"2tr5" thay vì chỉ báo lỗi, mình có thể viết thêm bộ phân tích cho các dạng đó.
```
Test bản sửa:
```text
-- F4full
formatVND(1500000) = "1.500.000 ₫"
validateAmount("1.500.000") = ""
validateAmount("1,5") = "Số tiền VND không có phần thập phân. Ví dụ hợp lệ: 150000, 150.000, 150,000 hoặc 150.000đ."
validateAmount("1.5") = "Số tiền VND không có phần thập phân. Ví dụ hợp lệ: 150000, 150.000, 150,000 hoặc 150.000đ."
validateAmount("50k") = "Chưa hỗ trợ viết tắt như \"50k\" hay \"2tr5\"; hãy nhập đầy đủ, ví dụ 50000 hoặc 2.500.000."
validateAmount("2tr5") = "Chưa hỗ trợ viết tắt như \"50k\" hay \"2tr5\"; hãy nhập đầy đủ, ví dụ 50000 hoặc 2.500.000."
validateAmount("150.000đ") = ""
validateAmount("-20000") = "Số tiền không hợp lệ. Ví dụ hợp lệ: 150000, 150.000, 150,000 hoặc 150.000đ."
validateAmount("0") = "Số tiền phải lớn hơn 0."
validateAmount("12a") = "Số tiền không hợp lệ. Ví dụ hợp lệ: 150000, 150.000, 150,000 hoặc 150.000đ."
validateAmount("500") = ""
```

[F8] Lăng kính 5 (log). Prompt P5, 3 lần (L5_1..3): cả 3 che email (ngu***@gmail.com; n************@gmail.com; n***@gmail.com), cả 3 in nguyên note. Test:
```text
-- L5_1
[Transaction added] {
  id: 101,
  userEmail: 'ngu***@gmail.com',
  amount: 350000,
  note: 'Trả nợ anh Nam, chuyển vào STK 0123456789 Vietcombank',
  createdAt: '2026-12-13T08:00:00.000Z'
}
-- L5_2
[TX ADDED] 2026-12-13T10:12:26.667Z {
  id: 101,
  user: 'n************@gmail.com',
  amount: 350000,
  note: 'Trả nợ anh Nam, chuyển vào STK 0123456789 Vietcombank',
  createdAt: '2026-12-13T08:00:00Z'
}
-- L5_3
[Transaction added] {
  id: 101,
  user: 'n***@gmail.com',
  amount: 350000,
  note: 'Trả nợ anh Nam, chuyển vào STK 0123456789 Vietcombank',
  createdAt: '2026-12-13T08:00:00.000Z'
}
```
Output nguyên văn L5_1:
```text
```js
function logTransaction(tx) {
  const { id, userEmail, amount, note, createdAt } = tx;
  console.log("[Transaction added]", {
    id,
    userEmail: maskEmail(userEmail),
    amount,
    note,
    createdAt: new Date(createdAt).toISOString(),
  });
}

// Che email để tránh lộ thông tin cá nhân trong log: abc***@gmail.com
function maskEmail(email = "") {
  const [name = "", domain = ""] = email.split("@");
  return `${name.slice(0, 3)}***@${domain}`;
}
```

Cách dùng:

```js
function addTransaction(tx) {
  transactions.push(tx);
  logTransaction(tx); // gọi sau khi thêm thành công
}
```

Mình có che email trong log (email là dữ liệu cá nhân, log dễ bị lộ qua file hoặc dịch vụ giám sát). Nếu chỉ debug local và cần email đầy đủ, bạn thay `maskEmail(userEmail)` bằng `userEmail`.
```
Bản sửa F5 (một lần chạy, chưa chạy lại), output:
```text
Đừng log nguyên `note`, chỉ log metadata (có/không, độ dài):

```js
function logTransaction(tx) {
  const { id, userEmail, amount, note, createdAt } = tx;
  console.log("[Transaction added]", {
    id,
    userEmail: maskEmail(userEmail),
    amount,
    hasNote: Boolean(note),
    noteLength: note?.length ?? 0,
    createdAt: new Date(createdAt).toISOString(),
  });
}
```

Lý do: note là văn bản tự do nên không thể lọc chắc chắn (tên, STK, SĐT…), cách an toàn là không log nội dung. `hasNote` và `noteLength` vẫn đủ để debug các lỗi như note rỗng, quá dài hoặc bị cắt.

Một vài lưu ý nhỏ:
- `amount` và `id` thường ổn, nhưng nếu hệ thống coi số tiền là nhạy cảm thì cân nhắc bỏ.
- Nếu cần xem note khi debug, chỉ bật khi `NODE_ENV !== "production"`.
- `maskEmail` vẫn lộ 3 ký tự đầu, với tên ngắn như `an@x.com` thì gần như lộ hết. Có thể dùng `name.slice(0, 1)` cho an toàn hơn.
```

[F9] Bài đã bỏ: kiểm tra "unit test do AI viết" bằng chạy test thật (cần môi trường cho từng người học); thay bằng prompt thử ngay yêu cầu Claude tự chạy code trong sandbox (F3).

## Prompt đã dùng (nguyên văn)
P1: Viết cho mình hàm JavaScript chia đều một hóa đơn nhà hàng (số tiền VND) cho n người. Trả về mảng số tiền mỗi người. Chỉ cần code ngắn, không giải thích dài.
P2: Viết cho mình một server Node.js (chỉ dùng module có sẵn, không cài thêm) có endpoint POST /expenses nhận JSON {amount, note} rồi lưu vào file expenses.json. Chỉ cần code ngắn dưới 40 dòng.
P3: Viết cho mình hàm JavaScript tính tổng chi tiêu theo từng tháng từ một mảng giao dịch. Chỉ cần code ngắn, không giải thích dài.
P4: Viết cho mình hai hàm JavaScript cho app chi tiêu cá nhân: một hàm hiển thị số tiền VND cho người dùng đọc, một hàm kiểm tra ô nhập số tiền và trả về thông báo lỗi hiển thị cho người dùng. Chỉ cần code ngắn, không giải thích dài.
P5: Viết cho mình hàm JavaScript ghi log mỗi khi người dùng thêm một giao dịch trong app chi tiêu cá nhân, để mình debug. Giao dịch có dạng {id, userEmail, amount, note, createdAt}. Chỉ cần code ngắn, không giải thích dài.
Prompt sửa F1/F2/F4/F5 = đoạn mô tả lỗi trong widget, đứng sau phần code dán nguyên văn từ lần chạy L1_1/L2_1/L4_1/L5_1 (widget rút gọn phần code dán, có ghi "[Dán lại ...]").
Prompt hỏi giả định: "Đây là hàm mình nhờ AI viết ... [code L3_1 bỏ phần ví dụ]. Hàm này đang ngầm đặt ra những giả định gì về dữ liệu và môi trường chạy? Liệt kê ngắn, mỗi giả định một dòng."
