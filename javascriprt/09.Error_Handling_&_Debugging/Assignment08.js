// Section 8: Debugging Techniques
// 01] What will be shown in the console when this code runs?
// console.log("Total calculated");
// console.warn("Value is missing");
// console.error("Calculation failed");

// output:
// Total calculated

// 02] What is the difference between console.log(), console.warn(), and console.error()? When should each one be used? Also explain the use of the debugger statement.

// - console.log(): Used for general logging of information. It's typically used for debugging purposes to display values or messages.
// - console.warn(): Used to display warning messages. It indicates that something might not be right, but the program can still continue.
// - console.error(): Used to display error messages. It indicates that an error has occurred, and the program might not function as expected.
// - debugger statement: This is a special statement that tells the JavaScript engine to pause execution and open the developer tools for debugging purposes.


// 03]Write a program that calculates the sum of 45, 55 and 65. Insert at least three console.log() statements at different points to track how the total changes.

let a = 45;
let b = 55;
let c = 65;

console.log("First number:", a);
console.log("Second number:", b);
let total = a + b;
console.log("Sum of first two numbers:", total);
total += c;
console.log("Final total:", total);

// 04]Write a small program that uses console.warn() when a value is missing and console.error() when a serious problem occurs. Show meaningful messages for both.


let value = null;

if (value === null) {
  console.warn("Value is missing");
}

if (value === null) {
  console.error("A serious problem has occurred");
}


// 05]Write a function and place the debugger statement inside it. Also write the exact steps a student should follow in Chrome DevTools to pause the code and inspect the variable values.
function calculateSum(a, b, c) {
  let total = a + b;
  debugger; // Execution will pause here
  total += c;
  return total;
}

