import React from "react";
import "../styles/ResultCard.css";

const ResultCard = ({ allocation, totalReturn }) => (
  <div className="result-card">
    <h3>Optimal Allocation</h3>
    <ul>
      {allocation.map((a, idx) => (
        <li key={idx}>{a.name}: ${a.amount}</li>
      ))}
    </ul>
    <p><strong>Expected Return:</strong> ${totalReturn.toFixed(2)}</p>
  </div>
);

export default ResultCard;
