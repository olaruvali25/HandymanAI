"use client";

import { Activity, NotebookPen } from "lucide-react";
import { cn } from "@/lib/utils";

export function ContextPanel({
  variant = "desktop",
  className,
  credits: _credits,
  threadStatus,
  onToggleThreadStatus,
  isTogglingThreadStatus,
  note,
  onNoteChange,
  onNoteBlur,
}: {
  variant?: "desktop" | "mobile";
  className?: string;
  credits?: number | null;
  threadStatus?: "ongoing" | "finished";
  onToggleThreadStatus?: () => void;
  isTogglingThreadStatus?: boolean;
  note?: string;
  onNoteChange?: (value: string) => void;
  onNoteBlur?: () => void;
}) {
  const containerClass =
    variant === "mobile"
      ? "flex w-full flex-col rounded-2xl border border-[var(--border)] bg-white"
      : "hidden h-full w-[360px] flex-col border-l border-[var(--border)] bg-white xl:flex";

  const statusText =
    threadStatus === "finished" ? "Marked as finished" : "Currently ongoing";
  const isFinished = threadStatus === "finished";

  return (
    <div className={cn(containerClass, className)}>
      <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-5">
        <span className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
          Repair Brief
        </span>
        <span className="sr-only">
          Credits: {typeof _credits === "number" ? _credits : "--"}
        </span>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
            <Activity className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              Status
            </span>
          </div>
          <p className="text-sm text-[var(--text)]">{statusText}</p>
          <div className="mt-3">
            <button
              type="button"
              onClick={onToggleThreadStatus}
              disabled={!onToggleThreadStatus || isTogglingThreadStatus}
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.15em] uppercase transition",
                isFinished
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-amber-300 bg-amber-50 text-amber-900",
                "disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              {isTogglingThreadStatus
                ? "Updating..."
                : isFinished
                  ? "finished. Tap to re-open"
                  : "Mark as finished"}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <NotebookPen className="h-4 w-4" />
            <span className="text-sm font-semibold">Note for self</span>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <textarea
              value={note ?? ""}
              onChange={(event) => onNoteChange?.(event.target.value)}
              onBlur={onNoteBlur}
              placeholder="Write notes for this repair..."
              className="h-44 w-full resize-none overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm leading-relaxed text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)]/60 focus:outline-none"
            />
            <p className="mt-2 text-xs text-[var(--muted)]"></p>
          </div>
        </div>
      </div>
    </div>
  );
}
