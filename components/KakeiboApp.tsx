"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Spine from "./Spine";
import SetupView from "./SetupView";
import LedgerView from "./LedgerView";
import SummaryView from "./SummaryView";
import ReflectView from "./ReflectView";
import HistoryView from "./HistoryView";
import { loadState, saveState } from "@/lib/storage";
import { exportCSV, exportJSON } from "@/lib/export";
import { blankMonth, CategoryKey, LedgerState, MonthState, ViewKey } from "@/lib/types";

export default function KakeiboApp() {
  const [state, setState] = useState<LedgerState | null>(null);
  const [view, setView] = useState<ViewKey>("setup");
  const hydrated = useRef(false);

  // Load from localStorage once, on mount, in the browser only.
  useEffect(() => {
    setState(loadState());
  }, []);

  // Persist on every change, after the initial load has happened.
  useEffect(() => {
    if (!state) return;
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    saveState(state);
  }, [state]);

  if (!state) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper-shadow">
        <p className="font-mono text-[13px] text-ink-soft">Opening your ledger…</p>
      </div>
    );
  }

  function patchMonth(patch: Partial<MonthState>) {
    setState((prev) => (prev ? { ...prev, ...patch } : prev));
  }

  function addEntry(category: CategoryKey, item: string, amount: number) {
    setState((prev) =>
      prev
        ? {
            ...prev,
            entries: [
              ...prev.entries,
              {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                category,
                item,
                amount,
                date: new Date().toISOString(),
              },
            ],
          }
        : prev
    );
  }

  function removeEntry(id: string) {
    setState((prev) =>
      prev ? { ...prev, entries: prev.entries.filter((e) => e.id !== id) } : prev
    );
  }

  function archiveMonth() {
    if (!state) return;
    const label = state.month || "this month";
    if (!window.confirm(`Archive "${label}" and start fresh? You can export a copy first if you like.`)) {
      return;
    }
    setState((prev) => {
      if (!prev) return prev;
      const { history, ...monthOnly } = prev;
      return { ...blankMonth(), history: [...history, monthOnly] };
    });
    setView("setup");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-[1040px] flex-col bg-paper shadow-[0_0_60px_rgba(0,0,0,0.08)] md:flex-row">
      <Spine active={view} onChange={setView} />

      <main className="flex-1 px-5 pb-16 pt-8 md:px-14 md:pb-20 md:pt-11">
        <p className="mb-1.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-soft">
          Total Wealth Plans · free, always · no log-on
        </p>

        {view === "setup" && <SetupView state={state} onChange={patchMonth} />}
        {view === "ledger" && (
          <LedgerView entries={state.entries} onAdd={addEntry} onRemove={removeEntry} />
        )}
        {view === "summary" && <SummaryView state={state} />}
        {view === "reflect" && (
          <ReflectView
            monthLabel={state.month}
            reflection={state.reflection}
            onChange={(patch) =>
              setState((prev) =>
                prev ? { ...prev, reflection: { ...prev.reflection, ...patch } } : prev
              )
            }
         onArchive={archiveMonth}
          />
        )}
        {view === "history" && <HistoryView history={state.history} />}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4.5 text-[12.5px] text-ink-soft">
          <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            🔒 Stored only in this browser — nothing is sent anywhere or requires an
            account.{" "}
            <Link href="/why" className="font-semibold text-accent underline underline-offset-2">
              Why no log-in?
            </Link>
          </span>
          <span className="flex gap-2.5">
            <button
              onClick={() => exportJSON(state)}
              className="rounded-full border-[1.5px] border-rule px-3 py-1.5 text-[12px] font-semibold text-ink-soft hover:border-accent hover:text-accent"
            >
              Export JSON
            </button>
            <button
              onClick={() => exportCSV(state)}
              className="rounded-full border-[1.5px] border-rule px-3 py-1.5 text-[12px] font-semibold text-ink-soft hover:border-accent hover:text-accent"
            >
              Export CSV
            </button>
          </span>
        </div>
      </main>
    </div>
  );
}
