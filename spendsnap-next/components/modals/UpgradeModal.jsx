"use client";

import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { CloseIcon } from "@/lib/ui-icons";

export default function UpgradeModal() {
  const { setPlan } = useAppState();
  const { upgradeModal, closeUpgradeModal, toast } = useUI();
  const { open, pendingPlan } = upgradeModal;

  const planLabel = pendingPlan ? pendingPlan.charAt(0).toUpperCase() + pendingPlan.slice(1) : "";

  function handleConfirm() {
    if (!pendingPlan) return;
    setPlan(pendingPlan);
    closeUpgradeModal();
    toast(`Upgraded to ${planLabel} (preview)`);
  }

  return (
    <div
      className={`modal-backdrop center${open ? " open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeUpgradeModal();
      }}
    >
      <div className="modal-sheet" style={{ borderRadius: "24px" }}>
        <div className="modal-head">
          <div className="modal-title">Upgrade to {planLabel}</div>
          <button className="icon-btn" onClick={closeUpgradeModal}>
            <CloseIcon />
          </button>
        </div>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>
          This preview simulates the upgrade locally so you can try premium features. No payment is
          collected. Wiring this to Stripe or Razorpay is covered in the README.
        </p>
        <div className="btn-row">
          <button className="btn primary" onClick={handleConfirm}>
            Simulate upgrade
          </button>
        </div>
      </div>
    </div>
  );
}
