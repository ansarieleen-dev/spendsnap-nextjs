"use client";

import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { catColor, CatIcon } from "@/lib/icons";
import { fmt } from "@/lib/helpers";
import { EmptyListIcon } from "@/lib/ui-icons";

export default function TxRows({ list, grouped }) {
  const { state } = useAppState();
  const { openTxModal } = useUI();
  const currency = state.settings.currency;

  if (list.length === 0) {
    return (
      <div className="empty">
        <EmptyListIcon />
        <div className="empty-title">No transactions yet</div>
        <div className="empty-sub">
          Tap the + button to snap your first expense, income, or investment.
        </div>
      </div>
    );
  }

  let lastDay = "";

  return (
    <>
      {list.map((t) => {
        const [color, tint] = catColor(t.category);
        const sign = t.type === "Income" ? "+" : t.type === "Investment" ? "" : "-";
        const cls = t.type === "Income" ? "pos" : t.type === "Investment" ? "inv" : "neg";
        const showDayLabel = grouped && t.date !== lastDay;
        if (grouped) lastDay = t.date;
        const dayLabel = showDayLabel
          ? new Date(t.date + "T00:00:00").toLocaleDateString("en-IN", {
              weekday: "short",
              day: "numeric",
              month: "short",
            })
          : null;

        return (
          <div key={t.id}>
            {showDayLabel && <div className="tx-daylabel">{dayLabel}</div>}
            <div className="tx-row" onClick={() => openTxModal(t.id)}>
              <div className="tx-icon" style={{ background: tint, color }}>
                <CatIcon category={t.category} />
              </div>
              <div className="tx-mid">
                <div className="tx-cat">{t.category}</div>
                <div className="tx-note">{t.note ? t.note : t.type}</div>
              </div>
              <div className="tx-right">
                <div className={`tx-amt ${cls} num`}>
                  {sign}
                  {fmt(t.amount, currency)}
                </div>
                <div className="tx-date">
                  {new Date(t.date + "T00:00:00").toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
