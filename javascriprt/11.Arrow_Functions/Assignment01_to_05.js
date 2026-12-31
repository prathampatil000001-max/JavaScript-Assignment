// Assignment- Arrow Functions in JS
// Section 1 => What Are Arrow Functions?
// Guess the output of the following code:
const greet = () => {
    console.log("Hello Students!");
};
greet();
// output: Hello Students!

// 02]Debug the following code and correct it so that it works properly:
const welcome = () => {// fuctoion name is missing
    console.log("Welcome to JavaScript");
};
welcome();

// 03] What is an arrow function? How is it different in appearance from a normal function?
// An arrow function is a concise way to write functions in JavaScript. It uses the `=>` syntax and does not have its own `this`, `arguments`, or `super`. Arrow functions are often used for shorter functions and callbacks. 

//04] Write an arrow function named sayHello that prints "Hello Students!" when called.
const sayHello = () => {
    console.log("Hello Students!");
};
sayHello();

// 05] Convert the following normal function into an arrow function:
// function add(a, b) {
//     return a + b;
// }

function introduce() {
    console.log("I am learning arrow functions");
}
const add = (a, b) => a + b;



// Section 2 => Arrow Function Syntax

// 01] Guess the output of the following code:


const add = (a, b) => {
    console.log(a + b);
};
add(15, 25);
// output: 40

// 02]Debug the following code:
const multiply = (a, b) => {
    console.log(a * b);
};
multiply(4, 5);


// Explain the basic syntax of an arrow function and mention the purpose of each part (const, parameters, =>, and {}).

// The basic syntax of an arrow function in JavaScript consists of several parts:
// 1. `const`: This keyword is used to declare a constant variable that holds the arrow function. It ensures that the function reference cannot be reassigned. 

// 2. `parameters`: These are the input values that the function takes. They are enclosed in parentheses `()` and can be zero or more parameters. If there is only one parameter, the parentheses can be omitted.

// 3. `=>`: This is the arrow syntax that separates the parameters from the function body. It indicates that the function is an arrow function.        
// 4. `{}`: These curly braces enclose the function body, which contains the code that will be executed when the function is called. If the function body consists of a single expression, the braces can be omitted, and the expression will be implicitly returned.

// 05] Create an arrow function that accepts three numbers and prints their sum. Call the function with values of your choice.
const printSum = (a, b, c) => {
    console.log(a + b + c);
};
printSum(10, 20, 30);




///////////////////////////////////===========================//////////////////////////////////////////////////////////////////////////////
// Section 3 => Arrow Functions with Different Parameters
// Guess the output of the following code:
 const square = num => {
    console.log(num * num);
};
square(6);

// output: 36

// 02] Debug the following code:
const greet = name =>  {

    console.log("Hello " + name);
};
greet("Rahul");

// 03]When are parentheses around parameters optional in an arrow function? When are they compulsory?
// Parentheses around parameters are optional when there is only one parameter. They are compulsory when there are zero or multiple parameters.

// 04] Write an arrow function without any parameters that prints "Learning JavaScript is fun!".
const printMessage = () => {
    console.log("Learning JavaScript is fun!");
};



// 05]Write three arrow functions:
// One with no parameters
const printNoParams = () => {
    console.log("No parameters");
};
printNoParams()

// One with a single parameter (to find the cube of a number)
const findCube = num => {
    console.log(num * num * num);
};

// One with two parameters (to find the product of two numbers)
const findProduct = (a, b) => {
    console.log(a * b);
};

/////////////////////////////////=============================////////////////////////////////////////////////////////
// Section 4 => Arrow Function with Return
// Guess the output of the following code:
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(7, 8));

// output: 56

// 02] Debug the following code:
const divide = (a, b) => {
    return a/b; // missing return statement
};
console.log(divide(20, 5)); // output: 4

// 03] What is the purpose of the return keyword in an arrow function? What happens if we forget to write return inside curly braces?
// ==>>The return keyword is used to specify the value that an arrow function should return. If we forget to write return inside curly braces, the function will implicitly return undefined.

// 04] Write an arrow function that accepts a number and returns its square.
const square = num => {
    return num * num;
};
console.log(square(6)); // output: 36

// 05]Write an arrow function that accepts marks as a parameter and returns "Pass" if marks are greater than or equal to 40, otherwise returns "Fail".
const checkResult = marks => {
    return marks >= 40 ? "Pass" : "Fail";
};
console.log(checkResult(45)); // output: Pass
console.log(checkResult(35)); // output: Fail
