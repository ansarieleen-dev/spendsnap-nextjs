"use client";

import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { useUI } from "@/context/UIContext";
import { catColor, CatIcon } from "@/lib/icons";
import { isThisMonth, isPro } from "@/lib/helpers";
import { todayISO } from "@/lib/storage";
import { CloseIcon } from "@/lib/ui-icons";

const TYPES = ["Expense", "Income", "Investment"];

export default function TransactionModal() {
  const { state, addTransaction, updateTransaction, deleteTransaction } = useAppState();
  const { txModal, closeTxModal, toast, goTo } = useUI();
  const { open, editId, presetType } = txModal;

  const editing = editId ? state.transactions.find((t) => t.id === editId) : null;

  const [type, setType] = useState("Expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(state.categories[0]);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(todayISO());

  useEffect(() => {
    if (!open) return;
    if (editing) {
      setType(editing.type);
      setAmount(String(editing.amount));
      setCategory(editing.category);
      setNote(editing.note || "");
      setDate(editing.date);
    } else {
      setType(presetType || "Expense");
      setAmount("");
      setCategory(state.categories[0]);
      setNote("");
      setDate(todayISO());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editId, presetType]);

  function handleSave() {
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) {
      toast("Enter a valid amount");
      return;
    }

    if (!isPro(state.settings.plan) && !editId) {
      const monthCount = state.transactions.filter((t) => isThisMonth(t.date)).length;
      if (monthCount >= 100) {
        toast("Free plan limit reached — upgrade for unlimited transactions");
        closeTxModal();
        goTo("pricing");
        return;
      }
    }

    if (editId) {
      updateTransaction(editId, { type, amount: amt, category, note: note.trim(), date });
      toast("Transaction updated");
    } else {
      addTransaction({ type, amount: amt, category, note: note.trim(), date });
      toast("Transaction added");
    }
    closeTxModal();
  }

  function handleDelete() {
    if (!editId) return;
    deleteTransaction(editId);
    closeTxModal();
    toast("Transaction deleted");
  }

  return (
    <div
      className={`modal-backdrop${open ? " open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeTxModal();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-handle" />
        <div className="modal-head">
          <div className="modal-title">{editing ? "Edit transaction" : "Add transaction"}</div>
          <button className="icon-btn" onClick={closeTxModal}>
            <CloseIcon />
          </button>
        </div>
        <div className="type-toggle">
          {TYPES.map((t) => (
            <button key={t} className={type === t ? "active" : ""} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="field" style={{ marginTop: "14px" }}>
          <label>Amount</label>
          <input
            type="number"
            inputMode="decimal"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Category</label>
          <div className="cat-grid">
            {state.categories.map((c) => {
              const [color, tint] = catColor(c);
              return (
                <button
                  key={c}
                  type="button"
                  className={`cat-pick${category === c ? " active" : ""}`}
                  onClick={() => setCategory(c)}
                >
                  <span className="ci" style={{ background: tint, color }}>
                    <CatIcon category={c} />
                  </span>
                  {c}
                </button>
              );
            })}
          </div>
        </div>
        <div className="field">
          <label>Note (optional)</label>
          <textarea
            placeholder="What was this for?"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="btn-row">
          {editing && (
            <button className="btn danger" onClick={handleDelete}>
              Delete
            </button>
          )}
          <button className="btn primary" onClick={handleSave}>
            Save transaction
          </button>
        </div>
      </div>
    </div>
  );
}
