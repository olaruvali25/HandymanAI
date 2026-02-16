"use client";

import { motion } from "framer-motion";
import { Droplets, Zap, Hammer, PaintBucket, Wrench, Home } from "lucide-react";

export const categories = [
  {
    id: "plumbing",
    label: "Plumbing",
    icon: Droplets,
    color: "text-sky-600",
  },
  {
    id: "electrical",
    label: "Electrical",
    icon: Zap,
    color: "text-amber-600",
  },
  {
    id: "carpentry",
    label: "Carpentry",
    icon: Hammer,
    color: "text-orange-600",
  },
  {
    id: "walls",
    label: "Walls & Paint",
    icon: PaintBucket,
    color: "text-rose-600",
  },
  {
    id: "appliances",
    label: "Appliances",
    icon: Wrench,
    color: "text-violet-600",
  },
  { id: "general", label: "General", icon: Home, color: "text-emerald-600" },
];

export function ProblemCategoryGrid({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
      {categories.map((cat, i) => (
        <motion.button
          key={cat.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect(cat.id)}
          className="group relative flex min-h-[132px] flex-col items-center justify-center gap-3 rounded-3xl border border-[var(--border)] bg-white p-5 text-center shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/45 focus:outline-none active:scale-[0.99]"
        >
          <div className={`rounded-xl bg-[var(--surface)] p-3 ${cat.color}`}>
            <cat.icon className="h-6 w-6" />
          </div>
          <span className="text-sm font-semibold text-[var(--text)]">
            {cat.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
