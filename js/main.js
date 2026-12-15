// #########################################################################
// Part 1
// Number, boolean, array, String, object
let age = 20;
let isAdmin = true;
let adminRights = ['read', 'write'];
let username = 'Bob';
const person = { name: username, age, isAdmin, adminRights };
console.log(person);

// TypeOf
let arrayOfManyTypes = [age, isAdmin, adminRights, username, person];

arrayOfManyTypes.forEach((element) => {
  let result = typeof element;
  console.log(`Type of element ${element} is ${result}`);
});

let result = Array.isArray(arrayOfManyTypes);
console.log(`Array type: ${result}`);
// #########################################################################

// #########################################################################
// Part 2
let variable;
variable = 'value_one';
console.log(`Initial variable value is: ${variable}`);
variable = 'value_two';
console.log(`New variable value is: ${variable}`);

const car = {};
console.log(`Car object is empty: ${car}`);
car.price = 100;
console.log(`Car price is: ${car.price}`);
// #########################################################################

// #########################################################################
// Part 3
let pi = 3.14159265;
let piShortened = pi.toFixed(2);
let piShortenedTypeIs = typeof piShortened;
console.log(`Pi number with 2 digits after delimiter: ${piShortened}`);
console.log(`Pi type is: ${piShortenedTypeIs}`);
// #########################################################################

// #########################################################################
// Part 4
let notANumber = Number('not a number');
console.log(`Value: ${notANumber}`);
console.log(`Is NaN: ${Number.isNaN(notANumber)}`);

let number = 256;
let bigNumber = BigInt('1234567890123456789012345678901234567890');

try {
  let sum = number + bigNumber;
  console.log(sum);
} catch (error) {
  console.error(`Sum of Number and BigInt leads to the type error`);
}
// #########################################################################

// #########################################################################
// Part 5
let bigInt = 123n;
bigInt += 1n;
console.log(`bigInt: ${bigInt}`);
console.log(`bigInt check: ${bigInt === 124n}`);
// #########################################################################
