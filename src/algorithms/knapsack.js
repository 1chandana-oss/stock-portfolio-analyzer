export function knapsack(stocks, budget) {
  const n = stocks.length;
  const dp = Array(n + 1).fill(null).map(() => Array(budget + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= budget; w++) {
      if (stocks[i - 1].price <= w) {
        dp[i][w] = Math.max(
          stocks[i - 1].returnRate + dp[i - 1][w - stocks[i - 1].price],
          dp[i - 1][w]
        );
      } else dp[i][w] = dp[i - 1][w];
    }
  }
  let w = budget;
  const allocation = [];
  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      allocation.push({ name: stocks[i - 1].name, amount: stocks[i - 1].price });
      w -= stocks[i - 1].price;
    }
  }
  return { allocation, totalReturn: dp[n][budget] };
}
