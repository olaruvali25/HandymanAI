"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, AlertTriangle, Clock, ChevronLeft, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

// Mock data structure - in a real app this might come from backend or config
const DIAGNOSTIC_STEPS = {
    "plumbing": {
        title: "Plumbing",
        issues: [
            { id: "leak", label: "Active Leak", icon: "💧" },
            { id: "clog", label: "Clogged Drain/Toilet", icon: "🚫" },
            { id: "no-water", label: "No Water", icon: "🚰" },
            { id: "heater", label: "Water Heater", icon: "🔥" },
            { id: "fixture", label: "Fixture Installation", icon: "🔧" },
        ]
    },
    "electrical": {
        title: "Electrical",
        issues: [
            { id: "outage", label: "Power Outage/Breaker", icon: "⚡" },
            { id: "outlet", label: "Outlet/Switch Issue", icon: "🔌" },
            { id: "fixture", label: "Light Fixture", icon: "💡" },
            { id: "wiring", label: "Wiring/Rewiring", icon: "〰️" },
        ]
    },
    "appliance": {
        title: "Appliance",
        issues: [
            { id: "fridge", label: "Refrigerator", icon: "❄️" },
            { id: "washer", label: "Washer/Dryer", icon: "🧺" },
            { id: "oven", label: "Oven/Stove", icon: "🍳" },
            { id: "dishwasher", label: "Dishwasher", icon: "🍽️" },
        ]
    },
    "general": {
        title: "General Repair",
        issues: [
            { id: "drywall", label: "Drywall/Paint", icon: "🎨" },
            { id: "door", label: "Door/Window", icon: "🚪" },
            { id: "furniture", label: "Furniture Assembly", icon: "🪑" },
            { id: "flooring", label: "Flooring/Tile", icon: "👷" },
        ]
    }
};

interface DiagnosticWizardProps {
    category: string;
    onBack: () => void;
}

export function DiagnosticWizard({ category, onBack }: DiagnosticWizardProps) {
    const router = useRouter();
    const [step, setStep] = useState<"issue" | "urgency">("issue");
    const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
    const [urgency, setUrgency] = useState<string | null>(null);

    const categoryData = DIAGNOSTIC_STEPS[category as keyof typeof DIAGNOSTIC_STEPS] || DIAGNOSTIC_STEPS["general"];

    const handleStartChat = () => {
        if (!selectedIssue || !urgency) return;

        const issueLabel = categoryData.issues.find(i => i.id === selectedIssue)?.label;
        router.push(
            `/chat?category=${encodeURIComponent(categoryData.title)}&issue=${encodeURIComponent(
                issueLabel ?? "Not specified",
            )}&urgency=${encodeURIComponent(urgency)}`,
        );
    };

    return (
        <div className="w-full max-w-3xl">
            {/* Header / Nav */}
            <div className="mb-8 flex items-center justify-between">
                <button
                    onClick={step === "issue" ? onBack : () => setStep("issue")}
                    className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--text)]"
                >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                </button>
                <div className="flex items-center gap-2">
                    <div className={`h-2 w-8 rounded-full transition-colors ${step === "issue" ? "bg-[var(--accent)]" : "bg-[var(--accent)]/30"}`} />
                    <div className={`h-2 w-8 rounded-full transition-colors ${step === "urgency" ? "bg-[var(--accent)]" : "bg-[var(--border)]"}`} />
                </div>
            </div>

            <AnimatePresence mode="wait">
                {step === "issue" ? (
                    <motion.div
                        key="issue"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-white">What's the specific issue?</h2>
                            <p className="mt-2 text-[var(--muted)]">Select the option that best describes your problem.</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                            {categoryData.issues.map((issue) => (
                                <button
                                    key={issue.id}
                                    onClick={() => {
                                        setSelectedIssue(issue.id);
                                        setStep("urgency");
                                    }}
                                    className="group relative flex flex-col items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 active:scale-95"
                                >
                                    <span className="text-4xl">{issue.icon}</span>
                                    <span className="font-medium text-[var(--text)]">{issue.label}</span>
                                </button>
                            ))}
                            <button
                                onClick={() => {
                                    setSelectedIssue("other");
                                    setStep("urgency");
                                }}
                                className="group relative flex flex-col items-center gap-4 rounded-xl border border-dashed border-[var(--border)] bg-transparent p-6 transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 active:scale-95"
                            >
                                <span className="text-4xl text-[var(--muted)]">?</span>
                                <span className="font-medium text-[var(--muted)]">Other / Not Sure</span>
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="urgency"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-white">How urgent is this?</h2>
                            <p className="mt-2 text-[var(--muted)]">This helps us prioritize safety instructions.</p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            <button
                                onClick={() => setUrgency("emergency")}
                                className={`group flex flex-col items-center gap-3 rounded-xl border p-6 transition-all ${urgency === "emergency" ? "border-red-500 bg-red-500/10" : "border-[var(--border)] bg-[var(--surface)] hover:border-red-500/50"}`}
                            >
                                <AlertTriangle className={`h-8 w-8 ${urgency === "emergency" ? "text-red-500" : "text-red-500/70"}`} />
                                <div className="text-center">
                                    <div className="font-bold text-red-500">Emergency</div>
                                    <div className="text-xs text-[var(--muted)]">Safety risk, active leak, fire hazard</div>
                                </div>
                            </button>

                            <button
                                onClick={() => setUrgency("need-fix")}
                                className={`group flex flex-col items-center gap-3 rounded-xl border p-6 transition-all ${urgency === "need-fix" ? "border-[var(--accent)] bg-[var(--accent)]/10" : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/50"}`}
                            >
                                <Clock className={`h-8 w-8 ${urgency === "need-fix" ? "text-[var(--accent)]" : "text-[var(--accent)]/70"}`} />
                                <div className="text-center">
                                    <div className="font-bold text-[var(--accent)]">Need Help Soon</div>
                                    <div className="text-xs text-[var(--muted)]">Major inconvenience, functional issue</div>
                                </div>
                            </button>

                            <button
                                onClick={() => setUrgency("planning")}
                                className={`group flex flex-col items-center gap-3 rounded-xl border p-6 transition-all ${urgency === "planning" ? "border-blue-500 bg-blue-500/10" : "border-[var(--border)] bg-[var(--surface)] hover:border-blue-500/50"}`}
                            >
                                <CheckCircle2 className={`h-8 w-8 ${urgency === "planning" ? "text-blue-500" : "text-blue-500/70"}`} />
                                <div className="text-center">
                                    <div className="font-bold text-blue-500">Planning / Low Priority</div>
                                    <div className="text-xs text-[var(--muted)]">Cosmetic, future project, maintenance</div>
                                </div>
                            </button>
                        </div>

                        <div className="flex justify-center pt-8">
                            <button
                                disabled={!urgency}
                                onClick={handleStartChat}
                                className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-4 text-lg font-bold text-white transition-all hover:bg-[var(--accent-soft)] hover:shadow-lg hover:shadow-[var(--accent)]/25 disabled:cursor-not-allowed disabled:opacity-50 active:scale-95"
                            >
                                Start Diagnosis <ArrowRight className="h-5 w-5" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
