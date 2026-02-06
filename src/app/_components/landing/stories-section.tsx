"use client";

import { motion } from "framer-motion";
import { Camera, MessageCircle, ClipboardCheck, Wrench } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Describe the issue",
    desc: "Tell Fixly what you are seeing or hearing.",
  },
  {
    icon: Camera,
    title: "Add context",
    desc: "Share a photo for instant visual diagnosis.",
  },
  {
    icon: ClipboardCheck,
    title: "Get a plan",
    desc: "Clear steps, tools, and safety notes.",
  },
  {
    icon: Wrench,
    title: "Fix it",
    desc: "Follow the workflow with confidence.",
  },
];

export function StoriesSection() {
  return (
    <section className="relative w-full bg-[var(--bg-elev)]/40 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            How Fixly works
          </h2>
          <p className="mt-3 text-sm text-[var(--text-dim)] sm:text-base">
            Visual, structured guidance. Designed to feel like a real repair
            tool.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass-panel flex flex-col gap-4 rounded-2xl p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                <step.icon className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
                  Step {index + 1}
                </p>
                <h3 className="text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--text-dim)]">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel-premium rounded-3xl p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
                Mini preview
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                Diagnosis + parts list
              </h3>
              <p className="mt-2 text-sm text-[var(--text-dim)]">
                Fixly organizes what you need before you start.
              </p>
            </div>
            <div className="grid gap-2 text-sm text-[var(--text-dim)]">
              {[
                "Likely cause: worn flapper",
                "Tools: adjustable wrench",
                "Parts: flapper + chain",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-2"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
