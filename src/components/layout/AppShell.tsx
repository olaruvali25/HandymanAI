"use client";

import { BottomNav } from "./BottomNav";
import { DesktopSidebar } from "./DesktopSidebar";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isChatRoute =
    pathname === "/chat" ||
    pathname?.startsWith("/chat/") ||
    pathname?.startsWith("/c/");

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg)] text-[var(--text)]">
      {!isChatRoute && <DesktopSidebar />}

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
