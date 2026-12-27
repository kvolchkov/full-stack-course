import { curriedAdd } from './curriedAdd.js';
import { curriedDomain } from './curriedDomain.js';
import { modifyFunction, originalFunction } from './modifyFunction.js';
import { createCounter, recursiveSum } from './nestedFunctions.js';

console.log(curriedAdd(1)(2)(3));
console.log(curriedDomain('https')('example')('com'));
console.log(modifyFunction(originalFunction, 3)(4));
console.log(createCounter(0)());
console.log(createCounter(10)());
console.log(recursiveSum(5));
