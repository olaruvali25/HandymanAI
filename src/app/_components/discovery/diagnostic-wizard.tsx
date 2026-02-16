"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  CircleGauge,
  Droplets,
  Home,
  PaintBucket,
  PlugZap,
  Settings,
  Wrench,
} from "lucide-react";
import { useRouter } from "next/navigation";

const DIAGNOSTIC_STEPS = {
  plumbing: {
    title: "Plumbing",
    issues: [
      { id: "leak", label: "Active leak", icon: Droplets },
      { id: "clog", label: "Clogged drain or toilet", icon: CircleGauge },
      { id: "pressure", label: "Low pressure", icon: Settings },
      { id: "heater", label: "Water heater issue", icon: Wrench },
    ],
  },
  electrical: {
    title: "Electrical",
    issues: [
      { id: "outage", label: "Power outage or breaker", icon: PlugZap },
      { id: "outlet", label: "Outlet or switch issue", icon: Settings },
      { id: "fixture", label: "Light fixture issue", icon: Wrench },
      { id: "other", label: "Other electrical concern", icon: AlertTriangle },
    ],
  },
  carpentry: {
    title: "Carpentry",
    issues: [
      { id: "door", label: "Door alignment", icon: Wrench },
      { id: "hinge", label: "Loose hinge", icon: Settings },
      { id: "frame", label: "Frame repair", icon: Home },
      { id: "other", label: "Other carpentry issue", icon: AlertTriangle },
    ],
  },
  walls: {
    title: "Walls & Paint",
    issues: [
      { id: "crack", label: "Wall crack", icon: PaintBucket },
      { id: "patch", label: "Hole patch", icon: Wrench },
      { id: "paint", label: "Paint touch-up", icon: PaintBucket },
      { id: "other", label: "Other wall issue", icon: AlertTriangle },
    ],
  },
  appliances: {
    title: "Appliances",
    issues: [
      { id: "dishwasher", label: "Dishwasher issue", icon: Wrench },
      { id: "fridge", label: "Refrigerator issue", icon: CircleGauge },
      { id: "washer", label: "Washer or dryer issue", icon: Settings },
      { id: "other", label: "Other appliance issue", icon: AlertTriangle },
    ],
  },
  general: {
    title: "General Repair",
    issues: [
      { id: "mounting", label: "Mounting or install", icon: Home },
      { id: "fixture", label: "Fixture adjustment", icon: Wrench },
      { id: "maintenance", label: "Maintenance check", icon: Settings },
      { id: "other", label: "Other general issue", icon: AlertTriangle },
    ],
  },
};

interface DiagnosticWizardProps {
  category: string;
  onBack: () => void;
}

export function DiagnosticWizard({ category, onBack }: DiagnosticWizardProps) {
  const router = useRouter();
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  const categoryData = useMemo(() => {
    return (
      DIAGNOSTIC_STEPS[category as keyof typeof DIAGNOSTIC_STEPS] ??
      DIAGNOSTIC_STEPS.general
    );
  }, [category]);

  const handleStartChat = () => {
    if (!selectedIssue) return;
    const issueLabel = categoryData.issues.find(
      (item) => item.id === selectedIssue,
    )?.label;
    const nonce = Date.now().toString(36);
    router.push(
      `/chat?category=${encodeURIComponent(categoryData.title)}&issue=${encodeURIComponent(issueLabel ?? "Not specified")}&nonce=${nonce}`,
    );
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-3 py-2 text-sm font-medium text-[var(--text-dim)] transition hover:bg-[var(--surface)]"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        <div className="inline-flex items-center gap-2">
          <span className="h-2 w-10 rounded-full bg-[var(--accent)]" />
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-5"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
            Step 1 of 1
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[var(--text)]">
            Choose a specific issue
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categoryData.issues.map((issue) => (
            <button
              key={issue.id}
              type="button"
              onClick={() => setSelectedIssue(issue.id)}
              className={`group flex min-h-[110px] flex-col items-center justify-center gap-3 rounded-3xl border bg-white px-3 text-center shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 active:scale-[0.99] ${
                selectedIssue === issue.id
                  ? "border-[var(--accent)]/55"
                  : "border-[var(--border)] hover:border-[var(--accent)]/45"
              }`}
            >
              <issue.icon className="h-6 w-6 text-[var(--accent)]" />
              <span className="text-sm font-medium text-[var(--text)]">
                {issue.label}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={!selectedIssue}
          onClick={handleStartChat}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[#2b190a] transition hover:bg-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-45"
        >
          Start diagnosis
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </motion.section>
    </div>
  );
}
