"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";
import {
  ArrowLeft,
  ChevronDown,
  CircleUserRound,
  LogOut,
  Menu,
  MessageSquareText,
  Wrench,
  X,
} from "lucide-react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import { cn } from "@/lib/utils";
import { useEntitlementsQuery } from "@/lib/queries/entitlements";
import { useUser } from "@/lib/useUser";

const desktopLinks = [
  { label: "My Repairs", href: "/history" },
  { label: "Help", href: "/help" },
  { label: "Pricing", href: "/#pricing-preview" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/#about" },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "My Repairs", href: "/history" },
  { label: "Help", href: "/help" },
  { label: "Pricing", href: "/#pricing-preview" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/#about" },
  { label: "Profile", href: "/profile" },
];

export function DesktopSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuthActions();
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { user } = useUser();
  const { data: entitlements, refetch: refetchEntitlements } =
    useEntitlementsQuery();
  const [liveCredits, setLiveCredits] = useState<number | null>(null);
  const [desktopAccountOpen, setDesktopAccountOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const desktopAccountRef = useRef<HTMLDivElement | null>(null);

  const isChatRoute =
    pathname === "/chat" ||
    pathname?.startsWith("/chat/") ||
    pathname?.startsWith("/c/");
  const displayName = user?.name || user?.email || "Account";
  const credits = useMemo(() => {
    if (typeof liveCredits === "number") return liveCredits;
    if (typeof entitlements?.credits === "number") return entitlements.credits;
    if (isLoading) return "...";
    return "--";
  }, [liveCredits, entitlements?.credits, isLoading]);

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
  }, [refetchEntitlements]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (!desktopAccountRef.current) return;
      if (!desktopAccountRef.current.contains(event.target as Node)) {
        setDesktopAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleOpenContext = () => {
    window.dispatchEvent(new CustomEvent("fixly-context-open"));
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    setLiveCredits(null);
    setDesktopAccountOpen(false);
    setIsMenuOpen(false);
    await signOut();
    void refetchEntitlements();
    router.push("/");
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    if (pathname !== "/") return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash !== "#home") {
      window.history.replaceState(null, "", "/#home");
    }
  };

  return (
    <Navbar
      isBordered={false}
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      shouldHideOnScroll
      maxWidth="2xl"
      height="84px"
      className="fixed top-0 right-0 left-0 z-50 h-[var(--app-header-height)] border-b border-[var(--border-light)] bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(255,255,255,0.92))] shadow-[0_12px_34px_-28px_rgba(255,122,26,0.62)] backdrop-blur-xl"
      classNames={{
        base: "h-[var(--app-header-height)]",
        wrapper: "h-[var(--app-header-height)] px-3 sm:px-4 md:px-6 max-w-7xl",
      }}
    >
      <NavbarBrand className="gap-2 md:gap-3">
        {isChatRoute ? (
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text)] transition hover:bg-[var(--surface)] md:hidden"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        ) : null}
        <Link
          href="/#home"
          onClick={handleLogoClick}
          className="inline-flex items-center gap-2 rounded-full px-2 py-1 transition hover:bg-[var(--surface)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[#2a1a0f] shadow-sm">
            <Wrench className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-[var(--text)] md:text-base">
            Fixly
          </span>
        </Link>
      </NavbarBrand>

      <NavbarContent justify="center" className="hidden gap-1 md:flex">
        {desktopLinks.map((item) => {
          const isAnchorLink = item.href.includes("#");
          const isActive =
            (isAnchorLink && pathname === "/") ||
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <NavbarItem key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-[var(--surface)] text-[var(--text)]"
                    : "text-[var(--text-dim)] hover:bg-[var(--surface)]/80 hover:text-[var(--text)]",
                )}
              >
                {item.label}
              </Link>
            </NavbarItem>
          );
        })}
      </NavbarContent>

      <NavbarContent justify="end" className="items-center gap-2">
        {isChatRoute ? (
          <NavbarItem className="hidden md:flex">
            <button
              type="button"
              onClick={handleOpenContext}
              className="rounded-full border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--surface)]"
            >
              <MessageSquareText className="mr-1.5 inline h-3.5 w-3.5 text-[var(--accent)]" />
              Context
            </button>
          </NavbarItem>
        ) : null}

        {isChatRoute ? (
          <NavbarItem className="md:hidden">
            <button
              type="button"
              onClick={handleOpenContext}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text)] transition hover:bg-[var(--surface)]"
              aria-label="Open repair brief"
            >
              <MessageSquareText className="h-4 w-4 text-[var(--accent)]" />
            </button>
          </NavbarItem>
        ) : null}

        <NavbarItem>
          <div
            title="Used for messages and images"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase"
          >
            Credits
            <span className="text-[var(--text)]">{credits}</span>
          </div>
        </NavbarItem>

        <NavbarItem className="hidden md:flex">
          {isLoading ? null : isAuthenticated ? (
            <div ref={desktopAccountRef} className="relative">
              <button
                type="button"
                onClick={() => setDesktopAccountOpen((prev) => !prev)}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3 text-sm text-[var(--text)] transition hover:bg-[var(--surface)]"
              >
                <CircleUserRound className="h-4 w-4 text-[var(--muted)]" />
                <span className="max-w-[128px] truncate">{displayName}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-[var(--muted)] transition",
                    desktopAccountOpen && "rotate-180",
                  )}
                />
              </button>
              {desktopAccountOpen ? (
                <div className="absolute top-11 right-0 w-52 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-xl">
                  <Link
                    href="/profile"
                    className="block rounded-xl px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--surface)]"
                    onClick={() => setDesktopAccountOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--surface)]"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 text-[var(--accent)]" />
                    Log out
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-full border border-[var(--border)] bg-white px-4 text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface)]"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex h-9 items-center rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[#2b190a] transition hover:bg-[var(--accent-soft)]"
              >
                Sign up
              </Link>
            </div>
          )}
        </NavbarItem>

        <NavbarItem className="md:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text)] transition hover:bg-[var(--surface)]"
          >
            {isMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="mt-2 rounded-2xl border border-[var(--border)] bg-white/95 p-2 shadow-xl backdrop-blur md:hidden">
        {mobileLinks.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <NavbarMenuItem key={item.href}>
              <Link
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-[var(--surface)] text-[var(--text)]"
                    : "text-[var(--text-dim)] hover:bg-[var(--surface)] hover:text-[var(--text)]",
                )}
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          );
        })}

        {isChatRoute ? (
          <NavbarMenuItem>
            <button
              type="button"
              onClick={handleOpenContext}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-[var(--text-dim)] transition hover:bg-[var(--surface)] hover:text-[var(--text)]"
            >
              <MessageSquareText className="h-4 w-4 text-[var(--accent)]" />
              Repair brief
            </button>
          </NavbarMenuItem>
        ) : null}

        {isLoading ? null : isAuthenticated ? (
          <NavbarMenuItem>
            <button
              type="button"
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface)]"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 text-[var(--accent)]" />
              Log out
            </button>
          </NavbarMenuItem>
        ) : (
          <>
            <NavbarMenuItem>
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl border border-[var(--border)] px-3 py-2 text-center text-sm font-medium text-[var(--text)]"
              >
                Log in
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link
                href="/signup"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl bg-[var(--accent)] px-3 py-2 text-center text-sm font-semibold text-[#2b190a]"
              >
                Sign up
              </Link>
            </NavbarMenuItem>
          </>
        )}
      </NavbarMenu>
    </Navbar>
  );
}
