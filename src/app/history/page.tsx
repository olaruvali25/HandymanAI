"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import {
  Folder,
  Search,
  ArrowRight,
  Wrench,
  Activity,
  CheckCircle2,
  PencilLine,
  Trash2,
  Check,
  X,
  Star,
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

const getStatus = (status: "ongoing" | "finished" | undefined) => {
  if (status !== "finished") {
    return {
      label: "Ongoing",
      className:
        "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]",
      iconClass: "text-[var(--muted)]",
      icon: Activity,
    };
  }
  return {
    label: "Solved",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
    iconClass: "text-emerald-700",
    icon: CheckCircle2,
  };
};

export default function HistoryPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useConvexAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [editingThreadId, setEditingThreadId] =
    useState<Id<"chatThreads"> | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [savingThreadId, setSavingThreadId] =
    useState<Id<"chatThreads"> | null>(null);
  const [deletingThreadId, setDeletingThreadId] =
    useState<Id<"chatThreads"> | null>(null);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedThreadIds, setSelectedThreadIds] = useState<
    Set<Id<"chatThreads">>
  >(() => new Set());
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [favoriteThreadIds, setFavoriteThreadIds] = useState<
    Set<Id<"chatThreads">>
  >(() => new Set());

  const renameThread = useMutation(api.chatHistory.renameThread);
  const deleteThread = useMutation(api.chatHistory.deleteThread);

  const threads = useQuery(
    api.chatHistory.listThreadsForUser,
    !isLoading && isAuthenticated ? {} : "skip",
  );

  const filteredThreads = useMemo(() => {
    if (!threads) return [];
    const source = showFavoritesOnly
      ? threads.filter((thread) => favoriteThreadIds.has(thread.id))
      : threads;
    if (!searchQuery) return source;
    return source.filter((t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [threads, searchQuery, showFavoritesOnly, favoriteThreadIds]);

  const stats = useMemo(() => {
    if (!threads) {
      return { total: "-", ongoing: "-", solved: "-" };
    }
    const ongoing = threads.filter((t) => t.status !== "finished").length;
    const solved = threads.filter((t) => t.status === "finished").length;
    return { total: threads.length, ongoing, solved };
  }, [threads]);

  const favoritesCount = useMemo(() => {
    if (!threads) return 0;
    return threads.reduce(
      (count, thread) => (favoriteThreadIds.has(thread.id) ? count + 1 : count),
      0,
    );
  }, [threads, favoriteThreadIds]);

  const startRename = (threadId: Id<"chatThreads">, currentTitle: string) => {
    setEditingThreadId(threadId);
    setEditingTitle(currentTitle);
  };

  const cancelRename = () => {
    setEditingThreadId(null);
    setEditingTitle("");
  };

  const selectedInFilteredCount = useMemo(() => {
    return filteredThreads.reduce((count, thread) => {
      return selectedThreadIds.has(thread.id) ? count + 1 : count;
    }, 0);
  }, [filteredThreads, selectedThreadIds]);

  const allFilteredSelected =
    filteredThreads.length > 0 &&
    selectedInFilteredCount === filteredThreads.length;

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem("fixly.favorite-repairs");
      if (!raw) return;
      const parsed = JSON.parse(raw) as string[];
      if (!Array.isArray(parsed)) return;
      setFavoriteThreadIds(
        new Set(parsed.map((id) => id as Id<"chatThreads">)),
      );
    } catch {
      // Ignore invalid local data and continue with empty favourites.
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      "fixly.favorite-repairs",
      JSON.stringify(Array.from(favoriteThreadIds)),
    );
  }, [favoriteThreadIds]);

  useEffect(() => {
    if (!threads) {
      setSelectedThreadIds(new Set());
      return;
    }

    setSelectedThreadIds((current) => {
      const valid = new Set(threads.map((thread) => thread.id));
      const next = new Set<Id<"chatThreads">>();
      let changed = false;

      current.forEach((id) => {
        if (valid.has(id)) {
          next.add(id);
          return;
        }
        changed = true;
      });

      if (!changed && next.size === current.size) return current;
      return next;
    });

    setFavoriteThreadIds((current) => {
      const valid = new Set(threads.map((thread) => thread.id));
      const next = new Set<Id<"chatThreads">>();
      let changed = false;

      current.forEach((id) => {
        if (valid.has(id)) {
          next.add(id);
          return;
        }
        changed = true;
      });

      if (!changed && next.size === current.size) return current;
      return next;
    });
  }, [threads]);

  const toggleFavorite = (threadId: Id<"chatThreads">) => {
    setFavoriteThreadIds((current) => {
      const next = new Set(current);
      if (next.has(threadId)) {
        next.delete(threadId);
      } else {
        next.add(threadId);
      }
      return next;
    });
  };

  const toggleSelectionMode = () => {
    setSelectionMode((current) => {
      const next = !current;
      if (!next) {
        setSelectedThreadIds(new Set());
      } else if (editingThreadId) {
        cancelRename();
      }
      return next;
    });
  };

  const toggleThreadSelection = (threadId: Id<"chatThreads">) => {
    setSelectedThreadIds((current) => {
      const next = new Set(current);
      if (next.has(threadId)) {
        next.delete(threadId);
      } else {
        next.add(threadId);
      }
      return next;
    });
  };

  const toggleSelectAllFiltered = () => {
    setSelectedThreadIds((current) => {
      if (allFilteredSelected) {
        const next = new Set(current);
        filteredThreads.forEach((thread) => next.delete(thread.id));
        return next;
      }
      const next = new Set(current);
      filteredThreads.forEach((thread) => next.add(thread.id));
      return next;
    });
  };

  const bulkDeleteSelected = async () => {
    if (selectedThreadIds.size === 0 || isBulkDeleting) return;
    const shouldDelete = confirm(
      `Delete ${selectedThreadIds.size} selected repair${selectedThreadIds.size === 1 ? "" : "s"}?`,
    );
    if (!shouldDelete) return;

    setIsBulkDeleting(true);
    try {
      const idsToDelete = Array.from(selectedThreadIds);
      for (const threadId of idsToDelete) {
        await deleteThread({ threadId });
      }
      if (editingThreadId && selectedThreadIds.has(editingThreadId)) {
        cancelRename();
      }
      setSelectedThreadIds(new Set());
      setSelectionMode(false);
    } finally {
      setIsBulkDeleting(false);
    }
  };

  return (
    <div
      className="flex flex-1 flex-col overflow-y-auto bg-[var(--bg)]"
      suppressHydrationWarning
    >
      <div className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="section-sheen absolute inset-0 opacity-60" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-3xl font-semibold text-[var(--text)] md:text-4xl">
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
                <div className="text-xs tracking-[0.2em] text-[var(--muted)] uppercase">
                  {stat.label}
                </div>
                <div className="mt-2 text-2xl font-semibold text-[var(--text)]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                placeholder="Search repairs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2 pr-4 pl-9 text-sm text-[var(--text)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFavoritesOnly((current) => !current)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                  showFavoritesOnly
                    ? "border-amber-300 bg-amber-50 text-amber-700"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-dim)] hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
                }`}
              >
                <Star
                  className={`h-3.5 w-3.5 ${showFavoritesOnly ? "fill-current" : ""}`}
                />
                Favourites
                <span className="rounded-full bg-white/80 px-1.5 py-0.5 text-[10px]">
                  {favoritesCount}
                </span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/chat"
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
              >
                Start a new repair
              </Link>
              {isAuthenticated && threads && threads.length > 0 ? (
                <>
                  {selectionMode ? (
                    <>
                      <button
                        type="button"
                        onClick={toggleSelectAllFiltered}
                        className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]/50"
                      >
                        {allFilteredSelected ? "Clear all" : "Select all"}
                      </button>
                      <button
                        type="button"
                        disabled={
                          selectedThreadIds.size === 0 || isBulkDeleting
                        }
                        onClick={bulkDeleteSelected}
                        className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isBulkDeleting
                          ? "Deleting..."
                          : `Delete selected (${selectedThreadIds.size})`}
                      </button>
                      <button
                        type="button"
                        onClick={toggleSelectionMode}
                        className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text-dim)] transition hover:border-[var(--accent)]/40"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={toggleSelectionMode}
                      className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]/50"
                    >
                      Select multiple
                    </button>
                  )}
                </>
              ) : null}
            </div>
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
            <h3 className="text-lg font-medium text-[var(--text)]">
              No repairs found
            </h3>
            <p className="mt-2 max-w-sm text-[var(--muted)]">
              {searchQuery
                ? "Try a different search term."
                : showFavoritesOnly
                  ? "No favourites yet. Tap the star on a repair card to add one."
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
              const status = getStatus(thread.status);
              const category = getCategory(thread.title);
              const StatusIcon = status.icon;
              const isEditing = editingThreadId === thread.id;
              const isSaving = savingThreadId === thread.id;
              const isDeleting = deletingThreadId === thread.id;
              const isSelected = selectedThreadIds.has(thread.id);
              const isFavorite = favoriteThreadIds.has(thread.id);

              return (
                <motion.div
                  key={thread.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={(event) => {
                    const target = event.target as HTMLElement;
                    if (target.closest('[data-card-action="true"]')) return;
                    if (isEditing) return;
                    if (selectionMode) {
                      toggleThreadSelection(thread.id);
                      return;
                    }
                    router.push(`/c/${thread.id}`);
                  }}
                  className={`glass-panel-premium group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-1 hover:border-[var(--accent)]/40 ${selectionMode && isSelected ? "border-[var(--accent)]/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]" : ""} ${isEditing ? "" : "cursor-pointer"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                        <Wrench className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              data-card-action="true"
                              value={editingTitle}
                              onChange={(event) =>
                                setEditingTitle(event.target.value)
                              }
                              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] focus:outline-none"
                              placeholder="Rename repair"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                data-card-action="true"
                                type="button"
                                disabled={isSaving || !editingTitle.trim()}
                                onClick={async () => {
                                  const title = editingTitle.trim();
                                  if (!title) return;
                                  setSavingThreadId(thread.id);
                                  try {
                                    await renameThread({
                                      threadId: thread.id,
                                      title,
                                    });
                                    cancelRename();
                                  } finally {
                                    setSavingThreadId(null);
                                  }
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 disabled:opacity-50"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Save
                              </button>
                              <button
                                data-card-action="true"
                                type="button"
                                disabled={isSaving}
                                onClick={cancelRename}
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text-dim)] disabled:opacity-50"
                              >
                                <X className="h-3.5 w-3.5" />
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <h3 className="line-clamp-2 text-base font-semibold text-[var(--text)]">
                              {thread.title}
                            </h3>
                            <div className="mt-1 text-xs text-[var(--muted)]">
                              {category}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${status.className}`}
                      >
                        <StatusIcon className={`h-3 w-3 ${status.iconClass}`} />
                        {status.label}
                      </span>
                      {selectionMode ? (
                        <button
                          data-card-action="true"
                          type="button"
                          onClick={() => toggleThreadSelection(thread.id)}
                          className={`inline-flex items-center justify-center rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase transition ${isSelected ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-dim)] hover:border-[var(--accent)]/50"}`}
                        >
                          {isSelected ? "Selected" : "Select"}
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-2 text-sm text-[var(--text-dim)]">
                    {thread.lastPreview || "Repair summary will appear here."}
                  </p>

                  <div className="mt-6 flex justify-center text-xs text-[var(--muted)]">
                    <div className="flex w-full flex-nowrap items-center justify-center gap-1.5">
                      {selectionMode ? (
                        <p className="text-[11px] text-[var(--muted)]">
                          Tap card to select this repair
                        </p>
                      ) : (
                        <>
                          {!isEditing ? (
                            <>
                              <button
                                data-card-action="true"
                                type="button"
                                onClick={() => toggleFavorite(thread.id)}
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                                  isFavorite
                                    ? "border-amber-300 bg-amber-50 text-amber-700"
                                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-amber-300 hover:text-amber-700"
                                }`}
                                aria-label={
                                  isFavorite
                                    ? "Remove from favourites"
                                    : "Add to favourites"
                                }
                                title={
                                  isFavorite
                                    ? "Remove from favourites"
                                    : "Add to favourites"
                                }
                              >
                                <Star
                                  className={`h-3.5 w-3.5 ${isFavorite ? "fill-current" : ""}`}
                                />
                              </button>
                              <button
                                data-card-action="true"
                                type="button"
                                onClick={() =>
                                  startRename(thread.id, thread.title)
                                }
                                className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text)] transition hover:border-[var(--accent)]/50"
                              >
                                <PencilLine className="h-3.5 w-3.5" />
                                Rename
                              </button>
                            </>
                          ) : null}
                          <Link
                            data-card-action="true"
                            href={`/c/${thread.id}`}
                            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-black transition hover:border-[var(--accent)]/50"
                          >
                            Re-open
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                          <button
                            data-card-action="true"
                            type="button"
                            disabled={isDeleting || isSaving}
                            onClick={async () => {
                              const shouldDelete = confirm(
                                `Delete "${thread.title}" from My Repairs?`,
                              );
                              if (!shouldDelete) return;
                              setDeletingThreadId(thread.id);
                              try {
                                await deleteThread({ threadId: thread.id });
                                if (editingThreadId === thread.id) {
                                  cancelRename();
                                }
                              } finally {
                                setDeletingThreadId(null);
                              }
                            }}
                            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
