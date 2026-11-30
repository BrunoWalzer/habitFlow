import { useSyncExternalStore } from "react";
import { getGreeting, toDateKey, type DateKey } from "@/lib/dates";

// The server does not know the user's time zone, so anything derived from
// "now" is read on the client only. During server rendering and hydration
// these hooks return null and callers render a placeholder; that avoids
// hydration mismatches when the server's day differs from the user's.
//
// Re-checking on focus, on tab visibility and once a minute means a tab left
// open overnight moves on to the new day by itself. React only re-renders
// when the returned string actually changes.
function subscribe(onChange: () => void): () => void {
  const interval = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(interval);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const onServer = () => null;

export function useToday(): DateKey | null {
  return useSyncExternalStore(subscribe, () => toDateKey(new Date()), onServer);
}

export function useGreeting(): string | null {
  return useSyncExternalStore(subscribe, () => getGreeting(new Date()), onServer);
}
