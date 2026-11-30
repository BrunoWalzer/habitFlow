# Experiment log: Claude Code workflows on HabitFlow

Goal: compare how `/code-review`, `/ship` and the hosted Claude GitHub integrations take part
in a real pull request workflow, and how much human intervention each one needs.

## What is available on Claude Pro

Checked on 2026-11-30 against the Claude Code docs
([Code Review](https://code.claude.com/docs/en/code-review),
[GitHub Actions](https://code.claude.com/docs/en/github-actions)).

Local commands run inside a Claude Code session on your machine and use your subscription.
Hosted integrations run on GitHub's side. They are different products.

| Capability | Kind | On Pro? | Notes |
|---|---|---|---|
| `/code-review` | Local command | Yes | Reviews the local diff, a branch or a PR number. `--comment` posts findings as inline PR comments; `--fix` applies them. |
| `/ship` | Local command | Yes | Commits, pushes, opens a PR, reviews it, fixes real problems, then watches CI and review comments until the PR is merged or closed. Never merges. Only a human can start it, by typing it. |
| `/steward` | Local command | Yes | Like `/ship` without the initial review: watches an existing PR. |
| `/security-review`, `/simplify` | Local commands | Yes | Security review of the branch; cleanup suggestions applied to changed code. |
| `/code-review ultra` | Cloud review started locally | Billed separately | Multi-agent review in the cloud; user-triggered only. |
| Claude GitHub Actions (`anthropics/claude-code-action`) | Hosted (GitHub Actions) | Yes | Authenticates with a subscription token (`claude setup-token` → secret `CLAUDE_CODE_OAUTH_TOKEN`). Answers `@claude` mentions; can also review on every PR. Uses Pro usage and GitHub Actions minutes. Needs repo admin. |
| Claude Code Review (GitHub App) | Hosted | **No** (Team/Enterprise) | Automatic or `@claude review` PR reviews; billed per token as usage credits to the organization. |
| Claude Approvals (`.claude/approvals.yml`) | Hosted | **No** (Team/Enterprise, no ZDR) | Adds a "Claude Approvals" check with per-path rules. On other plans it posts nothing. |

## Workflows compared

- **A. Manual + `/code-review`.** Claude implements in the session and opens the PR with `gh`.
  The human runs `/code-review` on the PR, decides which findings to accept, and Claude fixes them.
- **B. `/ship`.** Claude implements in the session; the human types `/ship`, which handles
  commit, push, PR, self-review, fixes and CI monitoring.
- **C. GitHub Action (optional).** `@claude` mentioned on a PR as a hosted, second-opinion reviewer.

Planned: M1 = A, M2 = B, M3 = A, M4 = B, M5 = decided after comparing.

## Entry template

```md
### N. <milestone or task>: <date>
- Workflow:
- Task assigned:
- What Claude identified or implemented:
- Corrections needed:
- Human intervention:
- Result:
```

---

### 0. Environment and capability check: 2026-11-30

- **Workflow:** none (setup, done interactively in a Claude Code session).
- **Task assigned:** check Claude capabilities on Pro, GitHub CLI availability and authentication.
- **What Claude identified or implemented:**
  - Hosted Code Review and Claude Approvals need Team/Enterprise; the GitHub Action works on Pro.
  - `gh` was not installed and winget was unavailable. Claude installed the official portable
    build (v2.106.0, SHA-256 verified against the release checksums) to
    `%LOCALAPPDATA%\Programs\gh` and added it to the user PATH.
  - The GitHub MCP connector in the session failed to authenticate; `gh` is used instead.
- **Corrections needed:** none.
- **Human intervention:**
  - The human ran `gh auth login` (interactive browser login).
  - The repo `BrunoWalzer/habitFlow` already existed with one README commit, so a new
    `habitflow` could not be created (GitHub names ignore case). Claude stopped and asked; the
    human chose to overwrite it. Claude force-pushed the scaffold to `main` once, with
    `--force-with-lease` pinned to the commit it had inspected.
- **Result:** tooling and repository ready; `main` holds only the scaffold commit.

### 1. Milestone 1, project foundation: 2026-11-30

- **Workflow:** A (manual + `/code-review`).
- **Task assigned:** scaffold the app, Tailwind setup, folder structure, dashboard layout,
  linting, Vitest, CI and project docs, with tests from the start.
- **What Claude implemented:**
  - Next.js 16.4.6 scaffold committed untouched as the base of `main`.
  - Design tokens, layout shell (desktop sidebar, mobile top bar and tab bar, skip link),
    Today page layout with a client-only date header, placeholder Habits and Progress pages.
  - `src/lib/dates.ts` (local-time `DateKey` helpers, greeting) and nav helpers, with 35 tests.
    Tests ran in `America/Sao_Paulo` only (see review finding 2).
  - GitHub Actions CI (lint, typecheck, test, build), PR template, `CLAUDE.md`, `docs/plan.md`.
- **Corrections needed during implementation:**
  - `vitest@5` refused to install next to the scaffold's `@types/node@^20`; fixed by aligning
    `@types/node` with the Node 22 runtime instead of forcing the install.
  - Headless Edge screenshots looked cut off on mobile; measured the viewport (492 px minimum,
    not an app bug) and re-checked inside a 390 px iframe.
- **Review (`/code-review 1 --comment`, typed by the human):**
  - 10 findings, all labelled nits, none blocking, posted as inline PR comments.
  - It could not run `gh pr diff` (the session started before `gh` was on PATH), so it
    reviewed `git diff main...HEAD` on the checked-out branch, said so, confirmed the branch
    matched the PR head, and posted with `gh`'s full path. It degraded transparently.
  - Most findings were *latent*: correct today, but would break in a later milestone.

  | # | Finding | Verified how | Verdict |
  |---|---|---|---|
  | 1 | `usePathname` in layout without `Suspense` breaks builds once a dynamic route exists | Added a temporary `/probe/[id]`: build failed without the fix, passed with it | Real (latent) |
  | 2 | Tests only in São Paulo miss UTC bugs east of UTC | Planted `toISOString()` in `addDays`: 35/35 still passed. With Tokyo added: 5 failures | Real, test gap |
  | 3 | Years 0–99 map to the 1900s | New failing tests, then fix | Real, edge case |
  | 4 | `formatLongDate` throws on invalid keys | New failing tests; also found Feb 30 silently showed "March 2" | Real; reviewer missed the rollover half |
  | 5 | No `<h1>` before hydration | Read server HTML | Real (a11y) |
  | 6 | Skip link target not focusable | Code reading | Real (a11y, browser-dependent) |
  | 7 | Pure logic outside `src/lib`, against `CLAUDE.md` | Code reading | Real (convention) |
  | 8 | CI cancels runs on `main` too | Code reading | Real (latent) |
  | 9 | `*.test.tsx` silently excluded | Code reading | Real (latent) |
  | 10 | `viewport-fit=cover` without safe-area padding | Code reading; took the simpler fix offered | Real (mobile) |

  - **Quality:** 10/10 valid, 0 false positives. Severity calibration was right: nothing
    here would have broken the app today. Several findings applied the project's own
    `CLAUDE.md` rules and bundled Next docs, so the review read the repository's context.
- **Corrections:** 6 commits on the same PR, one per theme, each referencing the review.
  Tests went from 35 to 86 (43 tests × 2 time zones).
- **Human intervention:** 3 actions (typed `/code-review`, told Claude to fix all 10, will
  merge). The human did not triage findings individually; Claude verified each one before
  fixing.
- **Result:** pending human merge.
