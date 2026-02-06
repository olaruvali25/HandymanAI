"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";
import { Home, FolderOpen, User, Wrench, ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/lib/useUser";
import { useEntitlementsQuery } from "@/lib/queries/entitlements";

const items = [
    { label: "Home", href: "/", icon: Home },
    { label: "My Repairs", href: "/history", icon: FolderOpen },
    { label: "Toolbox", href: "/tools", icon: Wrench },
    { label: "Profile", href: "/profile", icon: User },
];

export function BottomNav() {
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
    const [isMenuOpen, setIsMenuOpen] = useState(false);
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
            if (!(event.target as HTMLElement).closest?.("[data-mobile-drawer]")) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Don't show on landing page if we decide to keep landing completely separate
    // But for "App" feel, maybe we keep it? 
    // Let's hide it on the root Landing Page IF the user isn't in "App Mode"
    // For now, consistent navigation builds the "App" mental model.

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
            <div className="mx-4 mb-4 rounded-3xl border border-white/10 bg-[var(--bg-elev)]/90 p-3 shadow-2xl backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between gap-2">
                    <div
                        title="Used for messages & images"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]"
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

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-white"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                    </button>

                    {isLoading ? (
                        <div className="text-[10px] text-[var(--muted)]">Loading…</div>
                    ) : isAuthenticated ? (
                        <div ref={accountMenuRef} className="relative">
                            <button
                                type="button"
                                onClick={() => setIsAccountMenuOpen((prev) => !prev)}
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] text-white"
                            >
                                <span className="max-w-[110px] truncate">{displayName}</span>
                                <ChevronDown className="h-3 w-3 text-[var(--muted)]" />
                            </button>
                            {isAccountMenuOpen ? (
                                <div className="absolute right-0 top-full z-50 mt-2 w-40 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-2 shadow-2xl">
                                    <Link
                                        href="/profile"
                                        className="block rounded-xl px-3 py-2 text-xs text-white hover:bg-white/5"
                                        onClick={() => setIsAccountMenuOpen(false)}
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        href="/settings"
                                        className="block rounded-xl px-3 py-2 text-xs text-white hover:bg-white/5"
                                        onClick={() => setIsAccountMenuOpen(false)}
                                    >
                                        Settings
                                    </Link>
                                    <button
                                        type="button"
                                        className="w-full rounded-xl px-3 py-2 text-left text-xs text-[var(--accent)] hover:bg-white/5"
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
                        <div className="flex items-center gap-2 text-[11px]">
                            <Link
                                href="/login"
                                className="rounded-full border border-[var(--border)] px-3 py-1 text-white"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/signup"
                                className="rounded-full bg-[var(--accent)] px-3 py-1 font-semibold text-black"
                            >
                                Sign up
                            </Link>
                        </div>
                    )}
                </div>

                {isMenuOpen ? (
                    <div
                        data-mobile-drawer
                        className="mb-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-3 text-sm text-white shadow-2xl"
                    >
                        <div className="grid gap-2">
                            {[
                                { label: "Home", href: "/" },
                                { label: "My Repairs", href: "/history" },
                                { label: "Toolbox", href: "/tools" },
                                { label: "Pricing", href: "/pricing" },
                                { label: "Reviews", href: "/reviews" },
                                { label: "Profile", href: "/profile" },
                                { label: "Settings", href: "/settings" },
                            ].map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="rounded-xl px-3 py-2 hover:bg-white/5"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                ) : null}

                <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] text-[var(--muted)]">
                    <Link
                        href="/pricing"
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-white"
                    >
                        Pricing
                    </Link>
                    <Link
                        href="/reviews"
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-white"
                    >
                        Reviews
                    </Link>
                </div>

                <nav className="flex items-center justify-around">
                    {items.map((item) => {
                        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                        return (
                            <button
                                key={item.href}
                                onClick={() => router.push(item.href)}
                                className={cn(
                                    "relative flex flex-col items-center justify-center gap-1 rounded-2xl px-4 py-2 transition-all duration-300",
                                    isActive ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute -top-1 h-1 w-8 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
                                )}
                                <item.icon className={cn("h-6 w-6", isActive && "fill-current/20")} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
