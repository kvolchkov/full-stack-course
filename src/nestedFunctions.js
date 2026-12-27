function createCounter(start = 0) {
  let count = start;
  return function () {
    return (count += 1);
  };
}

function recursiveSum(n) {
  // TODO: базовий випадок n === 0 і крок до нього
}

export { createCounter, recursiveSum };
