import { Sprout } from "lucide-react";
import { TodayHeader } from "@/components/today/today-header";
import { EmptyState } from "@/components/ui/empty-state";
import { StatsPanel, type Stat } from "@/components/ui/stats-panel";

// Milestone 1 renders the dashboard layout only. Habits and completions
// arrive in Milestones 2 and 3, which replace these values with real ones.
const EMPTY_STATS: readonly Stat[] = [
  { label: "Habits", value: "0" },
  { label: "Done today", value: "0", detail: "of 0" },
  { label: "Completion", value: "0%" },
  { label: "Streak", value: "0 days" },
];

export default function TodayPage() {
  return (
    <>
      <TodayHeader />

      <section aria-labelledby="overview-heading" className="mt-10">
        <h2 id="overview-heading" className="sr-only">
          Overview
        </h2>
        <StatsPanel stats={EMPTY_STATS} />
      </section>

      <section aria-labelledby="habits-heading" className="mt-12">
        <h2 id="habits-heading" className="text-lg font-semibold tracking-tight">
          Today&apos;s habits
        </h2>
        <div className="mt-4">
          <EmptyState
            icon={Sprout}
            title="No habits yet"
            description="Habits you create will show up here, each with a check to mark it done for the day."
          />
        </div>
      </section>
    </>
  );
}
