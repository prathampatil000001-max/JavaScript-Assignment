// Assignment – Objects as Reference Types in JavaScript
// Section 1: Primitive Types vs Reference Types
// 01]Create a number variable and assign it to a second variable. Change the value of the second variable and print both. Write one sentence explaining why the first variable did not change.

// 02]Take a string variable, assign it to another variable, then completely replace the value of the second variable with a different string. Print both variables and state whether they still share the same value or not.

// 03]Create a boolean variable set to true. Assign it to a second variable and then set the second variable to false. Print both variables and explain in one line what this tells you about how primitive values are stored.

// 04]Write a short program that shows a primitive value being copied and then modified independently. After the code, write two lines describing the difference between storing a value and storing a reference.
// 01]
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
// 02]
let str1 = "Hello";
let str2 = str1;

str2 = "World";

console.log(str1); // Hello
console.log(str2); // World

// 03]
let x = true;
let y = x;

y = false;

console.log(x); // true
console.log(y); // false


// 04]
let num1 = 100;
let num2 = num1;

num2 = 200;

console.log(num1); // 100
console.log(num2); // 200