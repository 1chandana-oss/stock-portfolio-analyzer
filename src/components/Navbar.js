import React from "react";
import "../styles/Navbar.css";

const Navbar = ({ budget, setBudget, algorithm, setAlgorithm, onRun, onReset }) => {
  return (
    <nav>
      <h1>Stock Portfolio Analyzer</h1>
      <div className="controls">
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          placeholder="Enter Budget"
        />
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
          <option value="greedy">Greedy Allocation</option>
          <option value="knapsack">0-1 Knapsack</option>
        </select>
        <button onClick={onRun}>Run</button>
        <button onClick={onReset}>Reset</button>
      </div>
    </nav>
  );
};

export default Navbar;
