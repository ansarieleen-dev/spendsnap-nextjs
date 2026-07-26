"use client";

import { useUI } from "@/context/UIContext";
import { LockIcon } from "@/lib/ui-icons";

export default function LockOverlay({ title, sub }) {
  const { goTo } = useUI();
  return (
    <div className="lock-overlay">
      <div className="lock-icon">
        <LockIcon />
      </div>
      <div className="lock-title">{title}</div>
      <div className="lock-sub">{sub}</div>
      <button className="btn-gold" onClick={() => goTo("pricing")}>
        See plans
      </button>
    </div>
  );
}
