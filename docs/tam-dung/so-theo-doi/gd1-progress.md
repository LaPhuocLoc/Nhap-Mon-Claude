# SDD ledger — plan: docs/superpowers/plans/2026-12-13-gd1-nen-va-khoa-1.md
Spec: docs/2026-12-13-lam-lai-khoa-hoc-design.md (reachable). Branch: lam-lai-huong-c. Start: a7b9848.

## Pre-flight scan
| Tasks | Shared file/interface | Finding |
|---|---|---|
| T1→all | ROOT/SITE_DIR/OUT_DIR, relPath | consistent |
| T2→T3 | copyAssets(outDir) | buildSite must call copyAssets — T3 owns the call |
| T3→T4 | RenderContext, renderMarkdown | T4 extends markdown-it setup; consistent |
| T3→T5 | renderPage widgets → `assets/js/<name>.js` | T5 bundle output path matches; T3 emits script tags for that path |
| T4→T5 | quickcheck uses Quiz schema (T5) | CONFLICT: T4 precedes T5 |
| T5→T8 | site/widgets/src + tests | needs vitest config covering site/widgets with jsdom |
| T6→T7→T9 | `_work/` excluded from build+lint; glossary rules bind content | consistent |
| T7→T3 | merge writes frontmatter title/minutes/verified | matches loadCourse requirements |
| T8→T4 | widget container `.widget[data-widget]` + JSON + fallback; mount(el) | bundles auto-mount on DOMContentLoaded |
| T1 self | test vs code | ok |
| T2 self | font vietnamese subset test vs chosen fonts | risk: a fontsource package may lack vietnamese subset |
| T3 self | "4 pages" = site index + course index + 2 lessons | ok |
| T4 self | quickcheck listed but schema not yet available | see ruling R1 |
| T5 self | ok | |
| T6 self | ok | |
| T7 self | ok | |
| T8 self | ok | |
| T9 self | parallel lesson authoring vs "no parallel implementers" | see ruling R3 |
| T10 self | ok | |

## Rulings
- Ruling R1: quickcheck container + its md export move from T4 to T5 (after parseQuiz exists) — dependency order — cost if wrong: none, same code later.
- Ruling R2: vitest config in tools/ also includes ../site/widgets/test/**, environment jsdom for those files — single test command — cost: config tweak.
- Ruling R3: T9 lesson authoring runs as parallel subagents that write only their own lesson's files and do NOT commit; controller commits after merge — files are disjoint — cost if wrong: manual conflict resolution.
- Ruling R4: if a chosen font lacks a vietnamese subset on fontsource, implementer swaps to one that has it (Noto Serif / Literata / Lora for serif) and notes it — spec requires full Vietnamese — cost: font change.
- Ruling R5: user said "làm full luôn" — no check-ins between tasks; push/merge still require the user's OK.

## Tasks
Task 1: complete (commits a7b9848..dcfd483, review clean). Deferred minors: paths.test SITE_DIR assertion not Windows-safe → folded into T2; @types/node ^26 vs Node 22 → folded into T2; duplicate typescript dep root+tools (minor, left); tsconfig include of not-yet-existing site/widgets (harmless).
- Ruling R6: course-1 content prep (outline/facts/blocks/diagrams) starts in parallel with T2–T8, written to git-ignored `.superpowers/k1-prep/` by 3 content agents (no repo writes, no commits); T9 later moves it into `site/courses/.../_work/` — saves wall-clock — cost if wrong: re-shaping prep to final format.
- Ruling R7: widget JSON config shapes fixed in `.superpowers/k1-prep/BRIEF.md` (predict-reveal, markov, embedding-map, memory-span, steer-scenarios); T8 implements exactly these — both sides need one contract — cost: small.
- Ruling R8: "Claude trả lời thế nào" examples must be real `claude -p` runs recorded in facts.md; failures not reproducible are described as patterns, never faked — spec anti-goal on fabricated content.
Task 2: complete (commits dcfd483..80bb967, review clean). Accent "mực tím" #5b3e96 (Ruling R9: accept implementer's pick provisionally; alternatives teal/ink-blue in task-2-report; author can swap later — cost: token change only). Deferred minors: widen side-border regex test; terminal focus outline contrast + overflow clipping; --border-strong/--muted-on-code-bg contrast untested; shiki !important note.
Interfaces for T3+: STYLESHEETS (tools/src/build/assets.ts) link order fonts.css, tokens.css, base.css, components.css under assets/css/; tables wrapped in <div class="table-wrap" role="region" tabindex="0" aria-label>; class contract documented in header comment of site/design/components.css; widgets set data-mounted; quiz states .is-selected/.is-correct/.is-incorrect, .quiz-score.is-passed/.is-failed; callout label <span class="callout-title">.
Task 3: complete (commits 80bb967..ef8ad22, review clean). Deferred minors: malformed lesson filenames silently dropped → T6 lint `ascii-slug` must flag files in lessons/ not matching ^\d+-[a-z0-9-]+\.md$ (except _*); course dir without course.md silently skipped (warn later); unknown fence lang silent; no escaping/prereq tests (add in T5).
Hooks: createMarkdown(highlighter) in tools/src/build/markdown.ts; env = RenderEnv {toc, ctx}; widgets via state.env.ctx.widgets.add(name); courseBody(..., links: CourseLink[]) for quiz link (T5).
- Prep 01–03 done, 04–06 done (k1-prep). VERIFY AT MERGE: claim "all 4 current models return 400 if temperature/top_p/top_k differ from default" (lesson 04 callout) — check Anthropic docs before publishing. Mường Lát population is secondary-source only.
Task 4: minor (deferred): inlined SVG id collisions across figures on one page (prefix ids or lint) — final review triage
Task 4: minor (deferred): default widget fallback hides authoring omission → lint should flag
Task 4: minor (deferred): role=img without aria-labelledby to <title>; `[`-leading fallback parsed as JSON; callout fresh env (no TOC); figure md path unencoded; raw SVG unsanitised (trusted authors); registerComponent must precede createMarkdown (note for T5)
Task 4: fix round 1/5 (1 addressed, 0 open — widget JSON `<` escape; commits 899047c..9f9ff0d)
Task 4: complete (commits ef8ad22..9f9ff0d, review clean after 1 fix round). Extension: registerComponent({name, render, exportMd}) in tools/src/build/components.ts (must be imported before createMarkdown).
Task 5: minor (deferred): blocks/questions length mismatch leaves score hidden (hand-edited markup only); .is-selected redundant with :has; duplicate node:fs import in site.ts; quiz text has no inline markdown; quiz page has no md export
Task 5: fix round 1/5 (2 addressed, 0 open — quiz fieldset/legend + live regions/focus; commits d76117a..7332b22)
Task 5: complete (commits 9f9ff0d..7332b22, review clean after 1 fix round). Minor (deferred): explanations not in live text; components.css header comment stale (div/p→fieldset/legend).
- Prep: 07–09 done (2 of 4 failures in 08 not reproducible → honest notes). Quiz + course.md being authored to k1-prep.
- Ruling R10: model-id lint regex in plan (claude-[a-z]+-…) is too broad (would flag claude-code-action, @anthropic-ai/claude-code); narrow to claude-(fable|opus|sonnet|haiku|instant)-… and claude-<digit>… — plan defect — cost: an old ID pattern outside those families slips through.
Task 6: minor (deferred): banned substring case-insensitive may hit inside words; link regex can't parse URLs with parens; checkCourseFrontmatter duplicates loadCourse
- Ruling R11: drop glossary entry "mô hình → model" (flags ordinary Vietnamese like "mô hình hóa"); keep "model" preference as a style.md note — cost: some inconsistency may slip through.
Task 6: fix round 1/5 (3 addressed, 0 open — MODEL_RE narrowed (R10), glossary mô hình removed (R11), quiz.yaml via parseQuiz; commits c5ffbfa..f7c9440)
Task 6: complete (commits 7332b22..f7c9440, review clean after 1 fix round).
Task 7: minor (deferred): sanitizer strips <!-- -->/[F#] inside agy-written code; unclosed <!-- left; slug args not validated; Windows .cmd shim / argv length for agy; --all draft existing = FAIL not SKIP; prompt-length test weak
Task 7: fix round 1/5 (3 addressed, 0 open — blocks byte-identical, malformed-placeholder tests, unbalanced markers; commits b135242..b91abce)
Task 7: complete (commits f7c9440..b91abce, review clean after 1 fix round). Minor (deferred): merged output may lack final newline; uppercase-id BLOCK marker not balance-checked.
- Ruling R12: widget-specific CSS goes to new site/design/widgets.css appended to STYLESHEETS (after components.css) — keeps components.css focused — cost: one more stylesheet request.
- Factcheck k1: 113 ĐÚNG, 0 SAI, 6 KHÔNG RÕ, 24 CẦN SỬA CÁCH NÓI (files .superpowers/k1-prep/*/factcheck.md). All 6 priority claims confirmed.
- Ruling R13: courses 1–3 require only a claude.ai account (Free works, features vary by plan); "Pro trở lên" applies from course 4 — factcheck shows Free has web search/code exec/memory/Projects — cost: none.
- Ruling R14: block ids are [a-z0-9-] only (content 07–09 used underscores → normalized); BRIEF for later courses must say so — cost: none.
- Ruling R15: glossary keeps only true mistranslations (mã thông báo, lời nhắc, ảo tưởng, tác tử, tác tử con, móc nối, tệp, tập tin); removed context-dependent ordinary words (công cụ, kỹ năng, cửa sổ ngữ cảnh) that produced 47 false positives on natural agy prose — cost: editor must check "tool vs công cụ" by hand.
- Ruling R16: embedding-map uses Euclidean distance on the 2D map by default (R7 said cosine) — lesson 05 teaches spatial proximity ("bấm vào giữa cụm", "khoảng trống giữa hai cụm") and never mentions cosine; cosine misgroups these coords — cost: lesson must not claim cosine.
- Defect found by T8 (outside its diff): on ≥60rem `.main` and `.sidebar` both order 0 → lesson content renders in the sidebar column. Must fix before T10 (folded into T8 fix round).
Task 8: complete (commit 5048b2e, review clean). Minor (deferred→folded into T10 fix): markov focus loss after keyboard pick; steer tab keydown ignores modifiers; steer tab accessible names; memory-span no teardown; "both" interpretation slightly confident; tests depend on lesson content.
T10 browser check (controller): CONFIRMED layout bug at 1280px — lesson content in narrow left column, lesson list in wide column; sidebar minutes on separate line read as next lesson's. Sent to T8 implementer as T10 fix (layout + 3 a11y minors).
- Ruling R17: widgets stay at prose width (--measure 683px), no breakout — consistent reading column — cost: wide markov table slightly tighter.
Task 9: complete (content commit 5bb209f; edits + factcheck applied). Task 10: complete (browser 1280/375 + no-JS checks pass; retro + build committed).
Task 10: minor (deferred): '..' double period before Sai/Đúng in no-JS quiz/quickcheck details (option text ends with '.')
Final review (opus): With fixes. 0 Critical, 8 Important, many minors; full report kept in controller context and copied to final-findings.md.
- Ruling R18: quickcheck per lesson relaxed from plan's 1–3 to 1–6 questions (spec only requires "có câu kiểm tra nhanh"; course-1 lessons have 3–6, useful practice for self-study); lint enforces exactly one quickcheck block per lesson with 1–6 questions — cost: slightly longer lessons.
- Ruling R19: course-2 4D terms = Giao việc / Mô tả / Thẩm định / Chịu trách nhiệm (agent A's reasoning: Ủy thác sounds legal/financial, Phân định = draw boundaries, Tận tâm = diligence-as-effort); slugs 03-giao-viec, 05-tham-dinh-code, 06-tham-dinh-trai-nghiem, 07-chiu-trach-nhiem — cost: none yet.
- NOTE for author: 4D framework is CC BY-NC-SA 4.0 (NonCommercial, ShareAlike) — matters if the course is sold.
Final review fix wave: commits 4106bba..666585b (8 commits, all 18 items).
Final fix wave re-review: all 18 ADDRESSED, no new Critical/Important. GĐ1 COMPLETE (HEAD 94088a9).
Final: minor (deferred): quiz.yaml links rendered but not resolved/linted; nested-bracket link text not handled by export/lint; failed swap can leave outDir missing; temp build dir not gitignored; guides not linted (→ GĐ2 T2); no source-relative link to quiz.html/home.
