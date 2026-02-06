"use client";

import {
  Wrench,
  DollarSign,
  ListChecks,
  Activity,
  ShieldCheck,
} from "lucide-react";

const steps = [
  "Confirm symptoms",
  "Isolate the source",
  "Apply the fix",
  "Test + prevent",
];

export function ContextPanel() {
  return (
    <div className="hidden h-full w-[360px] flex-col border-l border-[var(--border)] bg-[var(--bg-elev)] xl:flex">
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
          <p className="text-sm text-white">Active diagnosis session</p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Problem summary
          </p>
          <p className="text-sm text-[var(--text-dim)]">
            Awaiting details from the conversation.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1">
              Category: Pending
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1">
              Risk: Low
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <ListChecks className="h-4 w-4" />
            <span className="text-sm font-semibold">Grouped steps</span>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <ol className="space-y-3 text-sm text-[var(--text-dim)]">
              {steps.map((step, index) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface)] text-xs font-semibold text-[var(--accent)]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <Wrench className="h-4 w-4" />
            <span className="text-sm font-semibold">Recommended tools</span>
          </div>
          <div className="glass-panel rounded-2xl p-4 text-sm text-[var(--muted)]">
            Phillips screwdriver, adjustable wrench, flashlight
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-sm font-semibold">Safety checks</span>
          </div>
          <div className="glass-panel rounded-2xl p-4 text-sm text-[var(--muted)]">
            Turn off water or power before disassembly.
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <DollarSign className="h-4 w-4" />
            <span className="text-sm font-semibold">Cost estimate</span>
          </div>
          <div className="glass-panel rounded-2xl p-4 text-sm text-[var(--muted)]">
            Typical parts: $6-$25
          </div>
        </div>
      </div>
    </div>
  );
}
