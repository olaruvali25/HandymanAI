"use client";

import { motion } from "framer-motion";
import { Layers, ShieldCheck, MapPinned } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "Structured guidance",
    desc: "Fixly organizes every repair into steps, tools, and checks.",
  },
  {
    icon: MapPinned,
    title: "Built for real homes",
    desc: "Designed around common fixtures, appliances, and materials.",
  },
  {
    icon: ShieldCheck,
    title: "Safety-forward",
    desc: "Clear warnings and best practices for every task.",
  },
];

export function TrustSection() {
  return (
    <section className="relative w-full py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Why Fixly is different
          </h2>
          <p className="mt-3 text-sm text-[var(--text-dim)] sm:text-base">
            Not a chatbot. A repair system with clarity, structure, and trust.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-panel flex flex-col gap-4 rounded-2xl p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                <reason.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-dim)]">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-4 text-xs text-[var(--text-dim)]">
          {[
            "Step-by-step guidance",
            "Photo-based diagnosis",
            "Tools + parts checklist",
            "Safe instructions",
            "Used by homeowners & renters",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="glass-panel-premium rounded-2xl p-6">
          <div className="flex flex-col gap-2 text-sm text-[var(--text-dim)] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-white">What Fixly is not:</span>
            <div className="flex flex-wrap gap-2">
              {["Generic advice", "Long video searches", "Guesswork"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-xs text-[var(--muted)]"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
