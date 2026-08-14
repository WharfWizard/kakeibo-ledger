"use client";

import { useState } from "react";
import { CATEGORIES, categoryByKey } from "@/lib/categories";
import { CategoryKey, Entry } from "@/lib/types";

function money(n: number): string {
  return `£${(Number(n) || 0).toFixed(2)}`;
}

export default function LedgerView({
  entries,
  onAdd,
  onRemove,
}: {
  entries: Entry[];
  onAdd: (category: CategoryKey, item: string, amount: number) => void;
  onRemove: (id: string) => void;
}) {
  const [active, setActive] = useState<CategoryKey>("needs");
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");

  const rows = entries.filter((e) => e.category === active).slice().reverse();

  function handleAdd() {
    const trimmed = item.trim();
    const value = Number(amount);
    if (!trimmed || !value || value <= 0) return;
    onAdd(active, trimmed, value);
    setItem("");
    setAmount("");
  }

  return (
    <section>
      <h1 className="mb-1 font-display text-[34px] font-medium tracking-tight text-ink">
        Log what you spend
      </h1>
      <p className="mb-8 max-w-[520px] text-[14.5px] leading-relaxed text-ink-soft">
        Type each purchase in yourself. Sorting it into a category is the part that makes
        you think — that&apos;s deliberate, not a missing feature.
      </p>

      <div className="rounded-ledger border border-rule bg-paper p-7">
        <div className="mb-5 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const isActive = c.key === active;
            return (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                title={c.description}
                style={isActive ? { borderColor: c.hex, color: c.hex } : undefined}
                className={[
                  "flex items-center gap-2 rounded-full border-[1.5px] px-4 py-2 text-[13px] font-semibold",
                  isActive ? "bg-paper-shadow" : "border-rule bg-paper text-ink-soft",
                ].join(" ")}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden
                />
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="mb-6 flex flex-col items-stretch gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink-soft">
              What did you buy
            </label>
            <input
              type="text"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="e.g. Weekly shop"
              className="w-full border-b-[1.5px] border-rule bg-transparent py-2.5 font-body text-[15px] text-ink focus:border-accent focus:outline-none"
            />
          </div>
          <div className="md:w-[150px]">
            <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-ink-soft">
              Amount
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 font-mono text-[15px] text-ink-soft">
                £
              </span>
              <input
                type="number"
                min={0}
                step={0.01}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                className="w-full border-b-[1.5px] border-rule bg-transparent py-2.5 pl-4 font-mono text-[15px] text-ink focus:border-accent focus:outline-none"
              />
            </div>
          </div>
          <button
            onClick={handleAdd}
            className="rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          >
            Add to ledger
          </button>
        </div>

        <div className="border-t border-rule">
          {rows.length === 0 ? (
            <p className="py-4 text-[13.5px] italic text-ink-soft">
              No entries yet in {categoryByKey(active).label.toLowerCase()}. Add your first
              one above.
            </p>
          ) : (
            rows.map((e) => (
              <div
                key={e.id}
                className="grid grid-cols-[1fr,100px,32px] items-center gap-3.5 border-b border-dashed border-rule py-2.5"
              >
                <span className="font-body text-[14px]">{e.item}</span>
                <span className="text-right font-mono text-[14px] font-semibold">
                  {money(e.amount)}
                </span>
                <button
                  onClick={() => onRemove(e.id)}
                  aria-label={`Remove ${e.item}`}
                  className="justify-self-end text-[15px] text-ink-soft hover:text-unexpected"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
