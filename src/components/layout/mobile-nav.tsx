"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { isNavItemActive } from "@/lib/navigation";
import { BrandMark } from "./brand-mark";
import { NAV_ITEMS } from "./nav-items";

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 px-5 py-3 backdrop-blur sm:px-8 lg:hidden">
      <BrandMark />
    </header>
  );
}

export function MobileTabBar() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      {/* See Sidebar: usePathname may suspend, so the fallback marks no tab active. */}
      <Suspense fallback={<TabLinks pathname={null} />}>
        <CurrentTabLinks />
      </Suspense>
    </nav>
  );
}

function CurrentTabLinks() {
  return <TabLinks pathname={usePathname()} />;
}

function TabLinks({ pathname }: { pathname: string | null }) {
  return (
    <ul className="mx-auto grid max-w-md grid-cols-3">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname !== null && isNavItemActive(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors ${
                active ? "text-moss" : "text-muted hover:text-ink"
              }`}
            >
              <Icon aria-hidden className="size-5" strokeWidth={active ? 2.25 : 1.75} />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
