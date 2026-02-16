"use client";

import { DesktopSidebar } from "./DesktopSidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex min-h-screen w-full flex-col bg-[var(--bg)] text-[var(--text)]"
      suppressHydrationWarning
    >
      <DesktopSidebar />

      <main
        className="relative flex flex-1 flex-col pt-[var(--app-header-height)]"
        suppressHydrationWarning
      >
        {children}
      </main>
    </div>
  );
}
