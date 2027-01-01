// Assignment: Introduction to Asynchronous Programming in JavaScript
// Topic: Synchronous vs Asynchronous Execution, Blocking Behaviour, Timers, and Basic Asynchronous Features

// Section A: Conceptual Questions (Write answers in your own words)
// Q1. What is the difference between synchronous and asynchronous execution in JavaScript? Give one example of each.

// Q2. What is blocking behaviour? Why is it considered a problem in web applications?

// Q3. Why do we need asynchronous programming in JavaScript? Explain with a real-life website example.

// Section B: Predict the Output
// Q4. Predict the output of the following code before running it. Then execute it and verify.

// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 0);

// console.log("C");

// setTimeout(() => {
//   console.log("D");
// }, 1000);

// console.log("E");
// Q5. Predict the output of this code:

// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout 1");
// }, 2000);

// setTimeout(() => {
//   console.log("Timeout 2");
// }, 1000);

// console.log("End");
// Section C: Coding Tasks
// Q6. Synchronous Execution
// Write a program that prints the following messages in order using normal function calls (no timers):

// Program Started
// Step 1 completed
// Step 2 completed
// Program Ended
// Q7. Blocking Behaviour
// Write a program that:

// Prints "Process Started"
// Blocks the code for 4 seconds using a while loop
// Then prints "Process Ended"
// Observe and note what happens to the browser/tab during the 4 seconds.

// Q8. Asynchronous Execution with setTimeout
// Write a program that does the following:

// Prints "Order Placed"
// After 2 seconds → prints "Food is being prepared"
// After another 3 seconds (total 5 seconds from start) → prints "Food is ready"
// Immediately after placing the order, prints "You can continue browsing"
// Q9. setInterval Practice
// Create a simple counter using setInterval that:

// Starts from 1
// Prints the number every 1 second
// Automatically stops when it reaches 8 using clearInterval
// Q10. Combined Practice
// Write a program that uses:

// One normal (synchronous) function
// One setTimeout
// One setInterval
// Print suitable messages from each and stop the interval after 3 executions.

// Section D: Mini Project
// Q11. Student Result Simulator

// Create a program that simulates checking a student’s result:

// Print "Checking result..."
// After 3 seconds, print "Result fetched successfully"
// After 1 more second, print "Marks: 85/100"
// Immediately after starting, print "Please wait while we fetch your result"
// Use only setTimeout for the delays.
// Q1. What is the difference between synchronous and asynchronous execution in JavaScript? Give one example of each.
// Answer:

// Synchronous Execution:
// - Code executes line by line.
// - Each statement waits for the previous statement to complete.
// - It follows a sequential order.
// Example:
// console.log("Start");
// console.log("Middle");
// console.log("End");


// Output:
// Start
// Middle
// End


// Asynchronous Execution:
// - Code does not have to wait for a time-consuming operation to finish.
// - Other code can execute while waiting.
// - Example: setTimeout().
console.log("Start");

setTimeout(() => {
    console.log("Middle");
}, 2000);

console.log("End");


// Output:
// Start
// End
// Middle


// Difference: Synchronous code waits for each operation, whereas asynchronous code allows other tasks to continue while waiting.
// Q2. What is blocking behaviour? Why is it considered a problem in web applications?
// Answer:

// Blocking behaviour occurs when one operation stops the execution of other code until it finishes.

// Example:
console.log("Start");

let start = Date.now();

while (Date.now() - start < 4000) {
    // Blocking for 4 seconds
}

console.log("End");


// Why is it a problem?
// 1. Browser may become unresponsive.
// 2. Buttons may not respond.
// 3. Animations may freeze.
// 4. User experience becomes poor.
// Hinglish: Blocking mein JavaScript ka main thread busy ho jata hai. Isliye browser temporarily hang ho sakta hai.
// Q3. Why do we need asynchronous programming in JavaScript? Explain with a real-life website example.
// Answer:

// We need asynchronous programming to perform time-consuming operations without blocking the execution of other code.

// Real-life example: Online Shopping Website

// Suppose a user places an order on an online shopping website.
// 1. User places an order.
// 2. Website sends a request to the server.
// 3. While waiting for the server response, the user can continue browsing.
// 4. When the response arrives, the website displays the order confirmation.
// Benefits:
// - Better user experience.
// - Faster and smoother websites.
// - Non-blocking operations.
// - Multiple tasks can be handled efficiently.
// Section B: Predict the Output
// Q4. Predict the output
// Code:
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

setTimeout(() => {
    console.log("D");
}, 1000);

console.log("E");


// Output:
// A
// C
// E
// B
// D


// Explanation:
// - A prints immediately.
// - setTimeout() schedules B.
// - C prints immediately.
// - Another timer schedules D after approximately 1 second.
// - E prints immediately.
// - B executes after synchronous code finishes.
// - D executes after approximately 1 second.
// Important: setTimeout(0) does not mean that the callback executes immediately.
// Q5. Predict the output
// Code:
console.log("Start");

setTimeout(() => {
    console.log("Timeout 1");
}, 2000);

setTimeout(() => {
    console.log("Timeout 2");
}, 1000);

console.log("End");


// Output:
// Start
// End
// Timeout 2
// Timeout 1


// Explanation:
// - Start prints immediately.
// - First timer waits approximately 2 seconds.
// - Second timer waits approximately 1 second.
// - End prints immediately.
// - Timeout 2 prints first.
// - Timeout 1 prints after approximately 2 seconds.
// Section C: Coding Tasks
// Q6. Synchronous Execution
// Question: Print messages in order using normal function calls.

// Code:
function step1() {
    console.log("Step 1 completed");
}

function step2() {
    console.log("Step 2 completed");
}

console.log("Program Started");

step1();
step2();

console.log("Program Ended");


// Output:
// Program Started
// Step 1 completed
// Step 2 completed
// Program Ended


// Explanation: Functions execute one by one in the order they are called.
// Q7. Blocking Behaviour
// Question: Block the code for 4 seconds using a while loop.

// Code:
console.log("Process Started");

let start = Date.now();

while (Date.now() - start < 4000) {
    // Wait for 4 seconds
}

console.log("Process Ended");


// Output:
// Process Started
// Process Ended


// Observation:
// - Process Started prints immediately.
// - Browser becomes temporarily unresponsive.
// - After 4 seconds, Process Ended prints.
// - During this time, the browser's main thread is blocked.
// Note: This is only a demonstration of blocking behaviour, not a recommended way to create delays.
// Q8. Asynchronous Execution with setTimeout
// Question: Print food order messages with delays.

// Code:
console.log("Order Placed");

setTimeout(() => {
    console.log("Food is being prepared");
}, 2000);

setTimeout(() => {
    console.log("Food is ready");
}, 5000);

console.log("You can continue browsing");


// Output:
// Order Placed
// You can continue browsing

// After 2 seconds:
// Food is being prepared

// After 5 seconds:
// Food is ready


// Explanation:
// - Order Placed prints immediately.
// - First timer executes after 2 seconds.
// - Second timer executes after 5 seconds from the start.
// - Browsing message prints immediately.
// Q9. setInterval Practice
// Question: Create a counter from 1 to 8 and stop it using clearInterval().

// Code:
let count = 1;

let timer = setInterval(() => {

    console.log(count);

    count++;

    if (count > 8) {
        clearInterval(timer);
    }

}, 1000);


// Output:
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8


// Counter automatically stops after 8.

// Explanation:
// - setInterval() repeats the code every 1 second.
// - count++ increases the counter.
// - clearInterval() stops the timer when count becomes greater than 8.
// Q10. Combined Practice
// Question: Use one normal function, one setTimeout and one setInterval. Stop interval after 3 executions.

// Code:
// Normal Function
function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();

// setTimeout
setTimeout(() => {
    console.log("This is setTimeout");
}, 2000);

// setInterval
let count = 1;

let timer = setInterval(() => {

    console.log("Interval:", count);

    count++;

    if (count > 3) {
        clearInterval(timer);
    }

}, 1000);


// Output:
// Welcome to JavaScript

// Interval: 1
// Interval: 2
// This is setTimeout
// Interval: 3


// Explanation:
// 1. Normal function executes immediately.
// 2. setTimeout() executes once after approximately 2 seconds.
// 3. setInterval() executes every 1 second.
// 4. clearInterval() stops it after 3 executions.
// Section D: Mini Project
// Q11. Student Result Simulator
// Question: Create a program that simulates checking a student's result using only setTimeout().

// Code:
console.log("Checking result...");

setTimeout(() => {

    console.log("Result fetched successfully");

    setTimeout(() => {
        console.log("Marks: 85/100");
    }, 1000);

}, 3000);

console.log("Please wait while we fetch your result");


// Output:
// Checking result...
// Please wait while we fetch your result

// After 3 seconds:
// Result fetched successfully

// After 1 more second:
// Marks: 85/100
