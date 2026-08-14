"use client";

import { ViewKey } from "@/lib/types";

const TABS: { key: ViewKey; label: string }[] = [
  { key: "setup", label: "Set up" },
  { key: "ledger", label: "Ledger" },
  { key: "summary", label: "Summary" },
  { key: "reflect", label: "Reflect" },
  { key: "history", label: "History" },
];

export default function Spine({
  active,
  onChange,
}: {
  active: ViewKey;
  onChange: (v: ViewKey) => void;
}) {
  return (
    <nav
      className="flex w-full flex-row items-center justify-between gap-1 bg-gradient-to-b from-[#2A2E33] to-[#1B1D21] px-4 py-3 md:w-[88px] md:flex-shrink-0 md:flex-col md:justify-start md:gap-0 md:py-7"
      aria-label="Ledger sections"
    >
      <div className="font-display text-[13px] tracking-[0.14em] text-[#EDE7D8] opacity-85 md:mb-10 md:[writing-mode:vertical-rl]">
        家計簿 · KAKEIBO
      </div>
      {TABS.map((t) => {
        const isActive = t.key === active;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            aria-current={isActive ? "page" : undefined}
            className={[
              "border-b-[3px] px-2 py-2 text-[12.5px] font-semibold uppercase tracking-[0.08em] transition-colors",
              "md:border-b-0 md:border-l-[3px] md:px-2.5 md:py-4 md:[writing-mode:vertical-rl] md:[transform:rotate(180deg)]",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-wants focus-visible:outline-offset-2",
              isActive
                ? "border-wants text-white"
                : "border-transparent text-[#B8B2A2] hover:text-[#EDE7D8]",
            ].join(" ")}
          >
            {t.label}
          </button>
        );
      })}
    </nav>
  );
}
