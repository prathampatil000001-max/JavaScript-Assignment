// Section 6: throw – Creating Your Own Errors
// 01]What will be the output of the following code?
// try {
//   throw "Invalid input";
// } catch (error) {
//   console.log("Caught:", error);
// }

// 02]what is purpose of the throw keyword ?When should a proggtemmer create their own errors using throw?

// ==>>The throw keyword is used to create custom errors in JavaScript. It allows programmers to generate their own error messages and control the flow of the program when certain conditions are met. Programmers should create their own errors using throw when they want to signal that something unexpected or invalid has occurred in their code, such as invalid input, failed validation, or any other exceptional condition that requires attention. This helps in making the code more robust and easier to debug.


// 03]Write a program that converts the string "ABC" using parseInt. If the result is NaN, throw “Invalid marks” and catch it to print the message.

try {
  let marks = parseInt("ABC");
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
  console.log("Valid marks:", marks);
} catch (error) {
  console.log("Caught:", error);
}

// 04]Create a function divide(a, b) that throws “Cannot divide by zero” when b is 0. Call it with values 10 and 0 inside try...catch and print the error.

function divide(a, b) {
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log("Caught:", error);
}

// 05]Write a function checkAge(age) that throws a suitable message if age is less than 0 or greater than 120. Test it with the values -5 and 150 using try...catch and show both error messages.


function checkAge(age) {
  if (age < 0) {
    throw "Age cannot be negative";
  }
  if (age > 120) {
    throw "Age cannot be greater than 120";
  }
  return "Valid age";
}

try {
  console.log(checkAge(-5));
} catch (error) {
  console.log("Caught:", error);
}

try {
  console.log(checkAge(150));
} catch (error) {
  console.log("Caught:", error);
}
