//-----------------
// Part 1
console.log('Part 1 - prefix and postfix increments and decrements');

let num1 = 10;

console.log(`Initial number: ${num1}`);
console.log(`Prefix increment: ${++num1}`);
console.log(`Prefix decrement: ${--num1}`);

console.log(`Postfix increment initial state: ${num1++}`);
console.log(`Postfix increment: ${num1}`);

console.log(`Postfix decrement initial state: ${num1--}`);
console.log(`Postfix decrement: ${num1}`);
//-----------------

// Part 2
console.log('--------');
console.log('Part 2 - compound assignment operators');

let num2 = 20;

console.log(`Initial number: ${num2}`);
console.log(`Addition assignment: ${(num2 += 5)}`);
console.log(`Subtraction assignment: ${(num2 -= 10)}`);
console.log(`Multiplication assignment: ${(num2 *= 2)}`);
console.log(`Division assignment: ${(num2 /= 10)}`);
console.log(`Remainder assignment: ${(num2 %= 3)}`);
//-----------------

// Part 3
console.log('--------');
console.log('Part 3 - Math');

let pi = Math.PI;
let num3 = 89.279;

console.log(`PI: ${pi}`);
console.log(`Round 89.279: ${Math.round(num3)}`);
console.log(`Exponentation 3 ** 5: ${Math.pow(3, 5)}`);
console.log(
  `Random integer between 0 and 10: ${Math.floor(Math.random() * 11)}`
);
//-----------------

// Part 4
console.log('--------');
console.log('Part 4 - String normalization');

let str1 = ' Test string ';

console.log(`Initial String: ${str1}`);
console.log(`Trimmed String: ${str1.trim()}`);
console.log(`Index of substring: ${str1.indexOf('string')}`);
console.log(`Replaced string: ${str1.replaceAll('Test', 'new')}`);
console.log(`Does it contain the string Bob: ${str1.includes('Bob')}`);

//-----------------

// Part 5
console.log('--------');
console.log('Part 5 - Logic operators');
let numOne = 0;
let numTwo = 10;

function comparisonFirst(numOne, numTwo) {
  return numOne || numTwo;
}
function comparisonSecond(numOne, numTwo) {
  return numOne ?? numTwo;
}
console.log(`Initial values are ${numOne} and ${numTwo}`);
console.log(`Comparison 0 || 10: ${comparisonFirst(numOne, numTwo)}`);
console.log(`Comparison 0 ?? 10: ${comparisonSecond(numOne, numTwo)}`);
//-----------------

// Part 6
console.log('--------');
console.log('Part 6 - Functions');

function getRandomInt(min, max) {
  let result = Math.random() * (max - min + 1) + min;
  result = Math.floor(result);
  return result;
}
console.log(`Random integer: ${getRandomInt(40, 50)}`);

function greetByName(msg, name) {
  let result = msg + ', ' + name;
  return result;
}
console.log(`Greeting: ${greetByName('Hi', 'John')}`);

function sumBigIntegers(numStr1, numStr2) {
  let result;
  let bigInt1 = BigInt(numStr1);
  let bigInt2 = BigInt(numStr2);
  result = bigInt1 + bigInt2;
  return result;
}
console.log(
  `Big Integer: ${sumBigIntegers('9007199254740991', '9007199254740991')}`
);
