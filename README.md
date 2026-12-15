# Home-Work 13

## Goal:

Using Javascript:

- Create variables of different types
- Compare the secondary assignment of the variable and mutation
- Format Number
- Show Number's border values
- Practice BigInt operations

## Technologies used:

- JavaScript

## Run the script

To run the script, use the following command:

```bash
node js/main.js
```

## Explanations

In part 4, I tried to add the value of type Number to the value of type BigInt.
This operation returns error because it is not correct to mix two different types. JavaScript can't define the correct type of the result and returns an error.

## Results

```text
Part 1:
{
  name: 'Bob',
  age: 20,
  isAdmin: true,
  adminRights: [ 'read', 'write' ]
}
Type of element 20 is number
Type of element true is boolean
Type of element read,write is object
Type of element Bob is string
Type of element [object Object] is object
Array type: true

Part 2:
Initial variable value is: value_one
New variable value is: value_two
Car object is empty: [object Object]
Car price is: 100

Part 3:
Pi number with 2 digits after delimiter: 3.14
Pi type is: string

Part 4:
Value: NaN
Is NaN: true

Part 5:
bigInt: 124
bigInt check: true
```
