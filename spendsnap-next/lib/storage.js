import { DEFAULT_CATEGORIES } from "./icons";

export const STORAGE_KEY = "spendsnap_data_v1";

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function defaultState() {
  const t = [];
  const cats = ["Food", "Transport", "Salary", "Shopping", "Bills", "Investment", "Entertainment"];
  const types = {
    Food: "Expense",
    Transport: "Expense",
    Salary: "Income",
    Shopping: "Expense",
    Bills: "Expense",
    Investment: "Investment",
    Entertainment: "Expense",
  };
  const notes = {
    Food: "Weekend groceries",
    Transport: "Cab to office",
    Salary: "Monthly salary",
    Shopping: "New headphones",
    Bills: "Electricity bill",
    Investment: "Mutual fund SIP",
    Entertainment: "Movie night",
  };
  const amts = {
    Food: 1450,
    Transport: 320,
    Salary: 65000,
    Shopping: 2200,
    Bills: 1800,
    Investment: 5000,
    Entertainment: 600,
  };
  for (let i = 0; i < 14; i++) {
    const cat = cats[i % cats.length];
    const d = new Date();
    d.setDate(d.getDate() - i * 2 - 1);
    t.push({
      id: uid(),
      type: types[cat],
      amount: amts[cat] + Math.round(Math.random() * 200),
      category: cat,
      note: notes[cat],
      date: d.toISOString().slice(0, 10),
    });
  }
  return {
    settings: { theme: "light", currency: "\u20b9", plan: "free", billing: "monthly" },
    categories: [...DEFAULT_CATEGORIES],
    transactions: t,
    budgets: [
      { category: "Food", limit: 6000 },
      { category: "Shopping", limit: 4000 },
      { category: "Entertainment", limit: 2000 },
    ],
  };
}

export function loadState() {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed.transactions) return defaultState();
    return parsed;
  } catch (e) {
    return defaultState();
  }
}

export function persistState(state) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // storage unavailable (private mode, quota, etc.) — fail silently like the original
  }
}
