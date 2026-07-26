"use client";

import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";
import LockOverlay from "@/components/LockOverlay";
import CategoryDoughnutChart from "@/components/charts/CategoryDoughnutChart";
import IncomeExpenseBarChart from "@/components/charts/IncomeExpenseBarChart";
import InvestmentLineChart from "@/components/charts/InvestmentLineChart";
import { catColor } from "@/lib/icons";
import { fmt, isThisMonth, monthKey, isPro, isPremium, exportCSV, exportMarkdown } from "@/lib/helpers";
import { useUI } from "@/context/UIContext";

export default function Analytics() {
  const { state } = useAppState();
  const { toast } = useUI();
  const currency = state.settings.currency;
  const plan = state.settings.plan;
  const pro = isPro(plan);
  const premium = isPremium(plan);

  const { labels, data, colors } = useMemo(() => {
    const monthTx = state.transactions.filter((t) => isThisMonth(t.date) && t.type === "Expense");
    const byCat = {};
    monthTx.forEach((t) => (byCat[t.category] = (byCat[t.category] || 0) + t.amount));
    const labels = Object.keys(byCat);
    const data = Object.values(byCat);
    const colors = labels.map((l) => catColor(l)[0]);
    return { labels, data, colors };
  }, [state.transactions]);

  const months = useMemo(() => {
    const arr = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      arr.push(d.toISOString().slice(0, 7));
    }
    return arr;
  }, []);

  const monthLabels = useMemo(
    () => months.map((m) => new Date(m + "-01").toLocaleDateString("en-IN", { month: "short" })),
    [months]
  );

  const incomeArr = useMemo(
    () =>
      months.map((m) =>
        state.transactions
          .filter((t) => t.type === "Income" && monthKey(t.date) === m)
          .reduce((s, t) => s + t.amount, 0)
      ),
    [months, state.transactions]
  );
  const expenseArr = useMemo(
    () =>
      months.map((m) =>
        state.transactions
          .filter((t) => t.type === "Expense" && monthKey(t.date) === m)
          .reduce((s, t) => s + t.amount, 0)
      ),
    [months, state.transactions]
  );
  const investArr = useMemo(() => {
    let running = 0;
    return months.map((m) => {
      running += state.transactions
        .filter((t) => t.type === "Investment" && monthKey(t.date) === m)
        .reduce((s, t) => s + t.amount, 0);
      return running;
    });
  }, [months, state.transactions]);

  const forecast = useMemo(() => {
    const recentExpense = expenseArr.slice(-3);
    const nonZeroCount = recentExpense.filter((v) => v > 0).length || 1;
    const avg = recentExpense.reduce((a, b) => a + b, 0) / nonZeroCount;
    return Math.round(avg);
  }, [expenseArr]);

  return (
    <section className="screen">
      <div className="section-title" style={{ marginTop: "16px" }}>
        Analytics
      </div>
      <div className="two-col">
        <div>
          <div className="card chart-card">
            <div className="quick-title" style={{ marginBottom: "10px" }}>
              Spending by category
            </div>
            {labels.length === 0 ? (
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                No expenses logged this month yet.
              </span>
            ) : (
              <>
                <CategoryDoughnutChart labels={labels} data={data} colors={colors} />
                <div className="legend-row">
                  {labels.map((l, i) => (
                    <div className="legend-item" key={l}>
                      <span className="legend-dot" style={{ background: colors[i] }} />
                      {l}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="card chart-card" style={{ marginTop: "14px" }}>
            <div className="quick-title" style={{ marginBottom: "10px" }}>
              Income vs expense (6 months)
            </div>
            <IncomeExpenseBarChart labels={monthLabels} incomeArr={incomeArr} expenseArr={expenseArr} />
          </div>
        </div>
        <div>
          <div className="card chart-card lock-wrap">
            <div className="quick-title" style={{ marginBottom: "10px" }}>
              Investment growth
            </div>
            {pro && <InvestmentLineChart labels={monthLabels} investArr={investArr} />}
            {!pro && (
              <LockOverlay
                title="Track your investment growth"
                sub="Upgrade to Pro to see cumulative growth over time."
              />
            )}
          </div>
          <div className="card chart-card lock-wrap" style={{ marginTop: "14px" }}>
            <div className="quick-title" style={{ marginBottom: "6px" }}>
              Next-month forecast{" "}
              <span className="plan-chip" style={{ fontSize: "9px" }}>
                PREMIUM
              </span>
            </div>
            {premium && (
              <div style={{ padding: "6px 2px" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 600 }}>
                  {fmt(forecast, currency)}
                </div>
                <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginTop: "4px" }}>
                  Estimated expenses next month, based on your last 3 months&apos; average.
                </div>
              </div>
            )}
            {!premium && (
              <LockOverlay
                title="See next month's forecast"
                sub="Premium projects your likely spend from recent trends."
              />
            )}
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
            <button
              className="btn"
              onClick={() => {
                exportCSV(state.transactions);
                toast("CSV exported");
              }}
            >
              Export CSV
            </button>
            <button
              className="btn"
              onClick={() => {
                exportMarkdown(state.transactions, currency);
                toast("Markdown report exported");
              }}
            >
              Export Markdown
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
