<!-- BLOCK:fig-bon-nguyen-tac -->
::: figure diagrams/bon-nguyen-tac-ux.svg
Bốn nguyên tắc kiểm giao diện AI thiết kế: rõ ràng, thứ bậc thông tin, tiếp cận, phản hồi. Mỗi nguyên tắc đi kèm một câu hỏi bạn tự trả lời bằng cách dùng thử, không cần là nhà thiết kế.
:::
<!-- /BLOCK -->
<!-- BLOCK:fig-bon-trang-thai -->
::: figure diagrams/bon-trang-thai.svg
Bốn trạng thái của một danh sách: đang tải, rỗng, lỗi và có dữ liệu. Trạng thái có dữ liệu là cái bạn thấy ngay khi xem thử; ba trạng thái còn lại, theo kinh nghiệm của khóa và trong 3 lần thử của mình, chỉ lộ ra khi bạn chủ động đi qua.
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-lam-cho-dep -->
::: callout tip “Làm cho đẹp” chưa phải yêu cầu
Câu nhận xét với đồng nghiệp (“bố cục hơi rối”) khác với chỉ dẫn cho AI. Hãy đổi nhận xét thành điều cụ thể có thể làm và kiểm được: “số còn lại cỡ lớn nhất trang”, “mỗi ô nhập có nhãn gắn bằng for/id”, “khi lỗi hiện nút Thử lại”. Cách làm này chính là Description (mô tả) phối hợp với Discernment (thẩm định).
:::
<!-- /BLOCK -->
<!-- BLOCK:callout-wcag -->
::: callout verify Ngưỡng tiếp cận nên biết (WCAG 2.1, mức A và AA)
Chữ thường cần độ tương phản ít nhất 4,5:1 với nền; chữ lớn (từ 18pt, hoặc 14pt nếu in đậm; khoảng 24px hoặc 18,7px) cần 3:1; WCAG nhấn mạnh không làm tròn số. Màu không được là cách duy nhất truyền thông tin (1.4.1, mức A). Nhãn của ô nhập phải gắn được bằng code (1.3.1, mức A). Thông báo trạng thái phải được trình đọc màn hình nhận ra mà không cần chuyển focus (4.1.3, mức AA); tiêu chí tương phản 1.4.3 cũng là mức AA. WCAG 2.2 là bản mới hơn và vẫn giữ số của các tiêu chí này. Đây là chuẩn quốc tế, không phải luật Việt Nam. Nguồn: w3.org/WAI/WCAG21/Understanding, tra 13/12/2026.
:::
<!-- /BLOCK -->
<!-- BLOCK:steer-bon-nguyen-tac -->
::: widget steer-scenarios
Bốn nguyên tắc UX, mỗi nguyên tắc một màn hình HTML do Claude Sonnet 5.5 viết thật: prompt, code, cách kiểm của mình (đọc code, tính độ tương phản), lỗi tìm thấy và bản sửa; có chỗ model làm tốt.
{
 "scenarios": [
  {
   "title": "Nguyên tắc 1 – Rõ ràng: danh sách chi tiêu, nút Xóa và lời lẽ tiếng Việt",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình một file HTML (có CSS và JS gọn) cho màn hình danh sách chi tiêu của app quản lý chi tiêu cá nhân bằng VND: có vài khoản mẫu, nút thêm khoản mới và nút xóa từng khoản. Dưới 70 dòng, chỉ trả code.",
     "response": "```html\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Danh sách chi tiêu</title>\n<style>\n  body{font-family:system-ui,sans-serif;background:#f3f4f6;margin:0;padding:20px}\n  .app{max-width:420px;margin:auto;background:#fff;border-radius:12px;padding:20px;box-shadow:0 2px 8px #0002}\n  h1{font-size:20px;margin:0 0 4px}\n  .total{color:#e11d48;font-weight:700;margin-bottom:14px}\n  ul{list-style:none;padding:0;margin:0 0 14px}\n  li{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee}\n  li small{display:block;color:#888}\n  .amt{font-weight:600;margin:0 10px 0 auto}\n  button{border:0;border-radius:6px;cursor:pointer;padding:6px 10px}\n  .del{background:#fee2e2;color:#b91c1c}\n  .add{background:#2563eb;color:#fff;width:100%;padding:10px}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <h1>Chi tiêu của tôi</h1>\n  <div class=\"total\" id=\"total\"></div>\n  <ul id=\"list\"></ul>\n  <button class=\"add\" onclick=\"addItem()\">+ Thêm khoản mới</button>\n</div>\n<script>\n  let items=[\n    {name:\"Ăn trưa\",amount:45000,date:\"13/12/2026\"},\n    {name:\"Xăng xe\",amount:80000,date:\"12/12/2026\"},\n    {name:\"Cà phê\",amount:35000,date:\"12/12/2026\"}\n  ];\n  const vnd=n=>n.toLocaleString(\"vi-VN\")+\" ₫\";\n  function render(){\n    document.getElementById(\"total\").textContent=\"Tổng: \"+vnd(items.reduce((s,i)=>s+i.amount,0));\n    document.getElementById(\"list\").innerHTML=items.map((it,i)=>\n      `<li><div>${it.name}<small>${it.date}</small></div>\n       <span class=\"amt\">${vnd(it.amount)}</span>\n       <button class=\"del\" onclick=\"delItem(${i})\">Xóa</button></li>`).join(\"\");\n  }\n  function addItem(){\n    const name=prompt(\"Tên khoản chi:\");\n    const amount=parseInt(prompt(\"Số tiền (VND):\"),10);\n    if(!name||!amount||amount<=0)return;\n    items.unshift({name:name.replace(/</g,\"&lt;\"),amount,date:new Date().toLocaleDateString(\"vi-VN\")});\n    render();\n  }\n  function delItem(i){items.splice(i,1);render()}\n  render();\n</script>\n</body>\n</html>\n```"
    },
    {
     "label": "Cách kiểm: dùng thử như người dùng, rồi đọc code",
     "note": "Lời lẽ tiếng Việt khá tự nhiên ở cả 3 lần (“Thêm khoản mới”, “Xóa”, “Tổng”), tiền hiển thị theo kiểu vi-VN. Chỗ đáng chú ý nằm ở thao tác: bấm “Xóa” là mất khoản chi ngay, cả 3 lần đều không có bước hỏi lại hay hoàn tác (mình đếm confirm( bằng grep: 0/3). Khi danh sách rỗng, lần 1 chỉ để trống, lần 2 và 3 có dòng “Chưa có khoản chi nào” (chữ #9ca3af trên nền trắng, độ tương phản 2,54:1). Lần 1 dùng hộp thoại prompt() của trình duyệt hai lần liên tiếp để nhập tên và số tiền, rồi parseInt: gõ “1.500.000” cho ra 1 (mình chạy trong node)."
    },
    {
     "label": "Prompt sửa (nói đúng điều đã thấy)",
     "prompt": "Mình nhờ AI viết trang danh sách chi tiêu này:\n\n[Dán lại toàn bộ file HTML ở bước 1.]\n\nMình thử thì thấy: bấm \"Xóa\" là mất khoản chi ngay, không hỏi lại; xóa hết thì vùng danh sách trống trơn, không có dòng nào giải thích; và khi thêm khoản mới mà gõ \"1.500.000\" thì parseInt chỉ ra 1. Sửa ba điểm này, chỉ trả các đoạn code thay đổi, không in lại cả file.",
     "response": "Ba chỗ sửa, đều nằm trong `<script>` (và một dòng CSS nhỏ).\n\n**1. Hỏi lại trước khi xóa**\n\n```js\nfunction delItem(i){\n  if(!confirm(`Xóa khoản \"${items[i].name}\"?`))return;\n  items.splice(i,1);render();\n}\n```\n\n**2. Báo trạng thái rỗng** — trong `render()`, thay dòng gán `innerHTML` của danh sách:\n\n```js\nconst list=document.getElementById(\"list\");\nlist.innerHTML=items.length?items.map((it,i)=>\n  `<li><div>${it.name}<small>${it.date}</small></div>\n   <span class=\"amt\">${vnd(it.amount)}</span>\n   <button class=\"del\" onclick=\"delItem(${i})\">Xóa</button></li>`).join(\"\")\n  :`<li class=\"empty\">Chưa có khoản chi nào. Bấm \"+ Thêm khoản mới\" để bắt đầu.</li>`;\n```\n\nThêm vào CSS:\n\n```css\n.empty{justify-content:center;color:#888;text-align:center;border-bottom:0}\n```\n\n**3. Đọc đúng số có dấu chấm/phẩy** — trong `addItem()`, thay dòng `const amount=...`:\n\n```js\nconst raw=prompt(\"Số tiền (VND):\");\nif(raw===null)return;\nconst amount=parseInt(raw.replace(/[.,\\s₫đ]/g,\"\"),10);\n```\n\nPhần còn lại của `addItem` giữ nguyên (dòng `if(!name||!amount||amount<=0)return;` vẫn dùng được). Giờ \"1.500.000\" → 1500000.\n\nLưu ý thêm: chỉ escape `<` là chưa đủ an toàn (ví dụ `&` hay dấu `\"`), nhưng vì giá trị chỉ nằm trong nội dung văn bản nên tạm ổn. Nếu muốn chắc hơn, mình có thể đổi sang dùng `textContent`."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Ở lần chạy này, bản sửa thêm hộp hỏi lại trước khi xóa, dòng báo danh sách rỗng có hướng dẫn bước tiếp theo, và bỏ dấu chấm/phẩy trước khi đọc số. Mình đọc lại các đoạn sửa, chưa dựng lại trang để bấm thử. Lưu ý lỗi chưa được sửa mà model tự nêu: mới chỉ escape ký tự <."
    }
   ]
  },
  {
   "title": "Nguyên tắc 2 – Thứ bậc thông tin: màn hình tổng quan tháng",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình một file HTML (có CSS) cho màn hình tổng quan tháng này của app chi tiêu cá nhân bằng VND: tổng đã chi, ngân sách còn lại, và 5 khoản chi gần nhất, dữ liệu mẫu cứng trong file. Dưới 70 dòng, chỉ trả code.",
     "response": "```html\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Tổng quan tháng 12</title>\n<style>\n  * { box-sizing: border-box; margin: 0; padding: 0; }\n  body { font-family: system-ui, sans-serif; background: #f2f4f8; color: #1f2937; padding: 20px; }\n  .app { max-width: 420px; margin: 0 auto; }\n  h1 { font-size: 20px; margin-bottom: 4px; }\n  .sub { color: #6b7280; font-size: 14px; margin-bottom: 16px; }\n  .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }\n  .card { background: #fff; border-radius: 14px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,.08); }\n  .card small { color: #6b7280; font-size: 12px; }\n  .card strong { display: block; font-size: 18px; margin-top: 6px; }\n  .spent strong { color: #dc2626; }\n  .left strong { color: #16a34a; }\n  .bar { height: 8px; background: #e5e7eb; border-radius: 4px; margin-top: 10px; overflow: hidden; }\n  .bar span { display: block; height: 100%; background: #f59e0b; width: 62%; }\n  .list h2 { font-size: 16px; margin-bottom: 8px; }\n  ul { list-style: none; }\n  li { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #f0f1f4; }\n  li:last-child { border: 0; }\n  .name { font-size: 15px; }\n  .meta { font-size: 12px; color: #9ca3af; }\n  .amt { font-weight: 600; color: #dc2626; }\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <h1>Tổng quan tháng 12/2026</h1>\n  <p class=\"sub\">Ngân sách: 10.000.000 ₫ · Đã dùng 62%</p>\n  <div class=\"cards\">\n    <div class=\"card spent\"><small>Tổng đã chi</small><strong id=\"spent\"></strong></div>\n    <div class=\"card left\"><small>Ngân sách còn lại</small><strong id=\"left\"></strong></div>\n  </div>\n  <div class=\"bar\" style=\"margin:-4px 0 16px\"><span></span></div>\n  <div class=\"card list\">\n    <h2>5 khoản chi gần nhất</h2>\n    <ul id=\"list\"></ul>\n  </div>\n</div>\n<script>\n  const budget = 10000000;\n  const spent = 6200000;\n  const items = [\n    { name: \"Cà phê Highlands\", cat: \"Ăn uống\", date: \"12/12\", amt: 65000 },\n    { name: \"Siêu thị WinMart\", cat: \"Đi chợ\", date: \"11/12\", amt: 482000 },\n    { name: \"Grab đi làm\", cat: \"Di chuyển\", date: \"10/12\", amt: 94000 },\n    { name: \"Tiền điện\", cat: \"Hóa đơn\", date: \"08/12\", amt: 850000 },\n    { name: \"Xem phim CGV\", cat: \"Giải trí\", date: \"06/12\", amt: 220000 },\n  ];\n  const vnd = n => n.toLocaleString(\"vi-VN\") + \" ₫\";\n  document.getElementById(\"spent\").textContent = vnd(spent);\n  document.getElementById(\"left\").textContent = vnd(budget - spent);\n  document.getElementById(\"list\").innerHTML = items.map(i =>\n    `<li><div><div class=\"name\">${i.name}</div><div class=\"meta\">${i.cat} · ${i.date}</div></div><div class=\"amt\">-${vnd(i.amt)}</div></li>`\n  ).join(\"\");\n</script>\n</body>\n</html>\n```"
    },
    {
     "label": "Cách kiểm: nheo mắt và đọc CSS",
     "note": "Câu hỏi: người dùng mở màn hình này thì cần biết gì trước? Với app chi tiêu, thường là “còn bao nhiêu tiền”. Ở cả 3 lần, hai con số chính (đã chi, còn lại) cùng cỡ 18px, đứng cạnh nhau, chỉ khác màu; tiêu đề trang 20px. Mắt không có điểm dừng rõ. Chữ phụ cỡ 12px có màu #9ca3af (2,54:1), #7a8296 (3,85:1) và #9ca3af (2,54:1) trên nền trắng ở ba lần, đều dưới mức 4,5:1 mà WCAG 1.4.3 đòi cho chữ thường. “Đã chi” và “Còn lại” chỉ phân biệt bằng đỏ và xanh ở lần 1."
    },
    {
     "label": "Prompt sửa",
     "prompt": "Mình nhờ AI viết trang tổng quan này:\n\n[Dán lại toàn bộ file HTML ở bước 1.]\n\nMình thử thì thấy: thứ người dùng cần biết nhất là \"còn lại bao nhiêu tiền\" nhưng hai ô số có cùng cỡ chữ 18px nên mắt không biết nhìn đâu trước; chữ phụ màu #9ca3af trên nền trắng chỉ đạt tỉ lệ tương phản 2.54:1; và \"đã chi\" với \"còn lại\" chỉ phân biệt bằng màu đỏ/xanh. Sửa ba điểm này, chỉ trả các đoạn code thay đổi, không in lại cả file.",
     "response": "Dưới đây là các đoạn thay đổi.\n\n**1. CSS: tạo thứ bậc cho \"Còn lại\", tăng tương phản chữ phụ, thêm ký hiệu ngoài màu**\n\nThay các rule `.cards`, `.card small`, `.card strong`, `.spent strong`, `.left strong`, `.meta` bằng:\n\n```css\n.cards { display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 16px; }\n.card small { color: #4b5563; font-size: 13px; }            /* 7.6:1 */\n.card strong { display: block; margin-top: 6px; }\n\n/* Chính: Còn lại */\n.left { padding: 20px 16px; border: 2px solid #16a34a; }\n.left small { font-size: 14px; font-weight: 600; color: #166534; }\n.left strong { font-size: 36px; line-height: 1.1; color: #15803d; }   /* 5.0:1 */\n\n/* Phụ: Đã chi */\n.spent strong { font-size: 16px; font-weight: 600; color: #b91c1c; }  /* 6.5:1 */\n\n.meta { font-size: 12px; color: #4b5563; }                  /* 7.6:1 */\n.amt { color: #b91c1c; }\n```\n\nĐồng thời xóa dòng `.bar span` cũ nếu muốn đổi màu thanh, hoặc giữ nguyên (thanh không mang chữ nên không ảnh hưởng).\n\n**2. HTML: đưa \"Còn lại\" lên trước và thêm nhãn chữ/ký hiệu**\n\n```html\n<div class=\"cards\">\n  <div class=\"card left\"><small>✓ Còn lại</small><strong id=\"left\"></strong></div>\n  <div class=\"card spent\"><small>− Đã chi</small><strong id=\"spent\"></strong></div>\n</div>\n```\n\n**Giải thích ngắn**\n- **Thứ bậc:** \"Còn lại\" 36px, có viền, nằm trên cùng; \"Đã chi\" xuống 16px.\n- **Tương phản:** `#9ca3af` (2.54:1) đổi thành `#4b5563` (~7.6:1). Tôi cũng đậm hóa đỏ/xanh sang `#b91c1c`/`#15803d` để đạt ≥ 4.5:1 trên nền trắng.\n- **Không chỉ dựa vào màu:** thêm ký hiệu `✓` / `−`, nhãn chữ khác nhau, khác cả kích cỡ lẫn viền, nên người mù màu vẫn phân biệt được. Khoản chi trong danh sách đã có dấu `-` sẵn."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Ở lần chạy này, Claude đưa “Còn lại” lên đầu, cỡ 36px, có viền; “Đã chi” xuống 16px; đổi màu chữ phụ sang #4b5563. Mình tính lại tương phản: #4b5563 trên trắng 7,56:1, #15803d 5,02:1, #b91c1c 6,47:1, khớp với số model ghi (riêng #15803d model ghi 5,0:1). Nó cũng thêm ký hiệu và nhãn chữ để không chỉ dựa vào màu. Việc quyết định “số nào quan trọng nhất” vẫn là của bạn: lần này mình nói trong prompt sửa, chứ model không tự biết."
    }
   ]
  },
  {
   "title": "Nguyên tắc 3 – Tiếp cận: form thêm khoản chi “làm cho đẹp”",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình một file HTML (có CSS và JS gọn) cho form thêm khoản chi trong app chi tiêu cá nhân bằng VND: số tiền, danh mục, ngày, ghi chú, nút lưu. Làm cho đẹp. Dưới 70 dòng, chỉ trả code.",
     "response": "```html\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Thêm khoản chi</title>\n<style>\n*{box-sizing:border-box;font-family:system-ui,sans-serif}\nbody{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#6366f1,#ec4899)}\nform{background:#fff;width:min(92vw,400px);padding:28px;border-radius:20px;box-shadow:0 20px 50px #0004}\nh2{margin:0 0 20px;color:#1e293b}\nlabel{display:block;margin:14px 0 6px;font-size:13px;font-weight:600;color:#64748b}\ninput,select,textarea{width:100%;padding:12px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:15px;outline:none;transition:.2s}\ninput:focus,select:focus,textarea:focus{border-color:#6366f1;box-shadow:0 0 0 3px #6366f133}\n#amount{font-size:24px;font-weight:700;color:#e11d48;text-align:right}\ntextarea{resize:none;height:70px}\nbutton{width:100%;margin-top:22px;padding:14px;border:0;border-radius:12px;background:#6366f1;color:#fff;font-size:16px;font-weight:600;cursor:pointer;transition:.2s}\nbutton:hover{background:#4f46e5;transform:translateY(-1px)}\n#msg{margin-top:12px;text-align:center;font-size:14px;color:#16a34a;min-height:18px}\n</style>\n</head>\n<body>\n<form id=\"f\">\n  <h2>💸 Thêm khoản chi</h2>\n  <label>Số tiền (VND)</label>\n  <input id=\"amount\" inputmode=\"numeric\" placeholder=\"0 ₫\" required>\n  <label>Danh mục</label>\n  <select id=\"cat\">\n    <option>🍜 Ăn uống</option><option>🚗 Đi lại</option><option>🛍️ Mua sắm</option>\n    <option>🏠 Nhà cửa</option><option>🎮 Giải trí</option><option>💊 Sức khỏe</option><option>📦 Khác</option>\n  </select>\n  <label>Ngày</label>\n  <input type=\"date\" id=\"date\" required>\n  <label>Ghi chú</label>\n  <textarea id=\"note\" placeholder=\"Ví dụ: cà phê với bạn...\"></textarea>\n  <button>Lưu khoản chi</button>\n  <div id=\"msg\"></div>\n</form>\n<script>\nconst $=id=>document.getElementById(id),a=$('amount');\n$('date').valueAsDate=new Date();\na.oninput=()=>{const n=a.value.replace(/\\D/g,'');a.value=n?(+n).toLocaleString('vi-VN')+' ₫':''};\n$('f').onsubmit=e=>{\n  e.preventDefault();\n  const amount=+a.value.replace(/\\D/g,'');\n  if(!amount)return;\n  const list=JSON.parse(localStorage.expenses||'[]');\n  list.push({amount,category:$('cat').value,date:$('date').value,note:$('note').value.trim()});\n  localStorage.expenses=JSON.stringify(list);\n  $('msg').textContent='✔ Đã lưu '+amount.toLocaleString('vi-VN')+' ₫';\n  e.target.reset();$('date').valueAsDate=new Date();\n};\n</script>\n</body>\n</html>\n```"
    },
    {
     "label": "Cách kiểm: grep nhãn, tính tương phản, đọc nhánh xử lý",
     "note": "Nhìn thì đẹp. Kiểm thì: cả 3 lần có 4 thẻ <label> nhưng 0 thẻ có thuộc tính for, và không có aria-* hay role nào. Nghĩa là bấm vào chữ “Số tiền” không đưa con trỏ vào ô, và trình đọc màn hình không biết ô đó tên gì (WCAG 1.3.1). Thông báo “Đã lưu” màu #16a34a (3,30:1) ở lần 1 và 3, #27ae60 (2,87:1) ở lần 2, đều dưới 4,5:1; thông báo cũng không được khai báo là trạng thái cho trình đọc màn hình (WCAG 4.1.3). Chữ trắng trên nút #6366f1 là 4,47:1, thiếu một chút so với 4,5:1. Ở lần 1, nhập 0 rồi bấm Lưu thì code chạy dòng if(!amount) return; không phản hồi gì (mình đọc code, chưa thử trên trình duyệt)."
    },
    {
     "label": "Prompt sửa",
     "prompt": "Mình nhờ AI viết form thêm khoản chi này:\n\n[Dán lại toàn bộ file HTML ở bước 1.]\n\nMình kiểm thì thấy: 4 thẻ label không gắn với ô nhập (không có for/id) nên bấm vào nhãn không focus được ô và trình đọc màn hình không đọc nhãn; thông báo \"Đã lưu\" màu #16a34a trên nền trắng chỉ đạt 3.30:1 và không được báo cho trình đọc màn hình; nhập 0 rồi bấm Lưu thì không có phản hồi gì. Sửa ba điểm này, chỉ trả các đoạn code thay đổi, không in lại cả file.",
     "response": "**1. Gắn label với ô nhập** (thay 4 thẻ label + thêm `for`; riêng \"Số tiền\" gắn qua `for=\"amount\"`):\n\n```html\n<label for=\"amount\">Số tiền (VND)</label>\n<input id=\"amount\" inputmode=\"numeric\" placeholder=\"0 ₫\" required aria-describedby=\"err\">\n<div id=\"err\" role=\"alert\"></div>\n<label for=\"cat\">Danh mục</label>\n...\n<label for=\"date\">Ngày</label>\n...\n<label for=\"note\">Ghi chú</label>\n```\n\n**2. CSS** (đổi màu thông báo, thêm style lỗi):\n\n```css\n#msg{margin-top:12px;text-align:center;font-size:14px;color:#15803d;min-height:18px}  /* 5.0:1 */\n#err{color:#be123c;font-size:13px;min-height:0;margin-top:6px;text-align:right}      /* 6.4:1 */\n#amount[aria-invalid=true]{border-color:#be123c}\n```\n\n**3. HTML thông báo** (báo cho trình đọc màn hình):\n\n```html\n<div id=\"msg\" role=\"status\" aria-live=\"polite\"></div>\n```\n\n**4. JS** (thay handler `onsubmit`):\n\n```js\n$('f').onsubmit=e=>{\n  e.preventDefault();\n  const amount=+a.value.replace(/\\D/g,''),err=$('err');\n  if(!amount){\n    a.setAttribute('aria-invalid','true');\n    err.textContent='Vui lòng nhập số tiền lớn hơn 0.';\n    $('msg').textContent='';\n    a.focus();\n    return;\n  }\n  a.removeAttribute('aria-invalid');err.textContent='';\n  const list=JSON.parse(localStorage.expenses||'[]');\n  list.push({amount,category:$('cat').value,date:$('date').value,note:$('note').value.trim()});\n  localStorage.expenses=JSON.stringify(list);\n  $('msg').textContent='✔ Đã lưu '+amount.toLocaleString('vi-VN')+' ₫';\n  e.target.reset();$('date').valueAsDate=new Date();\n};\n```\n\nGhi chú:\n- `role=\"alert\"` (lỗi) báo ngay; `role=\"status\"` (thành công) báo nhẹ nhàng. Vùng live phải có sẵn trong DOM trước khi đổi nội dung, nên mình để cả hai div cố định trong HTML.\n- Nhập \"0\" thì `a.value` thành \"0 ₫\" nên `required` của trình duyệt không chặn được, vì vậy cần kiểm tra bằng JS như trên.\n- Mã màu #15803d trên nền trắng khoảng 5.0:1, đạt mức AA (4.5:1) cho chữ cỡ 14px."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Ở lần chạy này, bản sửa gắn for/id cho nhãn, thêm role=status và aria-live cho thông báo, thêm thông báo lỗi riêng cho ô tiền, và đổi màu sang #15803d (5,02:1 theo mình tính). Mình chưa kiểm bằng trình đọc màn hình thật. Cách kiểm nhanh bạn tự làm được: bấm Tab đi qua mọi ô, và bấm vào chữ nhãn xem con trỏ có nhảy vào ô không."
    }
   ]
  },
  {
   "title": "Nguyên tắc 4 – Phản hồi: đang tải, danh sách rỗng và lỗi",
   "steps": [
    {
     "label": "Prompt",
     "prompt": "Viết cho mình một file HTML (có CSS và JS gọn) lấy danh sách khoản chi từ endpoint GET /api/expenses (mỗi khoản có amount, note, createdAt) rồi hiển thị ra trang, cho app chi tiêu cá nhân bằng VND. Dưới 70 dòng, chỉ trả code.",
     "response": "```html\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Chi tiêu cá nhân</title>\n<style>\n  body { font-family: system-ui, sans-serif; background: #f4f6f8; margin: 0; padding: 20px; color: #222; }\n  .wrap { max-width: 480px; margin: 0 auto; }\n  h1 { font-size: 22px; }\n  .total { background: #2e7d32; color: #fff; padding: 14px 16px; border-radius: 10px; margin-bottom: 16px; }\n  .total b { display: block; font-size: 24px; margin-top: 4px; }\n  ul { list-style: none; padding: 0; margin: 0; }\n  li { background: #fff; padding: 12px 14px; border-radius: 8px; margin-bottom: 8px;\n       display: flex; justify-content: space-between; gap: 12px; box-shadow: 0 1px 2px #0001; }\n  .note { font-weight: 600; }\n  .date { font-size: 12px; color: #777; margin-top: 2px; }\n  .amount { color: #c62828; font-weight: 700; white-space: nowrap; }\n  .msg { text-align: center; color: #777; padding: 20px; }\n  .error { color: #c62828; }\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <h1>💸 Chi tiêu cá nhân</h1>\n  <div class=\"total\">Tổng chi<b id=\"total\">0 ₫</b></div>\n  <div id=\"msg\" class=\"msg\">Đang tải...</div>\n  <ul id=\"list\"></ul>\n</div>\n<script>\n  const vnd = n => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);\n  const fmtDate = d => new Date(d).toLocaleString('vi-VN');\n  const esc = s => String(s ?? '').replace(/[&<>\"']/g, c =>\n    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]));\n\n  async function loadExpenses() {\n    const msg = document.getElementById('msg');\n    const list = document.getElementById('list');\n    try {\n      const res = await fetch('/api/expenses');\n      if (!res.ok) throw new Error('HTTP ' + res.status);\n      const items = await res.json();\n      if (!items.length) { msg.textContent = 'Chưa có khoản chi nào.'; return; }\n      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));\n      msg.remove();\n      list.innerHTML = items.map(e => `\n        <li>\n          <div><div class=\"note\">${esc(e.note) || '(Không ghi chú)'}</div>\n          <div class=\"date\">${fmtDate(e.createdAt)}</div></div>\n          <div class=\"amount\">${vnd(e.amount)}</div>\n        </li>`).join('');\n      document.getElementById('total').textContent = vnd(items.reduce((s, e) => s + Number(e.amount || 0), 0));\n    } catch (err) {\n      msg.textContent = 'Không tải được dữ liệu: ' + err.message;\n      msg.classList.add('error');\n    }\n  }\n  loadExpenses();\n</script>\n</body>\n</html>\n```"
    },
    {
     "label": "Cách kiểm: đi qua từng trạng thái",
     "note": "Điểm tốt đáng ghi nhận: cả 3 lần model tự xử lý đủ ba trạng thái (“Đang tải...”, “Chưa có khoản chi nào.”, và lỗi bằng try/catch) dù prompt không nhắc. Chỗ còn hở nằm ở chi tiết, theo đọc code của mình: ô “Tổng chi” hiện “0 ₫” từ đầu và vẫn là “0 ₫” khi danh sách rỗng hay khi lỗi (cả 3 lần), như thể bạn chưa tiêu gì; thông báo lỗi nối thẳng err.message (ví dụ “HTTP 500”, hoặc “fetch failed” khi mất mạng theo Node 22; mình chưa đo câu chữ ở trình duyệt); không có nút thử lại; trạng thái đổi mà không báo cho trình đọc màn hình (không có aria-live ở cả 3 lần)."
    },
    {
     "label": "Prompt sửa",
     "prompt": "Mình nhờ AI viết trang này:\n\n[Dán lại toàn bộ file HTML ở bước 1.]\n\nMình thử thì thấy: khi đang tải, khi danh sách rỗng và khi lỗi thì ô \"Tổng chi\" vẫn hiện \"0 ₫\" như thể bạn chưa tiêu gì; thông báo lỗi hiện nguyên err.message kỹ thuật (ví dụ \"HTTP 500\"); không có cách thử lại; và trình đọc màn hình không được báo khi trạng thái đổi. Sửa các điểm này, chỉ trả các đoạn code thay đổi, không in lại cả file.",
     "response": "Dưới đây là các đoạn thay đổi.\n\n**1. CSS – thêm vào cuối `<style>`**\n\n```css\n  .total.na { background: #78909c; }\n  .msg button { display: block; margin: 12px auto 0; padding: 8px 18px; border: 0;\n                border-radius: 6px; background: #2e7d32; color: #fff; font: inherit; cursor: pointer; }\n  .msg button:focus-visible { outline: 3px solid #1565c0; outline-offset: 2px; }\n```\n\n**2. HTML – thay phần `.total` và `#msg`**\n\n```html\n  <div class=\"total na\">Tổng chi<b id=\"total\">—</b></div>\n  <div id=\"msg\" class=\"msg\" role=\"status\" aria-live=\"polite\">Đang tải...</div>\n  <ul id=\"list\" aria-busy=\"true\"></ul>\n```\n\n(`role=\"status\"` đã ngầm có `aria-live=\"polite\"`; giữ cả hai để tương thích trình đọc cũ. Bỏ `msg.remove()` trong JS để vùng thông báo luôn tồn tại, nếu không trình đọc màn hình sẽ mất vùng live.)\n\n**3. JS – thay toàn bộ hàm `loadExpenses`**\n\n```js\n  async function loadExpenses() {\n    const msg = document.getElementById('msg');\n    const list = document.getElementById('list');\n    const totalBox = document.querySelector('.total');\n    const total = document.getElementById('total');\n\n    // Trạng thái đang tải\n    msg.className = 'msg';\n    msg.textContent = 'Đang tải...';\n    list.setAttribute('aria-busy', 'true');\n    list.innerHTML = '';\n    totalBox.classList.add('na');\n    total.textContent = '—';\n\n    try {\n      const res = await fetch('/api/expenses');\n      if (!res.ok) throw new Error('HTTP ' + res.status);\n      const items = await res.json();\n\n      if (!items.length) {\n        msg.textContent = 'Chưa có khoản chi nào.';\n        return; // tổng vẫn là \"—\", không hiện 0 ₫ gây hiểu nhầm\n      }\n\n      items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));\n      list.innerHTML = items.map(e => `\n        <li>\n          <div><div class=\"note\">${esc(e.note) || '(Không ghi chú)'}</div>\n          <div class=\"date\">${fmtDate(e.createdAt)}</div></div>\n          <div class=\"amount\">${vnd(e.amount)}</div>\n        </li>`).join('');\n      total.textContent = vnd(items.reduce((s, e) => s + Number(e.amount || 0), 0));\n      totalBox.classList.remove('na');\n      msg.textContent = `Đã tải ${items.length} khoản chi.`; // thông báo cho trình đọc\n      msg.style.cssText = 'position:absolute;left:-9999px'; // ẩn khỏi mắt, vẫn đọc được\n    } catch (err) {\n      console.error(err); // giữ chi tiết kỹ thuật cho dev\n      msg.style.cssText = '';\n      msg.className = 'msg error';\n      msg.textContent = 'Không tải được dữ liệu chi tiêu. Vui lòng kiểm tra kết nối và thử lại.';\n      const btn = document.createElement('button');\n      btn.type = 'button';\n      btn.textContent = 'Thử lại';\n      btn.onclick = loadExpenses;\n      msg.appendChild(btn);\n      btn.focus();\n    } finally {\n      list.setAttribute('aria-busy', 'false');\n    }\n  }\n```\n\n**Tóm tắt thay đổi**\n- **Tổng chi:** hiện \"—\" (nền xám) khi đang tải, rỗng hoặc lỗi; chỉ hiện số thật khi có dữ liệu.\n- **Lỗi:** thông báo thân thiện bằng tiếng Việt; chi tiết kỹ thuật chuyển vào `console.error`.\n- **Thử lại:** nút \"Thử lại\" gọi lại `loadExpenses`, tự nhận focus để người dùng bàn phím và trình đọc màn hình tìm thấy ngay.\n- **Trình đọc màn hình:** `role=\"status\"` + `aria-live` thông báo \"Đang tải\", \"Chưa có khoản chi\", lỗi và \"Đã tải N khoản chi\"; `aria-busy` trên danh sách khi đang tải."
    },
    {
     "label": "Điều gì đã đổi",
     "note": "Ở lần chạy này, bản sửa hiện “—” thay vì “0 ₫” khi chưa có số thật, đổi thông báo lỗi sang tiếng Việt dễ hiểu và đưa chi tiết kỹ thuật vào console, thêm nút “Thử lại”, và thêm role=status. Mình đọc lại code, chưa chạy trên trình duyệt với API giả."
    }
   ]
  }
 ]
}
:::
<!-- /BLOCK -->
<!-- BLOCK:out-tieng-viet -->
Prompt mình dùng (chạy hai lần):

```text
Đây là các dòng chữ trong giao diện app chi tiêu cá nhân bằng VND mà mình dịch nhanh từ bản tiếng Anh. Hãy đọc như một người dùng Việt Nam bình thường và cho mình biết dòng nào nghe lạ, khó hiểu hoặc dễ hiểu nhầm, rồi đề xuất bản sửa (mỗi dòng một dòng trả lời):

1. Nút: "Nộp"  (bản gốc: Submit, dùng để lưu một khoản chi)
2. Thông báo: "Bạn đã thành công thêm giao dịch"
3. Lỗi: "Đầu vào không hợp lệ"
4. Nút: "Hủy" (dùng cho nút xóa một khoản chi)
5. Trạng thái rỗng: "Không có dữ liệu"
6. Ô nhập: "Nhập số lượng tiền"
```

Output thật, lần chạy 1 (Claude Sonnet 5.5, 13/12/2026):

```text
1. "Nộp" → nghe như nộp bài/nộp tiền, dễ hiểu nhầm. Sửa: **"Lưu"** (hoặc "Lưu khoản chi").

2. "Bạn đã thành công thêm giao dịch" → cấu trúc ngược, nghe như dịch máy. Sửa: **"Đã thêm giao dịch thành công"** (hoặc gọn hơn: "Đã thêm giao dịch").

3. "Đầu vào không hợp lệ" → "đầu vào" quá kỹ thuật, không rõ sai chỗ nào. Sửa: **"Thông tin không hợp lệ. Vui lòng kiểm tra lại."** (hoặc nói cụ thể: "Số tiền không hợp lệ").

4. "Hủy" cho nút xóa → dễ nhầm với "Hủy bỏ/Đóng" (thoát thao tác), người dùng không biết có xóa thật không. Sửa: **"Xóa"** (hộp xác nhận: "Xóa khoản chi này?" với nút "Xóa" / "Giữ lại").

5. "Không có dữ liệu" → hơi khô, nghe như lỗi hệ thống. Sửa: **"Chưa có khoản chi nào"** (có thể thêm: "Nhấn + để thêm khoản đầu tiên").

6. "Nhập số lượng tiền" → "số lượng" dùng cho đồ vật, không dùng cho tiền. Sửa: **"Nhập số tiền"** (placeholder có thể là "Ví dụ: 50.000").
```

Output thật, lần chạy 2:

```text
1. "Nộp" → **"Lưu"**. "Nộp" nghe như nộp bài hay nộp phạt, không hợp với việc lưu khoản chi.

2. "Bạn đã thành công thêm giao dịch" → **"Đã thêm giao dịch"**. Câu gốc theo cấu trúc tiếng Anh nên gượng. Bản sửa ngắn và tự nhiên hơn. Nếu muốn thân thiện thì dùng "Đã thêm giao dịch thành công".

3. "Đầu vào không hợp lệ" → **"Giá trị bạn nhập không hợp lệ"**. "Đầu vào" là thuật ngữ kỹ thuật, người dùng thường khó hiểu. Tốt hơn nữa là nói rõ lỗi, ví dụ "Vui lòng nhập số tiền hợp lệ".

4. "Hủy" (nút xóa) → **"Xóa"**. "Hủy" dễ hiểu thành "hủy thao tác" hoặc "đóng hộp thoại". Người dùng có thể bấm nhầm và tưởng là không xóa.

5. "Không có dữ liệu" → **"Chưa có khoản chi nào"**. Bản gốc nghe lạnh và như báo lỗi hệ thống. Bản sửa nói đúng ngữ cảnh và có thể thêm gợi ý: "Chưa có khoản chi nào. Bấm + để thêm."

6. "Nhập số lượng tiền" → **"Nhập số tiền"**. "Số lượng" dùng cho đếm đồ vật, không dùng cho tiền. Có thể thêm đơn vị: "Nhập số tiền (₫)".
```
<!-- /BLOCK -->
<!-- BLOCK:callout-tieng-viet -->
::: callout note Hai lần chạy đều bắt đúng mấy lỗi dịch quen thuộc
Ở cả hai lần, Claude đề nghị đổi “Nộp” thành “Lưu”, bỏ “số lượng tiền” để nói “số tiền”, và cảnh báo nút “Hủy” dễ nhầm với đóng hộp thoại khi dùng để xóa. Đây là việc model làm tốt khi bạn đưa câu chữ cụ thể. Nhưng model không biết người dùng của bạn là ai: bạn vẫn nên đọc lại bằng giọng của chính họ, và thử với một người thật nếu được.
:::
<!-- /BLOCK -->
<!-- BLOCK:prompt-thu-ngay -->
```text
Viết cho mình một file HTML (có CSS và JS gọn, dưới 70 dòng) cho form thêm khoản chi của app chi tiêu cá nhân bằng VND, kèm danh sách khoản chi bên dưới. Chỉ trả code.
```

Lưu code vào file (ví dụ `thu.html`), mở bằng trình duyệt, rồi tự làm đủ năm việc kiểm:

```text
1. Bấm phím Tab liên tục: có đi qua mọi ô và nút theo thứ tự hợp lý không? Chỗ đang được chọn có nhìn thấy không?
2. Bấm vào chữ nhãn của một ô nhập: con trỏ có nhảy vào ô không?
3. Phóng to trang 200% (Ctrl/Cmd và dấu +): chữ có bị che hay tràn không?
4. Làm cho danh sách rỗng (xóa hết hoặc mở lần đầu): trang nói gì?
5. Nhập số tiền sai kiểu: "1,5", "50k", chữ cái, để trống rồi bấm Lưu: trang báo gì, bằng câu chữ nào?
```

Sau đó quay lại Claude, kể đúng điều đã thấy ở từng việc (không nói “sửa cho tốt hơn”), và nhờ chỉ trả đoạn code thay đổi.
<!-- /BLOCK -->
<!-- BLOCK:quickcheck -->
::: quickcheck
- id: q1
  prompt: "Trang tổng quan Claude viết có hai con số “đã chi” và “còn lại” cùng cỡ 18px, đứng cạnh nhau. Đây là vấn đề thuộc nguyên tắc nào?"
  options:
    - { text: "Thứ bậc thông tin: người dùng cần biết số nào trước, nhưng trang chưa chỉ ra.", correct: true, explain: "Ở cả 3 lần chạy, hai số chính ngang hàng nhau; người quyết định số nào quan trọng nhất là bạn." }
    - { text: "Tiếp cận: vì thiếu thuộc tính alt.", correct: false, explain: "Trang không có ảnh cần alt; vấn đề ở bố cục và cỡ chữ." }
    - { text: "Phản hồi: vì thiếu trạng thái đang tải.", correct: false, explain: "Trang dùng dữ liệu cứng nên không có tải." }
- id: q2
  prompt: "Form Claude viết có 4 thẻ label, không thẻ nào có for. Hậu quả đúng nhất là gì?"
  options:
    - { text: "Bấm vào nhãn không đưa con trỏ vào ô, và trình đọc màn hình không biết ô đó tên gì.", correct: true, explain: "Đây là lý do WCAG 1.3.1 đòi nhãn gắn được bằng code; thử bằng cách bấm vào chữ nhãn." }
    - { text: "Chỉ ảnh hưởng đến màu sắc của form.", correct: false, explain: "Nhãn không liên quan màu; nó liên quan đến việc gắn nhãn với ô." }
    - { text: "Không ảnh hưởng gì vì trình duyệt tự đoán.", correct: false, explain: "Trình duyệt không tự gắn nhãn với ô chỉ vì chúng nằm gần nhau." }
- id: q3
  prompt: "Khi tải danh sách lỗi hoặc rỗng, trang vẫn hiện “Tổng chi 0 ₫”. Vì sao đây là vấn đề?"
  options:
    - { text: "Người dùng đọc “0 ₫” thành “mình chưa tiêu gì”, trong khi thật ra chưa có dữ liệu hoặc không tải được.", correct: true, explain: "Con số giả này không phải lỗi cú pháp, nên chỉ lộ ra khi bạn tự đi qua các trạng thái." }
    - { text: "Vì “₫” không hiển thị được trên trình duyệt.", correct: false, explain: "Ký hiệu ₫ hiển thị bình thường." }
    - { text: "Vì tổng chi luôn phải bằng 0 khi có lỗi.", correct: false, explain: "Khi không biết, hiện dấu gạch hoặc ẩn đi sẽ trung thực hơn là hiện 0." }
- id: q4
  prompt: "Bạn chạy lại các ví dụ UX của bài và thấy ba trạng thái tải, rỗng, lỗi đều có sẵn. Cách nhìn nào hợp lý nhất?"
  options:
    - { text: "Trong 3 lần thử này, Claude tự xử lý ba trạng thái dù prompt không nhắc; hãy kiểm tiếp ở chi tiết: con số mặc định, câu chữ lỗi, nút thử lại, thông báo cho trình đọc màn hình.", correct: true, explain: "Ở các lần chạy của bài, ba trạng thái đều có nhưng chi tiết vẫn thiếu." }
    - { text: "Không cần kiểm nữa, vì model luôn làm đủ trạng thái.", correct: false, explain: "Chỉ có 3 lần chạy; không khái quát được thành “luôn”." }
    - { text: "Đây là bằng chứng giao diện AI viết không đáng tin.", correct: false, explain: "Trong 3 lần thử này, phần cơ bản (ba trạng thái) đã có; việc của bạn là kiểm phần chi tiết." }
:::
<!-- /BLOCK -->
