"use client";

import Link from "next/link";
import Container from "@/components/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="bg-[var(--bg)]">
      <Container>
        <div className="py-12">
          <h1 className="font-display text-3xl font-semibold text-white">
            Settings
          </h1>
          <p className="mt-2 text-sm text-[var(--text-dim)]">
            Customize your Fixly experience. More options will appear here over
            time.
          </p>

          <div className="mt-8 grid gap-6">
            <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
              <CardHeader>
                <CardTitle className="text-white">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-[var(--text-dim)]">
                Stay updated on repair activity and reminders.
              </CardContent>
            </Card>

            <Card className="border-[var(--border)] bg-[var(--bg-elev)]/60">
              <CardHeader>
                <CardTitle className="text-white">Privacy</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-[var(--text-dim)]">
                Control how your repair history is stored and displayed.
              </CardContent>
            </Card>

            <div className="text-sm text-[var(--muted)]">
              Need help? Visit{" "}
              <Link href="/help" className="text-[var(--accent)]">
                Help & Support
              </Link>
              .
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
