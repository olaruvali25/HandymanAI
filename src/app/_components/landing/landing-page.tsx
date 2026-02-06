"use client";

import { HeroSection } from "./hero-section";
import { ProofSection } from "./proof-section";
import { FeaturesSection } from "./features-section";
import { TrustSection } from "./trust-section";
import { StoriesSection } from "./stories-section";
import { CtaSection } from "./cta-section";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-[var(--bg)] selection:bg-[var(--accent)] selection:text-[var(--text)]">
      <HeroSection />
      <FeaturesSection />
      <ProofSection />
      <StoriesSection />
      <TrustSection />
      <CtaSection />

      <footer className="border-t border-[var(--border)] bg-[var(--bg-elev)] py-12 text-center text-xs text-[var(--muted)]">
        <p>&copy; {new Date().getFullYear()} Fixly AI. Premium Home Repair Guidance.</p>
      </footer>
    </main>
  );
}
