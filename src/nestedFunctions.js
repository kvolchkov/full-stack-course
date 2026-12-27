function createCounter(start = 0) {
  let count = start;
  return function () {
    return (count += 1);
  };
}

function recursiveSum(n) {
  if (n === 0) {
    return 0;
  }

  return n + recursiveSum(n - 1);
}

export { createCounter, recursiveSum };
