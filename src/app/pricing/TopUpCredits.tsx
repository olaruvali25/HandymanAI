"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useAction, useConvexAuth } from "convex/react";
import { LoadingOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import { api } from "@convex/_generated/api";

const creditOptions = Array.from(
  { length: 15 },
  (_, index) => (index + 1) * 100,
);
const pricePer100 = 4;

export default function TopUpCredits() {
  const [credits, setCredits] = useState(100);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const price = useMemo(() => (credits / 100) * pricePer100, [credits]);
  const createCheckout = useAction(api.stripe.createTopupCheckoutSession);
  const { isAuthenticated } = useConvexAuth();

  return (
    <div className="group relative mx-auto flex w-full max-w-[340px] flex-col rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:border-[var(--accent)]/40 lg:mx-0">
      <div className="text-lg font-semibold text-[var(--text)]">
        Top-up credits
      </div>
      <div className="mt-1 text-[10px] font-bold tracking-[0.2em] text-[var(--muted)] uppercase">
        One-time purchase
      </div>

      <div className="mt-5 flex items-baseline gap-2">
        <div className="text-4xl font-semibold tracking-tight text-[var(--text)]">
          $4
        </div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[var(--muted)] uppercase">
          per 100 credits
        </div>
      </div>

      <div className="mt-6">
        <label className="text-[10px] font-bold tracking-[0.2em] text-[var(--muted)] uppercase">
          Choose credits
        </label>
        <div className="relative mt-3">
          <select
            value={credits}
            onChange={(event) => setCredits(Number(event.target.value))}
            className="w-full appearance-none rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)] focus:border-[var(--accent)]/50 focus:outline-none"
          >
            {creditOptions.map((option) => (
              <option key={option} value={option}>
                {option} credits
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[var(--muted)]">
            <svg
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-[var(--muted)]">Total price</span>
        <span className="font-semibold text-[var(--text)]">
          ${price.toFixed(0)}
        </span>
      </div>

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
            const paymentUrl = await createCheckout({ credits });
            if (paymentUrl) {
              window.location.href = paymentUrl;
            }
          } catch (error) {
            console.error("Payment failed", error);
          } finally {
            setIsSubmitting(false);
          }
        }}
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#2b190a] transition hover:bg-[var(--accent-soft)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Spin
              indicator={
                <LoadingOutlined
                  spin
                  style={{ color: "#2b190a", fontSize: 16 }}
                />
              }
              size="small"
            />
            <span className="sr-only">Processing checkout</span>
          </>
        ) : (
          "Add credits"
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
                    Purchase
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
                  Log in to buy credits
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
    </div>
  );
}
