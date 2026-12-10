// Section 4: try…catch (Basic)
// What will be the output of the following code?
// try {
//   console.log(studentName);
//   console.log("This line will not run");
// } catch (error) {
//   console.log("Something went wrong");
// }
// console.log("Program continues");
// output:- Something went wrong

// 02]What is the purpose of try...catch? What happens to the remaining code inside the try block when an error occurs?

// ==>>The purpose of try...catch is to handle errors gracefully and prevent them from crashing the entire program. When an error occurs within the try block, the execution is immediately transferred to the catch block, allowing the program to continue running and potentially recover from the error. The remaining code inside the try block is not executed after the error occurs.

// 03]Write a try...catch block that tries to print an undeclared variable username. In the catch block, print “Username is not defined”.

try {
  console.log(username);
} catch (error) {
  console.log("Username is not defined");
}

// 04]Write a program that sets a variable to null and then tries to call a method on it. Handle the error with try...catch and print the error message using error.message.


let nullValue = null;
try {
  nullValue.someMethod();
} catch (error) {
  console.log("Error message:", error.message);
}


// 05]Write a program that uses parseInt("Hello"). If the result is NaN, handle it with try...catch and print “Please enter a valid number”. Also make sure the program continues after the error.

try {
  let result = parseInt("Hello");
  if (isNaN(result)) {
    throw new Error("Please enter a valid number");
  }
  console.log("Parsed number:", result);
} catch (error) {
  console.log(error.message);
}
console.log("Program continues");