"use client";

import { motion } from "framer-motion";
import { ArrowRight, Wrench } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function CtaSection() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");

  const handleStart = () => {
    const query = inputValue.trim();
    const nonce = Date.now().toString(36);
    if (!query) {
      router.push(`/chat?nonce=${nonce}`);
      return;
    }
    router.push(`/chat?q=${encodeURIComponent(query)}&nonce=${nonce}`);
  };

  return (
    <section className="relative w-full overflow-hidden py-24 text-center md:py-32">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(12,16,20,0.7)] via-[rgba(12,16,20,0.9)] to-[var(--bg)]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl"
        >
          Go to Fixly. Start your repair.
        </motion.h2>
        <p className="text-base text-[var(--text-dim)] sm:text-lg">
          The fastest way to turn a problem into a finished fix.
        </p>

        <div className="glass-panel-premium w-full max-w-2xl rounded-2xl p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
              <Wrench className="h-5 w-5" />
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleStart();
                }
              }}
              placeholder="Describe your repair to start now..."
              className="flex-1 bg-transparent text-sm text-white placeholder-[var(--muted)] focus:outline-none sm:text-base"
            />
            <button
              type="button"
              onClick={handleStart}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] text-black transition hover:bg-[var(--accent-soft)]"
              aria-label="Start fixing"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
