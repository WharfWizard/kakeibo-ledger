export type CategoryKey = "needs" | "wants" | "culture" | "unexpected";

export interface Category {
  key: CategoryKey;
  label: string;
  hex: string;
  description: string;
}

export interface Entry {
  id: string;
  category: CategoryKey;
  item: string;
  amount: number;
  date: string; // ISO string
}

export interface Reflection {
  surprise: string;
  aligned: string;
  improve: string;
}

export interface MonthState {
  month: string;
  income: number;
  bills: number;
  savingsGoal: number;
  entries: Entry[];
  reflection: Reflection;
}

export interface LedgerState extends MonthState {
  history: MonthState[];
}

export type ViewKey = "setup" | "ledger" | "summary" | "reflect" | "history";

export function blankMonth(): MonthState {
  return {
    month: "",
    income: 0,
    bills: 0,
    savingsGoal: 0,
    entries: [],
    reflection: { surprise: "", aligned: "", improve: "" },
  };
}

export function blankState(): LedgerState {
  return { ...blankMonth(), history: [] };
}