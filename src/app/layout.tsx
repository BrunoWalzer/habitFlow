import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { MobileHeader, MobileTabBar } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "HabitFlow", template: "%s | HabitFlow" },
  description: "A calm, simple habit tracker. Your data stays in your browser.",
};

export const viewport: Viewport = {
  themeColor: "#f4f5f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrumentSans.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only rounded-lg bg-surface px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Sidebar />
        <MobileHeader />
        <div className="lg:pl-58">
          {/* tabIndex -1 lets the skip link move keyboard focus here, not just scroll. */}
          <main
            id="main"
            tabIndex={-1}
            className="mx-auto max-w-240 px-5 pt-6 pb-32 focus:outline-none sm:px-8 lg:px-12 lg:pt-14 lg:pb-16"
          >
            {children}
          </main>
        </div>
        <MobileTabBar />
      </body>
    </html>
  );
}
