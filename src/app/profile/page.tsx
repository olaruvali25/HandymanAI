"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAction, useConvexAuth } from "convex/react";
import { useUser } from "@/lib/useUser";
import { useEntitlementsQuery } from "@/lib/queries/entitlements";
import { api } from "@convex/_generated/api";
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Invoice = {
  id: string;
  date: string;
  amount: string;
  status: string;
  href: string;
};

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
  const invoices: Invoice[] = [];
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
      if (url) {
        window.location.href = url;
        return;
      }
      window.location.href = "/pricing";
    } catch {
      window.location.href = "/pricing";
    } finally {
      setIsManagingBilling(false);
    }
  };

  if (!isLoading && !isAuthenticated) {
    return (
      <div className="bg-[var(--bg)]">
        <Container>
          <div className="py-16">
            <h1 className="font-display text-3xl font-semibold text-white">
              Account
            </h1>
            <p className="mt-3 text-[var(--text-dim)]">
              Please log in to view your profile.
            </p>
            <div className="mt-6">
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[var(--accent-soft)]"
              >
                Log in
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-[var(--bg)]">
        <Container>
          <div className="py-12">
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl font-semibold text-white">
                Account
              </h1>
              <Spinner className="text-[var(--accent)]" />
            </div>

            <div className="mt-8 grid gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <Card
                  key={`profile-skeleton-${index}`}
                  className="border-[var(--border)] bg-[var(--bg-elev)]/60"
                >
                  <CardHeader>
                    <Skeleton className="h-5 w-32 bg-white/10" />
                    <Skeleton className="h-4 w-64 bg-white/10" />
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    <Skeleton className="h-4 w-full bg-white/10" />
                    <Skeleton className="h-4 w-5/6 bg-white/10" />
                    <Skeleton className="h-4 w-2/3 bg-white/10" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-[var(--bg)]">
      <Container>
        <div className="py-12">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-3xl font-semibold text-white">
              Account
            </h1>
            <p className="text-sm text-[var(--text-dim)]">
              Manage your plan, credits, and billing details.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
                <CardHeader>
                  <CardTitle className="text-white">Account details</CardTitle>
                  <CardDescription>
                    Your profile and sign-in information.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 text-sm text-white/80">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">Name</span>
                    <span>{user?.name || "-"}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">Email</span>
                    <span>{user?.email || "-"}</span>
                  </div>
                  {createdAt ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[var(--muted)]">Created</span>
                      <span>{createdAt}</span>
                    </div>
                  ) : null}
                </CardContent>
              </Card>

              <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
                <CardHeader>
                  <CardTitle className="text-white">Plan & billing</CardTitle>
                  <CardDescription>
                    View your plan and manage billing.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm text-white/80">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">Current plan</span>
                    <span>No active plan</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      className="bg-[var(--accent)] text-black"
                      onClick={handleManageBilling}
                      disabled={isManagingBilling}
                    >
                      Manage billing
                    </Button>
                    <Button asChild className="bg-orange-500 text-black">
                      <Link href="/pricing">View pricing</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
                <CardHeader>
                  <CardTitle className="text-white">
                    Payment & invoices
                  </CardTitle>
                  <CardDescription>
                    Billing history and receipts.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm text-white/80">
                  {invoices.length > 0 ? (
                    <div className="grid gap-3">
                      {invoices.map((invoice) => (
                        <div
                          key={invoice.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/20 px-4 py-3"
                        >
                          <div>
                            <div className="text-white">{invoice.date}</div>
                            <div className="text-xs text-[var(--muted)]">
                              {invoice.amount} · {invoice.status}
                            </div>
                          </div>
                          <Link
                            href={invoice.href}
                            className="text-xs font-semibold text-[var(--accent)]"
                          >
                            Receipt
                          </Link>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[var(--muted)]">
                      Invoices and payment methods appear once you have an
                      active plan.
                    </div>
                  )}
                  <Button
                    className="bg-[var(--accent)] text-black"
                    onClick={handleManageBilling}
                    disabled={isManagingBilling}
                  >
                    Manage billing
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
                <CardHeader>
                  <CardTitle className="text-white">Credits</CardTitle>
                  <CardDescription>
                    Your balance for Fixly sessions.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-3xl font-semibold text-white">
                      {typeof entitlements?.credits === "number"
                        ? entitlements.credits
                        : "-"}
                    </div>
                    <div className="text-sm text-[var(--muted)]">credits</div>
                  </div>
                  <Button asChild className="bg-orange-500 text-black">
                    <Link href="/pricing?topup=1">Get credits</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
                <CardHeader>
                  <CardTitle className="text-white">Repair history</CardTitle>
                  <CardDescription>
                    Keep a record of your fixes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-[var(--text-dim)]">
                  Re-open any session and continue where you left off.
                  <div className="mt-4">
                    <Button asChild variant="outline">
                      <Link href="/history">View repairs</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
