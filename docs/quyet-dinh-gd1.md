# Quyết định và lỗi nhỏ để lại — GĐ1

Tự động trích từ sổ theo dõi điều phối (ledger) ngày 13/12/2026. Mỗi quyết định ghi: đã quyết gì — vì sao — mất gì nếu sai.

## Quyết định (Rulings)
- ## Rulings
- Ruling R1: quickcheck container + its md export move from T4 to T5 (after parseQuiz exists) — dependency order — cost if wrong: none, same code later.
- Ruling R2: vitest config in tools/ also includes ../site/widgets/test/**, environment jsdom for those files — single test command — cost: config tweak.
- Ruling R3: T9 lesson authoring runs as parallel subagents that write only their own lesson's files and do NOT commit; controller commits after merge — files are disjoint — cost if wrong: manual conflict resolution.
- Ruling R4: if a chosen font lacks a vietnamese subset on fontsource, implementer swaps to one that has it (Noto Serif / Literata / Lora for serif) and notes it — spec requires full Vietnamese — cost: font change.
- Ruling R5: user said "làm full luôn" — no check-ins between tasks; push/merge still require the user's OK.
- Ruling R6: course-1 content prep (outline/facts/blocks/diagrams) starts in parallel with T2–T8, written to git-ignored `.superpowers/k1-prep/` by 3 content agents (no repo writes, no commits); T9 later moves it into `site/courses/.../_work/` — saves wall-clock — cost if wrong: re-shaping prep to final format.
- Ruling R7: widget JSON config shapes fixed in `.superpowers/k1-prep/BRIEF.md` (predict-reveal, markov, embedding-map, memory-span, steer-scenarios); T8 implements exactly these — both sides need one contract — cost: small.
- Ruling R8: "Claude trả lời thế nào" examples must be real `claude -p` runs recorded in facts.md; failures not reproducible are described as patterns, never faked — spec anti-goal on fabricated content.
- Task 2: complete (commits dcfd483..80bb967, review clean). Accent "mực tím" #5b3e96 (Ruling R9: accept implementer's pick provisionally; alternatives teal/ink-blue in task-2-report; author can swap later — cost: token change only). Deferred minors: widen side-border regex test; terminal focus outline contrast + overflow clipping; --border-strong/--muted-on-code-bg contrast untested; shiki !important note.
- Ruling R10: model-id lint regex in plan (claude-[a-z]+-…) is too broad (would flag claude-code-action, @anthropic-ai/claude-code); narrow to claude-(fable|opus|sonnet|haiku|instant)-… and claude-<digit>… — plan defect — cost: an old ID pattern outside those families slips through.
- Ruling R11: drop glossary entry "mô hình → model" (flags ordinary Vietnamese like "mô hình hóa"); keep "model" preference as a style.md note — cost: some inconsistency may slip through.
- Ruling R12: widget-specific CSS goes to new site/design/widgets.css appended to STYLESHEETS (after components.css) — keeps components.css focused — cost: one more stylesheet request.
- Ruling R13: courses 1–3 require only a claude.ai account (Free works, features vary by plan); "Pro trở lên" applies from course 4 — factcheck shows Free has web search/code exec/memory/Projects — cost: none.
- Ruling R14: block ids are [a-z0-9-] only (content 07–09 used underscores → normalized); BRIEF for later courses must say so — cost: none.
- Ruling R15: glossary keeps only true mistranslations (mã thông báo, lời nhắc, ảo tưởng, tác tử, tác tử con, móc nối, tệp, tập tin); removed context-dependent ordinary words (công cụ, kỹ năng, cửa sổ ngữ cảnh) that produced 47 false positives on natural agy prose — cost: editor must check "tool vs công cụ" by hand.
- Ruling R16: embedding-map uses Euclidean distance on the 2D map by default (R7 said cosine) — lesson 05 teaches spatial proximity ("bấm vào giữa cụm", "khoảng trống giữa hai cụm") and never mentions cosine; cosine misgroups these coords — cost: lesson must not claim cosine.
- Ruling R17: widgets stay at prose width (--measure 683px), no breakout — consistent reading column — cost: wide markov table slightly tighter.
- Ruling R18: quickcheck per lesson relaxed from plan's 1–3 to 1–6 questions (spec only requires "có câu kiểm tra nhanh"; course-1 lessons have 3–6, useful practice for self-study); lint enforces exactly one quickcheck block per lesson with 1–6 questions — cost: slightly longer lessons.
- Ruling R19: course-2 4D terms = Giao việc / Mô tả / Thẩm định / Chịu trách nhiệm (agent A's reasoning: Ủy thác sounds legal/financial, Phân định = draw boundaries, Tận tâm = diligence-as-effort); slugs 03-giao-viec, 05-tham-dinh-code, 06-tham-dinh-trai-nghiem, 07-chiu-trach-nhiem — cost: none yet.

## Lỗi nhỏ để lại (deferred minors)
- Task 4: minor (deferred): inlined SVG id collisions across figures on one page (prefix ids or lint) — final review triage
- Task 4: minor (deferred): default widget fallback hides authoring omission → lint should flag
- Task 4: minor (deferred): role=img without aria-labelledby to <title>; `[`-leading fallback parsed as JSON; callout fresh env (no TOC); figure md path unencoded; raw SVG unsanitised (trusted authors); registerComponent must precede createMarkdown (note for T5)
- Task 5: minor (deferred): blocks/questions length mismatch leaves score hidden (hand-edited markup only); .is-selected redundant with :has; duplicate node:fs import in site.ts; quiz text has no inline markdown; quiz page has no md export
- Task 6: minor (deferred): banned substring case-insensitive may hit inside words; link regex can't parse URLs with parens; checkCourseFrontmatter duplicates loadCourse
- Task 7: minor (deferred): sanitizer strips <!-- -->/[F#] inside agy-written code; unclosed <!-- left; slug args not validated; Windows .cmd shim / argv length for agy; --all draft existing = FAIL not SKIP; prompt-length test weak
- Task 10: minor (deferred): '..' double period before Sai/Đúng in no-JS quiz/quickcheck details (option text ends with '.')
- Final: minor (deferred): quiz.yaml links rendered but not resolved/linted; nested-bracket link text not handled by export/lint; failed swap can leave outDir missing; temp build dir not gitignored; guides not linted (→ GĐ2 T2); no source-relative link to quiz.html/home.
