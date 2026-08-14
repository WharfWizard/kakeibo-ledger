"use client";

import { MonthState } from "@/lib/types";

function money(n: number): string {
  return `£${(Number(n) || 0).toFixed(2)}`;
}

export default function SetupView({
  state,
  onChange,
}: {
  state: MonthState;
  onChange: (patch: Partial<MonthState>) => void;
}) {
  const left = (state.income || 0) - (state.bills || 0) - (state.savingsGoal || 0);

  return (
    <section>
      <h1 className="mb-1 font-display text-[34px] font-medium tracking-tight text-ink">
        {state.month ? `${state.month} ledger` : "This month's ledger"}
      </h1>
      <p className="mb-8 max-w-[520px] text-[14.5px] leading-relaxed text-ink-soft">
        Kakeibo starts with two honest numbers, before a single pound is spent:{" "}
        <b className="font-semibold text-ink">what you have</b>, and{" "}
        <b className="font-semibold text-ink">what you&apos;d like to keep</b>. Everything
        else follows from those.
      </p>

      <div className="mb-5 rounded-ledger border border-rule bg-paper p-7">
        <h2 className="mb-1 font-display text-[19px] font-medium">Month</h2>
        <p className="mb-5 text-[13px] text-ink-soft">
          Give this month a name — it&apos;s just for your own records.
        </p>
        <Field label="Month">
          <input
            type="text"
            value={state.month}
            onChange={(e) => onChange({ month: e.target.value })}
            placeholder="e.g. August 2026"
            className="w-full border-b-[1.5px] border-rule bg-transparent px-3 py-2.5 font-body text-[15px] text-ink focus:border-accent focus:outline-none"
          />
        </Field>
      </div>

      <div className="rounded-ledger border border-rule bg-paper p-7">
        <h2 className="mb-1 font-display text-[19px] font-medium">
          Income &amp; savings intention
        </h2>
        <p className="mb-5 text-[13px] text-ink-soft">
          Income minus fixed bills leaves what&apos;s actually available. Set your savings
          goal before you start spending — not after.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <MoneyField
            label="Income this month"
            value={state.income}
            onChange={(v) => onChange({ income: v })}
          />
          <MoneyField
            label="Fixed bills already committed"
            value={state.bills}
            onChange={(v) => onChange({ bills: v })}
          />
          <MoneyField
            label="What you'd like to save"
            value={state.savingsGoal}
            onChange={(v) => onChange({ savingsGoal: v })}
          />
        </div>
        <div className="mt-6 flex items-baseline justify-between border-t border-dashed border-rule pt-4">
          <div>
            <div className="text-[12.5px] uppercase tracking-wide text-ink-soft">
              Left for needs, wants, culture &amp; the unexpected
            </div>
            <div className="font-mono text-[22px] font-semibold">{money(left)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink-soft">
        {label}
      </label>
      {children}
    </div>
  );
}

function MoneyField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <Field label={label}>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-[15px] text-ink-soft">
          £
        </span>
        <input
          type="number"
          min={0}
          step={0.01}
          value={value || ""}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full border-b-[1.5px] border-rule bg-transparent py-2.5 pl-7 pr-2 font-mono text-[15px] text-ink focus:border-accent focus:outline-none"
        />
      </div>
    </Field>
  );
}
