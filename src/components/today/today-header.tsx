"use client";

import { useGreeting, useToday } from "@/hooks/use-today";
import { formatLongDate } from "@/lib/dates";

export function TodayHeader() {
  const today = useToday();
  const greeting = useGreeting();
  const ready = today !== null && greeting !== null;

  // The <h1> is always present. Until the client knows the user's date (server
  // HTML, hydration, no JavaScript) it holds a visually hidden "Today" next to
  // the skeleton, so the page keeps a heading and an accessible name.
  return (
    <header aria-busy={!ready}>
      {ready ? (
        <p className="text-base text-muted">{greeting}</p>
      ) : (
        <span aria-hidden className="block h-6 w-32 animate-pulse rounded bg-line" />
      )}
      <h1 className="mt-1 text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
        {ready ? (
          formatLongDate(today)
        ) : (
          <>
            <span className="sr-only">Today</span>
            <span
              aria-hidden
              className="block h-[1.1em] w-72 max-w-full animate-pulse rounded-lg bg-line"
            />
          </>
        )}
      </h1>
    </header>
  );
}
