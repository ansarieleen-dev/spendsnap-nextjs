"use client";

import { useUI } from "@/context/UIContext";
import { DashboardIcon, TransactionsIcon, AnalyticsIcon, BudgetsIcon, SettingsIcon } from "@/lib/ui-icons";

const NAV_ITEMS = [
  { key: "dashboard", label: "Home", Icon: DashboardIcon },
  { key: "transactions", label: "Activity", Icon: TransactionsIcon },
  { key: "analytics", label: "Insights", Icon: AnalyticsIcon },
  { key: "budgets", label: "Budgets", Icon: BudgetsIcon },
  { key: "settings", label: "More", Icon: SettingsIcon },
];

export default function BottomNav() {
  const { currentScreen, goTo } = useUI();

  return (
    <nav className="bottomnav">
      {NAV_ITEMS.map(({ key, label, Icon }) => (
        <button
          key={key}
          className={`nav-btn${currentScreen === key ? " active" : ""}`}
          onClick={() => goTo(key)}
        >
          <Icon />
          {label}
        </button>
      ))}
    </nav>
  );
}
