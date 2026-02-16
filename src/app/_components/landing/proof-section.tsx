"use client";

import TestimonialSlider from "@/components/reviews/testimonial-slider";

export function ProofSection() {
  return (
    <section id="reviews" className="relative w-full py-14 md:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 md:px-6">
        <TestimonialSlider
          title="Repair stories that feel familiar"
          subtitle="From leaks to switches to wall fixes. Clear steps, safer decisions, and fewer expensive callouts."
        />
      </div>
    </section>
  );
}
