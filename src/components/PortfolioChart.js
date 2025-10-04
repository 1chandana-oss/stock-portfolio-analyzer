import React from "react";
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import "../styles/PortfolioChart.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PortfolioChart = ({ allocation }) => {
  const data = {
    labels: allocation.map(a => a.name),
    datasets: [
      {
        label: "Investment Allocation",
        data: allocation.map(a => a.amount),
        backgroundColor: "rgba(44, 62, 80, 0.7)",
      },
    ],
  };

  return (
    <div className="chart-container">
      <Bar data={data} />
    </div>
  );
};

export default PortfolioChart;
