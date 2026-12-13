---
title: Bài một
minutes: 5
verified: 2026-12-13
---
Dùng `claude-opus-5-5` và `claude-haiku-5-5`. Mở file `tệp.txt` (trong code thì được).

```
tệp, tác tử, claude-opus-5-5
```

Xem [bài hai](02-hai.md) và [sơ đồ](../diagrams/a.svg) và [web](https://example.com) và [mục](#muc).

::: figure diagrams/a.svg
Sơ đồ A.
:::

::: figure diagrams/b.svg
Sơ đồ B.
:::

::: widget demo
Đoạn thay thế khi tắt JS.

{"a": 1}
:::

::: quickcheck
- id: q1
  prompt: "Câu hỏi?"
  options:
    - { text: "A", correct: true, explain: "Đúng. Vì A." }
    - { text: "B", explain: "Sai. Vì B." }
    - { text: "C", explain: "Sai. Vì C." }
:::
