"use client";

import Link from "next/link";
import { useState } from "react";
import { createPortal } from "react-dom";
import { useAction, useConvexAuth } from "convex/react";
import { LoadingOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import { api } from "@convex/_generated/api";

type PlanId = "starter" | "plus" | "pro";

export default function PlanCheckoutButton({
  plan,
  label,
  variant,
}: {
  plan: PlanId;
  label: string;
  variant: "primary" | "secondary";
}) {
  const createCheckout = useAction(api.stripe.createPlanCheckoutSession);
  const { isAuthenticated } = useConvexAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={async () => {
          if (isSubmitting) return;
          if (!isAuthenticated) {
            setShowAuthModal(true);
            return;
          }
          setIsSubmitting(true);
          try {
            const paymentUrl = await createCheckout({ plan });
            if (paymentUrl) {
              window.location.href = paymentUrl;
            }
          } catch (error) {
            console.error("Plan checkout failed", error);
          } finally {
            setIsSubmitting(false);
          }
        }}
        disabled={isSubmitting}
        className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition active:scale-[0.98] ${
          variant === "primary"
            ? "bg-[var(--accent)] text-[#2b190a] hover:bg-[var(--accent-soft)]"
            : "border border-[var(--border)] bg-white text-[var(--text)] hover:bg-[var(--surface)]"
        }`}
      >
        {isSubmitting ? (
          <>
            <Spin
              indicator={
                <LoadingOutlined
                  spin
                  style={{
                    color: variant === "primary" ? "#2b190a" : "var(--accent)",
                    fontSize: 16,
                  }}
                />
              }
              size="small"
            />
            <span className="sr-only">Processing checkout</span>
          </>
        ) : (
          label
        )}
      </button>

      {showAuthModal && typeof document !== "undefined"
        ? createPortal(
            <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
              <button
                type="button"
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => setShowAuthModal(false)}
                aria-label="Close login prompt"
              />
              <div className="relative z-10 w-full max-w-md rounded-3xl border border-[var(--border)] bg-white p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.24em] text-[var(--muted)] uppercase">
                    Subscription
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAuthModal(false)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-dim)] transition hover:bg-[var(--surface)]"
                    aria-label="Close"
                  >
                    x
                  </button>
                </div>
                <h4 className="text-lg font-semibold text-[var(--text)]">
                  Log in to choose a plan
                </h4>
                <p className="mt-2 text-sm text-[var(--text-dim)]">
                  Log in or create an account to continue.
                </p>
                <div className="mt-5 grid gap-2 sm:grid-cols-3">
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface)]"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#2b190a] hover:bg-[var(--accent-soft)]"
                  >
                    Sign up
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowAuthModal(false)}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-dim)] hover:bg-[var(--surface)]"
                  >
                    Not now
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
