"use client";

import { useAppState } from "@/context/AppStateContext";
import { BrandMarkIcon, SunMoonIcon } from "@/lib/ui-icons";

export default function TopBar() {
  const { state, toggleTheme } = useAppState();
  const isDark = state.settings.theme === "dark";

  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-mark">
          <BrandMarkIcon />
        </div>
        <span className="brand-name">SpendSnap</span>
      </div>
      <div className="topbar-actions">
        <div className="plan-chip">{state.settings.plan.toUpperCase()}</div>
        <button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>
          <SunMoonIcon dark={isDark} />
        </button>
      </div>
    </div>
  );
}
