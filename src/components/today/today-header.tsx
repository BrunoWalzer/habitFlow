"use client";

import { useGreeting, useToday } from "@/hooks/use-today";
import { formatLongDate } from "@/lib/dates";

export function TodayHeader() {
  const today = useToday();
  const greeting = useGreeting();

  if (!today || !greeting) {
    return (
      <header aria-busy="true" className="animate-pulse">
        <div className="h-5 w-32 rounded bg-line" />
        <div className="mt-3 h-10 w-72 max-w-full rounded-lg bg-line sm:h-12" />
      </header>
    );
  }

  return (
    <header>
      <p className="text-base text-muted">{greeting}</p>
      <h1 className="mt-1 text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
        {formatLongDate(today)}
      </h1>
    </header>
  );
}
