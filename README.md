# 💹 Algorithmic Stock Portfolio Analyzer

![App Preview](./preview.png)

> Interactive stock portfolio analyzer using **DSA algorithms** for optimal investment allocation.

---

## 🚀 Features

- Input multiple stocks with price, return, and risk.
- Rank stocks with **QuickSort/MergeSort**.
- Calculate optimal

## Key Features
- Add and manage multiple stocks with attributes like **Price**, **Return %**, and **Risk**.  
- Select **budget** and **algorithm** (Greedy or Knapsack) for investment optimization.  
- Interactive **tables** displaying all stocks and their details.  
- **Optimal allocation** displayed in a card with total expected returns.  
- **Dynamic charts** showing investment distribution using Chart.js.  
- **Responsive design** with polished UI for modern look.  

---

## Tech Stack
- **Frontend:** React.js (functional components & hooks)  
- **Styling:** Modular CSS (component-wise)  
- **Charts:** Chart.js with `react-chartjs-2`  
- **Algorithms:**  
  - 0-1 Knapsack for budget-constrained optimization  
  - Greedy allocation for quick stock selection  
- **Package Management:** npm  

---

## Folder Structure
stock-portfolio-analyzer/
├── public/
│ └── index.html
├── src/
│ ├── components/
│ │ ├── Navbar.js
│ │ ├── PortfolioForm.js
│ │ ├── StockTable.js
│ │ ├── PortfolioChart.js
│ │ └── ResultCard.js
│ ├── algorithms/
│ │ ├── sorting.js
│ │ ├── knapsack.js
│ │ └── search.js
│ ├── styles/
│ │ ├── Navbar.css
│ │ ├── PortfolioForm.css
│ │ ├── StockTable.css
│ │ ├── PortfolioChart.css
│ │ ├── ResultCard.css
│ │ └── App.css
│ ├── App.js
│ └── index.js
├── package.json
└── README.md


## Installation & Setup
1. Clone the repository:  
```bash
git clone https://github.com/1chandana-oss/stock-portfolio-analyzer.git

2.Navigate to the project directory:
cd stock-portfolio-analyzer

3.Install dependencies:
npm install

4.Run the app locally:
npm start

5.Open http://localhost:3000
 in browser.

Stock Portfolio Analyzer is a React app that optimizes stock investments using algorithms like Knapsack and Greedy Allocation.
It delivers interactive charts and tables to visualize optimal allocations and maximize expected returns within a user-defined budget.