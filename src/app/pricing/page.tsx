"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAction } from "convex/react";
import { CheckCircle2, CircleHelp, ShieldCheck, Zap } from "lucide-react";
import { api } from "@convex/_generated/api";
import CreditsStatus from "./CreditsStatus";
import PlanCheckoutButton from "./PlanCheckoutButton";
import TopUpCredits from "./TopUpCredits";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$12",
    period: "/month",
    credits: 500,
    description: "For occasional repair help",
    features: ["Structured diagnosis", "Step plan", "History access"],
    highlight: false,
    cta: "Start Starter",
  },
  {
    id: "plus",
    name: "Plus",
    price: "$24",
    period: "/month",
    credits: 1200,
    description: "For active homeowners",
    features: [
      "Photo diagnostics",
      "Priority responses",
      "Repair workspace tools",
    ],
    highlight: true,
    cta: "Choose Plus",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$40",
    period: "/month",
    credits: 2000,
    description: "For frequent projects",
    features: [
      "Higher monthly credits",
      "Full workspace usage",
      "Priority queue",
    ],
    highlight: false,
    cta: "Go Pro",
  },
] as const;

const FAQ = [
  {
    q: "How do credits work?",
    a: "Credits are used for each repair turn. Photo-based requests use more credits than text-only requests.",
  },
  {
    q: "Can I top up without a plan?",
    a: "Yes. You can buy one-time credits anytime from this page.",
  },
  {
    q: "Can I reopen old repairs?",
    a: "Yes. Re-open any saved repair in My Repairs and continue from the same thread.",
  },
];

export default function PricingPage() {
  const searchParams = useSearchParams();
  const confirmTopupCheckoutSession = useAction(
    api.stripe.confirmTopupCheckoutSession,
  );
  const processedSessionIdRef = useRef<string | null>(null);
  const [topupMessage, setTopupMessage] = useState<string | null>(null);

  useEffect(() => {
    const success = searchParams.get("success");
    const sessionId = searchParams.get("session_id");
    if (success !== "true" || !sessionId) return;
    if (processedSessionIdRef.current === sessionId) return;
    processedSessionIdRef.current = sessionId;

    void (async () => {
      setTopupMessage("Finalizing your credit top-up...");
      try {
        const result = await confirmTopupCheckoutSession({ sessionId });
        if (result.applied) {
          setTopupMessage("Credits added successfully.");
          return;
        }
        if (result.reason === "already_applied") {
          setTopupMessage("Credits were already added.");
          return;
        }
        setTopupMessage("Payment confirmed. Credits will appear shortly.");
      } catch {
        setTopupMessage(
          "Payment succeeded, but credit sync needs retry. Refresh in a few seconds.",
        );
      }
    })();
  }, [confirmTopupCheckoutSession, searchParams]);

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <section className="relative border-b border-[var(--border)] py-10 md:py-14">
        <div className="section-sheen absolute inset-0 opacity-70" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 md:px-6">
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--muted)] uppercase">
            Pricing
          </p>
          <h1 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
            Premium repair guidance with transparent credit usage.
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
            Pick a monthly plan or use top-ups when needed. Keep full control of
            your repair workflow.
          </p>
          <div className="w-fit">
            <CreditsStatus />
          </div>
          {topupMessage ? (
            <div className="inline-flex w-fit rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm text-[var(--text-dim)]">
              {topupMessage}
            </div>
          ) : null}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-6 md:py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-3xl border p-5 shadow-[var(--shadow-soft)] ${
                plan.highlight
                  ? "border-[var(--accent)]/45 bg-[var(--accent)]/10"
                  : "border-[var(--border)] bg-white"
              }`}
            >
              {plan.highlight ? (
                <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#2b190a] uppercase">
                  Most popular
                </span>
              ) : null}
              <h2 className="mt-3 text-xl font-semibold text-[var(--text)]">
                {plan.name}
              </h2>
              <p className="mt-1 text-4xl font-semibold tracking-tight text-[var(--text)]">
                {plan.price}
                <span className="ml-1 text-base font-normal text-[var(--text-dim)]">
                  {plan.period}
                </span>
              </p>
              <p className="mt-2 text-sm text-[var(--text-dim)]">
                {plan.credits} credits monthly. {plan.description}.
              </p>

              <ul className="mt-4 space-y-2">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-[var(--text-dim)]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <PlanCheckoutButton
                  plan={plan.id}
                  label={plan.cta}
                  variant={plan.highlight ? "primary" : "secondary"}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
          <div className="glass-panel rounded-3xl p-5">
            <h3 className="text-lg font-semibold text-[var(--text)]">
              Why teams choose Fixly
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Zap,
                  title: "Fast diagnosis",
                  desc: "Start from a symptom and get a plan quickly.",
                },
                {
                  icon: ShieldCheck,
                  title: "Safety first",
                  desc: "Know when DIY is safe and when to call a pro.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border)] bg-white p-4"
                >
                  <item.icon className="h-5 w-5 text-[var(--accent)]" />
                  <p className="mt-2 text-sm font-semibold text-[var(--text)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-dim)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-[var(--text-dim)]">
              Need proof first?{" "}
              <Link
                href="/reviews"
                className="font-semibold text-[var(--accent)]"
              >
                See reviews
              </Link>
              .
            </p>
          </div>

          <TopUpCredits />
        </div>

        <div className="glass-panel rounded-3xl p-5">
          <h3 className="mb-3 inline-flex items-center gap-2 text-lg font-semibold text-[var(--text)]">
            <CircleHelp className="h-5 w-5 text-[var(--accent)]" />
            FAQ
          </h3>
          <div className="space-y-2">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-[var(--border)] bg-white p-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-[var(--text)]">
                  {item.q}
                </summary>
                <p className="mt-2 text-sm text-[var(--text-dim)]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
