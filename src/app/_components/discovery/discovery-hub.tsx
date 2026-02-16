"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles, Wrench } from "lucide-react";
import { DiagnosticWizard } from "./diagnostic-wizard";
import { ProblemCategoryGrid } from "./problem-category-grid";

export function DiscoveryHub() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryFromQuery = searchParams.get("category");
  const queryProblem = searchParams.get("q")?.trim() ?? "";
  const validCategoryIds = new Set([
    "plumbing",
    "electrical",
    "carpentry",
    "walls",
    "appliances",
    "general",
  ]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(() =>
    categoryFromQuery && validCategoryIds.has(categoryFromQuery)
      ? categoryFromQuery
      : null,
  );
  const [freeformInput, setFreeformInput] = useState(queryProblem);

  useEffect(() => {
    setFreeformInput(queryProblem);
  }, [queryProblem]);

  const handleSelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleFreeformStart = () => {
    const value = freeformInput.trim();
    if (!value) return;
    const nonce = Date.now().toString(36);
    router.push(`/chat?q=${encodeURIComponent(value)}&nonce=${nonce}`);
  };

  return (
    <div className="relative flex flex-1 flex-col overflow-y-auto">
      <div className="section-sheen absolute inset-0 opacity-50" />
      <div className="relative mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8 md:px-6 md:py-12">
        {!selectedCategory ? (
          <>
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-semibold tracking-[0.16em] text-[var(--text-dim)] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                Guided diagnosis
              </motion.div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
                Choose your problem
              </h1>
              <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
                Pick a category to start a structured repair workflow, or
                describe a custom issue.
              </p>
            </div>

            <ProblemCategoryGrid onSelect={handleSelect} />

            <div className="glass-panel-premium rounded-3xl p-4">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
                Describe a different problem
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                  <Wrench className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  placeholder="Describe your problem in your own words"
                  value={freeformInput}
                  onChange={(event) => setFreeformInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      handleFreeformStart();
                    }
                  }}
                  className="h-11 flex-1 rounded-xl border border-[var(--border)] bg-white px-3 text-sm text-[var(--text)] placeholder-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleFreeformStart}
                  className="h-11 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-[#2b190a] transition hover:bg-[var(--accent-soft)]"
                >
                  Start diagnosis
                </button>
              </div>
            </div>
          </>
        ) : (
          <DiagnosticWizard
            category={selectedCategory}
            onBack={() => setSelectedCategory(null)}
          />
        )}
      </div>
    </div>
  );
}
