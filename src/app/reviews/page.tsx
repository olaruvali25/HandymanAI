"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Quote,
  ShieldCheck,
  Star,
  StarHalf,
  Wrench,
} from "lucide-react";

const reviews = [
  {
    name: "James Carter",
    rating: 5,
    category: "Plumbing - Running toilet",
    story:
      "Our toilet kept refilling all night and the water bill was climbing fast. Fixly gave me a clear DIY home repair plan, from flapper check to chain adjustment, and the noise stopped immediately. It felt great fixing it myself without booking an emergency plumber.",
  },
  {
    name: "Aaliyah Brooks",
    rating: 4.5,
    category: "Doors - Hinge drag and squeak",
    story:
      "The bedroom door dragged on the frame and squealed every time it opened. Fixly showed me a simple hinge-tightening sequence plus alignment checks I could do with basic tools. Now it swings smoothly and the whole hallway feels quieter and more finished.",
  },
  {
    name: "Noah Simmons",
    rating: 5,
    category: "Plumbing - Kitchen faucet drip",
    story:
      "That constant faucet drip made the kitchen stressful, especially late at night. Fixly helped me identify the cartridge issue, reseat it correctly, and test pressure before reassembly. The leak is gone and we finally have a quiet sink again.",
  },
  {
    name: "Grace Nguyen",
    rating: 4.5,
    category: "Appliance - Dishwasher pooling",
    story:
      "I opened the dishwasher and found standing water after every cycle. Fixly walked me through a safe drain-path check and filter cleanup in plain language. One full test cycle later, it drained perfectly and I avoided a service appointment.",
  },
  {
    name: "Leo Hernandez",
    rating: 5,
    category: "Drywall - Hall wall crack",
    story:
      "A long crack in our hallway wall made the house look neglected even though everything else was clean. Fixly broke the repair into easy steps: prep, patch, sand, and blend. The finish came out smooth and the space looks new again.",
  },
  {
    name: "Priya Shah",
    rating: 4.5,
    category: "Plumbing - Under-sink drip",
    story:
      "We kept finding moisture under the kitchen sink and were worried about hidden mold. Fixly helped me isolate the loose fitting, tighten it correctly, and run overnight checks. By morning everything was dry and we felt relieved.",
  },
  {
    name: "Maya Thompson",
    rating: 5,
    category: "Plumbing - Leaking shower",
    story:
      "I was panicking about water damage behind the tile. Fixly walked me through isolating the valve, replacing a worn gasket, and pressure-checking the line. The leak stopped that same night and I finally slept without worrying about the ceiling below.",
  },
  {
    name: "Daniel Kim",
    rating: 4.5,
    category: "Electrical - Tripping breaker",
    story:
      "My kitchen breaker kept tripping whenever we cooked dinner. Fixly helped me identify an overloaded circuit, rebalance appliances safely, and verify what needed a licensed follow-up. We got power stable again and stopped resetting the panel every evening.",
  },
  {
    name: "Olivia Martinez",
    rating: 5,
    category: "HVAC - AC not cooling",
    story:
      "During a heat wave, our AC was running but the house stayed hot. Fixly guided me through filter checks, thermostat calibration, and vent testing in plain language. Airflow improved immediately and the home felt comfortable again before bedtime.",
  },
  {
    name: "Marcus Reed",
    rating: 4.5,
    category: "Appliance - Dishwasher not draining",
    story:
      "I thought we needed a new dishwasher. Fixly showed me how to clear the drain path, clean the filter, and test a full cycle step by step. We saved the appliance, avoided a costly replacement, and got the kitchen back in service fast.",
  },
  {
    name: "Sophia Patel",
    rating: 5,
    category: "Drywall - Water stain repair",
    story:
      "That brown ceiling spot kept growing and stressed me out every time I looked up. Fixly helped me trace the source first, dry the area properly, then patch and blend the finish so it actually matched. The room finally looks clean and cared for again.",
  },
  {
    name: "Ethan Walker",
    rating: 5,
    category: "Doors - Front door misalignment",
    story:
      "Our front door started sticking and wouldn't lock smoothly, which felt unsafe at night. Fixly provided a clear hinge and strike-plate alignment sequence that I could follow without guesswork. Now it closes quietly, seals tight, and locks on the first turn.",
  },
] as const;

const siteRating = 4.5;

const siteStats = [
  {
    value: "4.5/5",
    label: "Average user rating",
    detail: "Consistent quality across everyday home repairs",
    icon: ShieldCheck,
  },
  {
    value: "All the guidance necessary",
    label: "On-demand guidance",
    detail: "Step-by-step repair help whenever problems show up",
    icon: Clock3,
  },
  {
    value: "We got you covered",
    label: "Home categories",
    detail: "Plumbing, electrical, drywall, appliances, DIY projects and more",
    icon: Wrench,
  },
] as const;

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, index) => (
        <Star
          key={`full-${index}`}
          className="h-3.5 w-3.5 fill-amber-300 text-amber-300"
        />
      ))}
      {hasHalfStar ? (
        <StarHalf className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
      ) : null}
      {Array.from({ length: emptyStars }).map((_, index) => (
        <Star key={`empty-${index}`} className="h-3.5 w-3.5 text-white/25" />
      ))}
    </div>
  );
}

function getInitials(name: string) {
  const parts = name.trim().split(" ");
  if (parts.length <= 1) {
    return parts[0]?.slice(0, 2).toUpperCase() ?? "FX";
  }
  return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
}

export default function ReviewsPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[var(--bg)]">
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="section-sheen absolute inset-0 opacity-60" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:px-6 md:py-14">
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr] lg:items-end">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
                Proof of work
              </p>
              <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
                Real repair reviews from real homeowners
                <span className="text-gradient-accent mt-2 block">
                  who needed answers fast.
                </span>
              </h1>
              <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
                Homeowners care about trust, clarity, and outcomes. These
                stories show how Fixly helps people diagnose issues faster,
                finish repairs with confidence, and avoid unnecessary callouts.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-[var(--border-light)] bg-[var(--surface)]/65 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[var(--text-dim)] uppercase">
                  Verified Homeowner Stories
                </span>
                <span className="rounded-full border border-[var(--border-light)] bg-[var(--surface)]/65 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[var(--text-dim)] uppercase">
                  Real Repair Outcomes
                </span>
              </div>
            </div>

            <div className="glass-panel-premium relative overflow-hidden rounded-2xl border border-[var(--border)] p-4">
              <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(255,122,26,0.16),transparent_55%)]" />
              <div className="relative flex items-center gap-4">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,rgba(255,122,26,0.88)_0_90%,rgba(255,255,255,0.12)_90%_100%)] p-[6px]">
                  <div className="grid h-full w-full place-items-center rounded-full bg-[var(--bg)] text-2xl font-semibold text-white">
                    {siteRating.toFixed(1)}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
                    Overall Fixly Rating
                  </p>
                  <RatingStars rating={siteRating} />
                  <p className="text-xs text-[var(--text-dim)]">
                    Trusted by homeowners for guided DIY repair decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:gap-4">
            {siteStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/35 px-4 py-3"
              >
                <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(255,122,26,0.12),transparent_56%)]" />
                <div className="relative space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="rounded-md border border-[var(--border-light)] bg-black/25 p-1.5">
                      <stat.icon className="h-3.5 w-3.5 text-[var(--accent)]" />
                    </div>
                    <p className="text-lg font-semibold text-white">
                      {stat.value}
                    </p>
                  </div>
                  <p className="text-xs font-semibold tracking-[0.1em] text-white/90 uppercase">
                    {stat.label}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[var(--text-dim)]">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 md:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`glass-panel-premium group relative overflow-hidden rounded-2xl border border-[var(--border)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 ${
                index % 3 === 1 ? "lg:translate-y-3" : ""
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(255,122,26,0.22),transparent_54%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_36%)]" />
              <div className="absolute inset-y-4 left-0 w-px bg-gradient-to-b from-transparent via-[var(--accent)]/80 to-transparent opacity-70" />
              <div className="relative flex h-full flex-col gap-4 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border-light)] bg-black/25 text-[11px] font-semibold tracking-[0.08em] text-white/90">
                      {getInitials(review.name)}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-white">
                        {review.name}
                      </p>
                      <p className="text-[10px] tracking-[0.16em] text-[var(--text-dim)] uppercase">
                        Verified homeowner
                      </p>
                    </div>
                  </div>
                  <div className="rounded-full border border-white/15 bg-black/25 p-1.5 transition group-hover:border-[var(--accent)]/45">
                    <Quote className="h-3.5 w-3.5 text-[var(--accent)]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="inline-flex rounded-full border border-[var(--border-light)] bg-black/20 px-2.5 py-1 text-[10px] font-semibold tracking-[0.13em] text-[var(--text-dim)] uppercase">
                    {review.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <RatingStars rating={review.rating} />
                    <span className="text-xs font-semibold text-white/85">
                      {review.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-dim)]">
                  {review.story}
                </p>

                <div className="mt-auto border-t border-white/10 pt-3">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-white/70 uppercase">
                    Outcome: Repair completed with Fixly guidance
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-6 text-center text-sm text-[var(--text-dim)]">
          Every card above came from a small repair that usually feels bigger
          than it is before you start. Fixly keeps the process structured so you
          can finish faster with less stress.
        </div>

        <div className="flex justify-center">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black shadow-[var(--shadow-soft)] transition hover:bg-[var(--accent-soft)]"
          >
            Start a repair
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
