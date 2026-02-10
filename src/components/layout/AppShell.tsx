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
    <div
      className="flex min-h-screen w-full bg-[var(--bg)] text-[var(--text)]"
      suppressHydrationWarning
    >
      {!isChatRoute && <DesktopSidebar />}

      <main
        className={cn("relative flex flex-1 flex-col", "pt-20 md:pt-0")}
        suppressHydrationWarning
      >
        {children}
      </main>

      <BottomNav />
    </div>
  );
}
