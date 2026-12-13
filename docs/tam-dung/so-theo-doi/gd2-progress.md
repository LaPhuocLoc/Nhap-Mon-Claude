# SDD ledger — plan: docs/superpowers/plans/2026-12-13-gd2-pocket-ledger-va-khoa-4.md
Spec: docs/2026-12-13-lam-lai-khoa-hoc-design.md. Branch lam-lai-huong-c. Start: 586ba3d. GĐ1 rulings carried: docs/quyet-dinh-gd1.md.

## Pre-flight scan
| Tasks | Shared | Finding |
|---|---|---|
| T1→T6 | os-tabs/terminal syntax, captures/ | consistent |
| T2→T6 | guides link `../../guides/cai-dat.md` → huong-dan/ | resolver exists; guides not linted yet |
| T3→T4 | labs/pocket-ledger nested repo, tests/, checks/ | T4 owns .gitignore entry but T3 creates the nested repo first |
| T4→build | lab:pack writes zip into khoa-hoc/… | CONFLICT: build swaps khoa-hoc wholesale → zip would be deleted |
| T4→T5 | bundle tags *-solution | consistent |
| T3→T6 | captures need running app + lab | T6 after T3/T4 |
| T1 self | ok | |
| T3 self | large (app+design+data+check) | model: opus |
| T4 self | writes solutions per stage | model: opus |

## Rulings
- Ruling G2-R1: T3 adds `labs/pocket-ledger/` to .gitignore when creating the nested repo — order dependency — cost: none.
- Ruling G2-R2: downloads live in source `site/courses/04-claude-code-nhap-mon/downloads/` (lab:pack writes pocket-ledger.zip there) and the build copies each course's `downloads/` into output — build wipes khoa-hoc each run — cost: a binary zip in the source tree.
- Ruling G2-R3: GĐ1 final-review leftovers folded into T1: lint scans site/guides; quiz.yaml links resolved+linted like quickcheck; temp build dir `.khoa-hoc.dang-build-*` gitignored — cheap, prevents drift — cost: none.
- Ruling G2-R4: CI workflow (T5) is created and validated locally only; running it needs the author's OK to push the branch — push is outward-facing — cost: Windows verification deferred.

## Tasks
## STATE at usage-limit stop (13/12/2026)
- GĐ2 T1 (os-tabs/terminal/capture) dispatched; may be partially done — check git log after ddd71f4 and task-1-report.md before re-dispatching.
- GĐ3 course 3: lessons merged + committed; 3 editors were running on lessons (edit-notes-a/b/c in .superpowers/k3-prep) — re-run lint, finish edits, commit, build.
- GĐ3 course 2: apply-factcheck + move to site/courses/02-tu-duy-lam-chu-ai was running — verify _work/ complete, then `pnpm write draft 02-tu-duy-lam-chu-ai --all`, merge, edit (EDIT-BRIEF), lint, build, commit.
- Next after that: GĐ2 T2–T7 (guides, pocket-ledger app, stages, CI, course 4), then GĐ4–GĐ9 per docs/superpowers/plans/2026-12-13-lo-trinh-tong.md.
- AUTHOR DECISION (resume): course is completely free → CC BY-NC-SA ok (ShareAlike: our 4D adaptations should also be CC BY-NC-SA; add licence note in course 2).
- AUTHOR DECISION: 4D terms English-primary with Vietnamese in parentheses: Delegation (giao việc), Description (mô tả), Discernment (thẩm định), Diligence (chịu trách nhiệm). Supersedes R19 wording. Generally prefer English terms where learners will meet them, bilingual at first use.
- Ruling G2-R5: T3 (labs/ nested repo + .gitignore line) runs in parallel with T1 review / T2 — disjoint files — cost: possible .gitignore merge touch.
Task 1: implemented (commits 5187257, 4864c98), under review.
Task 1: review → Needs fixes (4 Important: redact names, redact secrets, nested ::: lint, timeout process group). Fix round 1 dispatched (+ remove real login from fixtures, gitignore tmp dirs, MARKER only @macos/@windows).
- PRIVACY: commit 5187257 has the author's macOS login in tools/test/capture.test.ts (local only, not pushed). Before any push: rewrite history (interactive rebase not available → use `git filter-repo`-style or squash-merge onto a fresh branch) or confirm with author. Also add `.impeccable/` and `.DS_Store` to .gitignore after T1 fix lands.
Task 1: complete (commits ddd71f4..4bb960f, 1 fix round; review clean). Minor (deferred): capitalised prose after a path over-redacted; lowercase multi-word Windows name at EOL cut at first space; unquoted multi-word password values.
- Ruling G2-R6: Node support stated as 22 or 24 LTS (tested on 22); CI matrix (T5) must run node 22 and 24 — nodejs.org default LTS is v26 — cost: learners on 26 untested.
Task 2: complete (commits 68cdaab, 0369b6e, 0a16109, 11c7ec6; 1 fix round; clean). Minor (deferred): '(sắp ra mắt)' in guide table goes stale as courses ship; install tabs 'chưa kiểm thử' until Windows/fresh-mac verification; PowerShell proxy form + pnpm exec-policy are inferences.
- Ruling G2-R7: disable Next cacheComponents in pocket-ledger (beginners + Claude Code shouldn't need io()/Suspense rules for every DB page) — cost: no PPR, irrelevant for a local app.
Task 3: complete (nested repo bc992ac..2b05e4b, tag k4-start=2b05e4b; parent d0eb3b1; 1 fix round; clean). Minor (deferred): db:reset EBUSY path untested until Windows CI; paths resolved from cwd (documented).
