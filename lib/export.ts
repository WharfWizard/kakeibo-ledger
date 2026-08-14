import { LedgerState } from "./types";

function download(filename: string, text: string, type: string) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportJSON(state: LedgerState) {
  const filename = `${state.month || "kakeibo"}.json`;
  download(filename, JSON.stringify(state, null, 2), "application/json");
}

export function exportCSV(state: LedgerState) {
  const filename = `${state.month || "kakeibo"}.csv`;
  const header = "Category,Item,Amount,Date\n";
  const rows = state.entries
    .map((e) => {
      const item = `"${e.item.replace(/"/g, '""')}"`;
      return [e.category, item, e.amount, e.date].join(",");
    })
    .join("\n");
  download(filename, header + rows, "text/csv");
}

export function importJSON(file: File): Promise<LedgerState> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string) as LedgerState;
        resolve(parsed);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
