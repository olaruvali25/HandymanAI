import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Fixly",
  description:
    "Fixly is a guided repair workspace that helps you diagnose issues, follow clear steps, and decide when to call a pro.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <section className="relative border-b border-[var(--border)] py-10 md:py-14">
        <div className="section-sheen absolute inset-0 opacity-70" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 md:px-6">
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--muted)] uppercase">
            About
          </p>
          <h1 className="font-display max-w-3xl text-3xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
            Fixly gives everyday repairs a clear process.
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-dim)] md:text-base">
            Instead of guessing or overpaying, you get structured guidance in
            one workspace.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 md:grid-cols-2 md:px-6">
        <article className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--text)]">
            What Fixly is
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-dim)]">
            A repair assistant focused on practical guidance: diagnosis, step
            planning, tools, and safety notes.
          </p>
        </article>
        <article className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--text)]">
            What Fixly is not
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-dim)]">
            A replacement for licensed professionals in high-risk jobs. Fixly
            highlights when expert help is the safer route.
          </p>
        </article>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-10 md:px-6">
        <div className="glass-panel-premium rounded-3xl p-6">
          <h3 className="text-xl font-semibold text-[var(--text)]">
            Safety-first by design
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text-dim)]">
            <li>Flags risky scenarios early.</li>
            <li>
              Encourages shutoff and isolation checks before repair steps.
            </li>
            <li>Recommends licensed help for high-risk work.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/chat"
              className="inline-flex h-11 items-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[#2b190a] transition hover:bg-[var(--accent-soft)]"
            >
              Open Fixly
            </Link>
            <Link
              href="/reviews"
              className="inline-flex h-11 items-center rounded-full border border-[var(--border)] bg-white px-5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--surface)]"
            >
              Read reviews
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
