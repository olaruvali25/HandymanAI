"use client";

import { motion } from "framer-motion";
import { Wallet, Wrench, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: Wallet,
    title: "Stop overpaying for small fixes",
    desc: "Skip unnecessary service-call costs for common jobs you can handle with clear guidance.",
  },
  {
    icon: Wrench,
    title: "Fix more yourself, with confidence",
    desc: "Get step-by-step instructions so small repairs feel manageable instead of stressful.",
  },
  {
    icon: ShieldCheck,
    title: "Know when to DIY and when to call a pro",
    desc: "Fixly helps with everyday repairs and flags higher-risk work before it becomes unsafe.",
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
            Most people do not need to pay for a full service visit for every
            small home issue. Fixly helps you handle the fixes you can do
            yourself, with the right guidance.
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
      </div>
    </section>
  );
}
