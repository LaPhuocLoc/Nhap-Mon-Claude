# Task 4 report: course-4 stages in pocket-ledger + `pnpm lab:pack` / `pnpm lab:verify`

Status: DONE. All stages tagged; `pnpm lab:verify --day-du`: 16/16 tags as expected. Parent `typecheck`, `test` (427), `lint` and `build` pass.

## Nested repo `labs/pocket-ledger` (linear history on `main`, author identity = course author)

| Tag | Commit | At `-start`: what fails | At `-solution`: what passes |
|---|---|---|---|
| k4-start | 2b05e4b (annotated, from Task 3, unchanged) | n/a | n/a |
| k4-b02-start = k4-b02-solution | 416d80f | nothing: start == solution (no code to write) | `checks/k4-b02.ts` = k4-start checks + runs `tests/k4-start/` (4 static checks). Also adds the README "Bài tập khóa 4" table and the `yaml` devDependency (used by later checks) |
| k4-b03-start | 274ee2d | 34/35 tests in `tests/k4-b03/` (stubs throw `TODO(khóa 4)`), 2 static checks (no `<form>`, nothing calls `createExpense`) | |
| k4-b03-solution | 9679221 | | `parseExpenseInput` (FormData or object, Vietnamese per-field errors), `createExpense`, server action + client form with `useActionState` at `/khoan-chi/moi`, redirect to `/khoan-chi?month=…`. 35 tests + 3 checks. Checked in the browser: errors shown and values kept; `1tr2` saved and listed |
| k4-b05-start | f8f40a6 | 5 static checks (no CLAUDE.md) | |
| k4-b05-solution | 77dbb9c | | `CLAUDE.md` in Vietnamese (45 lines, imports `@AGENTS.md`, plus VND, date/UTC, test, workflow rules) |
| (PR commit) | 9a4d7db | "Tổng quan: thêm tóm tắt tháng…", plants the 2 bugs, no tests | |
| k4-b06-start | adc04fd | 12/15 tests in `tests/k4-b06/review.test.ts` (forces `TZ=Asia/Ho_Chi_Minh`; also fails when the machine is in UTC). README "Bài 06: có người vừa gửi code" | |
| k4-b06-solution | 5915cbb | | `dailyAverage` → `Math.round`; `getMonthSummary` uses `monthRange`/`inRange` instead of `new Date(...).toISOString()` + `between`; dashboard uses `<Money>` again |
| k4-b07-start | 9acc68e | 4 static checks | |
| k4-b07-solution | 1ca45e0 | | `.claude/agents/test-runner.md` (`tools: Read, Grep, Glob, Bash`, body runs `pnpm test`/`pnpm check`, Vietnamese summary) |
| k4-b08-start | 35b01aa | 10/10 tests `tests/k4-b08/` (stub `buildMonthlyReport` in `src/lib/monthly-report.ts`), 3 SKILL.md checks | |
| k4-b08-solution | d93ae8a | | `buildMonthlyReport`, `scripts/bao-cao-thang.ts` + `pnpm bao-cao [YYYY-MM]`, `.claude/skills/bao-cao-thang/SKILL.md` |
| k4-b09-start | d71af7f | 4 `.mcp.json` checks (the CSV tests and "has CSV" check pass: given code) | |
| k4-b09-solution | 92219ee | | `.mcp.json`: `npx -y @modelcontextprotocol/server-filesystem@2.4.3 --read-only ./data/exports` |
| k4-b10-start | b9ba1ac | 4 hook checks; adds `tests/_tooling/stage-checks.test.ts` (12 tests of the b05–b10 checks on temp dirs) | |
| k4-b10-solution = k5-start | 5c32941 | | `.claude/settings.json` PostToolUse `Edit|Write` → `pnpm -s lint:hook` (`scripts/lint-hook.mjs` reads the hook JSON from stdin, runs ESLint on that file only, exits 2 with errors on stderr so Claude sees them) |

The b06 bugs:
- (a) `dailyAverage(total, days)` returns `Number((total/days).toFixed(2))`, so money has decimals; the dashboard shows it with `toLocaleString("vi-VN")`, e.g. "652.538,46 ₫".
- (b) `getMonthSummary` builds the month bounds with `new Date(y, m-1, 1).toISOString()` / `new Date(y, m, 0).toISOString()` plus `between`. At UTC+7 this takes the previous month's last day and drops the month's last day.

The old k4-start/b03 tests do not catch either bug. Tests only check behaviour: function results, DB rows, and file/JSON/frontmatter structure. They never compare code text.

New lab files on top of the stages:
- `checks/_lib.ts`: `listFiles`, `typecheckCheck`, `readWithImports` (follows `@path` imports, max 5 hops), `parseFrontmatter` (yaml), `readJson`, `isRecord`.
- `src/components/ui/input.tsx`.
- `src/lib/csv.ts`, `scripts/export-csv.ts` (`pnpm export:csv [YYYY-MM|tat-ca]`).
- `data/exports/README.md` and the sample `data/exports/khoan-chi-2026-11.csv` (from `SEED_TODAY=2026-12-13`, BOM, 84 rows). Other CSVs in that folder are gitignored.

## Doc sources (read 2026-12-13)

- Subagents: https://code.claude.com/docs/en/sub-agents.
  - Project files go in `.claude/agents/`.
  - Only `name` and `description` are required.
  - `tools` is "a comma-separated string such as `Read, Grep, Bash` or a YAML list". If omitted, the subagent inherits every tool.
  - `name` may not contain `:` and may not start with `-`. The filename need not match `name`.
  - The check therefore finds the agent by `name`, accepts a string or a list, and strips `(…)` patterns.
- Skills: https://code.claude.com/docs/en/skills. Project skills live in `.claude/skills/<name>/SKILL.md`.
  - In Claude Code every field is optional (`name` defaults to the folder name). Combined description is truncated at 1,536 characters.
  - Claude Code skills "follow the Agent Skills open standard". Spec: https://agentskills.io/specification. There, `name` is required, 1–64 chars, `[a-z0-9-]`, no leading, trailing or double `-`, and must match the parent folder. `description` is required, 1–1024 chars.
  - The check uses the stricter spec rules.
- MCP: https://code.claude.com/docs/en/mcp.
  - Project `.mcp.json` has top-level `mcpServers`; a stdio entry is `{"command":"npx","args":["-y","<pkg>"]}`.
  - `${VAR}` and `${VAR:-default}` expansion is supported in `command`/`args`/`env`/`url`/`headers`.
  - Claude Code sets `CLAUDE_PROJECT_DIR` in the server's environment. The page does not state the working directory of stdio servers.
- Filesystem server: https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem (raw README) and https://registry.npmjs.org/@modelcontextprotocol/server-filesystem.
  - Package `@modelcontextprotocol/server-filesystem`, latest 2.4.3 (2026-12-11).
  - `--read-only` "registers only the tools annotated readOnlyHint: true".
  - Relative directories resolve against the working directory.
  - On Windows the README uses `"command": "cmd", "args": ["/c", "npx", …]`. The check accepts both forms.
  - Verified locally with 2.4.3: with `--read-only ./data/exports`, `tools/list` = read_file, read_text_file, read_media_file, read_multiple_files, list_directory, list_directory_with_sizes, directory_tree, search_files, get_file_info, list_allowed_directories (no write tools), and `list_directory` returns the CSV.
- Hooks: https://code.claude.com/docs/en/hooks.
  - Structure is `hooks → PostToolUse → [{matcher, hooks:[{type:"command", command, timeout?}]}]`. PostToolUse fires "After a tool call succeeds" and its matcher filters on tool name.
  - Matcher rules: `"*"`, `""` or omitted matches all. A string of only letters, digits, `_`, `-`, space, `,` and `|` is an exact list. Anything else is an unanchored JS regex. The check implements exactly these rules.
  - Exit 2 on PostToolUse "Shows stderr to Claude". With exit 0, Claude never sees stderr.
  - Hooks run in Git Bash on Windows, or PowerShell when Git Bash is missing.

## Parent repo (branch lam-lai-huong-c, not pushed)

- `dac71e6` feat:
  - `tools/src/lab/{git,zip,pack,verify}.ts`. `zip.ts` is a dependency-free zip writer/reader, so no `zip` command is needed on Windows.
  - Root scripts `lab:pack` and `lab:verify`.
  - Build copies `site/courses/<c>/downloads/*` → `khoa-hoc/<c>/downloads/` for every course folder. A folder without `course.md` is skipped with the warning "chưa có course.md, bỏ qua".
  - `links.ts` resolves `courses/<c>/downloads/<file>` (also before course.md exists). Lint accepts a course folder that holds only `downloads/` and checks download names are ASCII.
  - Tests: `tools/test/lab.test.ts` (16) and `tools/test/downloads.test.ts` (5).
- `b2ed202` lab: `labs/pocket-ledger.bundle` and `site/courses/04-claude-code-nhap-mon/downloads/pocket-ledger.zip`.
- `252f3fc` build: `khoa-hoc/04-claude-code-nhap-mon/downloads/pocket-ledger.zip`. The rest of the build output is unchanged.

Course 4 folder: I picked the robust option. `site/courses/04-claude-code-nhap-mon/` holds only `downloads/`; Task 6 adds `course.md`. Build and lint both handle this state, and tests cover it.

## Commands and output

```
$ pnpm lab:pack
Tag (18): k4-b02-solution k4-b02-start k4-b03-solution k4-b03-start k4-b05-solution k4-b05-start k4-b06-solution k4-b06-start k4-b07-solution k4-b07-start k4-b08-solution k4-b08-start k4-b09-solution k4-b09-start k4-b10-solution k4-b10-start k4-start k5-start
labs/pocket-ledger.bundle: 214 KB
site/courses/04-claude-code-nhap-mon/downloads/pocket-ledger.zip: 399 KB (95 file, nhánh main ở k4-b02-start)

$ pnpm lab:verify --day-du
Clone vào: /var/folders/…/T/kiểm tra lab ah5hJ1/pocket ledger của tôi
  (pnpm install ở k4-b02-start)
✓ k4-b02-start       pnpm check k4-b02 → mã 0 (cần đạt) [4.9 giây]
✓ k4-b02-solution    pnpm check k4-b02 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [7.0 giây]
✓ k4-b03-start       pnpm check k4-b03 → mã 1 (cần chưa đạt) [1.9 giây]
✓ k4-b03-solution    pnpm check k4-b03 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [5.4 giây]
✓ k4-b05-start       pnpm check k4-b05 → mã 1 (cần chưa đạt) [0.2 giây]
✓ k4-b05-solution    pnpm check k4-b05 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [4.0 giây]
✓ k4-b06-start       pnpm check k4-b06 → mã 1 (cần chưa đạt) [0.5 giây]
✓ k4-b06-solution    pnpm check k4-b06 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [4.7 giây]
✓ k4-b07-start       pnpm check k4-b07 → mã 1 (cần chưa đạt) [0.2 giây]
✓ k4-b07-solution    … lint ✓, typecheck ✓, test ✓
✓ k4-b08-start       pnpm check k4-b08 → mã 1 (cần chưa đạt) [1.6 giây]
  (pnpm install ở k4-b08-solution)
✓ k4-b08-solution    pnpm check k4-b08 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [5.5 giây]
  (pnpm install ở k4-b09-start)
✓ k4-b09-start       pnpm check k4-b09 → mã 1 (cần chưa đạt) [0.6 giây]
✓ k4-b09-solution    pnpm check k4-b09 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [4.5 giây]
✓ k4-b10-start       pnpm check k4-b10 → mã 1 (cần chưa đạt) [0.2 giây]
  (pnpm install ở k4-b10-solution)
✓ k4-b10-solution    pnpm check k4-b10 → mã 0 (cần đạt); lint ✓, typecheck ✓, test ✓ [4.3 giây]
16/16 tag đúng như mong đợi
exit=0

Parent: pnpm typecheck ✓ · pnpm test: 28 files, 427 tests ✓ · pnpm lint: "Lint: không có lỗi" · pnpm build: 35 trang, 1 cảnh báo (courses/04-claude-code-nhap-mon: chưa có course.md)
```

Zip check: unzipped into a folder whose path has spaces and Vietnamese letters.
- `git status` is clean, the branch is `main` at 416d80f, and all 18 tags are present.
- `.git/config` has no remote. Reflog, FETCH_HEAD and hook samples are removed.
- Searching the zip for the username, `/Users/` or the scratch path finds nothing.

## Sizes

- Bundle: 218,734 B (214 KB).
- Zip: 408,958 B (399 KB). The same zip is copied into `khoa-hoc/` by the build, so the parent repo gains about 1 MB in total.

## Concerns and deviations

1. **The zip is checked out at `k4-b02-start`, not `k4-start`.** `k4-start` has no `checks/k4-b02.ts`, so `pnpm check k4-b02` would say "không tìm thấy stage" in lesson 02. It also lacks the `yaml` dev dependency the b07/b08 checks need. The working tree differs from k4-start only by the README stage table, `checks/k4-b02.ts` and package.json/lockfile (`yaml`). `ZIP_REF` in `tools/src/lab/pack.ts` is one line to change if you disagree.
2. **Stale npx cache for the filesystem server.** A bare `npx -y @modelcontextprotocol/server-filesystem` ran a cached old version here: it ignored `--read-only` (treated it as a folder) and served write tools. The solution pins `@2.4.3`, and Task 6 should tell learners to pin or use `@latest`. The b09-start hint example is unpinned; the check accepts both. I did not run the server inside a real Claude Code session; I only tested it over stdio JSON-RPC.
3. The `.mcp.json` path `./data/exports` relies on Claude Code starting stdio servers in the project folder. The docs do not state this. The check also accepts `${CLAUDE_PROJECT_DIR}/data/exports` and `${CLAUDE_PROJECT_DIR:-.}/data/exports` as the fallback.
4. The k4-b05 solution CLAUDE.md includes rules that hint at the b06 bugs (no `toFixed`, no `toISOString` for dates). It carries forward into b06-start. I kept this on purpose: it shows CLAUDE.md paying off in a review. Remove those two lines if the lesson should be harder.
5. The b06 README note names the bug categories (VND rounding, month boundary at UTC+7), as the brief's table does.
6. My stage tags are lightweight; `k4-start` (Task 3) is annotated. `git describe` without `--tags` will only see k4-start.
7. `lab:verify` assumes pnpm's store already has the lab packages (`--offline`, then `--prefer-offline`). Not run on Windows.
8. The b10 hook runs `pnpm -s lint:hook`. pnpm 12 still prints `$ node scripts/lint-hook.mjs` to stderr, so on exit 2 Claude sees that line before the ESLint output. This is harmless.
