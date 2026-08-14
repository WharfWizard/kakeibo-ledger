"use client";

import { CATEGORIES } from "@/lib/categories";
import { Entry, MonthState } from "@/lib/types";

function money(n: number): string {
  return `£${(Number(n) || 0).toFixed(2)}`;
}

function totalsByCategory(entries: Entry[]) {
  const totals: Record<string, number> = {};
  CATEGORIES.forEach((c) => (totals[c.key] = 0));
  entries.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + Number(e.amount);
  });
  return totals;
}

export default function SummaryView({ state }: { state: MonthState }) {
  const totals = totalsByCategory(state.entries);
  const max = Math.max(1, ...Object.values(totals));
  const spent = Object.values(totals).reduce((a, b) => a + b, 0);
  const left = (state.income || 0) - (state.bills || 0) - spent;

  return (
    <section>
      <h1 className="mb-1 font-display text-[34px] font-medium tracking-tight text-ink">
        Where it&apos;s gone
      </h1>
      <p className="mb-8 max-w-[520px] text-[14.5px] leading-relaxed text-ink-soft">
        A mirror, not a verdict. This shows you what happened against what you intended.
      </p>

      <div className="mb-5 rounded-ledger border border-rule bg-paper p-7">
        <h2 className="mb-1 font-display text-[19px] font-medium">By category</h2>
        <p className="mb-5 text-[13px] text-ink-soft">
          Bars fill relative to the biggest category this month — not a target line, just a
          mirror.
        </p>
        {CATEGORIES.map((c) => (
          <div key={c.key} className="mb-4.5 last:mb-0">
            <div className="mb-1.5 flex justify-between text-[13.5px]">
              <span className="font-semibold" style={{ color: c.hex }}>
                {c.label}
              </span>
              <span className="font-mono text-ink-soft">{money(totals[c.key])}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-paper-shadow">
              <div
                className="h-full rounded-full transition-[width]"
                style={{
                  width: `${(totals[c.key] / max) * 100}%`,
                  backgroundColor: c.hex,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-ledger bg-paper-shadow p-5 sm:flex-row sm:items-center sm:justify-between">
        <Stat label="Savings intention" value={money(state.savingsGoal)} />
        <Stat label="Spent so far" value={money(spent)} />
        <Stat label="On track to keep" value={money(left)} />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[13px] uppercase tracking-wide text-ink-soft">{label}</div>
      <div className="font-mono text-[24px] font-semibold">{value}</div>
    </div>
  );
}
