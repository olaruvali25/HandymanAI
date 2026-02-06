"use client";

import { motion } from "framer-motion";
import {
    Droplets,
    Zap,
    Hammer,
    PaintBucket,
    Wrench,
    Home,
    Bot
} from "lucide-react";

export const categories = [
    { id: "plumbing", label: "Plumbing", icon: Droplets, color: "text-blue-400" },
    { id: "electrical", label: "Electrical", icon: Zap, color: "text-yellow-400" },
    { id: "carpentry", label: "Carpentry", icon: Hammer, color: "text-orange-400" },
    { id: "walls", label: "Walls & Paint", icon: PaintBucket, color: "text-red-400" },
    { id: "appliances", label: "Appliances", icon: Wrench, color: "text-purple-400" },
    { id: "general", label: "General", icon: Home, color: "text-green-400" },
];

export function ProblemCategoryGrid({ onSelect }: { onSelect: (id: string) => void }) {
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
            {categories.map((cat, i) => (
                <motion.button
                    key={cat.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => onSelect(cat.id)}
                    className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:bg-[var(--surface-highlight)] hover:border-[var(--accent)]/50 focus:outline-none"
                >
                    <div className={`rounded-xl bg-[var(--bg)] p-3 shadow-inner ${cat.color}`}>
                        <cat.icon className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-medium text-[var(--text)] group-hover:text-white">
                        {cat.label}
                    </span>
                </motion.button>
            ))}
            <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                onClick={() => onSelect('general')}
                className="col-span-2 group relative flex flex-row items-center justify-center gap-3 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 p-6 sm:col-span-3 transition-all hover:bg-[var(--accent)]/10"
            >
                <Bot className="h-5 w-5 text-[var(--accent)]" />
                <span className="font-medium text-[var(--accent)]">
                    Describe a different problem...
                </span>
            </motion.button>
        </div>
    );
}
