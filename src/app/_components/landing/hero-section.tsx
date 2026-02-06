"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Wrench, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const heroBeforeAfter = {
  before:
    "https://images.unsplash.com/photo-1507652955-f3dcef5a3be5?auto=format&fit=crop&w=1200&q=80",
  after:
    "https://images.unsplash.com/photo-1580915411954-282cb1ee0a3a?auto=format&fit=crop&w=1200&q=80",
};

const quickChips = [
  "Leaky faucet",
  "Door squeak",
  "Wall crack",
  "Toilet running",
  "Dishwasher won't drain",
];

export function HeroSection() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [selectedChip, setSelectedChip] = useState<string | null>(null);

  const handleStartChat = () => {
    const query = inputValue.trim();
    if (!query) return;
    const target = `/chat?q=${encodeURIComponent(query)}`;
    router.push(target);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleStartChat();
    }
  };

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-20 md:px-6 md:pt-24">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(12,16,20,0.55)] via-[rgba(12,16,20,0.85)] to-[var(--bg)]" />
        <div className="absolute inset-0 section-sheen opacity-70" />
        <div className="tool-grid absolute inset-0 opacity-20" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-dim)]"
          >
            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
            Premium Home Repair Assistant
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Premium repair guidance,
            <span className="text-gradient-accent"> built for real homes.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl text-base leading-relaxed text-[var(--text-dim)] sm:text-lg"
          >
            Fixly diagnoses home issues and turns them into a clear, step-by-step
            plan with tools, parts, and safety checks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass-panel-premium flex flex-col gap-3 rounded-2xl p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                <Wrench className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Describe your problem (e.g., toilet keeps running)"
                className="flex-1 bg-transparent text-sm text-white placeholder-[var(--muted)] focus:outline-none sm:text-base"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                onClick={handleStartChat}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] text-black transition hover:bg-[var(--accent-soft)]"
                aria-label="Start Fixly"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-[var(--muted)]">
              {quickChips.map((item) => {
                const isActive = selectedChip === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setInputValue(item);
                      setSelectedChip(item);
                    }}
                    className={`rounded-full border px-3 py-1 transition ${
                      isActive
                        ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                        : "border-[var(--border)] bg-[var(--surface)]/60 text-[var(--muted)] hover:border-[var(--accent)]/60 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
              <ShieldCheck className="h-3 w-3 text-[var(--accent)]" />
              Preview only. Opens the full Fixly workspace.
            </div>
          </motion.div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={handleStartChat}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
            >
              Start fixing
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="text-xs text-[var(--muted)]">
              Built for homeowners and renters.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-dim)]">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1">
              Built for real homes
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1">
              Photo-ready diagnostics
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1">
              Step-by-step plans
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-panel-premium w-full flex flex-col gap-5 rounded-3xl p-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
                Fixly diagnosis
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Running toilet
              </h3>
              <p className="text-sm text-[var(--text-dim)]">
                Likely cause: worn flapper valve.
              </p>
            </div>
            <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
              Active
            </span>
          </div>

          <div className="grid gap-3 text-sm text-[var(--text-dim)]">
            {[
              "Parts: flapper + chain",
              "Tools: adjustable wrench",
              "Safety: turn off supply first",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-2"
              >
                <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={heroBeforeAfter.before}
                alt="Before repair"
                className="h-28 w-full object-cover"
              />
              <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-white">
                Before
              </span>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={heroBeforeAfter.after}
                alt="After repair"
                className="h-28 w-full object-cover"
              />
              <span className="absolute left-2 top-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-black">
                After
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/70 p-4 text-sm text-[var(--text-dim)]">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Steps preview
              </span>
              <span className="text-xs text-[var(--accent)]">12 steps total</span>
            </div>
            <div className="mt-3 grid gap-2">
              {["Check water level", "Inspect flapper", "Replace and test"].map(
                (step) => (
                  <div
                    key={step}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-2"
                  >
                    {step}
                  </div>
                ),
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
