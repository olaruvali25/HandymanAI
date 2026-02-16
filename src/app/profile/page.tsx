"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAction, useConvexAuth } from "convex/react";
import { useUser } from "@/lib/useUser";
import { useEntitlementsQuery } from "@/lib/queries/entitlements";
import { api } from "@convex/_generated/api";
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

const formatDate = (value?: number) => {
  if (!value) return "";
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function ProfilePage() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { user } = useUser();
  const { data: entitlements } = useEntitlementsQuery();
  const createPortalSession = useAction(api.stripe.createCustomerPortalSession);
  const [isManagingBilling, setIsManagingBilling] = useState(false);
  const createdAt = useMemo(() => formatDate(user?._creationTime), [user]);
  const hasStripeCustomer = Boolean(user?.stripeCustomerId);

  const handleManageBilling = async () => {
    if (isManagingBilling) return;
    setIsManagingBilling(true);
    try {
      if (!hasStripeCustomer) {
        window.location.href = "/pricing";
        return;
      }
      const url = await createPortalSession({});
      window.location.href = url || "/pricing";
    } catch {
      window.location.href = "/pricing";
    } finally {
      setIsManagingBilling(false);
    }
  };

  if (!isLoading && !isAuthenticated) {
    return (
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="glass-panel-premium max-w-md rounded-3xl p-6 text-center">
          <h1 className="font-display text-2xl font-semibold text-[var(--text)]">
            Account
          </h1>
          <p className="mt-2 text-sm text-[var(--text-dim)]">
            Log in to view your profile and billing details.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[#2b190a]"
          >
            Log in
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="text-[var(--accent)]" />
      </div>
    );
  }

  return (
    <div className="flex flex-1 overflow-y-auto">
      <Container>
        <div className="py-8 md:py-10">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-[var(--muted)] uppercase">
              Profile
            </p>
            <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
              Account settings
            </h1>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="border-[var(--border)] bg-white shadow-[var(--shadow-soft)]">
              <CardHeader>
                <CardTitle className="text-[var(--text)]">
                  Account details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[var(--text-dim)]">
                <DetailRow label="Name" value={user?.name || "-"} />
                <DetailRow label="Email" value={user?.email || "-"} />
                {createdAt ? (
                  <DetailRow label="Created" value={createdAt} />
                ) : null}
              </CardContent>
            </Card>

            <Card className="border-[var(--border)] bg-white shadow-[var(--shadow-soft)]">
              <CardHeader>
                <CardTitle className="text-[var(--text)]">Credits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold text-[var(--text)]">
                  {typeof entitlements?.credits === "number"
                    ? entitlements.credits
                    : "-"}
                </p>
                <p className="text-sm text-[var(--text-dim)]">
                  credits available
                </p>
                <Button
                  asChild
                  className="mt-4 bg-[var(--accent)] text-[#2b190a]"
                >
                  <Link href="/pricing?topup=1">Get credits</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-[var(--border)] bg-white shadow-[var(--shadow-soft)]">
              <CardHeader>
                <CardTitle className="text-[var(--text)]">
                  Billing and plan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-[var(--text-dim)]">
                <p>Manage subscription details and one-time purchases.</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    className="bg-[var(--accent)] text-[#2b190a]"
                    onClick={handleManageBilling}
                    disabled={isManagingBilling}
                  >
                    Manage billing
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/pricing">View pricing</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[var(--border)] bg-white shadow-[var(--shadow-soft)]">
              <CardHeader>
                <CardTitle className="text-[var(--text)]">
                  Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[var(--text-dim)]">
                <p>
                  Keep your repair history organized and continue past threads.
                </p>
                <Button asChild variant="outline">
                  <Link href="/history">Open My Repairs</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-[var(--muted)]">{label}</span>
      <span className="text-[var(--text)]">{value}</span>
    </div>
  );
}
