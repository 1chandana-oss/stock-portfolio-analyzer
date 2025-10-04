export function quickSortStocks(stocks, key) {
  if (stocks.length <= 1) return stocks;
  const pivot = stocks[0];
  const left = stocks.slice(1).filter(s => s[key] <= pivot[key]);
  const right = stocks.slice(1).filter(s => s[key] > pivot[key]);
  return [...quickSortStocks(left, key), pivot, ...quickSortStocks(right, key)];
}
