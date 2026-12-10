// Assignments – Error Handling and Debugging in JavaScript
// Section 1: What is an Error?
// What will be the output of the following code?
// console.log("Start");
// console.log(studentName);
// console.log("End");

// output:-start
    //   studentNameis not defined
    // End

// What is an error in JavaScript? Why is it important for every programmer to learn how to find and fix errors?

// Write a program that prints “Application started”, then uses an undeclared variable score, and then prints “Application ended”. Run the program and write the complete output.
console.log("Application started");
let score;
console.log(score);
console.log("Application ended");   

//04] Create a program that stores your name in a variable and then tries to print it with a wrong spelling. After seeing the error, correct it and show both versions.

 let myName = "John";
 console.log(myName); // Correct version

 console.log(myName); // Wrong spelling - will cause an error

 //05] Write a program that intentionally calls a function named displayResult() which does not exist. Write the full error message you get and then fix the program so it runs without error.

 // displayResult(); // This will cause a ReferenceError

 function displayResult() {
   console.log("Displaying result...");
 }

 displayResult(); // This will run without error

