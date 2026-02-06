"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useConvexAuth, useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import {
  Folder,
  Search,
  Clock,
  ArrowRight,
  Wrench,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const getCategory = (title: string) => {
  const lower = title.toLowerCase();
  if (/(faucet|toilet|sink|pipe|leak|drain|water)/.test(lower)) {
    return "Plumbing";
  }
  if (/(switch|outlet|breaker|light|power|electrical)/.test(lower)) {
    return "Electrical";
  }
  if (/(dishwasher|washer|dryer|fridge|oven|appliance)/.test(lower)) {
    return "Appliance";
  }
  if (/(door|window|hinge|frame)/.test(lower)) {
    return "Doors & Windows";
  }
  if (/(drywall|wall|paint|crack)/.test(lower)) {
    return "Walls & Paint";
  }
  return "General";
};

const getStatus = (updatedAt: number) => {
  const days = (Date.now() - updatedAt) / (1000 * 60 * 60 * 24);
  if (days < 7) {
    return {
      label: "Ongoing",
      className: "border-amber-400/30 bg-amber-500/10 text-amber-200",
      icon: Activity,
    };
  }
  if (days < 30) {
    return {
      label: "Solved",
      className: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
      icon: CheckCircle2,
    };
  }
  return {
    label: "Archived",
    className: "border-slate-400/30 bg-slate-500/10 text-slate-200",
    icon: Folder,
  };
};

export default function HistoryPage() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const threads = useQuery(
    api.chatHistory.listThreadsForUser,
    !isLoading && isAuthenticated ? {} : "skip",
  );

  const filteredThreads = useMemo(() => {
    if (!threads) return [];
    if (!searchQuery) return threads;
    return threads.filter((t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [threads, searchQuery]);

  const stats = useMemo(() => {
    if (!threads) {
      return { total: "-", ongoing: "-", solved: "-" };
    }
    const ongoing = threads.filter(
      (t) => getStatus(t.updatedAt).label === "Ongoing",
    ).length;
    const solved = threads.filter(
      (t) => getStatus(t.updatedAt).label === "Solved",
    ).length;
    return { total: threads.length, ongoing, solved };
  }, [threads]);

  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[var(--bg)]">
      <div className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 section-sheen opacity-60" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
              My Repairs
            </h1>
            <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
              Your repair history, organized like a workspace. Re-open any fix
              and pick up where you left off.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: "Total repairs", value: stats.total },
              { label: "Ongoing", value: stats.ongoing },
              { label: "Solved", value: stats.solved },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl p-4 text-left"
              >
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {stat.label}
                </div>
                <div className="mt-2 text-2xl font-semibold text-white">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                placeholder="Search repairs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] pl-9 pr-4 py-2 text-sm text-white placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
              />
            </div>
            <Link
              href="/chat"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
            >
              Start a new repair
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:px-6">
        {!isAuthenticated ? (
          <div className="glass-panel rounded-2xl p-8 text-center">
            <p className="mb-4 text-[var(--text-dim)]">
              Please log in to view your repair history.
            </p>
            <Link
              href="/login"
              className="text-[var(--accent)] hover:underline"
            >
              Log in
            </Link>
          </div>
        ) : !threads ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
              />
            ))}
          </div>
        ) : filteredThreads.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--muted)]">
              <Folder className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-medium text-white">
              No repairs found
            </h3>
            <p className="mt-2 max-w-sm text-[var(--muted)]">
              {searchQuery
                ? "Try a different search term."
                : "Start a new repair to build your history dashboard."}
            </p>
            {!searchQuery && (
              <Link
                href="/chat"
                className="mt-6 rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-black transition hover:bg-[var(--accent-soft)]"
              >
                Start diagnosis
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredThreads.map((thread, index) => {
              const status = getStatus(thread.updatedAt);
              const category = getCategory(thread.title);
              const StatusIcon = status.icon;
              return (
                <Link key={thread.id} href={`/c/${thread.id}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="glass-panel-premium group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-1 hover:border-[var(--accent)]/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                          <Wrench className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="line-clamp-2 text-base font-semibold text-white">
                            {thread.title}
                          </h3>
                          <div className="mt-1 text-xs text-[var(--muted)]">
                            {category} •{" "}
                            {new Date(thread.updatedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${status.className}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </span>
                    </div>

                    <p className="mt-4 line-clamp-2 text-sm text-[var(--text-dim)]">
                      {thread.lastPreview || "Repair summary will appear here."}
                    </p>

                    <div className="mt-6 flex items-center justify-between text-xs text-[var(--muted)]">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Updated{" "}
                        {new Date(thread.updatedAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1 text-[var(--accent)]">
                        Re-open
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
