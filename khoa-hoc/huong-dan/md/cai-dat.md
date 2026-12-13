# Hướng dẫn cài đặt

## Trang này giúp bạn làm gì

Đây là trang hướng dẫn cài đặt dùng chung cho cả lộ trình học, áp dụng từ khóa 4 (Claude Code nhập môn) trở đi. Làm xong trang này một lần, bạn sẽ dùng được cho các khóa thực hành tiếp theo mà không phải cài lại từ đầu.

Sau khi hoàn thành các bước bên dưới, máy của bạn sẽ có sẵn Git, Node.js, pnpm và Claude Code chạy được trong terminal, đã đăng nhập bằng tài khoản gói Pro trở lên. Riêng VS Code là phần mềm tùy chọn, bạn có thể cài thêm nếu muốn.

Trong toàn bộ bài này, mình dùng lệnh cho macOS làm chính; nếu dùng Windows, bạn sẽ chạy lệnh trong PowerShell. Mọi phần có cả hai hệ điều hành đều được xếp gọn theo từng tab, kèm nhãn cho biết lệnh đó đã được mình kiểm thử thật trên máy hay chưa.

> [!NOTE]
> **Nhãn kiểm thử trên mỗi tab**
>
> Nhãn cạnh tên hệ điều hành cho biết lệnh trong tab đã được kiểm thử ở đâu: `✓ <ngày>` là chạy thật trên máy của mình vào ngày đó, `✓ CI` là chạy trong CI, `chưa kiểm thử` là chưa chạy. Với trang này, lệnh cài đặt được chép nguyên văn từ tài liệu chính thức nên mình để `chưa kiểm thử`. Chỉ các lệnh kiểm tra phiên bản ở mục cuối được chạy thật trên macOS.

Mọi lệnh cài đặt nằm trong khung mã hoặc tab ở các mục sau, không nằm trong phần chữ, để bạn sao chép cho chính xác.

## Bạn cần gì cho từng khóa

Nếu bạn đang học khóa 1 đến khóa 3, bạn chưa cần cài bất kỳ công cụ nào trên trang này. Ba khóa đầu chỉ dùng trực tiếp trên web `claude.ai` (gói Free vẫn học được, dù một số tính năng có thể khác nhau tùy gói).

Từ khóa 4 đến khóa 7, bạn cần gói trả phí từ Pro trở lên (Pro, Max, Ultra, Team hoặc Enterprise), vì gói Free không có Claude Code. Ngoài việc cài các công cụ ở dưới, bạn không cần tạo hay nạp thêm API key cho các khóa này.

Đến khóa 8, API key mới xuất hiện như một lựa chọn thêm, chỉ dùng khi bạn muốn chạy phần thực hành gọi API.

| Khóa | Bạn cần | Cài trên máy |
| --- | --- | --- |
| 1 đến 3 | Tài khoản claude.ai; gói Free học được, tính năng có thể khác theo gói | Không cần cài gì |
| 4 đến 7 (sắp ra mắt) | Gói Claude Pro trở lên và Claude Code; không cần API key | Git, Node.js 22 hoặc 24, pnpm, Claude Code (VS Code là tùy chọn) |
| 8 (sắp ra mắt) | Như khóa 4 đến 7; API key là tùy chọn, chỉ cần nếu bạn muốn chạy phần thực hành gọi API | Như khóa 4 đến 7 |

Trước khi cài, bạn kiểm tra nhanh xem máy có đáp ứng yêu cầu tối thiểu dưới đây không.

> [!NOTE]
> **Yêu cầu máy tối thiểu của Claude Code**
>
> - macOS 13.0 trở lên, hoặc Windows 10 phiên bản 1809 trở lên (hoặc Windows Server 2019 trở lên).
> - RAM 4 GB trở lên, bộ xử lý x64 hoặc ARM64.
> - Có kết nối internet.

## Cài Git, Node.js và pnpm

Trước khi cài Claude Code, bạn cần ba công cụ nền:

- **Git**: dùng để tải về và theo dõi các thay đổi của bộ code thực hành.
- **Node.js**: môi trường để chạy ứng dụng web trên máy của bạn. Khóa học dùng Node 22 hoặc 24 (bản LTS, tức phiên bản hỗ trợ dài hạn).
- **pnpm**: công cụ tải và quản lý các thư viện đi kèm của ứng dụng.

Hãy cài Node.js trước pnpm. Trên Windows, pnpm được cài thông qua npm (đi kèm khi bạn cài Node.js), vì Windows Defender đôi khi chặn bản cài chạy độc lập. Bạn không cần cài thêm Python hay công cụ biên dịch C/C++.

> [!WARNING]
> **Chọn đúng bản Node.js**
>
> Trang https://nodejs.org/en/download hiện mặc định hiển thị một bản LTS mới hơn (vào ngày 13/12/2026 là v26.15.0). Khóa học được kiểm thử trên Node 22, nên hãy chọn Node 22 hoặc 24 từ trang tải thay vì bản mặc định.

Một lưu ý hay bị quên: cài xong mỗi công cụ, hãy đóng cửa sổ terminal cũ và mở cửa sổ mới, để máy nhận đường dẫn của công cụ vừa cài.

**macOS** (chưa kiểm thử)

**Git.** Dùng bản Git của Apple trong Command Line Tools:

```bash
xcode-select --install
```

Lệnh này mở một hộp thoại của macOS, bạn cần xác nhận cài đặt trong hộp thoại đó.

Nếu bạn đã dùng Homebrew, `brew install git` cũng được.

**Node.js.** Mở https://nodejs.org/en/download, chọn Node 22 hoặc 24 (bản LTS), tải bộ cài cho macOS và chạy nó.

**pnpm.** Cài sau khi Node.js xong:

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

Sau đó mở cửa sổ terminal mới.

**Windows (PowerShell)** (chưa kiểm thử)

Mở PowerShell (không cần chạy bằng quyền Administrator).

**Git.** Dùng winget:

```powershell
winget install --id Git.Git -e --source winget
```

Gói winget này không do dự án Git for Windows duy trì, nên có thể không phải bản mới nhất. Nếu muốn bản mới nhất, tải bộ cài từ https://git-scm.com/install/windows. Khi cài, giữ nguyên các lựa chọn mặc định và đảm bảo Git được thêm vào PATH ("Add to PATH").

**Node.js.** Mở https://nodejs.org/en/download, chọn Node 22 hoặc 24 (bản LTS), tải bộ cài Windows Installer (`.msi`) và chạy nó.

**pnpm.** Cài bằng npm, vì tài liệu của pnpm khuyên cách này trên Windows (Windows Defender đôi khi chặn bản cài chạy độc lập):

```powershell
npm install -g pnpm@latest
```

**Lưu ý trước khi chạy lệnh trên.** Trên máy Windows mới, chạy `npm` trong PowerShell thường báo `running scripts is disabled on this system`. Hãy chạy trước lệnh `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`, hoặc dùng `npm.cmd install -g pnpm@latest` thay cho lệnh trên. Các lệnh `pnpm ...` về sau cũng cần chính sách này (hoặc gọi `pnpm.cmd`). Chi tiết ở mục [PowerShell chặn script](#powershell-chan-script-loi-dau-tien-tren-windows).

Sau đó mở cửa sổ PowerShell mới.

## Cài Claude Code

Bạn cài Claude Code bằng bộ cài chính thức (native installer). Cách cài này không cần Node.js, và trên Windows cũng không đòi bạn mở terminal bằng quyền Administrator.

Lệnh cài không hiện tiến trình khi đang tải, nên trông có thể như bị đứng. Bạn cứ đợi lệnh chạy xong, rồi mở cửa sổ terminal mới. Với bản cài này, Claude Code tự cập nhật ở chế độ nền.

Nếu bạn dùng Windows, nên có Git for Windows (đã cài ở bước trên) để Claude Code dùng được công cụ Bash. Nếu chưa có, Claude Code chạy lệnh bằng PowerShell.

**macOS** (chưa kiểm thử)

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**Windows (PowerShell)** (chưa kiểm thử)

Chạy lệnh này trong PowerShell (dấu nhắc có chữ `PS`), không phải CMD:

```powershell
irm https://claude.ai/install.ps1 | iex
```

## Đăng nhập Claude Code

Để đăng nhập, bạn gõ `claude` trong terminal. Lần đầu chạy, Claude Code mở trình duyệt để bạn đăng nhập bằng tài khoản claude.ai có gói Pro trở lên. Với khóa 4 đến khóa 7, bạn chỉ cần đăng nhập như vậy, không cần API key.

Khi bạn xác nhận xong trên trình duyệt, terminal hiện dòng `Login successful`. Nhấn Enter là bắt đầu dùng được.

```bash
claude
```

> [!WARNING]
> **Máy bạn đã đặt ANTHROPIC_API_KEY?**
>
> Nếu biến môi trường `ANTHROPIC_API_KEY` đang có trên máy và bạn đồng ý khi Claude Code hỏi, nó sẽ dùng key đó thay cho gói đăng ký của bạn. Từ khóa 4 đến 7 bạn không cần key này. Để quay về gói đăng ký, bỏ biến đó khỏi môi trường (trên macOS: `unset ANTHROPIC_API_KEY`), rồi gõ `/status` trong Claude Code để xem nó đang dùng cách đăng nhập nào.

## Cài VS Code (tùy chọn)

VS Code là một trình soạn thảo code. Bạn vẫn học được khóa 4 khi không có nó, nên bước này là tùy chọn. Mình vẫn khuyên cài vì nó giúp bạn mở thư mục, đọc file và xem code Claude viết ra dễ hơn so với chỉ nhìn cửa sổ dòng lệnh.

**macOS** (chưa kiểm thử)

Tải bản `.dmg` từ https://code.visualstudio.com/download, mở nó và kéo Visual Studio Code vào thư mục Applications.

Để gõ `code .` mở thư mục hiện tại từ terminal: mở VS Code, nhấn Cmd+Shift+P, chạy lệnh "Shell Command: Install 'code' command in PATH" (tên có thể khác một chút giữa các phiên bản), rồi mở terminal mới.

**Windows (PowerShell)** (chưa kiểm thử)

Tải bản User Setup từ https://code.visualstudio.com/download và chạy. Bản này không cần quyền Administrator. Bộ cài thêm VS Code vào PATH; ở bước "Select Additional Tasks", đừng bỏ chọn "Add to PATH".

Sau khi cài, mở PowerShell mới và chạy `code --version` để kiểm tra.

## Kiểm tra mọi thứ đã cài xong

Mở một cửa sổ terminal mới và chạy bốn lệnh kiểm tra phiên bản cho Claude Code, Node.js, pnpm và Git. Cả bốn lệnh phải in ra số phiên bản, không báo lỗi không tìm thấy lệnh, và Node.js phải là bản 22 hoặc 24.

Kết quả trên macOS dưới đây là output mình chạy thật ngày 13/12/2026. Số phiên bản trên máy bạn có thể khác. Phần Windows chưa được kiểm thử.

**macOS** (✓ 2026-12-13)

```console
$ claude --version
2.1.339 (Claude Code)
```

```console
$ node -v
v22.23.3
```

```console
$ pnpm -v
12.18.0
```

```console
$ git --version
git version 2.54.0 (Apple Git-157)
```

**Windows (PowerShell)** (chưa kiểm thử)

Chạy bốn lệnh này trong PowerShell mới:

```powershell
claude --version
node -v
pnpm -v
git --version
```

Kết quả mong đợi: mỗi lệnh in ra một số phiên bản, với `claude --version` có dạng `2.1.339 (Claude Code)` (số có thể khác).

## Khi gặp lỗi

Có bốn nhóm lỗi hay gặp khi cài. Bạn tìm đúng triệu chứng máy mình đang gặp.

### Lệnh báo không tìm thấy (PATH chưa cập nhật)

Triệu chứng: bạn gõ lệnh kiểm tra nhưng terminal báo `command not found: claude` (trên macOS) hoặc `'claude' is not recognized` (trên Windows).

Nghĩa là thư mục chứa công cụ vừa cài chưa nằm trong danh sách đường dẫn (PATH) của cửa sổ terminal hiện tại. Việc đầu tiên: đóng cửa sổ đó và mở một terminal mới. Nếu vẫn chưa được, làm theo các bước bên dưới.

**macOS** (chưa kiểm thử)

Kiểm tra bộ cài đã đặt `claude` vào đúng chỗ chưa:

```bash
ls -la ~/.local/bin/claude
```

Nếu có, kiểm tra thư mục đó có trong PATH không:

```bash
echo $PATH | tr ':' '\n' | grep -Fx "$HOME/.local/bin"
```

Nếu lệnh trên không in gì, thêm nó vào cấu hình zsh (macOS dùng zsh mặc định) rồi nạp lại:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

Rồi chạy lại `claude --version`.

**Windows (PowerShell)** (chưa kiểm thử)

Kiểm tra bộ cài đã đặt `claude.exe` vào đúng chỗ chưa:

```powershell
Test-Path "$env:USERPROFILE\.local\bin\claude.exe"
```

Nếu kết quả là `True`, kiểm tra thư mục đó có trong PATH không:

```powershell
$env:PATH -split ';' | Select-String '\.local\\bin'
```

Nếu lệnh trên không in gì, thêm nó vào PATH của người dùng:

```powershell
$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', "$currentPath;$env:USERPROFILE\.local\bin", 'User')
```

Đóng và mở lại terminal, rồi chạy lại `claude --version`.

Nếu terminal của bạn nằm bên trong một trình soạn thảo (ví dụ VS Code), nó lấy PATH từ trình soạn thảo đó: hãy thoát hẳn và mở lại trình soạn thảo.

### PowerShell chặn script: lỗi đầu tiên trên Windows

Triệu chứng: khi chạy `npm` hoặc `pnpm`, PowerShell báo `running scripts is disabled on this system`.

Lỗi này chỉ có trên Windows, và trên máy mới bạn nên chờ gặp nó ngay ở bước cài pnpm, không phải trường hợp hiếm. Chính sách thực thi (execution policy) của PowerShell đang chặn các file script `.ps1`, mà npm tạo ra làm launcher cho các lệnh cài qua npm. Chính sách này không ảnh hưởng tới bộ cài Claude Code ở trên. Bạn có hai cách xử lý, ngay bên dưới. Cả `npm` lẫn mọi lệnh `pnpm ...` sau này đều cần chính sách này, nên cách đầu (đổi chính sách một lần) tiện hơn.

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Lệnh này chỉ đổi chính sách cho tài khoản Windows của bạn (`-Scope CurrentUser`), không đổi cho cả máy. `RemoteSigned` cho phép chạy script do bạn tự viết trên máy, còn script tải từ internet thì phải có chữ ký. Nếu máy do công ty quản lý, Group Policy có thể ghi đè lệnh này; khi đó hãy hỏi bộ phận IT.

Cách khác không đổi chính sách: gọi bản `.cmd` của lệnh, ví dụ `npm.cmd` thay cho `npm`.

### Mạng công ty và proxy

Triệu chứng: bạn làm đúng các bước nhưng bộ cài hoặc Claude Code không kết nối ra ngoài được khi đang dùng mạng công ty có proxy hoặc tường lửa.

Claude Code đọc các biến môi trường proxy chuẩn như `HTTPS_PROXY`, `HTTP_PROXY` và `NO_PROXY`. Nếu mạng công ty dùng chứng chỉ CA riêng hoặc chặn một số địa chỉ, bạn cần khai báo thêm như ví dụ bên dưới.

**macOS** (chưa kiểm thử)

Đặt biến môi trường trước khi chạy `claude`. Địa chỉ dưới đây chỉ là ví dụ, hãy thay bằng địa chỉ proxy của công ty:

```bash
export HTTPS_PROXY=http://proxy.example.com:8080
```

Nếu công ty dùng chứng chỉ CA riêng, trỏ Claude Code tới file chứng chỉ:

```bash
export NODE_EXTRA_CA_CERTS=/path/to/ca-cert.pem
```

**Windows (PowerShell)** (chưa kiểm thử)

Trong PowerShell, đặt biến cho phiên hiện tại:

```powershell
$env:HTTPS_PROXY = "http://proxy.example.com:8080"
```

Viết địa chỉ proxy dưới dạng URL đầy đủ, có `http://`. Claude Code không hỗ trợ proxy SOCKS. Nếu proxy của công ty chặn mạng, nhờ IT cho phép các địa chỉ `api.anthropic.com`, `claude.ai`, `platform.claude.com` và `downloads.claude.ai` (bộ cài và cập nhật dùng địa chỉ cuối). Nếu công ty dùng đăng nhập một lần (SSO), thêm `sso.claude.com`. Danh sách đầy đủ nằm ở https://code.claude.com/docs/en/network-config. Để xem cấu hình có được nạp không, gõ `/status` trong Claude Code.

### Đăng nhập không được

Triệu chứng: bạn chạy `claude` nhưng trình duyệt không tự mở, mã đăng nhập bị báo thiếu, hoặc đăng nhập xong lại gặp lỗi `403`. Các cách xử lý ở ngay dưới đây.

- Trình duyệt không tự mở: nhấn `c` để chép đường dẫn đăng nhập, rồi dán vào trình duyệt.
- Báo "That doesn't look like the full code": chép toàn bộ mã đăng nhập từ trình duyệt, kể cả dấu `#` ở giữa, rồi dán lại.
- Đăng nhập mãi không được và chưa rõ nguyên nhân: gõ `/logout`, đóng Claude Code, chạy lại `claude` và đăng nhập từ đầu.
- Báo `API Error: 403 Request not allowed` sau khi đăng nhập: kiểm tra gói của bạn còn hiệu lực ở https://claude.ai/settings. Proxy của công ty cũng có thể gây lỗi này.

## Nguồn

Các lệnh trên trang này lấy từ tài liệu chính thức. Tài liệu có thể đổi theo thời gian; nếu thấy khác với trang này, hãy làm theo tài liệu chính thức.

> [!IMPORTANT]
> **Nguồn và ngày tra**
>
> Tra ngày 13/12/2026. Các lệnh cài đặt Claude Code, lệnh đăng nhập, cách xử lý PATH và proxy lấy từ tài liệu Claude Code; phần còn lại lấy từ tài liệu của từng công cụ.
>
> - Claude Code, cài đặt và yêu cầu hệ thống: https://code.claude.com/docs/en/setup
> - Claude Code, đăng nhập: https://code.claude.com/docs/en/authentication
> - Claude Code, xử lý lỗi cài đặt và đăng nhập: https://code.claude.com/docs/en/troubleshoot-install
> - Claude Code, proxy và mạng công ty: https://code.claude.com/docs/en/network-config
> - Git, macOS: https://git-scm.com/install/mac
> - Git, Windows: https://git-scm.com/install/windows
> - Node.js: https://nodejs.org/en/download
> - Corepack: https://github.com/nodejs/corepack
> - pnpm: https://pnpm.io/installation
> - VS Code, macOS: https://code.visualstudio.com/docs/setup/mac
> - VS Code, Windows: https://code.visualstudio.com/docs/setup/windows
> - PowerShell execution policy (Microsoft): https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies
