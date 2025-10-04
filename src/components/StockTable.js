import React from "react";
import "../styles/StockTable.css";

const StockTable = ({ stocks, sortBy }) => {
  const sortedStocks = [...stocks].sort(sortBy);

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Return %</th>
          <th>Risk</th>
        </tr>
      </thead>
      <tbody>
        {sortedStocks.map((s, idx) => (
          <tr key={idx}>
            <td>{s.name}</td>
            <td>{s.price}</td>
            <td>{s.returnRate}</td>
            <td>{s.risk}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StockTable;
