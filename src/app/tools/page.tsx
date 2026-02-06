"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wrench,
  Droplets,
  Lightbulb,
  DoorOpen,
  PaintBucket,
  Sparkles,
  BookOpen,
  Calendar,
} from "lucide-react";

const quickFixes = [
  {
    title: "Stop a dripping faucet",
    icon: Droplets,
    time: "10-20 min",
    desc: "Identify the cartridge or washer and replace it.",
  },
  {
    title: "Quiet a squeaky door",
    icon: DoorOpen,
    time: "5 min",
    desc: "Lubricate hinges and tighten screws.",
  },
  {
    title: "Reset a tripped breaker",
    icon: Lightbulb,
    time: "5-10 min",
    desc: "Safely restore power with guided checks.",
  },
  {
    title: "Patch a wall nick",
    icon: PaintBucket,
    time: "20-30 min",
    desc: "Fill, sand, and blend paint.",
  },
];

const collections = [
  {
    title: "Common fixes",
    desc: "Everyday repairs with the exact steps.",
    icon: Wrench,
  },
  {
    title: "Saved guides",
    desc: "Pin the repairs you want to repeat.",
    icon: BookOpen,
  },
  {
    title: "Maintenance calendar",
    desc: "Monthly reminders to keep your home in shape.",
    icon: Calendar,
  },
];

export default function ToolsPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[var(--bg)]">
      <div className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 section-sheen opacity-60" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 md:px-6 md:py-12">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
            Toolbox
          </div>
          <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
            Your repair toolbox
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
            A curated library of fast fixes, saved guides, and maintenance
            routines. Everything is organized and ready to use.
          </p>
          <Link
            href="/discover"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
          >
            Start a diagnosis
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-6">
        <section className="grid gap-4 sm:grid-cols-3">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                <collection.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {collection.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-dim)]">
                {collection.desc}
              </p>
            </motion.div>
          ))}
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-white">
              Common fixes
            </h2>
            <span className="text-xs text-[var(--muted)]">
              Tap to open a guided flow
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickFixes.map((fix, index) => (
              <motion.div
                key={fix.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel-premium rounded-2xl p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                    <fix.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {fix.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)]">{fix.time}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[var(--text-dim)]">
                  {fix.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-2xl p-6 text-sm text-[var(--text-dim)]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Saved guides</h3>
              <p className="text-sm text-[var(--muted)]">
                Save a repair from chat and it will appear here.
              </p>
            </div>
            <Link
              href="/history"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-2 text-xs font-semibold text-[var(--text-dim)]"
            >
              View repair history
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
