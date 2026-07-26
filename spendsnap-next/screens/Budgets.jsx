"use client";

import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { catColor, CatIcon } from "@/lib/icons";
import { fmt, isThisMonth } from "@/lib/helpers";
import { EmptyCircleIcon } from "@/lib/ui-icons";

export default function Budgets() {
  const { state } = useAppState();
  const { openBudgetModal } = useUI();
  const currency = state.settings.currency;

  const spent = useMemo(() => {
    const monthTx = state.transactions.filter((t) => isThisMonth(t.date) && t.type === "Expense");
    const map = {};
    monthTx.forEach((t) => (map[t.category] = (map[t.category] || 0) + t.amount));
    return map;
  }, [state.transactions]);

  return (
    <section className="screen">
      <div className="section-title" style={{ marginTop: "16px" }}>
        Budgets{" "}
        <a
          className="link"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openBudgetModal(null);
          }}
        >
          + Add budget
        </a>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {state.budgets.length === 0 ? (
          <div className="card">
            <div className="empty">
              <EmptyCircleIcon />
              <div className="empty-title">No budgets set</div>
              <div className="empty-sub">Add a monthly limit for any category to track overspending.</div>
            </div>
          </div>
        ) : (
          state.budgets.map((b) => {
            const s = spent[b.category] || 0;
            const pct = Math.min(100, Math.round((s / b.limit) * 100));
            const over = s > b.limit;
            const [color] = catColor(b.category);
            return (
              <div
                className="card budget-item"
                key={b.category}
                onClick={() => openBudgetModal(b.category)}
              >
                <div className="budget-top">
                  <div className="budget-cat">
                    <span style={{ color }}>
                      <CatIcon category={b.category} />
                    </span>
                    {b.category}
                  </div>
                  {over ? (
                    <span className="badge-over">Over budget</span>
                  ) : (
                    <span className="budget-nums">{pct}%</span>
                  )}
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${pct}%`, background: over ? "var(--rose)" : color }}
                  />
                </div>
                <div className="budget-nums">
                  {fmt(s, currency)} of {fmt(b.limit, currency)}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
