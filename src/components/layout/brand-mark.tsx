import { Check } from "lucide-react";
import Link from "next/link";

export function BrandMark() {
  return (
    <Link href="/" className="flex w-fit items-center gap-2.5 rounded-lg">
      <span className="grid size-7 place-items-center rounded-lg bg-moss text-white">
        <Check aria-hidden className="size-4" strokeWidth={2.75} />
      </span>
      <span className="text-[15px] font-semibold tracking-tight">HabitFlow</span>
    </Link>
  );
}
