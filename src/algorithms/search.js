
export function binarySearchStocks(sortedStocks, name) {
  let left = 0, right = sortedStocks.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (sortedStocks[mid].name === name) return mid;
    else if (sortedStocks[mid].name < name) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
