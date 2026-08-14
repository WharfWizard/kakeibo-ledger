"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import { MonthState } from "@/lib/types";

function money(n: number): string {
  return `£${(Number(n) || 0).toFixed(2)}`;
}

function totalSpent(month: MonthState): number {
  return month.entries.reduce((sum, e) => sum + Number(e.amount), 0);
}

export default function HistoryView({ history }: { history: MonthState[] }) {
  const months = [...history].reverse(); // most recent archived month first

  return (
    <section>
      <h1 className="mb-1 font-display text-[34px] font-medium tracking-tight text-ink">
        Past months
      </h1>
      <p className="mb-8 max-w-[520px] text-[14.5px] leading-relaxed text-ink-soft">
        Nothing here is ever overwritten. Every month you archive stays on record, in this
        browser, so you can watch the pattern change rather than just the snapshot.
      </p>

      {months.length === 0 ? (
        <div className="rounded-ledger border border-rule bg-paper p-7">
          <p className="text-[14.5px] italic text-ink-soft">
            No archived months yet. When you close a month from the Reflect tab, it will
            appear here — with its totals and your written reflections intact.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {months.map((m, i) => (
            <MonthCard key={`${m.month}-${i}`} month={m} />
          ))}
        </div>
      )}
    </section>
  );
}

function MonthCard({ month }: { month: MonthState }) {
  const [open, setOpen] = useState(false);
  const spent = totalSpent(month);
  const left = (month.income || 0) - (month.bills || 0) - spent;
  const metGoal = left >= (month.savingsGoal || 0);

  const totals: Record<string, number> = {};
  CATEGORIES.forEach((c) => (totals[c.key] = 0));
  month.entries.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + Number(e.amount);
  });
  const max = Math.max(1, ...Object.values(totals));

  const hasReflection =
    month.reflection.surprise || month.reflection.aligned || month.reflection.improve;

  return (
    <div className="rounded-ledger border border-rule bg-paper">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
        aria-expanded={open}
      >
        <div>
          <h2 className="font-display text-[19px] font-medium text-ink">
            {month.month || "Untitled month"}
          </h2>
          <p className="mt-0.5 font-mono text-[13px] text-ink-soft">
            Spent {money(spent)} · Kept {money(left)}
            {month.savingsGoal ? (
              <span className={metGoal ? "text-accent" : "text-unexpected"}>
                {" "}
                · {metGoal ? "met" : "under"} savings goal of {money(month.savingsGoal)}
              </span>
            ) : null}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[13px] text-ink-soft">
          {open ? "Hide ↑" : "View ↓"}
        </span>
      </button>

      {open && (
        <div className="border-t border-rule px-6 pb-6 pt-5">
          <div className="mb-6">
            {CATEGORIES.map((c) => (
              <div key={c.key} className="mb-3 last:mb-0">
                <div className="mb-1.5 flex justify-between text-[13px]">
                  <span className="font-semibold" style={{ color: c.hex }}>
                    {c.label}
                  </span>
                  <span className="font-mono text-ink-soft">{money(totals[c.key])}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-paper-shadow">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(totals[c.key] / max) * 100}%`,
                      backgroundColor: c.hex,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {hasReflection ? (
            <div className="space-y-4 border-t border-dashed border-rule pt-5">
              {month.reflection.surprise && (
                <ReflectionRow q="What surprised you?" a={month.reflection.surprise} />
              )}
              {month.reflection.aligned && (
                <ReflectionRow
                  q="What felt aligned with what you care about?"
                  a={month.reflection.aligned}
                />
              )}
              {month.reflection.improve && (
                <ReflectionRow q="How could you improve?" a={month.reflection.improve} />
              )}
            </div>
          ) : (
            <p className="border-t border-dashed border-rule pt-5 text-[13.5px] italic text-ink-soft">
              No reflection was written for this month.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ReflectionRow({ q, a }: { q: string; a: string }) {
  return (
    <div>
      <p className="mb-1 font-display text-[14.5px] italic text-ink-soft">{q}</p>
      <p className="text-[14.5px] leading-relaxed text-ink">{a}</p>
    </div>
  );
}
