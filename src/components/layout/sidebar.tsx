"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./brand-mark";
import { isNavItemActive } from "@/lib/navigation";
import { NAV_ITEMS } from "./nav-items";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-58 flex-col border-r border-line bg-surface/70 px-4 py-6 lg:flex">
      <div className="px-2">
        <BrandMark />
      </div>

      <nav aria-label="Main" className="mt-10">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = isNavItemActive(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-moss-soft text-moss"
                      : "text-muted hover:bg-paper hover:text-ink"
                  }`}
                >
                  <Icon aria-hidden className="size-4.5" strokeWidth={1.75} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="mt-auto px-3 text-xs leading-relaxed text-muted">
        Your habits are saved in this browser only.
      </p>
    </aside>
  );
}
