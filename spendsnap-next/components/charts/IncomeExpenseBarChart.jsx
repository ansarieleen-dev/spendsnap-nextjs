"use client";

import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export default function IncomeExpenseBarChart({ labels, incomeArr, expenseArr }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          { label: "Income", data: incomeArr, backgroundColor: "#1F6F5C", borderRadius: 6 },
          { label: "Expense", data: expenseArr, backgroundColor: "#C24C36", borderRadius: 6 },
        ],
      },
      options: {
        plugins: { legend: { position: "bottom", labels: { boxWidth: 8, font: { size: 10 } } } },
        scales: { x: { grid: { display: false } }, y: { grid: { color: "rgba(128,128,128,.15)" } } },
      },
    });
    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(labels), JSON.stringify(incomeArr), JSON.stringify(expenseArr)]);

  return <canvas ref={canvasRef} />;
}
