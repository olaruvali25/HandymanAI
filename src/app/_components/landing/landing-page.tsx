"use client";

import { HeroSection } from "./hero-section";
import { FeaturesSection } from "./features-section";
import { TrustSection } from "./trust-section";
import { StoriesSection } from "./stories-section";
import { ProofSection } from "./proof-section";
import { CtaSection } from "./cta-section";
import Link from "next/link";
import { LightRays } from "@/registry/magicui/light-rays";

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#fffdf9] selection:bg-[var(--accent)]/25 selection:text-[var(--text)]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(56%_44%_at_0%_0%,rgba(255,148,70,0.3),transparent_72%),radial-gradient(54%_42%_at_100%_2%,rgba(255,182,126,0.28),transparent_72%),radial-gradient(46%_38%_at_0%_100%,rgba(255,168,98,0.2),transparent_74%),radial-gradient(44%_34%_at_100%_100%,rgba(255,204,165,0.16),transparent_76%)]" />
      <LightRays className="-z-10 opacity-75" />
      <HeroSection />
      <FeaturesSection />
      <StoriesSection />
      <TrustSection />
      <ProofSection />
      <CtaSection />

      <footer className="border-t border-[var(--border)] bg-white/80 py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 text-sm text-[var(--text-dim)] md:flex-row md:items-center md:justify-between md:px-6">
          <p>&copy; {new Date().getFullYear()} Fixly</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/pricing" className="hover:text-[var(--text)]">
              Pricing
            </Link>
            <Link href="/reviews" className="hover:text-[var(--text)]">
              Reviews
            </Link>
            <Link href="/about" className="hover:text-[var(--text)]">
              About
            </Link>
            <Link href="/help" className="hover:text-[var(--text)]">
              Help
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
