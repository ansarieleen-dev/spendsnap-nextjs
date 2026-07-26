"use client";

import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { CheckIcon } from "@/lib/ui-icons";

const PLAN_LABEL = { free: "Free", pro: "Pro", premium: "Premium" };

function ctaFor(plan, currentPlan) {
  if (plan === currentPlan) return "Current plan";
  if (plan === "free") return "Switch to Free";
  return `Upgrade to ${PLAN_LABEL[plan]}`;
}

export default function Pricing() {
  const { state, setBilling, setPlan } = useAppState();
  const { openUpgradeModal, toast } = useUI();
  const billing = state.settings.billing;
  const currentPlan = state.settings.plan;

  function handlePlanClick(plan) {
    if (plan === currentPlan) return;
    if (plan === "free") {
      setPlan("free");
      toast("Switched to Free plan");
      return;
    }
    openUpgradeModal(plan);
  }

  const proAmt = billing === "monthly" ? "₹149" : "₹124";
  const premiumAmt = billing === "monthly" ? "₹299" : "₹249";

  return (
    <section className="screen">
      <div className="section-title" style={{ marginTop: "16px" }}>
        Plans built for how you save
      </div>
      <div className="billing-toggle">
        <div className="seg" style={{ width: "220px" }}>
          <button
            className={billing === "monthly" ? "active" : ""}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            className={billing === "yearly" ? "active" : ""}
            onClick={() => setBilling("yearly")}
          >
            Yearly · save 17%
          </button>
        </div>
      </div>
      <div className="price-list">
        {/* Free */}
        <div className="card price-card">
          <div className="price-head">
            <div>
              <div className="price-name">Free</div>
              <div className="price-tag">For getting your habits in order</div>
            </div>
            <div className="price-amt">
              ₹0<span>/mo</span>
            </div>
          </div>
          <div className="price-feats">
            <div className="price-feat">
              <CheckIcon />
              Up to 100 transactions / month
            </div>
            <div className="price-feat">
              <CheckIcon />3 custom categories
            </div>
            <div className="price-feat">
              <CheckIcon />
              Dashboard + category chart
            </div>
            <div className="price-feat">
              <CheckIcon />
              CSV export, last 30 days
            </div>
          </div>
          <button
            className={`price-cta${currentPlan === "free" ? " current" : ""}`}
            disabled={currentPlan === "free"}
            onClick={() => handlePlanClick("free")}
          >
            {ctaFor("free", currentPlan)}
          </button>
        </div>

        {/* Pro */}
        <div className="card price-card featured">
          <div className="price-badge">POPULAR</div>
          <div className="price-head">
            <div>
              <div className="price-name">Pro</div>
              <div className="price-tag">For serious budget-keepers</div>
            </div>
            <div className="price-amt num">
              {proAmt}
              <span>/mo</span>
            </div>
          </div>
          <div className="price-feats">
            <div className="price-feat">
              <CheckIcon />
              Unlimited transactions & categories
            </div>
            <div className="price-feat">
              <CheckIcon />
              Full analytics + investment growth
            </div>
            <div className="price-feat">
              <CheckIcon />
              Unlimited budgets with alerts
            </div>
            <div className="price-feat">
              <CheckIcon />
              CSV & Markdown export, no limits
            </div>
          </div>
          <button
            className={`price-cta gold${currentPlan === "pro" ? " current" : ""}`}
            disabled={currentPlan === "pro"}
            onClick={() => handlePlanClick("pro")}
          >
            {ctaFor("pro", currentPlan)}
          </button>
        </div>

        {/* Premium */}
        <div className="card price-card">
          <div className="price-head">
            <div>
              <div className="price-name">Premium</div>
              <div className="price-tag">For your full financial picture</div>
            </div>
            <div className="price-amt num">
              {premiumAmt}
              <span>/mo</span>
            </div>
          </div>
          <div className="price-feats">
            <div className="price-feat">
              <CheckIcon />
              Everything in Pro
            </div>
            <div className="price-feat">
              <CheckIcon />
              Smart insights & next-month forecast
            </div>
            <div className="price-feat">
              <CheckIcon />
              Full health-score breakdown
            </div>
            <div className="price-feat">
              <CheckIcon />
              Priority support
            </div>
          </div>
          <button
            className={`price-cta${currentPlan === "premium" ? " current" : ""}`}
            disabled={currentPlan === "premium"}
            onClick={() => handlePlanClick("premium")}
          >
            {ctaFor("premium", currentPlan)}
          </button>
        </div>
      </div>
      <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", marginTop: "6px", lineHeight: 1.6 }}>
        This is a preview checkout — no card is charged. Connect Stripe or Razorpay in the backend to
        accept real payments (see README).
      </p>
    </section>
  );
}
