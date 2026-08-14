import { LedgerState, blankState } from "./types";

const STORAGE_KEY = "kakeibo_state_v1";

// Everything below reads and writes localStorage only. Nothing here ever
// makes a network request — that's the whole point of a local-first tool.
// If you add optional sync later, keep it in a separate module and behind
// an explicit opt-in, so the core experience never depends on it.

export function loadState(): LedgerState {
  if (typeof window === "undefined") return blankState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return blankState();
    const parsed = JSON.parse(raw);
    return { ...blankState(), ...parsed };
  } catch {
    return blankState();
  }
}

export function saveState(state: LedgerState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can fail (private browsing, quota). Fail silently rather
    // than interrupt the person's flow — the in-memory state still works
    // for the rest of the session.
  }
}
