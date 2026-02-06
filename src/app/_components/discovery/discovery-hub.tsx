"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProblemCategoryGrid } from "./problem-category-grid";
import { motion } from "framer-motion";
import { Sparkles, Wrench } from "lucide-react";
import { DiagnosticWizard } from "./diagnostic-wizard";

export function DiscoveryHub() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [freeformInput, setFreeformInput] = useState("");

    const handleSelect = (categoryId: string) => {
        setSelectedCategory(categoryId);
    };

    const handleFreeformStart = () => {
        const value = freeformInput.trim();
        if (!value) return;
        router.push(`/chat?q=${encodeURIComponent(value)}`);
    };
    const handleFreeformKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            handleFreeformStart();
        }
    };

    return (
        <div className="flex flex-1 flex-col overflow-y-auto p-4 md:p-8">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 pt-8 md:pt-16">

                {/* Header (conditionally shown or adapted?) - Let's keep it simple for now and let Wizard handle its own header state or minimal header */}
                {!selectedCategory && (
                    <div className="flex flex-col gap-2">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-3 py-1 text-xs font-medium text-[var(--accent)]"
                        >
                            <Sparkles className="h-3 w-3" />
                            <span>AI Diagnostic Tool Ready</span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl"
                        >
                            What needs fixing?
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-[var(--muted)] md:text-lg"
                        >
                            Select a category to begin a professional diagnostic session.
                        </motion.p>
                    </div>
                )}

                {/* Content */}
                {selectedCategory ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <DiagnosticWizard
                            category={selectedCategory}
                            onBack={() => setSelectedCategory(null)}
                        />
                    </motion.div>
                ) : (
                    <>
                        <ProblemCategoryGrid onSelect={handleSelect} />

                        <div className="glass-panel-premium mt-6 rounded-2xl p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                                    <Wrench className="h-5 w-5" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Describe your problem in your own words"
                                    value={freeformInput}
                                    onChange={(event) => setFreeformInput(event.target.value)}
                                    onKeyDown={handleFreeformKeyDown}
                                    className="flex-1 bg-transparent text-sm text-white placeholder-[var(--muted)] focus:outline-none"
                                />
                                <button
                                    onClick={handleFreeformStart}
                                    className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[var(--accent-soft)]"
                                >
                                    Start diagnosis
                                </button>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="mt-8">
                            <h3 className="mb-4 text-sm font-bold text-[var(--muted)] uppercase tracking-wider">Recent Projects</h3>
                            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-[var(--text-dim)]">
                                <p>No recent repairs found.</p>
                            </div>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}
