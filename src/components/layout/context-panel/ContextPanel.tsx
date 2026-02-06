"use client";

import {
  Wrench,
  DollarSign,
  ListChecks,
  Activity,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ContextPanel({
  variant = "desktop",
  className,
}: {
  variant?: "desktop" | "mobile";
  className?: string;
}) {
  const containerClass =
    variant === "mobile"
      ? "flex w-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)]"
      : "hidden h-full w-[360px] flex-col border-l border-[var(--border)] bg-[var(--bg-elev)] xl:flex";

  return (
    <div className={cn(containerClass, className)}>
      <div className="flex h-14 items-center border-b border-[var(--border)] px-5">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
          Repair Brief
        </span>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
            <Activity className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Status
            </span>
          </div>
          <p className="text-sm text-white">Diagnosis in progress</p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Problem summary
          </p>
          <p className="text-sm text-[var(--text-dim)]">
            Will update as details are identified.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1">
              Category: Will update
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1">
              Risk: Will update
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <ListChecks className="h-4 w-4" />
            <span className="text-sm font-semibold">Grouped steps</span>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <p className="text-sm text-[var(--text-dim)]">
              Steps will populate during diagnosis.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <Wrench className="h-4 w-4" />
            <span className="text-sm font-semibold">Recommended tools</span>
          </div>
          <div className="glass-panel rounded-2xl p-4 text-sm text-[var(--muted)]">
            Tools will appear once the issue is confirmed.
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-sm font-semibold">Safety checks</span>
          </div>
          <div className="glass-panel rounded-2xl p-4 text-sm text-[var(--muted)]">
            Safety guidance will update during diagnosis.
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <DollarSign className="h-4 w-4" />
            <span className="text-sm font-semibold">Cost estimate</span>
          </div>
          <div className="glass-panel rounded-2xl p-4 text-sm text-[var(--muted)]">
            Estimated costs appear after parts are identified.
          </div>
        </div>
      </div>
    </div>
  );
}
