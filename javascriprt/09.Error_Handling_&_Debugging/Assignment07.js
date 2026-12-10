// Section 7: The Error Object
// What will be the output of this code?
// try {
//   console.log(x);
// } catch (e) {
//   console.log(e.name);
//   console.log(e.message);
// }
// output:- ReferenceError

// 02]What information does the Error object give us? Name its main properties and explain what each property tells us.
// - name: The name of the error (e.g., "ReferenceError", "TypeError")
// - message: A description of the error that occurred

// 03]Write a try...catch block that causes any error. Print both error.name and error.message clearly.


try {
  console.log(x);
} catch (e) {
  console.log("Error Name:", e.name);
  console.log("Error Message:", e.message);
}

// 04]Cause a RangeError using .toFixed(200). Catch it and print the error name and the error message.


try {
  let num = 5;
  console.log(num.toFixed(200));
} catch (error) {
  console.log("Error Name:", error.name);
  console.log("Error Message:", error.message);
}

// 05]Write two separate try...catch blocks — one that causes a ReferenceError and one that causes a TypeError. Print the error name and message for both so the difference is clear.

try {
  console.log(x);
} catch (error) {
  console.log("Error Name:", error.name);
  console.log("Error Message:", error.message);
}

try {
  let num = 5;
  num.toUpperCase();
} catch (error) {
  console.log("Error Name:", error.name);
  console.log("Error Message:", error.message);
}
