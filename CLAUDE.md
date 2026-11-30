@AGENTS.md

# HabitFlow

A small habit tracker (Next.js App Router, TypeScript, Tailwind CSS v4, Lucide icons).
All data lives in the browser's LocalStorage: there is no backend, database or auth.
The approved architecture and milestones are in `docs/plan.md`.

## Commands

- `npm run dev`: start the dev server
- `npm run check`: lint, typecheck, test and build (what CI runs)
- `npm test`: Vitest, run once (`npm run test:watch` to watch)

## Rules

- Keep the scope to `docs/plan.md`. Ask before adding features or dependencies.
- No `any`. Business logic goes in `src/lib` as pure functions with tests next to them
  (`*.test.ts`); components stay thin.
- Calendar days are `DateKey` strings (`YYYY-MM-DD`, local time) from `src/lib/dates.ts`.
  Never use `toISOString()` to get a day. Tests run in `America/Sao_Paulo` to catch this.
- Anything that depends on "now" or on LocalStorage renders on the client only
  (`useSyncExternalStore` with a server snapshot of `null`); render a placeholder until then.
- Semantic HTML and accessible names on every control; keep visible focus styles.
- Never merge pull requests, approve them, or push to `main`. A human decides.

## Reviewing changes

Focus on correctness of the business rules (duplicate completions, streaks, weekly
progress, date handling across midnight and time zones), safe handling of missing or
corrupted LocalStorage data, hydration mismatches, and accessibility. Skip style nits
that ESLint already covers.
