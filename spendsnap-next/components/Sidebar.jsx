"use client";

import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { BrandMarkIcon, DashboardIcon, TransactionsIcon, AnalyticsIcon, BudgetsIcon, PricingIcon, SettingsIcon } from "@/lib/ui-icons";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", Icon: DashboardIcon },
  { key: "transactions", label: "Transactions", Icon: TransactionsIcon },
  { key: "analytics", label: "Analytics", Icon: AnalyticsIcon },
  { key: "budgets", label: "Budgets", Icon: BudgetsIcon },
  { key: "pricing", label: "Pricing", Icon: PricingIcon },
  { key: "settings", label: "Settings", Icon: SettingsIcon },
];

export default function Sidebar() {
  const { state } = useAppState();
  const { currentScreen, goTo } = useUI();

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <BrandMarkIcon />
        </div>
        <span className="brand-name">SpendSnap</span>
      </div>
      <nav className="side-nav">
        {NAV_ITEMS.map(({ key, label, Icon }) => (
          <button
            key={key}
            className={`side-link${currentScreen === key ? " active" : ""}`}
            onClick={() => goTo(key)}
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>
      <div className="sidebar-foot">
        <div className="plan-chip">{state.settings.plan.toUpperCase()} PLAN</div>
      </div>
    </aside>
  );
}
