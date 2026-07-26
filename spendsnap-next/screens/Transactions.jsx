"use client";

import { useMemo, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import TxRows from "@/components/TxRows";
import { SearchIcon } from "@/lib/ui-icons";

const TYPE_CHIPS = ["All", "Expense", "Income", "Investment"];

export default function Transactions() {
  const { state } = useAppState();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = state.transactions.filter((t) => {
      if (typeFilter !== "All" && t.type !== typeFilter) return false;
      if (catFilter !== "All" && t.category !== catFilter) return false;
      if (q && !(t.category.toLowerCase().includes(q) || (t.note || "").toLowerCase().includes(q))) return false;
      return true;
    });
    list = [...list];
    if (sort === "newest") list.sort((a, b) => b.date.localeCompare(a.date));
    else if (sort === "oldest") list.sort((a, b) => a.date.localeCompare(b.date));
    else if (sort === "amount") list.sort((a, b) => b.amount - a.amount);
    return list;
  }, [state.transactions, search, typeFilter, catFilter, sort]);

  return (
    <section className="screen">
      <div className="section-title" style={{ marginTop: "16px" }}>
        Transactions
      </div>
      <div className="search-bar">
        <SearchIcon />
        <input
          placeholder="Search notes or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="chip-row">
        {TYPE_CHIPS.map((type) => (
          <button
            key={type}
            className={`chip${typeFilter === type ? " active" : ""}`}
            onClick={() => setTypeFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>
      <div className="filter-row" style={{ marginTop: "10px" }}>
        <select className="select-mini" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
          <option value="All">All categories</option>
          {state.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select className="select-mini" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="amount">Amount: high to low</option>
        </select>
      </div>
      <div className="card tx-list" style={{ marginTop: "12px" }}>
        <TxRows list={filtered} grouped={true} />
      </div>
    </section>
  );
}
