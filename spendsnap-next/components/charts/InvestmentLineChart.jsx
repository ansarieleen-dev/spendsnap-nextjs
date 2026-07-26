"use client";

import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export default function InvestmentLineChart({ labels, investArr }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Cumulative invested",
            data: investArr,
            borderColor: "#3E5E8C",
            backgroundColor: "rgba(62,94,140,.12)",
            fill: true,
            tension: 0.35,
            pointRadius: 3,
          },
        ],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { x: { grid: { display: false } }, y: { grid: { color: "rgba(128,128,128,.15)" } } },
      },
    });
    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(labels), JSON.stringify(investArr)]);

  return <canvas ref={canvasRef} />;
}
