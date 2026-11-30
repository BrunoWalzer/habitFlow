import { ChartColumn } from "lucide-react";
import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <>
      <PageHeader
        title="Progress"
        description="See how your week is going and how long each streak has lasted."
      />
      <div className="mt-10">
        <EmptyState
          icon={ChartColumn}
          title="Nothing to show yet"
          description="Once you start checking off habits, your weekly activity and streaks appear here."
        />
      </div>
    </>
  );
}
