import React, { useState } from "react";
import Navbar from "./components/Navbar";
import PortfolioForm from "./components/PortfolioForm";
import StockTable from "./components/StockTable";
import PortfolioChart from "./components/PortfolioChart";
import ResultCard from "./components/ResultCard";
import { quickSortStocks } from "./algorithms/sorting";
import { knapsack } from "./algorithms/knapsack";
import "./App.css";
function App() {
  const [budget, setBudget] = useState(1000);
  const [algorithm, setAlgorithm] = useState("knapsack");
  const [stocks, setStocks] = useState([]);
  const [allocation, setAllocation] = useState([]);
  const [totalReturn, setTotalReturn] = useState(0);

  const addStock = (stock) => setStocks([...stocks, stock]);
  const handleRun = () => {
    const sorted = quickSortStocks(stocks, "returnRate");
    if (algorithm === "knapsack") {
      const result = knapsack(sorted, budget);
      setAllocation(result.allocation);
      setTotalReturn(result.totalReturn);
    }
  };
  const handleReset = () => { setStocks([]); setAllocation([]); setTotalReturn(0); };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <Navbar budget={budget} setBudget={setBudget} algorithm={algorithm} setAlgorithm={setAlgorithm} onRun={handleRun} onReset={handleReset} />
      <PortfolioForm addStock={addStock} />
      <StockTable stocks={stocks} sortBy={(a, b) => b.returnRate - a.returnRate} />
      {allocation.length > 0 && <PortfolioChart allocation={allocation} />}
      {allocation.length > 0 && <ResultCard allocation={allocation} totalReturn={totalReturn} />}
    </div>
  );
}

export default App;
