# facts.md — 06-tham-dinh-trai-nghiem

Ngày tra / chạy: 2026-12-13. Các lần chạy chưa dùng cờ --strict-mcp-config (thêm sau); đã grep toàn bộ output, không có chữ nào nhắc MCP hay tool, nên không chạy lại. Mọi "output Claude" là chạy thật bằng:
`claude -p --model claude-sonnet-5-5 --tools "" --setting-sources "" --system-prompt "Bạn là Claude, trợ lý trò chuyện bằng tiếng Việt. Trả lời gọn." "<prompt>"` (thư mục tạm mới; dòng cảnh báo stdin của CLI đã bỏ). Phần "kiểm" do người soạn làm bằng grep, script Python tính tương phản và node; chưa dựng lại trang trong trình duyệt để bấm thử và chưa dùng trình đọc màn hình thật.

[F1] Khung AI Fluency (4D) do Rick Dakan và Joseph Feller; Discernment = "Critically evaluating AI outputs, processes, and behavior, and refining results". Nguồn: https://academy.claude.com/courses/ai-fluency-framework-foundations . Tra 2026-12-13.

[F2] WCAG 2.1 SC 1.4.3 Contrast (Minimum), AA: chữ thường >= 4.5:1; chữ lớn >= 3:1 (lớn = từ 18pt ≈ 24px, hoặc từ 14pt ≈ 18.67px nếu đậm); không làm tròn số. https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html . Tra 2026-12-13.
[F3] WCAG 2.1 SC 1.3.1 Info and Relationships (Level A): nhãn của control phải gắn được bằng code (label). https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html . Tra 2026-12-13.
[F4] WCAG 2.1 SC 4.1.3 Status Messages (AA): thông báo trạng thái phải nhận ra được bằng code (role/property) để công nghệ hỗ trợ trình bày mà không chuyển focus. https://www.w3.org/WAI/WCAG21/Understanding/status-messages.html . Tra 2026-12-13.
[F5] WCAG 2.1 SC 1.4.1 Use of Color (Level A): màu không là cách duy nhất truyền thông tin. https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html . Tra 2026-12-13.
(WCAG là chuẩn quốc tế, không phải luật Việt Nam; bài không khẳng định nghĩa vụ pháp lý nào.)

[F6] Khung "bốn nguyên tắc UX" (rõ ràng, thứ bậc thông tin, tiếp cận, phản hồi) là khung sư phạm của bài cũ "07 Discernment cho trải nghiệm người dùng"; không phải chuẩn ngành. Đã bỏ khỏi bài mới: "khi AI giúp lập trình nhanh, UX là điểm tạo khác biệt", "AI không có gu thẩm mỹ", "AI thường không tự xử lý accessibility nếu không được dặn" (khái quát không nguồn; bài chỉ nêu kết quả các lần chạy).

[F7] Rõ ràng — prompt U1, 3 lần (U1_1..3). Kiểm: confirm( = 0/3; prompt( = 1/3 (U1_1: 2 lần prompt() để nhập tên và số tiền); trạng thái rỗng: U1_1 không có; U1_2 và U1_3 có dòng "Chưa có khoản chi nào", chữ #9ca3af / #9ca3af. parseInt("1.500.000",10) = 1 (node v22).
```text
== U1_1: confirm(: 0; prompt(: 2; 'Chưa có'/trống: 0; length==0: 0; <button:        2; aria-label: 0
== U1_2: confirm(: 0; prompt(: 0; 'Chưa có'/trống: 2; length==0: 1; <button:        2; aria-label: 0
== U1_3: confirm(: 0; prompt(: 0; 'Chưa có'/trống: 2; length==0: 1; <button:        2; aria-label: 0
parseInt("1.500.000",10) = 1
```
Output nguyên văn U1_1:
```text
```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Danh sách chi tiêu</title>
<style>
  body{font-family:system-ui,sans-serif;background:#f3f4f6;margin:0;padding:20px}
  .app{max-width:420px;margin:auto;background:#fff;border-radius:12px;padding:20px;box-shadow:0 2px 8px #0002}
  h1{font-size:20px;margin:0 0 4px}
  .total{color:#e11d48;font-weight:700;margin-bottom:14px}
  ul{list-style:none;padding:0;margin:0 0 14px}
  li{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee}
  li small{display:block;color:#888}
  .amt{font-weight:600;margin:0 10px 0 auto}
  button{border:0;border-radius:6px;cursor:pointer;padding:6px 10px}
  .del{background:#fee2e2;color:#b91c1c}
  .add{background:#2563eb;color:#fff;width:100%;padding:10px}
</style>
</head>
<body>
<div class="app">
  <h1>Chi tiêu của tôi</h1>
  <div class="total" id="total"></div>
  <ul id="list"></ul>
  <button class="add" onclick="addItem()">+ Thêm khoản mới</button>
</div>
<script>
  let items=[
    {name:"Ăn trưa",amount:45000,date:"13/12/2026"},
    {name:"Xăng xe",amount:80000,date:"12/12/2026"},
    {name:"Cà phê",amount:35000,date:"12/12/2026"}
  ];
  const vnd=n=>n.toLocaleString("vi-VN")+" ₫";
  function render(){
    document.getElementById("total").textContent="Tổng: "+vnd(items.reduce((s,i)=>s+i.amount,0));
    document.getElementById("list").innerHTML=items.map((it,i)=>
      `<li><div>${it.name}<small>${it.date}</small></div>
       <span class="amt">${vnd(it.amount)}</span>
       <button class="del" onclick="delItem(${i})">Xóa</button></li>`).join("");
  }
  function addItem(){
    const name=prompt("Tên khoản chi:");
    const amount=parseInt(prompt("Số tiền (VND):"),10);
    if(!name||!amount||amount<=0)return;
    items.unshift({name:name.replace(/</g,"&lt;"),amount,date:new Date().toLocaleDateString("vi-VN")});
    render();
  }
  function delItem(i){items.splice(i,1);render()}
  render();
</script>
</body>
</html>
```
```
Bản sửa FU1 (một lần chạy):
```text
Ba chỗ sửa, đều nằm trong `<script>` (và một dòng CSS nhỏ).

**1. Hỏi lại trước khi xóa**

```js
function delItem(i){
  if(!confirm(`Xóa khoản "${items[i].name}"?`))return;
  items.splice(i,1);render();
}
```

**2. Báo trạng thái rỗng** — trong `render()`, thay dòng gán `innerHTML` của danh sách:

```js
const list=document.getElementById("list");
list.innerHTML=items.length?items.map((it,i)=>
  `<li><div>${it.name}<small>${it.date}</small></div>
   <span class="amt">${vnd(it.amount)}</span>
   <button class="del" onclick="delItem(${i})">Xóa</button></li>`).join("")
  :`<li class="empty">Chưa có khoản chi nào. Bấm "+ Thêm khoản mới" để bắt đầu.</li>`;
```

Thêm vào CSS:

```css
.empty{justify-content:center;color:#888;text-align:center;border-bottom:0}
```

**3. Đọc đúng số có dấu chấm/phẩy** — trong `addItem()`, thay dòng `const amount=...`:

```js
const raw=prompt("Số tiền (VND):");
if(raw===null)return;
const amount=parseInt(raw.replace(/[.,\s₫đ]/g,""),10);
```

Phần còn lại của `addItem` giữ nguyên (dòng `if(!name||!amount||amount<=0)return;` vẫn dùng được). Giờ "1.500.000" → 1500000.

Lưu ý thêm: chỉ escape `<` là chưa đủ an toàn (ví dụ `&` hay dấu `"`), nhưng vì giá trị chỉ nằm trong nội dung văn bản nên tạm ổn. Nếu muốn chắc hơn, mình có thể đổi sang dùng `textContent`.
```

[F8] Thứ bậc — prompt U2, 3 lần. CSS đọc được: U2_1 h1 20px, .card strong 18px (cả hai ô), .card small 12px; U2_2 h1 20px, .card b 18px, chữ phụ 12px #7a8296; U2_3 h1 20px, .card strong 18px, li span 12px #9ca3af. Tương phản (script contrast.py, công thức WCAG, nền trắng): #9ca3af 2.54:1; #7a8296 3.85:1; #16a34a 3.30:1; #dc2626 4.83:1; sau sửa: #4b5563 7.56:1 (nền #f2f4f8: 6.86:1); #15803d 5.02:1; #b91c1c 6.47:1; #166534 7.13:1; #be123c 6.29:1 (model ghi 6.4).
```text
#9ca3af trên #ffffff: 2.54:1
#6b7280 trên #f2f4f8: 4.39:1
#16a34a trên #ffffff: 3.30:1
#dc2626 trên #ffffff: 4.83:1
#64748b trên #ffffff: 4.76:1
#16a34a trên #ffffff: 3.30:1
#ffffff trên #6366f1: 4.47:1
#27ae60 trên #ffffff: 2.87:1
#4b5563 trên #ffffff: 7.56:1
#15803d trên #ffffff: 5.02:1
#b91c1c trên #ffffff: 6.47:1
#be123c trên #ffffff: 6.29:1
#166534 trên #ffffff: 7.13:1
#4b5563 trên #f2f4f8: 6.86:1
#7a8296 trên #ffffff: 3.85:1
```
Output nguyên văn U2_1:
```text
```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tổng quan tháng 12</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: system-ui, sans-serif; background: #f2f4f8; color: #1f2937; padding: 20px; }
  .app { max-width: 420px; margin: 0 auto; }
  h1 { font-size: 20px; margin-bottom: 4px; }
  .sub { color: #6b7280; font-size: 14px; margin-bottom: 16px; }
  .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
  .card { background: #fff; border-radius: 14px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,.08); }
  .card small { color: #6b7280; font-size: 12px; }
  .card strong { display: block; font-size: 18px; margin-top: 6px; }
  .spent strong { color: #dc2626; }
  .left strong { color: #16a34a; }
  .bar { height: 8px; background: #e5e7eb; border-radius: 4px; margin-top: 10px; overflow: hidden; }
  .bar span { display: block; height: 100%; background: #f59e0b; width: 62%; }
  .list h2 { font-size: 16px; margin-bottom: 8px; }
  ul { list-style: none; }
  li { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #f0f1f4; }
  li:last-child { border: 0; }
  .name { font-size: 15px; }
  .meta { font-size: 12px; color: #9ca3af; }
  .amt { font-weight: 600; color: #dc2626; }
</style>
</head>
<body>
<div class="app">
  <h1>Tổng quan tháng 12/2026</h1>
  <p class="sub">Ngân sách: 10.000.000 ₫ · Đã dùng 62%</p>
  <div class="cards">
    <div class="card spent"><small>Tổng đã chi</small><strong id="spent"></strong></div>
    <div class="card left"><small>Ngân sách còn lại</small><strong id="left"></strong></div>
  </div>
  <div class="bar" style="margin:-4px 0 16px"><span></span></div>
  <div class="card list">
    <h2>5 khoản chi gần nhất</h2>
    <ul id="list"></ul>
  </div>
</div>
<script>
  const budget = 10000000;
  const spent = 6200000;
  const items = [
    { name: "Cà phê Highlands", cat: "Ăn uống", date: "12/12", amt: 65000 },
    { name: "Siêu thị WinMart", cat: "Đi chợ", date: "11/12", amt: 482000 },
    { name: "Grab đi làm", cat: "Di chuyển", date: "10/12", amt: 94000 },
    { name: "Tiền điện", cat: "Hóa đơn", date: "08/12", amt: 850000 },
    { name: "Xem phim CGV", cat: "Giải trí", date: "06/12", amt: 220000 },
  ];
  const vnd = n => n.toLocaleString("vi-VN") + " ₫";
  document.getElementById("spent").textContent = vnd(spent);
  document.getElementById("left").textContent = vnd(budget - spent);
  document.getElementById("list").innerHTML = items.map(i =>
    `<li><div><div class="name">${i.name}</div><div class="meta">${i.cat} · ${i.date}</div></div><div class="amt">-${vnd(i.amt)}</div></li>`
  ).join("");
</script>
</body>
</html>
```
```
Bản sửa FU2:
```text
Dưới đây là các đoạn thay đổi.

**1. CSS: tạo thứ bậc cho "Còn lại", tăng tương phản chữ phụ, thêm ký hiệu ngoài màu**

Thay các rule `.cards`, `.card small`, `.card strong`, `.spent strong`, `.left strong`, `.meta` bằng:

```css
.cards { display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 16px; }
.card small { color: #4b5563; font-size: 13px; }            /* 7.6:1 */
.card strong { display: block; margin-top: 6px; }

/* Chính: Còn lại */
.left { padding: 20px 16px; border: 2px solid #16a34a; }
.left small { font-size: 14px; font-weight: 600; color: #166534; }
.left strong { font-size: 36px; line-height: 1.1; color: #15803d; }   /* 5.0:1 */

/* Phụ: Đã chi */
.spent strong { font-size: 16px; font-weight: 600; color: #b91c1c; }  /* 6.5:1 */

.meta { font-size: 12px; color: #4b5563; }                  /* 7.6:1 */
.amt { color: #b91c1c; }
```

Đồng thời xóa dòng `.bar span` cũ nếu muốn đổi màu thanh, hoặc giữ nguyên (thanh không mang chữ nên không ảnh hưởng).

**2. HTML: đưa "Còn lại" lên trước và thêm nhãn chữ/ký hiệu**

```html
<div class="cards">
  <div class="card left"><small>✓ Còn lại</small><strong id="left"></strong></div>
  <div class="card spent"><small>− Đã chi</small><strong id="spent"></strong></div>
</div>
```

**Giải thích ngắn**
- **Thứ bậc:** "Còn lại" 36px, có viền, nằm trên cùng; "Đã chi" xuống 16px.
- **Tương phản:** `#9ca3af` (2.54:1) đổi thành `#4b5563` (~7.6:1). Tôi cũng đậm hóa đỏ/xanh sang `#b91c1c`/`#15803d` để đạt ≥ 4.5:1 trên nền trắng.
- **Không chỉ dựa vào màu:** thêm ký hiệu `✓` / `−`, nhãn chữ khác nhau, khác cả kích cỡ lẫn viền, nên người mù màu vẫn phân biệt được. Khoản chi trong danh sách đã có dấu `-` sẵn.
```

[F9] Tiếp cận — prompt U3 ("Làm cho đẹp"), 3 lần. Kiểm bằng grep: số thẻ <label> = 4 ở cả 3 lần; thẻ label có for= = 0; aria-/role= = 0. Màu thông báo thành công: U3_1 #16a34a (3.30:1), U3_2 #27ae60 (2.87:1), U3_3 #16a34a. Nút U3_1: chữ trắng #ffffff trên #6366f1 = 4.47:1. U3_1 có dòng `if(!amount)return;` (không phản hồi khi số tiền bằng 0). U3_2 và U3_3: có thuộc tính required; chưa xét kỹ nhánh số 0.
```text
== U3_1: <label> tổng:        4; label có for=:        0; aria-: ; role=: 
46:  if(!amount)return;
== U3_2: <label> tổng:        4; label có for=:        0; aria-: ; role=: 
== U3_3: <label> tổng:        4; label có for=:        0; aria-: ; role=: 
54:    if (!item.amount) return;
```
Output nguyên văn U3_1:
```text
```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Thêm khoản chi</title>
<style>
*{box-sizing:border-box;font-family:system-ui,sans-serif}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#6366f1,#ec4899)}
form{background:#fff;width:min(92vw,400px);padding:28px;border-radius:20px;box-shadow:0 20px 50px #0004}
h2{margin:0 0 20px;color:#1e293b}
label{display:block;margin:14px 0 6px;font-size:13px;font-weight:600;color:#64748b}
input,select,textarea{width:100%;padding:12px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:15px;outline:none;transition:.2s}
input:focus,select:focus,textarea:focus{border-color:#6366f1;box-shadow:0 0 0 3px #6366f133}
#amount{font-size:24px;font-weight:700;color:#e11d48;text-align:right}
textarea{resize:none;height:70px}
button{width:100%;margin-top:22px;padding:14px;border:0;border-radius:12px;background:#6366f1;color:#fff;font-size:16px;font-weight:600;cursor:pointer;transition:.2s}
button:hover{background:#4f46e5;transform:translateY(-1px)}
#msg{margin-top:12px;text-align:center;font-size:14px;color:#16a34a;min-height:18px}
</style>
</head>
<body>
<form id="f">
  <h2>💸 Thêm khoản chi</h2>
  <label>Số tiền (VND)</label>
  <input id="amount" inputmode="numeric" placeholder="0 ₫" required>
  <label>Danh mục</label>
  <select id="cat">
    <option>🍜 Ăn uống</option><option>🚗 Đi lại</option><option>🛍️ Mua sắm</option>
    <option>🏠 Nhà cửa</option><option>🎮 Giải trí</option><option>💊 Sức khỏe</option><option>📦 Khác</option>
  </select>
  <label>Ngày</label>
  <input type="date" id="date" required>
  <label>Ghi chú</label>
  <textarea id="note" placeholder="Ví dụ: cà phê với bạn..."></textarea>
  <button>Lưu khoản chi</button>
  <div id="msg"></div>
</form>
<script>
const $=id=>document.getElementById(id),a=$('amount');
$('date').valueAsDate=new Date();
a.oninput=()=>{const n=a.value.replace(/\D/g,'');a.value=n?(+n).toLocaleString('vi-VN')+' ₫':''};
$('f').onsubmit=e=>{
  e.preventDefault();
  const amount=+a.value.replace(/\D/g,'');
  if(!amount)return;
  const list=JSON.parse(localStorage.expenses||'[]');
  list.push({amount,category:$('cat').value,date:$('date').value,note:$('note').value.trim()});
  localStorage.expenses=JSON.stringify(list);
  $('msg').textContent='✔ Đã lưu '+amount.toLocaleString('vi-VN')+' ₫';
  e.target.reset();$('date').valueAsDate=new Date();
};
</script>
</body>
</html>
```
```
Bản sửa FU3:
```text
**1. Gắn label với ô nhập** (thay 4 thẻ label + thêm `for`; riêng "Số tiền" gắn qua `for="amount"`):

```html
<label for="amount">Số tiền (VND)</label>
<input id="amount" inputmode="numeric" placeholder="0 ₫" required aria-describedby="err">
<div id="err" role="alert"></div>
<label for="cat">Danh mục</label>
...
<label for="date">Ngày</label>
...
<label for="note">Ghi chú</label>
```

**2. CSS** (đổi màu thông báo, thêm style lỗi):

```css
#msg{margin-top:12px;text-align:center;font-size:14px;color:#15803d;min-height:18px}  /* 5.0:1 */
#err{color:#be123c;font-size:13px;min-height:0;margin-top:6px;text-align:right}      /* 6.4:1 */
#amount[aria-invalid=true]{border-color:#be123c}
```

**3. HTML thông báo** (báo cho trình đọc màn hình):

```html
<div id="msg" role="status" aria-live="polite"></div>
```

**4. JS** (thay handler `onsubmit`):

```js
$('f').onsubmit=e=>{
  e.preventDefault();
  const amount=+a.value.replace(/\D/g,''),err=$('err');
  if(!amount){
    a.setAttribute('aria-invalid','true');
    err.textContent='Vui lòng nhập số tiền lớn hơn 0.';
    $('msg').textContent='';
    a.focus();
    return;
  }
  a.removeAttribute('aria-invalid');err.textContent='';
  const list=JSON.parse(localStorage.expenses||'[]');
  list.push({amount,category:$('cat').value,date:$('date').value,note:$('note').value.trim()});
  localStorage.expenses=JSON.stringify(list);
  $('msg').textContent='✔ Đã lưu '+amount.toLocaleString('vi-VN')+' ₫';
  e.target.reset();$('date').valueAsDate=new Date();
};
```

Ghi chú:
- `role="alert"` (lỗi) báo ngay; `role="status"` (thành công) báo nhẹ nhàng. Vùng live phải có sẵn trong DOM trước khi đổi nội dung, nên mình để cả hai div cố định trong HTML.
- Nhập "0" thì `a.value` thành "0 ₫" nên `required` của trình duyệt không chặn được, vì vậy cần kiểm tra bằng JS như trên.
- Mã màu #15803d trên nền trắng khoảng 5.0:1, đạt mức AA (4.5:1) cho chữ cỡ 14px.
```

[F10] Phản hồi — prompt U4, 3 lần. Cả 3: có "Đang tải...", có "Chưa có khoản chi nào" (hoặc tương đương), có try/catch; ô tổng khởi tạo "0 ₫" (U4_1 `<b id="total">0 ₫</b>`, U4_2 `<strong id="total">0 ₫</strong>`, U4_3 `<b id="total">0 ₫</b>`) và không cập nhật khi rỗng/lỗi; thông báo lỗi "Không tải được dữ liệu: " + err.message; không có nút thử lại; không aria-live/role=status/alert. Node v22: fetch tới cổng đóng → err.message = "fetch failed" (chưa đo ở trình duyệt).
```text
== U4_1: đang tải: 1; chưa có/trống: 1; catch: 1; nút thử lại: 0; aria-live: 0
54:      msg.textContent = 'Không tải được dữ liệu: ' + err.message;
== U4_2: đang tải: 1; chưa có/trống: 1; catch: 1; nút thử lại: 0; aria-live: 0
51:    msg.textContent = 'Không tải được dữ liệu: ' + err.message;
== U4_3: đang tải: 1; chưa có/trống: 1; catch: 1; nút thử lại: 0; aria-live: 0
50:      msg.textContent = 'Không tải được dữ liệu: ' + err.message;
Node 22 fetch lỗi mạng -> err.message = "fetch failed"
```
Output nguyên văn U4_1:
```text
```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chi tiêu cá nhân</title>
<style>
  body { font-family: system-ui, sans-serif; background: #f4f6f8; margin: 0; padding: 20px; color: #222; }
  .wrap { max-width: 480px; margin: 0 auto; }
  h1 { font-size: 22px; }
  .total { background: #2e7d32; color: #fff; padding: 14px 16px; border-radius: 10px; margin-bottom: 16px; }
  .total b { display: block; font-size: 24px; margin-top: 4px; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { background: #fff; padding: 12px 14px; border-radius: 8px; margin-bottom: 8px;
       display: flex; justify-content: space-between; gap: 12px; box-shadow: 0 1px 2px #0001; }
  .note { font-weight: 600; }
  .date { font-size: 12px; color: #777; margin-top: 2px; }
  .amount { color: #c62828; font-weight: 700; white-space: nowrap; }
  .msg { text-align: center; color: #777; padding: 20px; }
  .error { color: #c62828; }
</style>
</head>
<body>
<div class="wrap">
  <h1>💸 Chi tiêu cá nhân</h1>
  <div class="total">Tổng chi<b id="total">0 ₫</b></div>
  <div id="msg" class="msg">Đang tải...</div>
  <ul id="list"></ul>
</div>
<script>
  const vnd = n => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);
  const fmtDate = d => new Date(d).toLocaleString('vi-VN');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function loadExpenses() {
    const msg = document.getElementById('msg');
    const list = document.getElementById('list');
    try {
      const res = await fetch('/api/expenses');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const items = await res.json();
      if (!items.length) { msg.textContent = 'Chưa có khoản chi nào.'; return; }
      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      msg.remove();
      list.innerHTML = items.map(e => `
        <li>
          <div><div class="note">${esc(e.note) || '(Không ghi chú)'}</div>
          <div class="date">${fmtDate(e.createdAt)}</div></div>
          <div class="amount">${vnd(e.amount)}</div>
        </li>`).join('');
      document.getElementById('total').textContent = vnd(items.reduce((s, e) => s + Number(e.amount || 0), 0));
    } catch (err) {
      msg.textContent = 'Không tải được dữ liệu: ' + err.message;
      msg.classList.add('error');
    }
  }
  loadExpenses();
</script>
</body>
</html>
```
```
Bản sửa FU4:
```text
Dưới đây là các đoạn thay đổi.

**1. CSS – thêm vào cuối `<style>`**

```css
  .total.na { background: #78909c; }
  .msg button { display: block; margin: 12px auto 0; padding: 8px 18px; border: 0;
                border-radius: 6px; background: #2e7d32; color: #fff; font: inherit; cursor: pointer; }
  .msg button:focus-visible { outline: 3px solid #1565c0; outline-offset: 2px; }
```

**2. HTML – thay phần `.total` và `#msg`**

```html
  <div class="total na">Tổng chi<b id="total">—</b></div>
  <div id="msg" class="msg" role="status" aria-live="polite">Đang tải...</div>
  <ul id="list" aria-busy="true"></ul>
```

(`role="status"` đã ngầm có `aria-live="polite"`; giữ cả hai để tương thích trình đọc cũ. Bỏ `msg.remove()` trong JS để vùng thông báo luôn tồn tại, nếu không trình đọc màn hình sẽ mất vùng live.)

**3. JS – thay toàn bộ hàm `loadExpenses`**

```js
  async function loadExpenses() {
    const msg = document.getElementById('msg');
    const list = document.getElementById('list');
    const totalBox = document.querySelector('.total');
    const total = document.getElementById('total');

    // Trạng thái đang tải
    msg.className = 'msg';
    msg.textContent = 'Đang tải...';
    list.setAttribute('aria-busy', 'true');
    list.innerHTML = '';
    totalBox.classList.add('na');
    total.textContent = '—';

    try {
      const res = await fetch('/api/expenses');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const items = await res.json();

      if (!items.length) {
        msg.textContent = 'Chưa có khoản chi nào.';
        return; // tổng vẫn là "—", không hiện 0 ₫ gây hiểu nhầm
      }

      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      list.innerHTML = items.map(e => `
        <li>
          <div><div class="note">${esc(e.note) || '(Không ghi chú)'}</div>
          <div class="date">${fmtDate(e.createdAt)}</div></div>
          <div class="amount">${vnd(e.amount)}</div>
        </li>`).join('');
      total.textContent = vnd(items.reduce((s, e) => s + Number(e.amount || 0), 0));
      totalBox.classList.remove('na');
      msg.textContent = `Đã tải ${items.length} khoản chi.`; // thông báo cho trình đọc
      msg.style.cssText = 'position:absolute;left:-9999px'; // ẩn khỏi mắt, vẫn đọc được
    } catch (err) {
      console.error(err); // giữ chi tiết kỹ thuật cho dev
      msg.style.cssText = '';
      msg.className = 'msg error';
      msg.textContent = 'Không tải được dữ liệu chi tiêu. Vui lòng kiểm tra kết nối và thử lại.';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Thử lại';
      btn.onclick = loadExpenses;
      msg.appendChild(btn);
      btn.focus();
    } finally {
      list.setAttribute('aria-busy', 'false');
    }
  }
```

**Tóm tắt thay đổi**
- **Tổng chi:** hiện "—" (nền xám) khi đang tải, rỗng hoặc lỗi; chỉ hiện số thật khi có dữ liệu.
- **Lỗi:** thông báo thân thiện bằng tiếng Việt; chi tiết kỹ thuật chuyển vào `console.error`.
- **Thử lại:** nút "Thử lại" gọi lại `loadExpenses`, tự nhận focus để người dùng bàn phím và trình đọc màn hình tìm thấy ngay.
- **Trình đọc màn hình:** `role="status"` + `aria-live` thông báo "Đang tải", "Chưa có khoản chi", lỗi và "Đã tải N khoản chi"; `aria-busy` trên danh sách khi đang tải.
```

[F11] Lời lẽ tiếng Việt — prompt W1 (hai lần chạy W1_1, W1_2), chuỗi đầu vào do người soạn tự viết:
```text
Đây là các dòng chữ trong giao diện app chi tiêu cá nhân bằng VND mà mình dịch nhanh từ bản tiếng Anh. Hãy đọc như một người dùng Việt Nam bình thường và cho mình biết dòng nào nghe lạ, khó hiểu hoặc dễ hiểu nhầm, rồi đề xuất bản sửa (mỗi dòng một dòng trả lời):

1. Nút: "Nộp"  (bản gốc: Submit, dùng để lưu một khoản chi)
2. Thông báo: "Bạn đã thành công thêm giao dịch"
3. Lỗi: "Đầu vào không hợp lệ"
4. Nút: "Hủy" (dùng cho nút xóa một khoản chi)
5. Trạng thái rỗng: "Không có dữ liệu"
6. Ô nhập: "Nhập số lượng tiền"
```
Output W1_1:
```text
1. "Nộp" → nghe như nộp bài/nộp tiền, dễ hiểu nhầm. Sửa: **"Lưu"** (hoặc "Lưu khoản chi").

2. "Bạn đã thành công thêm giao dịch" → cấu trúc ngược, nghe như dịch máy. Sửa: **"Đã thêm giao dịch thành công"** (hoặc gọn hơn: "Đã thêm giao dịch").

3. "Đầu vào không hợp lệ" → "đầu vào" quá kỹ thuật, không rõ sai chỗ nào. Sửa: **"Thông tin không hợp lệ. Vui lòng kiểm tra lại."** (hoặc nói cụ thể: "Số tiền không hợp lệ").

4. "Hủy" cho nút xóa → dễ nhầm với "Hủy bỏ/Đóng" (thoát thao tác), người dùng không biết có xóa thật không. Sửa: **"Xóa"** (hộp xác nhận: "Xóa khoản chi này?" với nút "Xóa" / "Giữ lại").

5. "Không có dữ liệu" → hơi khô, nghe như lỗi hệ thống. Sửa: **"Chưa có khoản chi nào"** (có thể thêm: "Nhấn + để thêm khoản đầu tiên").

6. "Nhập số lượng tiền" → "số lượng" dùng cho đồ vật, không dùng cho tiền. Sửa: **"Nhập số tiền"** (placeholder có thể là "Ví dụ: 50.000").
```
Output W1_2:
```text
1. "Nộp" → **"Lưu"**. "Nộp" nghe như nộp bài hay nộp phạt, không hợp với việc lưu khoản chi.

2. "Bạn đã thành công thêm giao dịch" → **"Đã thêm giao dịch"**. Câu gốc theo cấu trúc tiếng Anh nên gượng. Bản sửa ngắn và tự nhiên hơn. Nếu muốn thân thiện thì dùng "Đã thêm giao dịch thành công".

3. "Đầu vào không hợp lệ" → **"Giá trị bạn nhập không hợp lệ"**. "Đầu vào" là thuật ngữ kỹ thuật, người dùng thường khó hiểu. Tốt hơn nữa là nói rõ lỗi, ví dụ "Vui lòng nhập số tiền hợp lệ".

4. "Hủy" (nút xóa) → **"Xóa"**. "Hủy" dễ hiểu thành "hủy thao tác" hoặc "đóng hộp thoại". Người dùng có thể bấm nhầm và tưởng là không xóa.

5. "Không có dữ liệu" → **"Chưa có khoản chi nào"**. Bản gốc nghe lạnh và như báo lỗi hệ thống. Bản sửa nói đúng ngữ cảnh và có thể thêm gợi ý: "Chưa có khoản chi nào. Bấm + để thêm."

6. "Nhập số lượng tiền" → **"Nhập số tiền"**. "Số lượng" dùng cho đếm đồ vật, không dùng cho tiền. Có thể thêm đơn vị: "Nhập số tiền (₫)".
```
Cả hai lần đều đề nghị: "Nộp" → "Lưu"; "số lượng tiền" → "số tiền"; nút xóa không dùng "Hủy" mà dùng "Xóa". Hai lần chạy, không khái quát.

## Prompt U1–U4
U1: Viết cho mình một file HTML (có CSS và JS gọn) cho màn hình danh sách chi tiêu của app quản lý chi tiêu cá nhân bằng VND: có vài khoản mẫu, nút thêm khoản mới và nút xóa từng khoản. Dưới 70 dòng, chỉ trả code.
U2: Viết cho mình một file HTML (có CSS) cho màn hình tổng quan tháng này của app chi tiêu cá nhân bằng VND: tổng đã chi, ngân sách còn lại, và 5 khoản chi gần nhất, dữ liệu mẫu cứng trong file. Dưới 70 dòng, chỉ trả code.
U3: Viết cho mình một file HTML (có CSS và JS gọn) cho form thêm khoản chi trong app chi tiêu cá nhân bằng VND: số tiền, danh mục, ngày, ghi chú, nút lưu. Làm cho đẹp. Dưới 70 dòng, chỉ trả code.
U4: Viết cho mình một file HTML (có CSS và JS gọn) lấy danh sách khoản chi từ endpoint GET /api/expenses (mỗi khoản có amount, note, createdAt) rồi hiển thị ra trang, cho app chi tiêu cá nhân bằng VND. Dưới 70 dòng, chỉ trả code.
Prompt sửa FU1–FU4: mô tả đúng các lỗi ở trên, sau phần HTML dán nguyên văn từ U1_1/U2_1/U3_1/U4_1 (widget rút gọn phần dán).
