"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import TestimonialSlider from "@/components/reviews/testimonial-slider";

const beforeAfter = [
  {
    title: "Door hinge alignment",
    before: "/problem-cards/door-squeaks.jpg",
    after: "/problem-cards/door-squeaks.jpg",
  },
  {
    title: "Wall crack patch",
    before: "/problem-cards/wall-cracks.jpg",
    after: "/problem-cards/wall-cracks.jpg",
  },
  {
    title: "Kitchen faucet leak",
    before: "/problem-cards/leaky-faucet.jpg",
    after: "/problem-cards/leaky-faucet.jpg",
  },
];

export default function ReviewsPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <section className="relative border-b border-[var(--border)] py-10 md:py-14">
        <div className="section-sheen absolute inset-0 opacity-70" />
        <div className="relative mx-auto w-full max-w-7xl px-4 md:px-6">
          <TestimonialSlider
            title="What people fixed with Fixly"
            subtitle="Specific problems, practical steps, and outcomes you can feel the same day."
          />
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-6">
        <div className="glass-panel rounded-3xl p-5">
          <h2 className="font-display text-2xl font-semibold text-[var(--text)]">
            Before and after snapshots
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {beforeAfter.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white"
              >
                <div className="grid grid-cols-2">
                  <div className="relative h-28">
                    <Image
                      src={item.before}
                      alt={`${item.title} before`}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-white uppercase">
                      Before
                    </span>
                  </div>
                  <div className="relative h-28">
                    <Image
                      src={item.after}
                      alt={`${item.title} after`}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[#2b190a] uppercase">
                      After
                    </span>
                  </div>
                </div>
                <p className="p-3 text-sm font-medium text-[var(--text)]">
                  {item.title}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="/chat"
            className="inline-flex h-11 items-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[#2b190a] transition hover:bg-[var(--accent-soft)]"
          >
            Start your repair
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
