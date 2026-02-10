"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAction } from "convex/react";
import { Check, Shield, Zap, DollarSign } from "lucide-react";
import { api } from "@convex/_generated/api";
import CreditsStatus from "./CreditsStatus";
import TopUpCredits from "@/app/pricing/TopUpCredits";
import PlanCheckoutButton from "@/app/pricing/PlanCheckoutButton";

const PLANS = [
  {
    id: "starter",
    name: "Essential",
    price: "$12",
    period: "/month",
    credits: 300,
    description: "Best for occasional home fixes",
    features: [
      "Structured diagnostics",
      "Text guidance",
      "Standard response time",
    ],
    highlight: false,
    cta: "Start Essential",
  },
  {
    id: "plus",
    name: "Pro Owner",
    price: "$24",
    period: "/month",
    credits: 800,
    description: "Best for active homeowners and renters",
    features: [
      "Visual diagnostics (photos)",
      "Priority analysis",
      "Repair history",
      "Cost & parts guidance",
    ],
    highlight: true,
    cta: "Choose Pro",
  },
  {
    id: "pro",
    name: "Master",
    price: "$40",
    period: "/month",
    credits: 1600,
    description: "Best for heavy monthly repair workflows",
    features: [
      "Unlimited visual analysis",
      "Instant priority",
      "Dedicated support",
      "Project exports",
    ],
    highlight: false,
    cta: "Go Master",
  },
];

const VALUE_POINTS = [
  {
    icon: DollarSign,
    title: "Avoid service calls",
    desc: "One plumber visit often costs more than a full month of Fixly.",
  },
  {
    icon: Zap,
    title: "Instant answers",
    desc: "Get a diagnosis in minutes, not days.",
  },
  {
    icon: Shield,
    title: "Prevent future damage",
    desc: "Catch issues early with clear safety checks.",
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
    <div className="flex flex-1 flex-col overflow-y-auto bg-[var(--bg)]">
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="section-sheen absolute inset-0 opacity-70" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
            Pricing
          </p>
          <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
            Premium repair guidance, priced like a tool.
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
            Fixly replaces the uncertainty and cost of service calls with a
            clear, structured repair workflow.
          </p>
          <div className="w-fit">
            <CreditsStatus />
          </div>
          {topupMessage ? (
            <div className="glass-panel inline-flex w-fit rounded-xl px-4 py-2 text-sm text-[var(--text)]">
              {topupMessage}
            </div>
          ) : null}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-3xl p-6 ring-1 transition-all ${
                plan.highlight
                  ? "bg-[var(--accent)]/10 shadow-[var(--shadow-glow)] ring-[var(--accent)]"
                  : "bg-[var(--surface)] ring-[var(--border)]"
              }`}
            >
              {plan.highlight && (
                <span className="absolute top-5 right-5 rounded-full bg-[var(--accent)] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-black uppercase">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-2 text-4xl font-semibold text-white">
                {plan.price}
                <span className="text-sm font-normal text-[var(--muted)]">
                  {plan.period}
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--text-dim)]">
                {plan.credits} credits/mo • {plan.description}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[var(--text)]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check
                      className={`h-5 w-5 ${
                        plan.highlight ? "text-[var(--accent)]" : "text-white"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <PlanCheckoutButton
                  plan={plan.id as "starter" | "plus" | "pro"}
                  label={plan.cta}
                  variant={plan.highlight ? "primary" : "secondary"}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {VALUE_POINTS.map((point) => (
            <div key={point.title} className="glass-panel rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)]">
                <point.icon className="h-5 w-5" />
              </div>
              <h4 className="mt-4 text-base font-semibold text-white">
                {point.title}
              </h4>
              <p className="mt-2 text-sm text-[var(--text-dim)]">
                {point.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="glass-panel-premium mx-auto w-full max-w-4xl rounded-3xl p-6">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Need a one-time boost?
              </h3>
              <p className="text-sm text-[var(--text-dim)]">
                Top up credits for a single repair session.
              </p>
            </div>
            <div className="w-full max-w-[340px] justify-self-center lg:justify-self-end">
              <TopUpCredits />
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 text-sm text-[var(--text-dim)]">
          Not sure which plan fits?{" "}
          <Link href="/reviews" className="text-[var(--accent)]">
            See real fixes
          </Link>{" "}
          or start with a single repair to experience the workflow.
        </div>
      </section>
    </div>
  );
}
