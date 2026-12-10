// Section 5: try…catch…finally
// 01]What will be the output of this code?
// function test() {
//   try {
//     return "From try";
//   } finally {
//     console.log("Finally runs");
//   }
// }
// console.log(test());

// 02]Why do we use the finally block? Explain what happens when a return statement is used inside try or when an error is re-thrown in catch.

// ==>>The finally block is used to execute code regardless of whether an error occurs in the try block or not. It ensures that cleanup code is always run. When a return statement is used inside try, the finally block still executes before the function returns. When an error is re-thrown in catch, the finally block executes before the error propagates further.

// 03]Write a function that returns a value from the try block and has a finally block that prints “Cleanup done”. Call the function and write the complete output order.

function testFunction() {
  try {
    return "From try";
  } finally {
    console.log("Cleanup done");
  }
}
console.log(testFunction());


// 04]Write a try...catch...finally where the catch block re-throws the error. Show that the finally block still executes and write the output order.
try {
  throw new Error("An error occurred");
} catch (error) {
  console.log("Error caught:", error.message);
  throw error; // Re-throw the error
} finally {
  console.log("Finally block executed");
}

// 05]Write a program that prints “Task started”, intentionally causes an error, catches it, and always prints “Task finished” using finally. Make sure the finally message appears in all cases.
console.log("Task started");
try {
  throw new Error("An error occurred");
} catch (error) {
  console.log("Error caught:", error.message);
} finally {
  console.log("Task finished");
}
