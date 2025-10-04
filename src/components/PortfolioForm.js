import React, { useState } from "react";
import "../styles/PortfolioForm.css";

const PortfolioForm = ({ addStock }) => {
  const [stock, setStock] = useState({ name: "", price: "", returnRate: "", risk: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!stock.name || !stock.price || !stock.returnRate) return;
    addStock({
      ...stock,
      price: Number(stock.price),
      returnRate: Number(stock.returnRate),
      risk: Number(stock.risk)
    });
    setStock({ name: "", price: "", returnRate: "", risk: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Stock Name" value={stock.name} onChange={(e) => setStock({ ...stock, name: e.target.value })} />
      <input type="number" placeholder="Price" value={stock.price} onChange={(e) => setStock({ ...stock, price: e.target.value })} />
      <input type="number" placeholder="Return %" value={stock.returnRate} onChange={(e) => setStock({ ...stock, returnRate: e.target.value })} />
      <input type="number" placeholder="Risk" value={stock.risk} onChange={(e) => setStock({ ...stock, risk: e.target.value })} />
      <button type="submit">Add Stock</button>
    </form>
  );
};

export default PortfolioForm;
