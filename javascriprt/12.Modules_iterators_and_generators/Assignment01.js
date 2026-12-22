// JavaScript Modules Assignment – All Answers
// Note: Har question ko comment (// Q1) kiya hai. Sirf answers ka code uncomment rakha hai, taaki directly copy karke run kar sako.
// Section 1
// Q1. Guess the Output
// Q1. Guess the Output

// math.js
export const x = 10;

export function double(n) {
    return n * 2;
}

// main.js
import { x, double } from "./math.js";

console.log(double(x) + 5);

// Output: 25


  
// Q2. Guess the Output

// utils.js
export default function greet(name) {
    return `Hello ${name}`;
}

export const version = "1.0";

// app.js
import sayHello, { version } from "./utils.js";

console.log(sayHello("Amit"));
console.log(version);

// Output:
// Hello Amit
// 1.0


Q3. Debug the Code
// Q3. Debug the Code

// student.js
export default class Student {
    constructor(name) {
        this.name = name;
    }
}

// main.js
import Student from "./student.js";

const s = new Student("Riya");

console.log(s.name);

// Output: Riya


// Error: Default export ko curly braces {} ke bina import karte hain.
// Q4. Debug the Code
// Q4. Debug the Code

// config.js
const apiKey = "abc123";
const timeout = 5000;

export { apiKey, timeout };

// main.js
import { apiKey, timeout } from "./config.js";

console.log(apiKey, timeout);

// Output: abc123 5000


// Error: Named exports ko import karte waqt curly braces {} lagana zaroori hai.
// Q5. Guess the Output / Error
// Q5. Guess the Output / Error

// counter.js
export let count = 0;

export function increase() {
    count++;
}

// main.js
import { count, increase } from "./counter.js";

increase();

// count = 100;  // Error: Assignment to constant variable

console.log(count);

// Output: 1


// Explanation: Imported values ko directly reassign nahi kar sakte. Lekin exported function ke through original variable change ho sakta hai.
// Section 2
// Q6. Difference between Named Export and Default Export
// Q6. Named Export and Default Export

// Named Export
export const name = "Rahul";
export const age = 20;

// Import
import { name, age } from "./user.js";


// Default Export
export default function greet() {
    console.log("Hello");
}

// Import
import greet from "./greet.js";


// Difference:
// - Named Export: Ek file mein multiple named exports ho sakte hain. Import karte waqt {} use karte hain.
// - Default Export: Ek file mein sirf one default export ho sakta hai. Import karte waqt {} nahi lagate.
// Q7. One or Two Lines Answers
// a) Can a file have more than one default export?

// No, ek file mein sirf one default export allowed hai.

// b) Are imported values read-only?

// Yes, imported bindings read-only hote hain. Directly reassign karne par error aata hai.

// c) Why do we write type="module"?

// Browser ko batane ke liye ki JavaScript file ES6 module hai aur usmein import/export use honge.

// d) What does import * as tools do?

// Ye module ke saare named exports ko tools naam ke object ke andar import karta hai.
// Q8. Three Important Rules of ES6 Modules
// 1. Ek file mein multiple named exports ho sakte hain, lekin only one default export.
// 2. Imported values ko directly change ya reassign nahi kar sakte.
// 3. Browser mein modules use karne ke liye <script type="module"> likhte hain.
// Section 3
// Q9. Calculator Module
// File: calculator.js
// Q9. Calculator Module

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}


// File: main.js
import { add, subtract, multiply } from "./calculator.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));

// Output:
// 15
// 5
// 50


// Q10. Logger Module
// File: logger.js
// Q10. Logger Module

export default function logMessage(message) {
    console.log("LOG: " + message);
}

export const LEVEL = "INFO";


// File: app.js
import logMessage, { LEVEL } from "./logger.js";

logMessage("Welcome to JavaScript");

console.log(LEVEL);

// Output:
// LOG: Welcome to JavaScript
// INFO


// Q11. User and Settings Module
// File: user.js
// Q11. User and Settings Module

const User = {
    name: "Rahul",
    age: 20,

    getInfo() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
};

export default User;


// File: settings.js
export const theme = "dark";

export function getTheme() {
    return theme;
}


File: main.js
import User from "./user.js";
import { theme, getTheme } from "./settings.js";

console.log(User.getInfo());
console.log(theme);
console.log(getTheme());

// Output:
// Name: Rahul, Age: 20
// dark
// dark


// Q12. Export All Functions Together
// File: helpers.js
// Q12. Export All Functions Together

function sayHi() {
    console.log("Hi");
}

function sayBye() {
    console.log("Bye");
}

function sayThanks() {
    console.log("Thank You");
}

export { sayHi, sayBye, sayThanks };


// File: main.js
// Method 1: Individual Named Imports

import { sayHi, sayBye, sayThanks } from "./helpers.js";

sayHi();
sayBye();
sayThanks();


// Method 2: Import All

import * as helpers from "./helpers.js";

helpers.sayHi();
helpers.sayBye();
helpers.sayThanks();

// Output:
// Hi
// Bye
// Thank You
// Hi
// Bye
// Thank You


// Q13. Math Module Project
// Project Structure
// project/
// │
// ├── index.html
// │
// └── js/
//     ├── math.js
//     └── main.js


// File: js/math.js
// Q13. Math Module

export default function square(n) {
    return n * n;
}

export const PI = 3.14;


// File: js/main.js
import square, { PI } from "./math.js";

console.log(square(5));
console.log(PI);

// Output:
// 25
// 3.14


// File: index.html
// <!DOCTYPE html>
// <html>
// <head>
//     <title>Math Module</title>
// </head>
// <body>

//     <h1>JavaScript Modules</h1>

//     <script type="module" src="./js/main.js"></script>

// </body>
// </html>


// Q14. Messages Module
// File: messages.js
// Q14. Messages Module

export default function welcome(name) {
    return "Welcome, " + name;
}

export const appName = "CodeMaster";


// File: main.js
import welcome, { appName } from "./messages.js";

console.log(welcome("Rahul"));
console.log(appName);

// Output:
// Welcome, Rahul
// CodeMaster


// Q15. Math Utils Module
// File: mathUtils.js
// Q15. Math Utils Module

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function divide(a, b) {
    return a / b;
}

export { add, subtract, divide };


// File: main.js
import * as calc from "./mathUtils.js";

console.log(calc.add(10, 5));
console.log(calc.subtract(10, 5));
console.log(calc.divide(10, 5));

// Output:
// 15
// 5
// 2


// Q16. Re-export Modules
// File: colors.js
// Q16. Re-export Modules

export const primary = "blue";

export const secondary = "green";


// File: theme.js
export * from "./colors.js";


// File: app.js
import { primary, secondary } from "./theme.js";

console.log(primary);
console.log(secondary);

// Output:
// blue
// green


// Q17. Validator Module
// File: validator.js
// Q17. Validator Module

export function isEmail(email) {
    return email.includes("@");
}

export function isStrongPassword(password) {
    return password.length >= 6;
}


// File: main.js
import { isEmail, isStrongPassword } from "./validator.js";

console.log(isEmail("abc@gmail.com"));
console.log(isEmail("abcgmail.com"));

console.log(isStrongPassword("hello123"));
console.log(isStrongPassword("abc"));

// Output:
// true
// false
// true
// false


// Q18. Navbar Module
// File: navbar.js
// Q18. Navbar Module

export default function createNavbar() {

    return `
        <style>
            nav {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: black;
                padding: 15px 30px;
            }

            nav img {
                width: 50px;
            }

            nav button {
                padding: 10px 20px;
                margin-left: 10px;
                background: white;
                border: none;
                cursor: pointer;
            }
        </style>

        <nav>
            <div>
                <img src="https://via.placeholder.com/50" alt="Logo">
            </div>

            <div>
                <button>Login</button>
                <button>Signup</button>
            </div>
        </nav>
    `;
}


// File: index.js
import createNavbar from "./navbar.js";

document.body.innerHTML = createNavbar();


// File: index.html
// <!DOCTYPE html>
// <html>
// <head>
//     <title>Navbar Project</title>
// </head>
// <body>

//     <script type="module" src="./index.js"></script>

// </body>
// </html>


// Bonus: Class-Based Questions
// Q19. Product Module
// File: store.js
// Q19. Product Module

export default class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

export const discount = 10;

export function applyDiscount(price) {
    return price - (price * discount / 100);
}


// File: main.js
import Product, { discount, applyDiscount } from "./store.js";

const p = new Product("Laptop", 50000);

console.log("Product:", p.name);
console.log("Original Price:", p.price);
console.log("Discount:", discount + "%");
console.log("Final Price:", applyDiscount(p.price));

// Output:
// Product: Laptop
// Original Price: 50000
// Discount: 10%
// Final Price: 45000


// Q20. Student Module
// File: student.js
// Q20. Student Module

export default class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    getResult() {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
}


// File: school.js
export const schoolName = "CodingGita Public School";


// File: main.js
import Student from "./student.js";
import { schoolName } from "./school.js";

const s1 = new Student("Rahul", 80);
const s2 = new Student("Amit", 30);

console.log(schoolName);

console.log(s1.name, s1.getResult());
console.log(s2.name, s2.getResult());

// Output:
// CodingGita Public School
// Rahul Pass
// Amit Fail