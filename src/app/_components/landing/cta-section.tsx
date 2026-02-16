"use client";

import { ArrowRight } from "lucide-react";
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
    <section className="relative w-full pb-14 md:pb-20">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-6">
        <div className="glass-panel-premium rounded-3xl p-7 sm:p-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Ready to start your repair?
          </h2>
          <p className="mt-2 text-sm text-[var(--text-dim)] sm:text-base">
            Ask your question now and move straight into the Fixly workspace.
          </p>

          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-white p-4">
            <div className="flex items-end gap-3">
              <textarea
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleStart();
                  }
                }}
                placeholder="Describe your repair to begin"
                rows={3}
                className="min-h-[104px] flex-1 resize-none bg-transparent px-1 py-2 text-sm leading-relaxed text-[var(--text)] placeholder-[var(--muted)] focus:outline-none sm:min-h-[84px] sm:text-base"
              />
              <button
                type="button"
                onClick={handleStart}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[#2b190a] transition hover:bg-[var(--accent-soft)]"
                aria-label="Start fixing"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
