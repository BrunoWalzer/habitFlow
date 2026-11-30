import { ListChecks } from "lucide-react";
import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Habits" };

export default function HabitsPage() {
  return (
    <>
      <PageHeader
        title="Habits"
        description="Add the habits you want to build, give each a category and an icon, and remove the ones you no longer need."
      />
      <div className="mt-10">
        <EmptyState
          icon={ListChecks}
          title="No habits yet"
          description="Your habits will be listed here."
        />
      </div>
    </>
  );
}
