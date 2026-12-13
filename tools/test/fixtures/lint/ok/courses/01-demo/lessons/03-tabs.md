---
title: Bài ba
minutes: 5
verified: 2026-12-13
---
Chạy thử.

::: os-tabs
@macos ✓ 2026-12-14
```bash
pnpm dev
```

@windows ✓ CI
```powershell
pnpm dev
```
:::

:::: os-tabs
@macos ✓ 2026-12-14
Chạy lệnh:

::: terminal captures/chay.txt
:::

@windows chưa kiểm thử
Mở PowerShell.
::::

Ví dụ cú pháp (nằm trong code nên lint bỏ qua):

```text
::: os-tabs
@macos thiếu nhãn
:::

::: terminal captures/khong-co.txt
:::
```

::: terminal captures/chay.txt
Dòng cuối báo mọi test qua.
:::

::: quickcheck
- id: q1
  prompt: "Câu hỏi?"
  options:
    - { text: "A", correct: true, explain: "Đúng. Vì A." }
    - { text: "B", explain: "Sai. Vì B." }
    - { text: "C", explain: "Sai. Vì C." }
:::
