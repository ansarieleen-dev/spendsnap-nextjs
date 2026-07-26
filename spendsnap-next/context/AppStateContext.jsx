"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { loadState, persistState, uid, todayISO } from "@/lib/storage";

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  // Lazily hydrate on mount so server and first client render match
  // (SSR always renders the default-shaped state; real data — which
  // may include randomized seed amounts — is swapped in after mount).
  const [state, setState] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const isFirstPersist = useRef(true);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || !state) return;
    if (isFirstPersist.current) {
      isFirstPersist.current = false;
      return;
    }
    persistState(state);
  }, [state, hydrated]);

  // apply the theme attribute to <html> whenever it changes
  useEffect(() => {
    if (!state) return;
    document.documentElement.setAttribute("data-theme", state.settings.theme);
  }, [state?.settings.theme]);

  const toggleTheme = useCallback(() => {
    setState((s) => ({
      ...s,
      settings: { ...s.settings, theme: s.settings.theme === "dark" ? "light" : "dark" },
    }));
  }, []);

  const setCurrency = useCallback((currency) => {
    setState((s) => ({ ...s, settings: { ...s.settings, currency } }));
  }, []);

  const setPlan = useCallback((plan) => {
    setState((s) => ({ ...s, settings: { ...s.settings, plan } }));
  }, []);

  const setBilling = useCallback((billing) => {
    setState((s) => ({ ...s, settings: { ...s.settings, billing } }));
  }, []);

  const addTransaction = useCallback((tx) => {
    setState((s) => ({
      ...s,
      transactions: [...s.transactions, { id: uid(), ...tx }],
    }));
  }, []);

  const updateTransaction = useCallback((id, patch) => {
    setState((s) => ({
      ...s,
      transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setState((s) => ({
      ...s,
      transactions: s.transactions.filter((t) => t.id !== id),
    }));
  }, []);

  const setBudget = useCallback((category, limit) => {
    setState((s) => {
      const idx = s.budgets.findIndex((b) => b.category === category);
      const budgets = [...s.budgets];
      if (idx >= 0) budgets[idx] = { ...budgets[idx], limit };
      else budgets.push({ category, limit });
      return { ...s, budgets };
    });
  }, []);

  const clearAllData = useCallback(() => {
    setState((s) => ({ ...s, transactions: [], budgets: [] }));
  }, []);

  const value = {
    state,
    hydrated,
    toggleTheme,
    setCurrency,
    setPlan,
    setBilling,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setBudget,
    clearAllData,
    todayISO,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within an AppStateProvider");
  return ctx;
}
