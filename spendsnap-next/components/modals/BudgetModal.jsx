"use client";

import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { CloseIcon } from "@/lib/ui-icons";

export default function BudgetModal() {
  const { state, setBudget } = useAppState();
  const { budgetModal, closeBudgetModal, toast } = useUI();
  const { open, editCategory } = budgetModal;

  const [category, setCategory] = useState(state.categories[0]);
  const [limit, setLimit] = useState("");

  useEffect(() => {
    if (!open) return;
    if (editCategory) {
      const existing = state.budgets.find((b) => b.category === editCategory);
      setCategory(editCategory);
      setLimit(existing ? String(existing.limit) : "");
    } else {
      setCategory(state.categories[0]);
      setLimit("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editCategory]);

  function handleSave() {
    const limitNum = parseFloat(limit);
    if (!limitNum || limitNum <= 0) {
      toast("Enter a valid limit");
      return;
    }
    setBudget(category, limitNum);
    closeBudgetModal();
    toast("Budget saved");
  }

  return (
    <div
      className={`modal-backdrop${open ? " open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBudgetModal();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-handle" />
        <div className="modal-head">
          <div className="modal-title">Set a budget</div>
          <button className="icon-btn" onClick={closeBudgetModal}>
            <CloseIcon />
          </button>
        </div>
        <div className="field">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {state.categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Monthly limit</label>
          <input
            type="number"
            placeholder="e.g. 5000"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
          />
        </div>
        <div className="btn-row">
          <button className="btn primary" onClick={handleSave}>
            Save budget
          </button>
        </div>
      </div>
    </div>
  );
}
