"use client";

import { motion } from "framer-motion";
import { ArrowRight, Wrench } from "lucide-react";
import { useRouter } from "next/navigation";

export function CtaSection() {
    const router = useRouter();

    return (
      <section className="relative w-full overflow-hidden py-24 text-center md:py-32">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80)",
            }}
          />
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

          <button
            onClick={() => router.push("/chat")}
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-8 py-4 text-base font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
          >
            <Wrench className="h-5 w-5 transition-transform group-hover:rotate-6" />
            Start fixing
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    );
}
