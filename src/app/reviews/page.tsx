"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

const proofs = [
  {
    title: "Kitchen faucet leak",
    role: "Rowhouse owner",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Cartridge identified and replaced in under 20 minutes. No plumber needed.",
    result: "Saved service call",
  },
  {
    title: "Flickering hallway light",
    role: "Apartment renter",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Loose neutral wire spotted. Fixly walked through safe shutoff steps.",
    result: "Resolved safely",
  },
  {
    title: "Drywall doorknob dent",
    role: "New homeowner",
    image:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Patch, sand, and paint blend delivered a clean finish in one session.",
    result: "Looks brand new",
  },
];

export default function ReviewsPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[var(--bg)]">
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="absolute inset-0 section-sheen opacity-60" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:px-6 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
            Proof of work
          </p>
          <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
            Real fixes. Calm outcomes.
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
            Fixly exists to reduce doubt. These are real repair stories and the
            small wins that come with a clear plan.
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 md:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {proofs.map((proof, index) => (
            <motion.div
              key={proof.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-panel-premium overflow-hidden rounded-3xl"
            >
              <div className="relative h-44">
                <img
                  src={proof.image}
                  alt={proof.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,16,20,0.8)] to-transparent" />
                <div className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                  {proof.title}
                </div>
              </div>
              <div className="space-y-3 p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {proof.role}
                </div>
                <p className="text-sm text-[var(--text-dim)]">
                  {proof.summary}
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-xs text-[var(--text-dim)]">
                  <CheckCircle2 className="h-3 w-3 text-[var(--accent)]" />
                  {proof.result}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-6 text-center text-sm text-[var(--text-dim)]">
          Fixly keeps your repair history, steps, and references together so you
          can solve the next issue faster.
        </div>

        <div className="flex justify-center">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
          >
            Start a repair
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
