"use client";

import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Fab from "@/components/Fab";
import Toast from "@/components/Toast";
import TransactionModal from "@/components/modals/TransactionModal";
import BudgetModal from "@/components/modals/BudgetModal";
import UpgradeModal from "@/components/modals/UpgradeModal";
import Dashboard from "@/screens/Dashboard";
import Transactions from "@/screens/Transactions";
import Analytics from "@/screens/Analytics";
import Budgets from "@/screens/Budgets";
import Pricing from "@/screens/Pricing";
import Settings from "@/screens/Settings";

const SCREEN_COMPONENTS = {
  dashboard: Dashboard,
  transactions: Transactions,
  analytics: Analytics,
  budgets: Budgets,
  pricing: Pricing,
  settings: Settings,
};

export default function AppShell() {
  const { state, hydrated } = useAppState();
  const { currentScreen } = useUI();

  if (!hydrated || !state) {
    // Avoids an SSR/client mismatch flash while localStorage hydrates.
    return <div style={{ minHeight: "100vh", background: "var(--bg)" }} />;
  }

  const ActiveScreen = SCREEN_COMPONENTS[currentScreen] || Dashboard;

  return (
    <div className="shell">
      <Sidebar />
      <div className="main-col">
        <div className="app">
          <TopBar />
          <ActiveScreen />
        </div>
      </div>

      <Fab />
      <BottomNav />

      <TransactionModal />
      <BudgetModal />
      <UpgradeModal />

      <Toast />
    </div>
  );
}
