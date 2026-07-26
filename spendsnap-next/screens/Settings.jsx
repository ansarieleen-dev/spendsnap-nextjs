"use client";

import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { exportCSV } from "@/lib/helpers";
import { ExportIcon, TrashIcon } from "@/lib/ui-icons";

const CURRENCIES = [
  { value: "₹", label: "₹ INR" },
  { value: "$", label: "$ USD" },
  { value: "€", label: "€ EUR" },
  { value: "£", label: "£ GBP" },
  { value: "¥", label: "¥ JPY" },
];

export default function Settings() {
  const { state, toggleTheme, setCurrency, clearAllData } = useAppState();
  const { goTo, toast } = useUI();
  const plan = state.settings.plan;
  const isDark = state.settings.theme === "dark";

  const planSub =
    plan === "free"
      ? "Free — upgrade for full analytics"
      : plan === "pro"
      ? "Pro — full analytics unlocked"
      : "Premium — everything unlocked";

  function handleClear() {
    if (typeof window !== "undefined" && window.confirm(
      "This will permanently remove all transactions and budgets. Continue?"
    )) {
      clearAllData();
      toast("All data cleared");
    }
  }

  return (
    <section className="screen">
      <div className="section-title" style={{ marginTop: "16px" }}>
        Settings
      </div>
      <div className="card" style={{ padding: "6px 14px" }}>
        <div className="setting-row">
          <div>
            <div className="setting-label">Dark mode</div>
            <div className="setting-sub">Easier on the eyes at night</div>
          </div>
          <button className={`switch${isDark ? " on" : ""}`} onClick={toggleTheme} />
        </div>
        <div className="setting-row">
          <div>
            <div className="setting-label">Currency</div>
            <div className="setting-sub">Applies across the app</div>
          </div>
          <select
            className="select-mini"
            value={state.settings.currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {CURRENCIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="setting-row">
          <div>
            <div className="setting-label">Current plan</div>
            <div className="setting-sub">{planSub}</div>
          </div>
          <button className="btn" style={{ flex: "none", padding: "8px 14px" }} onClick={() => goTo("pricing")}>
            Manage
          </button>
        </div>
      </div>

      <div className="section-title">Data</div>
      <div className="card" style={{ padding: "6px 14px" }}>
        <div className="setting-row">
          <div>
            <div className="setting-label">Export all data</div>
            <div className="setting-sub">Download everything as CSV</div>
          </div>
          <button
            className="icon-btn"
            onClick={() => {
              exportCSV(state.transactions);
              toast("CSV exported");
            }}
          >
            <ExportIcon />
          </button>
        </div>
        <div className="setting-row">
          <div>
            <div className="setting-label">Clear all data</div>
            <div className="setting-sub">Removes transactions &amp; budgets</div>
          </div>
          <button className="icon-btn" style={{ color: "var(--rose)" }} onClick={handleClear}>
            <TrashIcon />
          </button>
        </div>
      </div>

      <div className="section-title">About</div>
      <div className="card" style={{ padding: "16px", fontSize: "12px", color: "var(--text-muted)", lineHeight: 1.7 }}>
        SpendSnap runs entirely on your device — your data is stored in this browser&apos;s local
        storage and never leaves it. See the included README for how to connect a real backend,
        database, and payment provider.
      </div>
    </section>
  );
}
