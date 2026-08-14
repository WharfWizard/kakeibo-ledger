import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why there's no log-in — Kakeibo Ledger",
  description:
    "No paywall, no mailing list, no account. The Academy of Life Planning believes peoplehood is a basic right, and your financial data should stay yours — private, and never mined or sold.",
};

export default function WhyPage() {
  return (
    <div className="min-h-screen bg-paper-shadow">
      <div className="mx-auto max-w-[680px] px-6 py-14 md:py-20">
        <Link
          href="/"
          className="mb-10 inline-block font-mono text-[12px] uppercase tracking-[0.1em] text-ink-soft hover:text-accent"
        >
          ← Back to the ledger
        </Link>

        <p className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-soft">
          Total Wealth Plans · Academy of Life Planning
        </p>
        <h1 className="mb-8 font-display text-[36px] font-medium leading-tight tracking-tight text-ink md:text-[42px]">
          Why there&apos;s no log-in
        </h1>

        <div className="space-y-7 text-[16px] leading-[1.75] text-ink">
          <p>
            The Academy of Life Planning exists to restore human agency. That&apos;s not a
            tagline — it&apos;s the test everything we build has to pass.
          </p>

          <p>
            So we asked ourselves a plain question: what does it say about
            &ldquo;restoring agency&rdquo; if the very first thing someone has to do is hand
            over their email address, or their card details, before they&apos;re allowed to
            see their own numbers?
          </p>

          <p>
            It says agency is still on our terms, not theirs. We didn&apos;t want to build
            that.
          </p>

          <h2 className="pt-3 font-display text-[22px] font-medium text-ink">
            We see peoplehood as a basic right, not a subscription tier
          </h2>
          <p>
            Understanding your own finances — what you have, what you spend, what you can
            keep — isn&apos;t a premium feature. It&apos;s a basic condition of being able to
            make informed decisions about your own life. Gating that behind a paywall, or
            even a &ldquo;free but give us your email&rdquo; wall, puts an institution
            between you and your own agency at the exact moment you&apos;re trying to
            strengthen it.
          </p>
          <p>
            So there&apos;s no paywall. There&apos;s no mailing list you have to join to get
            past the front page. There&apos;s no account.
          </p>

          <h2 className="pt-3 font-display text-[22px] font-medium text-ink">
            Your data is yours — genuinely, not just in a privacy policy
          </h2>
          <p>
            Most &ldquo;free&rdquo; tools aren&apos;t free. You pay with your data, which
            gets stored on someone else&apos;s server, mined for patterns, and often sold on
            to advertisers or data brokers. That&apos;s a trade most people never actually
            agreed to in any meaningful sense — they clicked &ldquo;accept&rdquo; to get to
            the thing they needed.
          </p>
          <p>
            This tool doesn&apos;t make that trade. Everything you enter — your income, your
            bills, your spending, your monthly reflections — stays in your own browser, on
            your own device. It&apos;s never sent to us. We couldn&apos;t sell it or mine it
            even if we wanted to, because we never have it in the first place.
          </p>

          <h2 className="pt-3 font-display text-[22px] font-medium text-ink">
            What this means in practice
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>No account to create, no password to lose</li>
            <li>No card details, ever — there&apos;s nothing to pay for</li>
            <li>Your data lives in your browser, not on our servers</li>
            <li>You can export a full copy any time — it&apos;s yours to keep, back up, or move</li>
            <li>
              If you clear your browser data, the ledger goes with it — so export what
              matters to you
            </li>
            <li>Nothing here is monitored, profiled, or sold on</li>
          </ul>

          <h2 className="pt-3 font-display text-[22px] font-medium text-ink">
            The trade-off, honestly
          </h2>
          <p>
            Local-only storage means it won&apos;t follow you automatically between your
            phone and your laptop. That&apos;s a genuine limitation, and we chose it
            deliberately — the alternative was an account system, and an account system is
            exactly the kind of dependency this tool exists to avoid. If cross-device sync
            is ever added, it will be opt-in, separate, and never a condition of using the
            free tool.
          </p>
        </div>

        <Link
          href="/"
          className="mt-14 inline-block rounded-full bg-accent px-6 py-3 text-[14px] font-semibold text-white hover:brightness-110"
        >
          Open the ledger
        </Link>
      </div>
    </div>
  );
}
