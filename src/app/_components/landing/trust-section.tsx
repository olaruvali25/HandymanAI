"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { PrimaryFlowButton } from "@/components/ui/flow-button";
import PlanCheckoutButton from "@/app/pricing/PlanCheckoutButton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const IMG_PADDING = 12;
const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    monthly: 12,
    annual: 10,
    credits: 500,
    note: "Best for occasional home fixes",
    featured: false,
  },
  {
    id: "plus",
    name: "Plus",
    monthly: 24,
    annual: 20,
    credits: 1200,
    note: "Best for active homeowners and renters",
    featured: true,
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 40,
    annual: 33,
    credits: 2000,
    note: "Best for heavy monthly repair workflows",
    featured: false,
  },
] as const;

type TextParallaxContentProps = {
  imgUrl: string;
  subheading: string;
  heading: string;
  overlayStrength?: "medium" | "strong";
  children: React.ReactNode;
};

function TextParallaxContent({
  imgUrl,
  subheading,
  heading,
  overlayStrength = "medium",
  children,
}: TextParallaxContentProps) {
  return (
    <div
      style={{
        paddingLeft: IMG_PADDING,
        paddingRight: IMG_PADDING,
      }}
    >
      <div className="relative h-[108svh] md:h-[122svh]">
        <StickyImage imgUrl={imgUrl} overlayStrength={overlayStrength} />
        <OverlayCopy heading={heading} subheading={subheading} />
      </div>
      {children}
    </div>
  );
}

function StickyImage({
  imgUrl,
  overlayStrength = "medium",
}: {
  imgUrl: string;
  overlayStrength?: "medium" | "strong";
}) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, overlayStrength === "strong" ? 0.26 : 0.12],
  );

  return (
    <motion.div
      ref={targetRef}
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: `calc(100svh - ${IMG_PADDING * 2}px)`,
        top: IMG_PADDING,
        scale,
      }}
      className="sticky z-0 overflow-hidden rounded-3xl"
    >
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,25,12,0.45),rgba(27,18,11,0.58))]"
        style={{ opacity }}
      />
    </motion.div>
  );
}

function OverlayCopy({
  subheading,
  heading,
}: {
  subheading: string;
  heading: string;
}) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [220, -220]);

  return (
    <motion.div
      ref={targetRef}
      style={{ y, opacity: 1 }}
      className="absolute top-0 left-0 flex h-screen w-full flex-col items-center justify-center px-4 text-white"
    >
      <p className="mb-2 px-4 py-1 text-center text-sm font-extrabold tracking-[0.2em] text-white uppercase [text-shadow:0_2px_10px_rgba(0,0,0,0.95)] md:mb-4 md:text-base">
        {subheading}
      </p>
      <p className="max-w-4xl text-center text-3xl font-extrabold tracking-tight text-white [text-shadow:0_4px_16px_rgba(0,0,0,0.95)] md:text-6xl">
        {heading}
      </p>
    </motion.div>
  );
}

function AboutContent({
  title,
  paragraphOne,
  paragraphTwo,
  cta,
}: {
  title: string;
  paragraphOne: string;
  paragraphTwo: string;
  cta: string;
}) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 pt-1 pb-20 md:grid-cols-12 md:gap-10 md:pt-6">
      <h3 className="font-display col-span-1 text-2xl font-semibold tracking-tight text-[var(--text)] md:col-span-4 md:text-3xl">
        {title}
      </h3>
      <div className="col-span-1 md:col-span-8">
        <p className="mb-4 text-base leading-relaxed text-[var(--text-dim)] md:text-lg">
          {paragraphOne}
        </p>
        <p className="mb-7 text-base leading-relaxed text-[var(--text-dim)] md:text-lg">
          {paragraphTwo}
        </p>
        <PrimaryFlowButton
          asChild
          className="border-[var(--accent)]/35 bg-[var(--accent)]/14 text-[#522f15]"
        >
          <Link href="/chat">
            {cta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </PrimaryFlowButton>
      </div>
    </div>
  );
}

export function TrustSection() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [topUpCredits, setTopUpCredits] = useState("100");
  const topUpCount = Number(topUpCredits) || 100;
  const topUpPrice = (topUpCount / 100) * 4;

  return (
    <section id="about" className="relative w-full py-14 md:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 md:px-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase"></p>
        <h2 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl"></h2>
      </div>

      <div className="mt-6 bg-white">
        <TextParallaxContent
          imgUrl="https://images.pexels.com/photos/7641425/pexels-photo-7641425.jpeg?auto=compress&cs=tinysrgb&w=2000"
          subheading="Why Fixly"
          heading="Fix the problem without the panic"
        >
          <AboutContent
            title="Get clear when the situation feels messy"
            paragraphOne="When something breaks at home, most people do not need a huge manual. They need one calm, practical next step. Fixly gives exactly that. You describe the issue, and it turns the noise into a plan you can actually follow."
            paragraphTwo="You stop guessing. You stop jumping between random videos. You get a steady path forward with clearer decisions and less stress."
            cta="Start your repair"
          />
        </TextParallaxContent>

        <TextParallaxContent
          imgUrl="https://images.pexels.com/photos/5691613/pexels-photo-5691613.jpeg?auto=compress&cs=tinysrgb&w=2000"
          subheading="Who It Is For"
          heading="Built for homeowners and renters"
        >
          <AboutContent
            title="Anyone who wants control before calling someone"
            paragraphOne="Fixly is for people who want to handle small and medium repairs on their own first. It helps you decide what is safe to do now and what should be escalated to a licensed pro."
            paragraphTwo="That balance matters. You save money where it makes sense, and you avoid risky shortcuts where it does not."
            cta="Open Fixly chat"
          />
        </TextParallaxContent>

        <TextParallaxContent
          imgUrl="https://images.pexels.com/photos/5853930/pexels-photo-5853930.jpeg?auto=compress&cs=tinysrgb&w=2000"
          subheading="BECOME CONFIDENT"
          heading="Save time, money, and second-guessing"
        >
          <AboutContent
            title="Repair with more confidence, one step at a time"
            paragraphOne="Every completed fix builds trust in your own ability. Instead of waiting days for a simple visit, you can often resolve the issue the same day with a clear checklist."
            paragraphTwo="That emotional shift is the real value. You feel capable in your own home, and you keep a repair history that makes future problems easier."
            cta="See your repair flow"
          />
        </TextParallaxContent>
      </div>

      <div
        id="pricing-preview"
        className="mx-auto mt-12 w-full max-w-7xl px-4 md:px-6"
      >
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_18px_42px_-30px_rgba(31,41,55,0.35)] sm:p-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
              Pricing
            </p>
            <h3 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              Pick your Fixly plan
            </h3>
          </div>

          <div className="mt-6 flex justify-center">
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)]/45 p-1">
              <button
                type="button"
                onClick={() => setIsAnnual(false)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  !isAnnual
                    ? "bg-[var(--text)] text-white"
                    : "text-[var(--text-dim)]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsAnnual(true)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  isAnnual
                    ? "bg-[var(--accent)] text-[#2b190a]"
                    : "text-[var(--text-dim)]"
                }`}
              >
                Annual
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-2xl border p-6 ${
                  plan.featured
                    ? "border-[var(--accent)] bg-[var(--accent)]/8"
                    : "border-[var(--border)] bg-white"
                }`}
              >
                <p className="text-base font-semibold text-[var(--text)]">
                  {plan.name}
                </p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-5xl font-semibold tracking-tight text-[var(--text)]">
                    ${isAnnual ? plan.annual : plan.monthly}
                  </span>
                  <span className="pb-1 text-sm text-[var(--muted)]">
                    /month
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-[var(--text-dim)]">
                  {plan.credits} credits/mo
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">{plan.note}</p>
                <div className="mt-5">
                  <PlanCheckoutButton
                    plan={plan.id}
                    label={`Choose ${plan.name}`}
                    variant={plan.featured ? "primary" : "secondary"}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/30 p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-base font-semibold text-[var(--text)]">
                  Top-up credits
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  One-time purchase
                </p>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-semibold text-[var(--text)]">
                    ${topUpPrice}
                  </span>
                  <span className="pb-1 text-sm text-[var(--muted)]">
                    for {topUpCount} credits
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-dim)]">
                  $4 per 100 credits
                </p>
              </div>

              <div className="w-full max-w-[240px]">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                  Choose amount
                </p>
                <Select value={topUpCredits} onValueChange={setTopUpCredits}>
                  <SelectTrigger className="h-10 border-[var(--border)] bg-white text-[var(--text)]">
                    <SelectValue placeholder="Select credits" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="100">100 credits</SelectItem>
                    <SelectItem value="200">200 credits</SelectItem>
                    <SelectItem value="300">300 credits</SelectItem>
                    <SelectItem value="400">400 credits</SelectItem>
                    <SelectItem value="500">500 credits</SelectItem>
                  </SelectContent>
                </Select>
                <PrimaryFlowButton
                  asChild
                  className="mt-3 h-10 w-full justify-center border-[var(--accent)]/35 bg-[var(--accent)]/14 text-[#522f15]"
                >
                  <Link href="/pricing">Top up credits</Link>
                </PrimaryFlowButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
