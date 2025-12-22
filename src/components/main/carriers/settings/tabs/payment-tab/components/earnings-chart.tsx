"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import type { ChartDataPoint } from "../types";
import { getCurrencySymbol } from "@/lib/currency";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

interface EarningsChartProps {
  data: ChartDataPoint[];
  currency: string;
}

export function EarningsChart({ data, currency }: EarningsChartProps) {
  const chartData = {
    labels: data.map((d) => d.date),
    datasets: [
      {
        label: "Tips",
        data: data.map((d) => d.tips),
        backgroundColor: "#14e067",
        borderRadius: 4,
        barThickness: 12,
      },
      {
        label: "Delivery",
        data: data.map((d) => d.delivery),
        backgroundColor: "#2c15d3",
        borderRadius: 4,
        barThickness: 12,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#05011c",
        bodyColor: "#636977",
        borderColor: "#dfe1e6",
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function (context) {
            const value = context.parsed.y ?? 0;
            return `${context.dataset.label}: ${getCurrencySymbol(currency as CurrencyCode)} ${value.toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#636977",
          font: {
            size: 12,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#f0f2f5",
        },
        ticks: {
          color: "#636977",
          font: {
            size: 12,
          },
          callback: function (value) {
            return `${getCurrencySymbol(currency as CurrencyCode)} ${value}`;
          },
        },
      },
    },
  };

  return (
    <div className="h-[200px] w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}
