function originalFunction(num) {
  return num * num;
}

function modifyFunction(originalFunc, multiplier) {
  return function (valueForOriginalFunction) {
    return originalFunc(valueForOriginalFunction) * multiplier;
  };
}

export { originalFunction, modifyFunction };
