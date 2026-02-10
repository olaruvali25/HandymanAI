"use client";

import { motion } from "framer-motion";

const stories = [
  {
    title: "Loose hinge fixed in 10 minutes",
    beforeImage: "https://images.unsplash.com/featured/?door-hinge",
    afterImage: "https://images.unsplash.com/featured/?door,hardware",
    note: "Aligned the hinges and tightened the frame.",
    story: "The door closed quietly again.",
    badge: "Avoided a $160 service call",
  },
  {
    title: "Running toilet stopped the same day",
    beforeImage: "https://images.unsplash.com/featured/?toilet,tank",
    afterImage: "https://images.unsplash.com/featured/?toilet,bathroom",
    note: "Replaced the flapper and chain.",
    story: "Water waste stopped immediately.",
    badge: "Saved $180 in labor",
  },
  {
    title: "Wall crack repaired with a clean finish",
    beforeImage: "https://images.unsplash.com/featured/?cracked-wall",
    afterImage: "https://images.unsplash.com/featured/?drywall,repair",
    note: "Patch, sand, and blend paint.",
    story: "The wall looked new again.",
    badge: "Avoided a $140 repair",
  },
];

export function ProofSection() {
  return (
    <section className="relative w-full py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Before / After proof
          </h2>
          <p className="mt-3 text-sm text-[var(--text-dim)] sm:text-base">
            Calm, realistic fixes that feel achievable. No hype. Just real
            outcomes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {stories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-panel-premium overflow-hidden rounded-3xl"
            >
              <div className="relative">
                <div className="grid grid-cols-2">
                  <div className="relative h-40">
                    <img
                      src={story.beforeImage}
                      alt={`${story.title} before`}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
                      Before
                    </span>
                  </div>
                  <div className="relative h-40">
                    <img
                      src={story.afterImage}
                      alt={`${story.title} after`}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-black uppercase">
                      After
                    </span>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(12,16,20,0.9)] via-[rgba(12,16,20,0.7)] to-transparent px-4 pt-8 pb-3">
                  <p className="text-xs font-semibold text-white">
                    {story.note}
                  </p>
                  <p className="text-xs text-[var(--text-dim)]">
                    {story.story}
                  </p>
                </div>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="text-lg font-semibold text-white">
                  {story.title}
                </h3>
                <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1 text-xs text-[var(--muted)]">
                  {story.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
