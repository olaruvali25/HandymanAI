"use client";

import { Heart } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const problems = [
  {
    id: "faucet",
    title: "Leaky faucet",
    desc: "Drips, low pressure, cartridge wear.",
    time: "10-20 min",
    difficulty: "Easy",
    image: "/problem-cards/leaky-faucet.jpg",
  },
  {
    id: "door",
    title: "Door squeaks",
    desc: "Hinge noise and alignment checks.",
    time: "5-15 min",
    difficulty: "Easy",
    image: "/problem-cards/door-squeaks.jpg",
  },
  {
    id: "wall",
    title: "Wall cracks",
    desc: "Patch, sand, and smooth finish.",
    time: "30-45 min",
    difficulty: "Medium",
    image: "/problem-cards/wall-cracks.jpg",
  },
  {
    id: "toilet",
    title: "Toilet running",
    desc: "Flapper, chain, fill valve review.",
    time: "15-25 min",
    difficulty: "Easy",
    image: "/problem-cards/toilet-running.jpg",
  },
  {
    id: "dishwasher",
    title: "Dishwasher won't drain",
    desc: "Filter path and hose diagnosis.",
    time: "20-35 min",
    difficulty: "Medium",
    image: "/problem-cards/dishwasher-wont-drain.jpg",
  },
  {
    id: "outlet",
    title: "Power outlet issue",
    desc: "Safe checks before any repair work.",
    time: "10-20 min",
    difficulty: "Medium",
    image: "/problem-cards/power-outlet-issue.jpg",
  },
] as const;

export function FeaturesSection() {
  const router = useRouter();
  const [likedById, setLikedById] = useState<Record<string, boolean>>({});
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchCurrentXRef = useRef<number | null>(null);

  const openGuidedFlow = (problemTitle: string) => {
    router.push(`/discover?q=${encodeURIComponent(problemTitle)}`);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % problems.length);
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, []);

  const toggleLike = (id: string) => {
    setLikedById((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const mobileTransform = useMemo(
    () => `translateX(-${mobileIndex * 100}%)`,
    [mobileIndex],
  );

  const showNextMobileCard = () => {
    setMobileIndex((prev) => (prev + 1) % problems.length);
  };

  const showPrevMobileCard = () => {
    setMobileIndex((prev) => (prev - 1 + problems.length) % problems.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
    touchCurrentXRef.current = touchStartXRef.current;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    touchCurrentXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    const startX = touchStartXRef.current;
    const endX = touchCurrentXRef.current;
    touchStartXRef.current = null;
    touchCurrentXRef.current = null;
    if (startX === null || endX === null) return;

    const deltaX = endX - startX;
    const swipeThreshold = 45;
    if (Math.abs(deltaX) < swipeThreshold) return;

    if (deltaX < 0) {
      showNextMobileCard();
      return;
    }
    showPrevMobileCard();
  };

  const ProblemCard = ({
    problem,
    compact = false,
  }: {
    problem: (typeof problems)[number];
    compact?: boolean;
  }) => {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white pt-0 shadow-[0_16px_34px_-24px_rgba(31,41,55,0.4)]",
        )}
        role="button"
        tabIndex={0}
        onClick={() => openGuidedFlow(problem.title)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openGuidedFlow(problem.title);
          }
        }}
      >
        <div className={cn("relative w-full", compact ? "h-44" : "h-60")}>
          <img
            src={problem.image}
            alt={problem.title}
            className={cn("h-full w-full object-cover")}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/26 via-black/8 to-transparent" />
        </div>

        <Button
          size="icon"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleLike(problem.id);
          }}
          className="absolute top-3 right-3 h-8 w-8 rounded-full border border-white/35 bg-white/40 text-[#3a2a1a] hover:bg-white/60"
        >
          <Heart
            className={cn(
              "h-4 w-4",
              likedById[problem.id]
                ? "fill-red-500 text-red-500"
                : "text-white",
            )}
          />
          <span className="sr-only">Like</span>
        </Button>

        <Card className="rounded-none border-none bg-white">
          <CardHeader className={cn(compact ? "px-3.5 pb-2" : "px-4 pb-2.5")}>
            <CardTitle className={cn(compact ? "text-[17px]" : "text-xl")}>
              {problem.title}
            </CardTitle>
            <CardDescription className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-sm">
                {problem.time}
              </Badge>
              <Badge variant="outline" className="rounded-sm">
                {problem.difficulty}
              </Badge>
            </CardDescription>
          </CardHeader>
          <CardContent className={cn(compact ? "px-3.5 py-0" : "px-4 py-0")}>
            <p
              className={cn(
                "text-[var(--text-dim)]",
                compact ? "text-[13px]" : "text-sm",
              )}
            >
              {problem.desc}
            </p>
          </CardContent>
          <CardFooter
            className={cn(
              "items-center justify-end gap-3",
              compact ? "px-3.5 pt-3.5 pb-3.5" : "px-4 pt-4 pb-4",
            )}
          >
            <Button
              size={compact ? "sm" : "default"}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                openGuidedFlow(problem.title);
              }}
              className="bg-[var(--text)] text-white hover:bg-[#111a23]"
            >
              Repair
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  };

  return (
    <section className="relative z-20 -mt-11 w-full pb-14 sm:-mt-13 md:-mt-15 md:pb-18">
      <div className="mx-auto flex w-full max-w-[1580px] flex-col gap-5 px-4 md:px-6">
        <div className="max-w-2xl px-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
            Start from a known problem
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            Choose your problem
          </h2>
          <p className="mt-2 text-sm text-[var(--text-dim)]">
            Tap any card to open a guided diagnosis flow in seconds.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hidden grid-cols-6 gap-4 md:grid"
        >
          {problems.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} compact />
          ))}
        </motion.div>

        <div className="md:hidden">
          <div
            className="overflow-hidden rounded-2xl"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: mobileTransform }}
            >
              {problems.map((problem) => (
                <div key={problem.id} className="w-full shrink-0 px-0.5">
                  <ProblemCard problem={problem} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {problems.map((problem, index) => (
              <button
                key={problem.id}
                type="button"
                onClick={() => setMobileIndex(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  mobileIndex === index
                    ? "w-5 bg-[var(--accent)]"
                    : "w-2.5 bg-[var(--border)]",
                )}
                aria-label={`Go to ${problem.title}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
