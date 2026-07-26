export function fmt(n, currency) {
  const sign = n < 0 ? "-" : "";
  return sign + currency + Math.abs(Math.round(n)).toLocaleString("en-IN");
}

export function monthKey(dateStr) {
  return dateStr.slice(0, 7);
}

export function isThisMonth(dateStr) {
  return monthKey(dateStr) === monthKey(new Date().toISOString().slice(0, 10));
}

export function totals(list) {
  let income = 0,
    expense = 0,
    invest = 0;
  list.forEach((t) => {
    if (t.type === "Income") income += t.amount;
    else if (t.type === "Expense") expense += t.amount;
    else if (t.type === "Investment") invest += t.amount;
  });
  return { income, expense, invest, balance: income - expense - invest };
}

export function healthScore(transactions) {
  const monthTx = transactions.filter((t) => isThisMonth(t.date));
  const { income, expense, invest } = totals(monthTx);
  if (income <= 0) return 35;
  const savingsRate = Math.max(0, (income - expense) / income);
  const investRate = Math.min(0.3, invest / income);
  const score = savingsRate * 70 + (investRate / 0.3) * 20 + 10;
  return Math.max(5, Math.min(100, Math.round(score)));
}

export function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export function computeInsights(transactions, currency) {
  const monthTx = transactions.filter((t) => isThisMonth(t.date));
  const byCat = {};
  monthTx
    .filter((t) => t.type === "Expense")
    .forEach((t) => (byCat[t.category] = (byCat[t.category] || 0) + t.amount));
  const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const insights = [];
  if (sorted.length) {
    insights.push({
      icon: "\ud83d\udcca",
      text: `Your biggest expense category this month is <b>${sorted[0][0]}</b> at ${fmt(sorted[0][1], currency)}.`,
    });
  }
  const m = totals(monthTx);
  if (m.income > 0) {
    const rate = Math.round(((m.income - m.expense - m.invest) / m.income) * 100);
    if (rate < 0)
      insights.push({
        icon: "\u26a0\ufe0f",
        text: `You're spending more than you earn this month — expenses exceed income by ${fmt(
          Math.abs(m.income - m.expense - m.invest),
          currency
        )}.`,
      });
    else if (rate < 15)
      insights.push({
        icon: "\ud83d\udca1",
        text: `You're saving ${rate}% of income. Aim for 20%+ by trimming your top category.`,
      });
    else
      insights.push({
        icon: "\u2705",
        text: `Great pace — you're saving ${rate}% of income this month.`,
      });
  }
  if (m.invest === 0)
    insights.push({
      icon: "\ud83c\udf31",
      text: `No investments logged this month. Even a small recurring SIP compounds meaningfully over time.`,
    });
  return insights;
}

export function isPro(plan) {
  return plan === "pro" || plan === "premium";
}
export function isPremium(plan) {
  return plan === "premium";
}

export function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportCSV(transactions) {
  const rows = [["Date", "Type", "Category", "Amount", "Note"]];
  transactions.forEach((t) =>
    rows.push([t.date, t.type, t.category, t.amount, (t.note || "").replace(/,/g, ";")])
  );
  const csv = rows.map((r) => r.join(",")).join("\n");
  downloadBlob(csv, "spendsnap-transactions.csv", "text/csv");
}

export function exportMarkdown(transactions, currency) {
  const monthTx = transactions.filter((t) => isThisMonth(t.date));
  const m = totals(monthTx);
  let md = `# SpendSnap Report\n\nGenerated ${new Date().toLocaleDateString()}\n\n## This month\n- Income: ${fmt(
    m.income,
    currency
  )}\n- Expense: ${fmt(m.expense, currency)}\n- Invested: ${fmt(m.invest, currency)}\n- Balance: ${fmt(
    m.balance,
    currency
  )}\n\n## Transactions\n\n| Date | Type | Category | Amount | Note |\n|---|---|---|---|---|\n`;
  [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .forEach((t) => {
      md += `| ${t.date} | ${t.type} | ${t.category} | ${fmt(t.amount, currency)} | ${t.note || ""} |\n`;
    });
  downloadBlob(md, "spendsnap-report.md", "text/markdown");
}
