"use client";

import { Reflection } from "@/lib/types";

export default function ReflectView({
  monthLabel,
  reflection,
  onChange,
  onArchive,
}: {
  monthLabel: string;
  reflection: Reflection;
  onChange: (patch: Partial<Reflection>) => void;
  onArchive: () => void;
}) {
  return (
    <section>
      <h1 className="mb-1 font-display text-[34px] font-medium tracking-tight text-ink">
        Close the month
      </h1>
      <p className="mb-8 max-w-[520px] text-[14.5px] leading-relaxed text-ink-soft">
        The question no app can ask for you. A short, honest answer here is where most of
        the actual change happens.
      </p>

      <div className="mb-5 rounded-ledger border border-rule bg-paper p-7">
        <ReflectQuestion
          question="What surprised you this month?"
          value={reflection.surprise}
          onChange={(v) => onChange({ surprise: v })}
        />
        <ReflectQuestion
          question="What felt aligned with what you actually care about?"
          value={reflection.aligned}
          onChange={(v) => onChange({ aligned: v })}
        />
        <ReflectQuestion
          question="How can you improve next month — one specific change?"
          value={reflection.improve}
          onChange={(v) => onChange({ improve: v })}
          last
        />
      </div>

      <div className="rounded-ledger border border-rule bg-paper p-7">
        <h2 className="mb-1 font-display text-[19px] font-medium">Start a fresh month</h2>
        <p className="mb-5 text-[13px] text-ink-soft">
          This archives {monthLabel || "the current ledger"} locally and clears the page
          for next month. Export first if you want a copy.
        </p>
        <button
          onClick={onArchive}
          className="rounded-full border-[1.5px] border-rule px-5 py-2.5 text-[13.5px] font-semibold text-ink-soft hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          Archive &amp; start new month
        </button>
      </div>
    </section>
  );
}

function ReflectQuestion({
  question,
  value,
  onChange,
  last,
}: {
  question: string;
  value: string;
  onChange: (v: string) => void;
  last?: boolean;
}) {
  return (
    <div className={last ? "" : "mb-5.5"}>
      <p className="mb-2 font-display text-[16px] italic">{question}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write a few honest lines..."
        rows={3}
        className="w-full resize-y border-b-[1.5px] border-rule bg-transparent py-2 font-body text-[14.5px] leading-relaxed text-ink focus:border-accent focus:outline-none"
      />
    </div>
  );
}
