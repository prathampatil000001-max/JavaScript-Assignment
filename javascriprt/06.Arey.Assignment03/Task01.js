// Assignment – Objects as Reference Types in JavaScript
// Section 1: Primitive Types vs Reference Types
// 01]Create a number variable and assign it to a second variable. Change the value of the second variable and print both. Write one sentence explaining why the first variable did not change.

// 02]Take a string variable, assign it to another variable, then completely replace the value of the second variable with a different string. Print both variables and state whether they still share the same value or not.

// 03]Create a boolean variable set to true. Assign it to a second variable and then set the second variable to false. Print both variables and explain in one line what this tells you about how primitive values are stored.

// 04]Write a short program that shows a primitive value being copied and then modified independently. After the code, write two lines describing the difference between storing a value and storing a reference.
// 1. Number Variable
let num1 = 10;
let num2 = num1;

num2 = 20;

console.log("Number 1:", num1);
console.log("Number 2:", num2);

// Explanation: The first variable does not change because primitive values are copied independently.


// 2. String Variable
let str1 = "Hello";
let str2 = str1;

str2 = "Welcome to JavaScript";

console.log("String 1:", str1);
console.log("String 2:", str2);

// Explanation: Both variables have different values after reassignment because strings are primitive types.


// 3. Boolean Variable
let bool1 = true;
let bool2 = bool1;

bool2 = false;

console.log("Boolean 1:", bool1);
console.log("Boolean 2:", bool2);

// Explanation: Primitive values are stored independently, so changing one variable does not affect the other.


// 4. Primitive Value Copied and Modified Independently
let a = 50;
let b = a;

console.log("Before modification:");
console.log("a =", a);
console.log("b =", b);

b = 100;

console.log("After modification:");
console.log("a =", a);
console.log("b =", b);

// Explanation:
// Storing a value means copying the actual primitive value into another variable.
// Storing a reference means two variables can refer to the same object, so changes to its properties can be seen through both variables.

