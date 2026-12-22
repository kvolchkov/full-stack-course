# Home-Work 14

## Goal:

Using Javascript:

- Learn the Math
- Work with String methods

## Technologies used:

- JavaScript

## Run the script

To run the script, use the following command:

```bash
node js/main.js
```

## Explanations

In Part 5, I compared 0 and 10, using two logical operators:

- `||`
- `??`

The `||` is logical `OR`. The `??` is logical nullish coalescing.

In the first example, `0 || 10` the outcome is 10. The `||` checks first and second variables for `truthy` and `falsy` and returns the `truthy` value. `0` is considered as `falsy` because it is logical `FALSE` value, and `10` is considered as `truthy`.

In the second example, `0 ?? 10` the outcome is 0. The `??` considers the `0` as existing `falsy` value. Consequently, `??` returns the first value from these two. It does not return the second value because the first one is not `null` or `undefined`.

## Outcome:

```bash
Part 1 - prefix and postfix increments and decrements
Initial number: 10
Prefix increment: 11
Prefix decrement: 10
Postfix increment initial state: 10
Postfix increment: 11
Postfix decrement initial state: 11
Postfix decrement: 10
--------
Part 2 - compound assignment operators
Initial number: 20
Addition assignment: 25
Subtraction assignment: 15
Multiplication assignment: 30
Division assignment: 3
Remainder assignment: 0
--------
Part 3 - Math
PI: 3.141592653589793
Round 89.279: 89
Exponentation 3 ** 5: 243
Random integer between 0 and 10: 6
--------
Part 4 - String normalization
Initial String:  Test string
Trimmed String: Test string
Index of substring: 6
Replaced string:  new string
Does it contain the string Bob: false
--------
Part 5 - Logic operators
Initial values are 0 and 10
Comparison 0 || 10: 10
Comparison 0 ?? 10: 0
--------
Part 6 - Functions
Random integer: 44
Greeting: Hi, John
Big Integer: 18014398509481982
```
