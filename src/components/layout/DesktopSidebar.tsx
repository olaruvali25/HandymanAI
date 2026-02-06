"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";
import {
  Home,
  FolderOpen,
  User,
  Wrench,
  Settings,
  ChevronDown,
  DollarSign,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/lib/useUser";
import { useEntitlementsQuery } from "@/lib/queries/entitlements";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

const items = [
    { label: "Home", href: "/", icon: Home },
    { label: "My Repairs", href: "/history", icon: FolderOpen },
    { label: "Toolbox", href: "/tools", icon: Wrench },
    { label: "Pricing", href: "/pricing", icon: DollarSign },
    { label: "Reviews", href: "/reviews", icon: Star },
    { label: "Profile", href: "/profile", icon: User },
];

const secondaryItems = [
    { label: "Settings", href: "/settings", icon: Settings },
];

export function DesktopSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { signOut } = useAuthActions();
    const { isAuthenticated, isLoading } = useConvexAuth();
    const { user } = useUser();
    const { data: entitlements, refetch: refetchEntitlements } =
        useEntitlementsQuery();
    const [credits, setCredits] = useState<number | null>(null);
    const [isHydrated, setIsHydrated] = useState(false);
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
    const accountMenuRef = useRef<HTMLDivElement | null>(null);
    const displayName = user?.name || user?.email || "Account";

    useEffect(() => {
        if (typeof window === "undefined") return;
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!isHydrated) return;
        if (typeof entitlements?.credits === "number") {
            setCredits(entitlements.credits);
            return;
        }
        setCredits(null);
    }, [entitlements, isHydrated]);

    useEffect(() => {
        const handleCreditsUpdate = (event: Event) => {
            const detail = (event as CustomEvent<{ credits?: number }>).detail;
            if (typeof detail?.credits === "number") {
                setCredits(detail.credits);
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
            if (!accountMenuRef.current) return;
            if (!accountMenuRef.current.contains(event.target as Node)) {
                setIsAccountMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <aside className="hidden h-screen w-[280px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg-elev)] md:flex sticky top-0">
            {/* Logo Area */}
            <div className="border-b border-[var(--border)] px-6 py-4">
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-black shadow-[var(--shadow-soft)]">
                        <Wrench className="h-5 w-5 fill-current" />
                    </div>
                    <span className="font-display text-lg font-bold tracking-tight text-white">Fixly</span>
                </Link>
                <div
                    title="Used for messages & images"
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] shadow-[var(--shadow-glow)]"
                >
                    Credits
                    <span className="text-white">
                        {typeof credits === "number"
                            ? credits
                            : isLoading
                                ? "…"
                                : "—"}
                    </span>
                </div>
            </div>

            {/* Main Nav */}
            <nav className="flex-1 space-y-2 p-4">
                <div className="mb-2 px-4 text-xs font-bold text-[var(--muted)] uppercase tracking-[0.2em]">
                    Menu
                </div>
                {items.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                        <button
                            key={item.href}
                            onClick={() => router.push(item.href)}
                            className={cn(
                                "group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-[var(--surface-highlight)] text-white shadow-inner"
                                    : "text-[var(--text-dim)] hover:bg-[var(--surface)] hover:text-white"
                            )}
                        >
                            <item.icon className={cn("h-5 w-5", isActive ? "text-[var(--accent)]" : "text-[var(--muted)] group-hover:text-white")} />
                            {item.label}
                            {isActive && (
                                <div className="ml-auto h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Secondary / Footer */}
            <div className="border-t border-[var(--border)] p-4">
                <div className="flex flex-col gap-2">
                    {secondaryItems.map((item) => (
                        <button
                            key={item.href}
                            onClick={() => router.push(item.href)}
                            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-dim)] transition-all hover:bg-[var(--surface)] hover:text-white"
                        >
                            <item.icon className="h-5 w-5 text-[var(--muted)]" />
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/70 p-3">
                    {isLoading ? (
                        <div className="flex items-center gap-3">
                            <Spinner className="text-[var(--accent)]" />
                            <Skeleton className="h-6 w-24 rounded-full bg-white/10" />
                        </div>
                    ) : isAuthenticated ? (
                        <div ref={accountMenuRef} className="relative">
                            <button
                                type="button"
                                onClick={() => setIsAccountMenuOpen((prev) => !prev)}
                                className="flex w-full items-center justify-between gap-2 rounded-xl px-2 py-2 text-left text-sm text-white hover:bg-white/5"
                            >
                                <div className="flex flex-col">
                                    <span className="font-semibold">{displayName}</span>
                                    {user?.email ? (
                                        <span className="text-xs text-[var(--muted)]">
                                            {user.email}
                                        </span>
                                    ) : null}
                                </div>
                                <ChevronDown className="h-4 w-4 text-[var(--muted)]" />
                            </button>
                            {isAccountMenuOpen ? (
                                <div className="absolute bottom-full left-0 right-0 mb-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-2 shadow-2xl">
                                    <Link
                                        href="/profile"
                                        className="block rounded-xl px-3 py-2 text-sm text-white hover:bg-white/5"
                                        onClick={() => setIsAccountMenuOpen(false)}
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        href="/settings"
                                        className="block rounded-xl px-3 py-2 text-sm text-white hover:bg-white/5"
                                        onClick={() => setIsAccountMenuOpen(false)}
                                    >
                                        Settings
                                    </Link>
                                    <button
                                        type="button"
                                        className="w-full rounded-xl px-3 py-2 text-left text-sm text-[var(--accent)] hover:bg-white/5"
                                        onClick={async () => {
                                            setCredits(null);
                                            await signOut();
                                            void refetchEntitlements();
                                            router.push("/");
                                        }}
                                    >
                                        Log out
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        <div className="grid gap-2">
                            <Link
                                href="/login"
                                className="rounded-full border border-[var(--border)] px-3 py-2 text-center text-sm text-white hover:bg-white/5"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/signup"
                                className="rounded-full bg-[var(--accent)] px-3 py-2 text-center text-sm font-semibold text-black hover:bg-[var(--accent-soft)]"
                            >
                                Sign up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
