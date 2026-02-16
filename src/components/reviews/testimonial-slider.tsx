"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Our kitchen sink kept backing up every weekend. Fixly helped me clear the trap, check the slope, and stop the smell in one evening.",
    name: "Maya R.",
    role: "Condo owner",
  },
  {
    id: 2,
    quote:
      "I thought the light switch issue was dangerous. Fixly walked me through safe checks first, then told me exactly where to stop and call a pro.",
    name: "Daniel K.",
    role: "Apartment renter",
  },
  {
    id: 3,
    quote:
      "Reopened an old repair from My Repairs and finished it in ten minutes. The history and notes made it easy to continue where I left off.",
    name: "Ariana T.",
    role: "Townhouse resident",
  },
  {
    id: 4,
    quote:
      "My dishwasher would not drain after every cycle. The checklist caught a blocked filter and kinked hose. No service call needed.",
    name: "Chris L.",
    role: "First-time homeowner",
  },
  {
    id: 5,
    quote:
      "The step order was the difference. I fixed a running toilet in one session and stopped wasting water the same night.",
    name: "Elena S.",
    role: "Family home owner",
  },
  {
    id: 6,
    quote:
      "The photo guidance is genuinely useful. I uploaded one image of a wall crack and got clear, practical next steps instead of generic advice.",
    name: "Noah P.",
    role: "DIY beginner",
  },
];

const getVisibleCount = (width: number): number => {
  if (width >= 1280) return 3;
  if (width >= 768) return 2;
  return 1;
};

interface TestimonialSliderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function TestimonialSlider({
  title = "Real repairs, finished with confidence",
  subtitle = "Short stories from people who fixed specific issues without the usual guesswork.",
  className = "",
}: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(1024);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const visibleCount = useMemo(
    () => getVisibleCount(windowWidth),
    [windowWidth],
  );
  const maxIndex = Math.max(0, testimonials.length - visibleCount);
  const safeCurrentIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setWindowWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || maxIndex <= 0) return;
    const intervalId = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(intervalId);
  }, [isAutoPlaying, maxIndex]);

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 7000);
  };

  const canGoPrev = safeCurrentIndex > 0;
  const canGoNext = safeCurrentIndex < maxIndex;

  const goPrev = () => {
    if (!canGoPrev) return;
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    pauseAutoPlay();
  };

  const goNext = () => {
    if (!canGoNext) return;
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    pauseAutoPlay();
  };

  const onDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number } },
  ) => {
    if (info.offset.x < -36 && canGoNext) {
      goNext();
      return;
    }
    if (info.offset.x > 36 && canGoPrev) {
      goPrev();
    }
  };

  return (
    <section className={`w-full ${className}`}>
      <div className="mb-6 flex flex-col gap-2 sm:mb-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
          Reviews
        </p>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-2xl text-sm text-[var(--text-dim)] sm:text-base">
          {subtitle}
        </p>
      </div>

      <div className="relative">
        <div className="mb-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous reviews"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next reviews"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-hidden">
          <motion.div
            className="flex"
            style={{ width: `${(testimonials.length * 100) / visibleCount}%` }}
            animate={{
              x: `-${(safeCurrentIndex * 100) / testimonials.length}%`,
            }}
            transition={{ type: "spring", stiffness: 110, damping: 22 }}
          >
            {testimonials.map((item) => (
              <motion.article
                key={item.id}
                style={{ width: `${100 / testimonials.length}%` }}
                className="p-2"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={onDragEnd}
              >
                <div className="glass-panel-premium relative h-full rounded-3xl p-5 sm:p-6">
                  <p className="text-sm leading-relaxed text-[var(--text)] sm:text-base">
                    {item.quote}
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-light)] pt-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-dim)] text-xs font-semibold text-[var(--accent)]">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text)]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--text-dim)]">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {maxIndex > 0 && (
          <div className="mt-5 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setCurrentIndex(index);
                  pauseAutoPlay();
                }}
                aria-label={`Go to review slide ${index + 1}`}
                className={`h-2.5 rounded-full transition ${
                  index === safeCurrentIndex
                    ? "w-6 bg-[var(--accent)]"
                    : "w-2.5 bg-[var(--border)] hover:bg-[var(--accent)]/45"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
