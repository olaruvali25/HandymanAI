"use client";

import { useEntitlementsQuery } from "@/lib/queries/entitlements";

export default function CreditsStatus() {
  const { data: entitlements } = useEntitlementsQuery();

  if (!entitlements) return null;

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-soft)]">
      <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
        Your balance
      </p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)]">
        {typeof entitlements.credits === "number"
          ? `${entitlements.credits} credits`
          : "Credits unavailable"}
      </p>
      {!entitlements.userHasAccount ? (
        <p className="mt-2 text-sm text-[var(--text-dim)]">
          You are browsing as a guest. Credits carry over after signup.
        </p>
      ) : null}
    </div>
  );
}
