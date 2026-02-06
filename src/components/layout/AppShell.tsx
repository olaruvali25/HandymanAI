"use client";

import { BottomNav } from "./BottomNav";
import { DesktopSidebar } from "./DesktopSidebar";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <DesktopSidebar />

      <main
        className={cn(
          "flex flex-1 min-h-0 flex-col overflow-y-auto relative",
          "pb-24 md:pb-0",
        )}
      >
        {children}
      </main>

      <BottomNav />
    </div>
  );
}
