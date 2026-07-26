"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

const UIContext = createContext(null);

export const SCREENS = ["dashboard", "transactions", "analytics", "budgets", "pricing", "settings"];

export function UIProvider({ children }) {
  const [currentScreen, setCurrentScreen] = useState("dashboard");
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);

  const [txModal, setTxModal] = useState({ open: false, editId: null, presetType: null });
  const [budgetModal, setBudgetModal] = useState({ open: false, editCategory: null });
  const [upgradeModal, setUpgradeModal] = useState({ open: false, pendingPlan: null });

  const goTo = useCallback((name) => {
    setCurrentScreen(name);
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  }, []);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2200);
  }, []);

  const openTxModal = useCallback((editId = null, presetType = null) => {
    setTxModal({ open: true, editId, presetType });
  }, []);
  const closeTxModal = useCallback(() => setTxModal((m) => ({ ...m, open: false })), []);

  const openBudgetModal = useCallback((editCategory = null) => {
    setBudgetModal({ open: true, editCategory });
  }, []);
  const closeBudgetModal = useCallback(() => setBudgetModal((m) => ({ ...m, open: false })), []);

  const openUpgradeModal = useCallback((pendingPlan) => {
    setUpgradeModal({ open: true, pendingPlan });
  }, []);
  const closeUpgradeModal = useCallback(() => setUpgradeModal((m) => ({ ...m, open: false })), []);

  const value = {
    currentScreen,
    goTo,
    toastMsg,
    toastShow,
    toast,
    txModal,
    openTxModal,
    closeTxModal,
    budgetModal,
    openBudgetModal,
    closeBudgetModal,
    upgradeModal,
    openUpgradeModal,
    closeUpgradeModal,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within a UIProvider");
  return ctx;
}
