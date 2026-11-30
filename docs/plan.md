# HabitFlow: approved plan

Approved on 2026-11-30. This is the reference for scope; anything outside it needs approval first.

## Purpose

A small, polished habit tracker used to compare Claude Code workflows across a real pull
request process (see `experiment-log.md`). The app is the vehicle; the workflow is the experiment.

## Stack

Next.js (App Router) · TypeScript (strict, no `any`) · Tailwind CSS v4 · lucide-react ·
LocalStorage · Vitest · GitHub Actions CI · Vercel. No backend, database or auth.

## Architecture

- Pages are client-rendered where they read LocalStorage or "now". The server renders a
  placeholder; real data appears after mount (`useSyncExternalStore`), so there are no
  hydration mismatches and no server/user time zone confusion.
- Business logic is pure TypeScript in `src/lib`, tested with Vitest. One React context
  (`src/store`) holds state, calls those functions and persists the result.

### Data model

```ts
type CategoryId = "health" | "productivity" | "learning" | "personal";
type DateKey = string; // "YYYY-MM-DD", local time
interface Habit { id: string; name: string; category: CategoryId; icon: IconKey; createdAt: DateKey }
interface Completion { habitId: string; date: DateKey }
interface StoredState { version: 1; habits: Habit[]; completions: Completion[] } // key "habitflow:v1"
```

### Business rules

1. Create: name trimmed, 1–40 characters; category and icon from fixed lists; id from `crypto.randomUUID()`.
2. Delete: removes the habit and its completions, after confirmation.
3. Toggle completion: adds or removes; never two records for the same habit and day; no future days.
4. Habit streak: consecutive completed days ending today, or ending yesterday if today is not done yet.
5. Overall streak: consecutive days with at least one completed habit.
6. Weekly %: completions ÷ possible completions over the last 7 days, counting a habit only
   from its `createdAt` day.
7. Persistence: missing key writes sample data once (never over existing data, never again
   after the user deletes everything). Unparseable data is copied to a backup key, the app
   starts empty and shows a notice. Invalid records are dropped, valid ones kept. A failed
   write keeps the app working and shows a notice.

Categories are fixed constants stored on each habit; there is no category editing.

## Pages

- `/` Today: greeting and date, stats (habits, done, completion %, overall streak), date
  navigation, checklist for the selected day.
- `/habits`: create (name, category, icon) and delete.
- `/progress`: weekly %, 7-day activity chart (plain CSS/SVG), per-habit streaks.
- Desktop sidebar; mobile top bar and bottom tab bar.

## Milestones

Tests ship with each milestone.

| # | Branch | Scope |
|---|---|---|
| 1 | `feature/foundation` | Scaffold, Tailwind tokens, layout shell, dashboard layout, ESLint, Vitest, CI, project docs |
| 2 | `feature/habit-management` | Types, storage and sample data, create and delete, categories and icons, UI components |
| 3 | `feature/daily-tracking` | Completion toggle, duplicate prevention, completion history, date navigation |
| 4 | `feature/progress-dashboard` | Weekly %, streaks, statistics, weekly chart |
| 5 | `chore/quality-finalization` | Storage edge cases, accessibility pass, responsiveness, Vercel deploy, README |

## Workflow rules

- `main` only changes through pull requests; CI must pass. Merge commits, not squash, so
  review fixes stay visible in history.
- Claude never merges, approves or pushes to `main`. The human reviews and merges.
