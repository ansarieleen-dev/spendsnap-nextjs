"use client";

import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import TxRows from "@/components/TxRows";
import LockOverlay from "@/components/LockOverlay";
import { fmt, totals, healthScore, greeting, computeInsights, isPremium } from "@/lib/helpers";
import { isThisMonth } from "@/lib/helpers";
import { ArrowDownIcon, InvestArrowIcon, PlusIcon } from "@/lib/ui-icons";

export default function Dashboard() {
  const { state } = useAppState();
  const { openTxModal, goTo } = useUI();
  const currency = state.settings.currency;
  const plan = state.settings.plan;

  const monthTx = useMemo(
    () => state.transactions.filter((t) => isThisMonth(t.date)),
    [state.transactions]
  );
  const all = totals(state.transactions);
  const m = totals(monthTx);
  const rate = m.income > 0 ? Math.max(0, Math.round(((m.income - m.expense - m.invest) / m.income) * 100)) : 0;
  const score = healthScore(state.transactions);
  const circumference = 314;
  const offset = circumference - (score / 100) * circumference;
  const gaugeLabel = score >= 75 ? "Thriving" : score >= 50 ? "On track" : score >= 30 ? "Needs attention" : "At risk";

  const recent = useMemo(
    () => [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [state.transactions]
  );

  const premium = isPremium(plan);
  const insights = useMemo(() => computeInsights(state.transactions, currency), [state.transactions, currency]);
  const visibleInsights = premium ? insights : insights.slice(0, 1);

  return (
    <section className="screen">
      <div className="dash-grid">
        <div>
          <div className="card hero-card">
            <div className="hero-top">
              <div>
                <div className="hero-label">{greeting()}</div>
                <div className="hero-amount num">{fmt(all.balance, currency)}</div>
                <div className="hero-sub">Total balance</div>
              </div>
              <div className="hero-savings">💚 {rate}% saved</div>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-label">
                  <span className="dot dot-income" />
                  Income
                </div>
                <div className="hero-stat-val num">{fmt(m.income, currency)}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-label">
                  <span className="dot dot-expense" />
                  Expense
                </div>
                <div className="hero-stat-val num">{fmt(m.expense, currency)}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-label">
                  <span className="dot dot-invest" />
                  Invested
                </div>
                <div className="hero-stat-val num">{fmt(m.invest, currency)}</div>
              </div>
            </div>
          </div>

          <div className="section-title">
            Recent activity{" "}
            <a
              className="link"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                goTo("transactions");
              }}
            >
              See all
            </a>
          </div>
          <div className="card tx-list">
            <TxRows list={recent} grouped={false} />
          </div>
        </div>

        <div>
          <div className="grid-2">
            <div className="card gauge-card">
              <div className="quick-title">Health score</div>
              <div className="gauge-wrap">
                <svg viewBox="0 0 120 120" width="112" height="112">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--surface-2)" strokeWidth="10" />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="url(#gaugeGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="314"
                    strokeDashoffset={offset}
                    transform="rotate(-90 60 60)"
                    style={{ transition: "stroke-dashoffset .6s ease" }}
                  />
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="var(--gold)" />
                      <stop offset="100%" stopColor="var(--jade)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="gauge-score">
                  <div className="n">{score}</div>
                  <div className="l">out of 100</div>
                </div>
              </div>
              <div className="gauge-label">{gaugeLabel}</div>
            </div>
            <div className="card quick-card">
              <div className="quick-title">Quick add</div>
              <button className="quick-btn" onClick={() => openTxModal(null, "Expense")}>
                <span className="qi" style={{ background: "var(--rose-tint)", color: "var(--rose)" }}>
                  <PlusIcon />
                </span>
                Expense
              </button>
              <button className="quick-btn" onClick={() => openTxModal(null, "Income")}>
                <span className="qi" style={{ background: "var(--jade-tint)", color: "var(--jade)" }}>
                  <ArrowDownIcon />
                </span>
                Income
              </button>
              <button className="quick-btn" onClick={() => openTxModal(null, "Investment")}>
                <span className="qi" style={{ background: "var(--slate-tint)", color: "var(--slate)" }}>
                  <InvestArrowIcon />
                </span>
                Investment
              </button>
            </div>
          </div>

          <div className="section-title">
            Smart insights <span className="plan-chip" style={{ fontSize: "9.5px" }}>PREMIUM</span>
          </div>
          <div className="card lock-wrap" style={{ padding: "14px" }}>
            <div>
              {visibleInsights.map((i, idx) => (
                <div className="insight-item" key={idx}>
                  <div className="insight-ico">{i.icon}</div>
                  <div className="insight-text" dangerouslySetInnerHTML={{ __html: i.text }} />
                </div>
              ))}
            </div>
            {!premium && (
              <LockOverlay
                title="Unlock all insights"
                sub="Premium reveals your full spending patterns and forecasts."
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
