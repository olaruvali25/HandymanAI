"use client";

import { motion } from "framer-motion";
import { Clock3, Gauge, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const problems = [
  {
    title: "Leaky faucet",
    desc: "Drips, low pressure, or a worn cartridge.",
    time: "10-20 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Door squeaks",
    desc: "Hinges, alignment, and quick fixes.",
    time: "5-15 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Wall cracks",
    desc: "Drywall repair, spackle, and texture.",
    time: "30-45 min",
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Toilet running",
    desc: "Flapper, fill valve, or chain issues.",
    time: "15-25 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1580915411954-282cb1ee0a3a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Dishwasher won’t drain",
    desc: "Filter clean, hose check, and reset.",
    time: "20-35 min",
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Power outlet issue",
    desc: "Breaker reset and safe checks.",
    time: "10-20 min",
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
];

export function FeaturesSection() {
  const router = useRouter();

  return (
    <section className="relative w-full overflow-hidden bg-[var(--bg-elev)] py-20 md:py-28">
      <div className="absolute inset-0 section-sheen opacity-40" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Choose your problem
          </h2>
          <p className="mt-3 text-sm text-[var(--text-dim)] sm:text-base">
            Tap a card to open a guided repair flow. This is Fixly as a tool,
            not a generic chat.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, i) => (
            <motion.button
              key={problem.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() =>
                router.push(`/discover?q=${encodeURIComponent(problem.title)}`)
              }
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-left shadow-[var(--shadow-soft)] transition hover:border-[var(--accent)]/50"
            >
              <div className="relative h-36 w-full">
                <img
                  src={problem.image}
                  alt={problem.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,16,20,0.9)] to-transparent" />
                <div className="absolute left-4 top-4 flex gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2 py-1 text-white">
                    <Clock3 className="h-3 w-3" />
                    {problem.time}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2 py-1 text-white">
                    <Gauge className="h-3 w-3" />
                    {problem.difficulty}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {problem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-dim)]">
                    {problem.desc}
                  </p>
                </div>
                <div className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Open guided flow
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
