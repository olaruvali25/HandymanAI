"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";
import {
  Home,
  FolderOpen,
  User,
  Wrench,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/lib/useUser";
import { useEntitlementsQuery } from "@/lib/queries/entitlements";

const items = [
  { label: "Home", href: "/", icon: Home },
  { label: "My Repairs", href: "/history", icon: FolderOpen },
  { label: "Profile", href: "/profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isChatRoute =
    pathname === "/chat" ||
    pathname?.startsWith("/chat/") ||
    pathname?.startsWith("/c/");
  const { signOut } = useAuthActions();
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { user } = useUser();
  const { data: entitlements, refetch: refetchEntitlements } =
    useEntitlementsQuery();
  const [liveCredits, setLiveCredits] = useState<number | null>(null);
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const displayName = user?.name || user?.email || "Account";

  useEffect(() => {
    const handleCreditsUpdate = (event: Event) => {
      const detail = (event as CustomEvent<{ credits?: number }>).detail;
      if (typeof detail?.credits === "number") {
        setLiveCredits(detail.credits);
      }
    };
    window.addEventListener("fixly-credits-update", handleCreditsUpdate);
    return () => {
      window.removeEventListener("fixly-credits-update", handleCreditsUpdate);
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const refreshCredits = () => {
      void refetchEntitlements();
    };
    refreshCredits();
    window.addEventListener("focus", refreshCredits);
    const interval = window.setInterval(refreshCredits, 60000);
    return () => {
      window.removeEventListener("focus", refreshCredits);
      window.clearInterval(interval);
    };
  }, [isHydrated, refetchEntitlements]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest?.("[data-mobile-drawer]")) return;
      if (target.closest?.("[data-mobile-nav-trigger]")) return;
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const handleOpenContext = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent("fixly-context-open"));
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") {
      setIsMenuOpen(false);
      return;
    }
    event.preventDefault();
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash !== "#home") {
      window.history.replaceState(null, "", "/#home");
    }
  };

  const accountLabel =
    !isHydrated || isLoading
      ? "Loading..."
      : isAuthenticated
        ? displayName
        : "Guest";

  // Don't show on landing page if we decide to keep landing completely separate
  // But for "App" feel, maybe we keep it?
  // Let's hide it on the root Landing Page IF the user isn't in "App Mode"
  // For now, consistent navigation builds the "App" mental model.

  const creditsLabel =
    typeof liveCredits === "number"
      ? liveCredits
      : typeof entitlements?.credits === "number"
        ? entitlements.credits
        : isLoading
          ? "..."
          : "--";

  if (!isHydrated) {
    return null;
  }

  return (
    <div
      className="fixed top-0 right-0 left-0 z-50 md:hidden"
      suppressHydrationWarning
    >
      <div className="mx-2 mt-2 rounded-2xl border border-[var(--border-light)] bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(255,255,255,0.92))] p-2 shadow-[0_16px_38px_-26px_rgba(255,122,26,0.6)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              href="/#home"
              onClick={handleLogoClick}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2 py-0.5 text-white"
              aria-label="Go to home"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-black">
                <Wrench className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold">Fixly</span>
            </Link>
            <div
              title="Used for messages & images"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase"
            >
              Credits
              <span className="text-white">{creditsLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-mobile-nav-trigger
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex max-w-[150px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2.5 py-0.5 text-[10px] text-white"
              aria-label="Toggle sidebar menu from account"
            >
              <span className="truncate">{accountLabel}</span>
              <ChevronDown
                className={cn(
                  "h-3 w-3 text-[var(--muted)] transition-transform",
                  isMenuOpen && "rotate-180",
                )}
              />
            </button>
            <button
              type="button"
              data-mobile-nav-trigger
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text)]"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen ? (
          <div
            data-mobile-drawer
            className="mt-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-2.5 text-sm text-white shadow-2xl"
          >
            <div className="grid gap-1.5">
              {[
                { label: "Pricing", href: "/pricing" },
                { label: "Reviews", href: "/reviews" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-2.5 py-1.5 hover:bg-white/5"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {isChatRoute ? (
                <button
                  type="button"
                  onClick={() => {
                    handleOpenContext();
                    setIsMenuOpen(false);
                  }}
                  className="rounded-xl px-2.5 py-1.5 text-left hover:bg-white/5"
                >
                  Context
                </button>
              ) : null}
              {isAuthenticated ? (
                <button
                  type="button"
                  className="rounded-xl px-2.5 py-1.5 text-left text-[var(--accent)] hover:bg-white/5"
                  onClick={async () => {
                    setLiveCredits(null);
                    setIsMenuOpen(false);
                    await signOut();
                    void refetchEntitlements();
                    router.push("/");
                  }}
                >
                  Log out
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-xl px-2.5 py-1.5 hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    className="rounded-xl px-2.5 py-1.5 hover:bg-white/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        ) : null}

        {isMenuOpen && (
          <nav
            data-mobile-drawer
            className="mt-2 flex items-center justify-around"
          >
            {items.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <button
                  key={item.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    router.push(item.href);
                  }}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 transition-all duration-300",
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted)] hover:text-white",
                  )}
                >
                  {isActive && (
                    <div className="absolute -top-1 h-0.5 w-6 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
                  )}
                  <item.icon
                    className={cn("h-5 w-5", isActive && "fill-current/20")}
                  />
                  <span className="text-[9px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
