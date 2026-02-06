"use client";

import { BottomNav } from "./BottomNav";
import { DesktopSidebar } from "./DesktopSidebar";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-[var(--bg)] text-[var(--text)]">
      <DesktopSidebar />

      <main
        className={cn(
          "flex flex-1 flex-col relative",
          "pb-24 md:pb-0",
        )}
      >
        {children}
      </main>

      <BottomNav />
    </div>
  );
}
