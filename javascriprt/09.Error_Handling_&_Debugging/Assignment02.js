// Section 2: Types of Errors
// What will be the output of this code?
// let a = 10;
// let b = 20;
// let average = a + b / 2;
// console.log(average);
// output:- 15

// 02] Explain the difference between Syntax Error, Runtime Error, and Logical Error with one example of each.
// Syntax Error: An error that occurs when the code does not follow the rules of the programming language.
// Example: let x = 5; console.log(x); // Missing semicolon (though not always an error in JavaScript)
// Runtime Error: An error that occurs while the program is running.
// Example: let y = 10; console.log(y); // This will run but cause an error if y is not defined
// Logical Error: An error that occurs when the code runs without crashing but produces incorrect results.
// Example: let z = 10; console.log(z); // This will run but the output might be unexpected if z is not what we expect

// 03] Explain the difference between Syntax Error, Runtime Error, and Logical Error with one example of each.
// Syntax Error: An error that occurs when the code does not follow the rules of the programming language.
// Example: let x = 5; console.log(x); // Missing semicolon (though not always an error in JavaScript)
// Runtime Error: An error that occurs while the program is running.
// Example: let y = 10; console.log(y); // This will run but cause an error if y is not defined
// Logical Error: An error that occurs when the code runs without crashing but produces incorrect results.
// Example: let z = 10; console.log(z); // This will run but the output might be unexpected if z is not what we expect

// Write a program that causes a TypeError using null and another program that causes a RangeError using .toFixed(). Show both error messages.
let nullValue = null;
try {
  console.log(nullValue.toString());
}
catch (error) {
  console.log("TypeError message:", error.message);
}

let number = 5;
try {
  console.log(number.toFixed(-1));
}
catch (error) {
  console.log("RangeError message:", error.message);
}

