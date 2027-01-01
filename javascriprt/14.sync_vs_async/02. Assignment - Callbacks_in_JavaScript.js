// Assignment: Callbacks in JavaScript
// Topic: Understanding Callbacks, Higher-Order Functions, Synchronous & Asynchronous Callbacks, and Callback Hell

// Section A: Conceptual Questions (Write answers in your own words)
// Q1. What is a callback function? Explain with a simple real-life example.

// Q2. What is the difference between a synchronous callback and an asynchronous callback? Give one example of each.

// Q3. What is a Higher-Order Function? Why are most functions that accept callbacks called Higher-Order Functions?

// Q4. What is Callback Hell (Pyramid of Doom)? Why is it considered a problem, and what are the modern alternatives?

// Section B: Predict the Output
// Q5. Predict the output of the following code before running it:

// function processUser(name, callback) {
//   console.log("Processing user: " + name);
//   callback();
// }

// function onComplete() {
//   console.log("Process completed!");
// }

// console.log("Start");
// processUser("Alex", onComplete);
// console.log("End");
// Q6. Predict the output of this code:

// console.log("A");

// setTimeout(function() {
//   console.log("B");
// }, 0);

// console.log("C");

// setTimeout(function() {
//   console.log("D");
// }, 1000);

// console.log("E");
// Section C: Coding Tasks
// Q7. Basic Callback
// Create a function called greetUser that accepts two parameters: name and a callback function.

// Inside the function, print "Hello, <name>"
// Then call the callback function.
// Pass a callback that prints "Welcome to the course!".
// Q8. Synchronous Callback (Array Method)
// Create an array of numbers: [5, 10, 15, 20, 25].
// Use the forEach method with a callback to print each number multiplied by 2.

// Q9. Asynchronous Callback (setTimeout)
// Write a program that:

// Prints "Task started"
// Uses setTimeout to print "Task completed" after 3 seconds
// Immediately prints "You can continue working"
// Q10. Higher-Order Function
// Create a higher-order function called calculate that accepts three parameters: a, b, and a callback.

// Create two callback functions: add and multiply
// Call calculate twice — once with add and once with multiply
// Print the results.
// Q11. Filter with Callback
// Create an array of objects:

// const students = [
//   { name: "Riya", marks: 85 },
//   { name: "Aman", marks: 42 },
//   { name: "Sneha", marks: 67 },
//   { name: "Rohan", marks: 39 }
// ];
// Use the filter method with a callback to get only the students who scored 50 or above. Print the result.

// Section D: Challenge Questions
// Q12. Nested Callbacks (Understanding Callback Hell)
// Write a program using nested setTimeout that prints the following messages with delays:

// "Step 1: Order placed" → immediately
// "Step 2: Food is being prepared" → after 2 seconds
// "Step 3: Food is ready" → after another 2 seconds
// "Step 4: Out for delivery" → after another 2 seconds
// Note: Use nested callbacks (do not use Promises or async/await).

// Q13. Custom Higher-Order Function
// Create a function called repeatAction that takes two parameters:

// A number n
// A callback function
// The function should call the callback n times.
// Example: If you pass 3 and a callback that prints "Hello", it should print "Hello" three times.

// Section E: Mini Project (Optional but Recommended)
// Q14. Simple Event Simulation

// Create a program that simulates a button click using a callback:

// Create a function onButtonClick that accepts a callback.
// Inside it, print "Button clicked!" and then call the callback.
// Pass a callback that prints "Opening the page...".
// // Also create another version using setTimeout so that the message "Page loaded successfully" appears after 2 seconds.
// Section A: Conceptual Questions
// Q1. What is a callback function? Explain with a simple real-life example.
// Answer:

// A callback function is a function that is passed as an argument to another function and is called inside that function.

// Example:
function greet(callback) {
    console.log("Hello");
    callback();
}

function welcome() {
    console.log("Welcome!");
}

greet(welcome);


// Output:
// Hello
// Welcome!


// Real-life example: Imagine ordering food at a restaurant. After the food is ready, the restaurant informs you. This notification is like a callback.

// Hinglish: Jab hum ek function ko doosre function ke argument mein pass karte hain aur baad mein call karte hain, use callback function kehte hain.
// Q2. What is the difference between a synchronous callback and an asynchronous callback? Give one example of each.
// Answer:

// 1. Synchronous Callback

// A synchronous callback executes immediately during the execution of the main function.

// Example:
function show(callback) {
    console.log("Start");
    callback();
    console.log("End");
}

show(function() {
    console.log("Hello");
});


// Output:
// Start
// Hello
// End


// 2. Asynchronous Callback

// An asynchronous callback executes later, after an asynchronous operation or scheduled delay.

// Example:
console.log("Start");

setTimeout(function() {
    console.log("Hello");
}, 2000);

console.log("End");


// Output:
// Start
// End
// Hello


// Difference:
// Synchronous Callback	Asynchronous Callback
// Executes immediately	Executes later
// Waits in normal execution flow	Runs when scheduled operation is ready
// Example: forEach()	Example: setTimeout()
// Q3. What is a Higher-Order Function? Why are most functions that accept callbacks called Higher-Order Functions?
// Answer:

// A Higher-Order Function is a function that:
// 1. Accepts another function as an argument, OR
// 2. Returns another function.
// Example:
function calculate(a, b, callback) {
    return callback(a, b);
}

function add(x, y) {
    return x + y;
}

console.log(calculate(10, 20, add));


// Output:
// 30


// Explanation: calculate() accepts another function add as an argument. Therefore, calculate() is a Higher-Order Function.

// Hinglish: Jo function kisi doosre function ko argument mein leta hai ya function return karta hai, use Higher-Order Function kehte hain.
// Q4. What is Callback Hell (Pyramid of Doom)? Why is it considered a problem, and what are the modern alternatives?
// Answer:

// Callback Hell occurs when multiple callbacks are nested inside one another, making the code difficult to read and maintain.

// Example:
setTimeout(() => {
    console.log("Step 1");

    setTimeout(() => {
        console.log("Step 2");

        setTimeout(() => {
            console.log("Step 3");

        }, 1000);

    }, 1000);

}, 1000);


// Why is it a problem?
// 1. Code becomes difficult to understand.
// 2. Debugging becomes difficult.
// 3. Code becomes complicated.
// 4. Error handling becomes difficult.
// Modern alternatives:
// - Promises
// - Async/Await
// Section B: Predict the Output
// Q5. Predict the output
// Code:
function processUser(name, callback) {
    console.log("Processing user: " + name);
    callback();
}

function onComplete() {
    console.log("Process completed!");
}

console.log("Start");

processUser("Alex", onComplete);

console.log("End");


// Output:
// Start
// Processing user: Alex
// Process completed!
// End


// Explanation:
// 1. Start prints first.
// 2. processUser() function is called.
// 3. User name Alex is printed.
// 4. Callback onComplete() executes.
// 5. End prints last.
// Important: This is a synchronous callback.
// Q6. Predict the output
// Code:
console.log("A");

setTimeout(function() {
    console.log("B");
}, 0);

console.log("C");

setTimeout(function() {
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
// - A, C and E execute synchronously.
// - B is scheduled using setTimeout(0).
// - D is scheduled after approximately 1 second.
// - After synchronous execution, B executes and then D.
// Section C: Coding Tasks
// Q7. Basic Callback
// Question: Create a function greetUser that accepts name and callback.

// Code:
function greetUser(name, callback) {

    console.log("Hello, " + name);

    callback();

}

function welcome() {
    console.log("Welcome to the course!");
}

greetUser("Alex", welcome);


// Output:
// Hello, Alex
// Welcome to the course!


// Explanation: We pass the welcome function as a callback to greetUser().
// Q8. Synchronous Callback (Array Method)
// Question: Use forEach to print each number multiplied by 2.

// Code:
let numbers = [5, 10, 15, 20, 25];

numbers.forEach(function(num) {

    console.log(num * 2);

});


// Output:
// 10
// 20
// 30
// 40
// 50


// Explanation:
// - forEach() is a Higher-Order Function.
// - It accepts a callback function.
// - num represents each array element.
// - Each number is multiplied by 2.
// Q9. Asynchronous Callback (setTimeout)
// Question: Print task messages using setTimeout.

// Code:
console.log("Task started");

setTimeout(function() {

    console.log("Task completed");

}, 3000);

console.log("You can continue working");


// Output:
// Task started
// You can continue working

// After 3 seconds:
// Task completed


// Explanation: setTimeout() executes the callback after approximately 3 seconds.
// Q10. Higher-Order Function
// Question: Create calculate function using add and multiply callbacks.

// Code:
function calculate(a, b, callback) {

    return callback(a, b);

}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log("Addition:", calculate(10, 20, add));

console.log("Multiplication:", calculate(10, 20, multiply));


// Output:
// Addition: 30
// Multiplication: 200


// Explanation:
// - calculate() accepts a callback.
// - add() performs addition.
// - multiply() performs multiplication.
// - We pass different functions to calculate.
// Q11. Filter with Callback
// Question: Get students who scored 50 or above.

// Code:
const students = [
    { name: "Riya", marks: 85 },
    { name: "Aman", marks: 42 },
    { name: "Sneha", marks: 67 },
    { name: "Rohan", marks: 39 }
];

const result = students.filter(function(student) {

    return student.marks >= 50;

});

console.log(result);


// Output:
// [
//     { name: "Riya", marks: 85 },
//     { name: "Sneha", marks: 67 }
// ]


// Explanation:
// - filter() checks every student.
// - student.marks >= 50 checks the condition.
// - Only students with marks 50 or above are returned.
// - Original array remains unchanged.
// Section D: Challenge Questions
// Q12. Nested Callbacks (Understanding Callback Hell)
// Question: Print four messages using nested setTimeout.

// Code:
// console.log("Step 1: Order placed");

setTimeout(function() {

    console.log("Step 2: Food is being prepared");

    setTimeout(function() {

        console.log("Step 3: Food is ready");

        setTimeout(function() {

            console.log("Step 4: Out for delivery");

        }, 2000);

    }, 2000);

}, 2000);


// Output:
// Step 1: Order placed

// After 2 seconds:
// Step 2: Food is being prepared

// After another 2 seconds:
// Step 3: Food is ready

// After another 2 seconds:
// Step 4: Out for delivery


// Explanation:
// - First message prints immediately.
// - Second message prints after 2 seconds.
// - Third message prints after another 2 seconds.
// - Fourth message prints after another 2 seconds.
// Total time: Approximately 6 seconds.

// This is an example of nested callbacks.
// Q13. Custom Higher-Order Function
// Question: Create repeatAction that calls callback n times.

// Code:
function repeatAction(n, callback) {

    for (let i = 1; i <= n; i++) {

        callback();

    }

}

function sayHello() {
    console.log("Hello");
}

repeatAction(3, sayHello);


// Output:
// Hello
// Hello
// Hello


// Explanation:
// - repeatAction() accepts two parameters.
// - n represents the number of repetitions.
// - callback represents the function.
// - The loop calls the callback 3 times.
// Another short method:
// repeatAction(5, function() {
//     console.log("Welcome");
// });


// Output: Welcome prints 5 times.
// Section E: Mini Project
// Q14. Simple Event Simulation
// Question: Simulate a button click using a callback and setTimeout.

// Code:
// function onButtonClick(callback) {

//     console.log("Button clicked!");

//     callback();

// }

function openPage() {

    console.log("Opening the page...");

    setTimeout(function() {

        console.log("Page loaded successfully");

    }, 2000);

}

onButtonClick(openPage);


// Output:
// Button clicked!
// Opening the page...

// After 2 seconds:
// Page loaded successfully