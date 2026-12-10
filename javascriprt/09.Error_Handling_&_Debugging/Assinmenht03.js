// Section 3: Reading Error Messages
// 01] Read the following error message and write: error type, problem, and line number.
// Uncaught ReferenceError: discount is not defined
//     at script.js:9

// ==>>Error type: ReferenceError
// Problem: The variable 'discount' is being used without being declared or defined.
// Line number: 9


// 02] Why should we always read the full error message carefully? What three important pieces of information does it give us?

// ==>>We should always read the full error message carefully because it provides crucial information that can help us identify and fix the issue in our code. The three important pieces of information it gives us are:
// 1. Error Type: It tells us what kind of error occurred (e.g., ReferenceError, TypeError, SyntaxError).
// 2. Problem Description: It provides a brief description of the issue, which can help us understand what went wrong.
// 3. Line Number: It indicates the specific line in the code where the error occurred, allowing us to quickly locate and address the problem.  

// 03] Write a program that causes a ReferenceError. Copy the complete error message and label the error type, description, and location.

let x = 5;
console.log(y); // This will cause a ReferenceError

// Complete error message:
// Uncaught ReferenceError: y is not defined
//     at script.js:3

// 04] Cause a TypeError by trying to read a property from null. Write the full error message and explain each part of it.

let nullValue = null;
try {
  console.log(nullValue.property);
}
catch (error) {
  console.log("TypeError message:", error.message);
}
//     at script.js:3

// Error type: TypeError
// Problem: Attempting to access a property of a null value.
// Line number: 3


// 05]Write any program that produces an error. Copy the full error message, then rewrite the program correctly so the error no longer appears. Show both versions.

// Original program with error:
// let x = 5;
// console.log(y); // ReferenceError: y is not defined

// Corrected program:
let x = 5;
let y = 10;
console.log(y); // No error

