// 1. Insert Variables (Interpolation)
// Q1. What is the purpose of ${} in template literals?
// Answer: ${} ka use template literal ke andar variables ki value insert karne ke liye hota hai.

// Example:
let name = "Rahul";

console.log(`Hello ${name}`);


// Output:
// Hello Rahul


// Q2. Predict the output.
let firstName = "Rahul";
let city = "Ahmedabad";

console.log(`My name is ${firstName} and I live in ${city}.`);


// Output:
// My name is Rahul and I live in Ahmedabad.


// Q3. Find and correct the error.
// Correct code:
let product = "Laptop";
let price = 45000;

let message = `The ${product} costs Rs. ${price}`;
console.log(message);


// Output:
// The Laptop costs Rs. 45000


// Mistake: Double quotes ki jagah backticks (`) use karne chahiye.
// Q4. Create variables and print the message.
let studentName = "Priya";
let collegeName = "ABC College";
let semester = 2;

console.log(`My name is $DIL0. I study at $DIL1 in semester $DIL2.`);


// Output:
// My name is Priya. I study at ABC College in semester 2.


// Q5. Movie details using template literals.
let movieName = "Pushpa";
let actor = "Allu Arjun";
let releaseYear = 2024;

console.log(`$DIL3 stars $DIL4 and was released in $DIL5.`);


// Output:
// Pushpa stars Allu Arjun and was released in 2024.


// Q6. Difference between two statements.
let name = "Amit";

console.log(`Hello $DIL6`);
console.log(`Hello name`);


// Output:
// Hello Amit
// Hello name


// Explanation:
// - $DIL7 variable ki value print karta hai.
// - name bina $DIL8 ke normal text print hota hai.
// Q7. Calculate total amount.
let itemName = "notebooks";
let quantity = 3;
let price = 50;

let total = quantity * price;

console.log(`You purchased $DIL9 $DIL10 at Rs. $DIL11 each. Total amount: Rs. $DIL12.`);


// Output:
// You purchased 3 notebooks at Rs. 50 each. Total amount: Rs. 150.


// 2. Insert Expressions
// Q1. What is an expression in JavaScript?
// Answer: Expression is a combination of values, variables and operators that produces a result.

// Example:
let a = 10;
let b = 20;

console.log(`Total: $DIL13`);


// Output:
// Total: 30


// Q2. Predict the output.
let x = 15;
let y = 5;

console.log(`Addition: $DIL14`);
console.log(`Division: $DIL15`);
console.log(`Remainder: $DIL16`);


// Output:
// Addition: 20
// Division: 3
// Remainder: 0


// Q3. Predict the output.
let a = 12;
let b = 8;

console.log(`Result: $DIL17`);
console.log(`Result: $DIL18`);


// Output:
// Result: 28
// Result: 40


// Explanation: Brackets ki calculation pehle hoti hai.
// Q4. Area and perimeter of rectangle.
let length = 10;
let width = 5;

console.log(`Area: $DIL19`);
console.log(`Perimeter: $DIL20`);


// Output:
// Area: 50
// Perimeter: 30


// Q5. Calculate simple interest.
let principal = 1000;
let rate = 5;
let time = 2;

console.log(`Simple Interest: $DIL21`);


// Output:
// Simple Interest: 100


// Q6. Find and correct the error.
// Correct code:
let num1 = 20;
let num2 = 10;

console.log(`Average: $DIL22`);


// Output:
// Average: 15


// Mistake: Brackets missing the. Average ke liye pehle dono numbers add karne hain.
// Q7. Calculate average marks.
let totalMarks = 425;
let totalSubjects = 5;

console.log(`You scored an average of $DIL23 marks.`);


// Output:
// You scored an average of 85 marks.


// 3. Multiline Strings
// Q1. What is a multiline string?
// Answer: A multiline string is a string that contains multiple lines.

// Template literals mein backticks (`) use karke easily multiple lines likh sakte hain.

// Example:
let message = `Hello
Welcome
JavaScript`;

console.log(message);


// Q2. Predict the output.
let message = `
JavaScript
Python
Java
`;

console.log(message);


// Output:

// JavaScript
// Python
// Java


// Note: Opening backtick ke baad newline hai, isliye first line blank dikhegi.
// Q3. Find and correct the error.
let details = `Name: Riya
Age: 20
Course: B.Tech`;

console.log(details);


// Output:
// Name: Riya
// Age: 20
// Course: B.Tech


// Mistake: Multiline string ke liye double quotes nahi, backticks use karte hain.
// Q4. Employee details.
let name = "Karan";
let department = "Development";
let salary = 30000;

let details = `Employee Details
Name: ${name}
Department: ${department}
Salary: ${salary}`;

console.log(details);


// Output:
// Employee Details
// Name: Karan
// Department: Development
// Salary: 30000


// Q5. Restaurant menu.
let menu = `Restaurant Menu
Pizza: Rs. 200
Burger: Rs. 100
Pasta: Rs. 150
Sandwich: Rs. 80`;

console.log(menu);


// Output:
// Restaurant Menu
// Pizza: Rs. 200
// Burger: Rs. 100
// Pasta: Rs. 150
// Sandwich: Rs. 80


// Q6. University notice.
let notice = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`;

console.log(notice);


// Output:
// IMPORTANT NOTICE
// ----------------
// Examination starts from 15 January.
// Students must carry their ID cards.
// Report 30 minutes before the exam.


// Q7. Create an invoice.
let customer = "Rahul";
let product = "Laptop";
let quantity = 2;
let price = 40000;

let total = quantity * price;

let invoice = `INVOICE
Customer: ${customer}
Product: ${product}
Quantity: ${quantity}
Price: Rs. ${price}
Total Amount: Rs. ${total}`;

console.log(invoice);


// Output:
// INVOICE
// Customer: Rahul
// Product: Laptop
// Quantity: 2
// Price: Rs. 40000
// Total Amount: Rs. 80000


// 4. HTML Templates
// Q1. What are HTML templates in JavaScript?
// Answer: HTML templates are HTML elements stored inside JavaScript strings.

// Template literals help us dynamically insert variables into HTML content.
// Q2. Predict the output.
let product = "Smartphone";
let price = 25000;

let html = `
<div>
    <h2>${product}</h2>
    <p>Price: Rs. ${price}</p>
</div>
`;

console.log(html);


// Output:
// <div>
//     <h2>Smartphone</h2>
//     <p>Price: Rs. 25000</p>
// </div>


// Q3. Find and correct the mistake.
let course = "Full Stack Development";
let duration = "6 Months";

let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;

console.log(card);


// Output:
// <div>
//     <h2>Full Stack Development</h2>
//     <p>6 Months</p>
// </div>


// Q4. Create a book card.
let bookName = "JavaScript";
let author = "John";
let price = 500;

let card = `
<div>
    <h2>${bookName}</h2>
    <p>Author: ${author}</p>
    <p>Price: Rs. ${price}</p>
</div>
`;

console.log(card);


// Q5. Restaurant menu item.
let dishName = "Pizza";
let category = "Fast Food";
let price = 250;

let menu = `
<div>
    <h2>${dishName}</h2>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${price}</p>
</div>
`;

console.log(menu);


// Q6. Employee profile.
let employeeName = "Rahul";
let designation = "Developer";
let department = "IT";
let experience = 2;

let profile = `
<div>
    <h2>${employeeName}</h2>
    <p>Designation: ${designation}</p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: ${experience} years</p>
</div>
`;

console.log(profile);


// Q7. Shopping product card with discount.
let productName = "Laptop";
let price = 50000;
let discount = 10;
let stockStatus = "Available";

let card = `
<div>
    <h2>${productName}</h2>
    <p>Price: Rs. ${price}</p>
    <p>Discount: ${discount}%</p>
    <p>Final Price: Rs. ${price - (price * discount / 100)}</p>
    <p>Stock: ${stockStatus}</p>
</div>
`;

console.log(card);


// Output:
// <div>
//     <h2>Laptop</h2>
//     <p>Price: Rs. 50000</p>
//     <p>Discount: 10%</p>
//     <p>Final Price: Rs. 45000</p>
//     <p>Stock: Available</p>
// </div>


// 5. Ternary Operator Inside Template Literals
// Q1. What is the purpose of ternary operator inside ${}?
// Answer: Ternary operator ka use condition check karne ke liye hota hai.

// Syntax:
// condition ? "True" : "False"


// Example:
let age = 20;

console.log(`Status: ${age >= 18 ? "Adult" : "Minor"}`);


// Output:
// Status: Adult


// Q2. Predict the output.
let age = 17;

console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);


// Output:
// Entry: Not Allowed


// Q3. Predict the output.
let temperature = 38;

let message = `Weather: ${
    temperature > 40 ? "Very Hot" :
    temperature >= 30 ? "Hot" : "Pleasant"
}`;

console.log(message);


// Output:
// Weather: Hot


// Q4. Check bank balance.
let balance = 1000;

console.log(`Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);


// Output:
// Status: Sufficient Balance


// Q5. Check attendance.
let attendance = 80;

console.log(`Result: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);


// Output:
// Result: Eligible for Exam


// Q6. Positive, negative or zero.
let number = -5;

console.log(`Number is ${
    number > 0 ? "Positive" :
    number < 0 ? "Negative" : "Zero"
}`);


// Output:
// Number is Negative


// Q7. Student result using nested ternary.
let marks = 85;
let studentName = "Rahul";

console.log(`${studentName}: ${
    marks >= 90 ? "Excellent" :
    marks >= 75 ? "Very Good" :
    marks >= 50 ? "Pass" : "Fail"
}`);


// Output:
// Rahul: Very Good


// 6. Objects & Arrays Inside Template Literals
// Q1. How can we access object properties and array elements?
// Answer:

// Object properties access karne ke liye dot (.) use karte hain.

// Array elements access karne ke liye index ([]) use karte hain.

// Example:
let student = {
    name: "Rahul"
};

let colors = ["Red", "Blue"];

console.log(`Name: ${student.name}`);
console.log(`Color: ${colors[0]}`);


// Output:
// Name: Rahul
// Color: Red


// Q2. Predict the output.
let employee = {
    name: "Meera",
    department: "HR"
};

console.log(`Employee: ${employee.name}`);
console.log(`Department: ${employee.department}`);


// Output:
// Employee: Meera
// Department: HR


// Q3. Predict the output.
let colors = ["Red", "Blue", "Green"];

console.log(`First Color: ${colors[0]}`);
console.log(`Last Color: ${colors[colors.length - 1]}`);


// Output:
// First Color: Red
// Last Color: Green


// Q4. Create a car object.
let car = {
    brand: "Tata",
    model: "Nexon",
    year: 2025
};

console.log(`My car is ${car.brand} ${car.model} launched in ${car.year}.`);


// Output:
// My car is Tata Nexon launched in 2025.


// Q5. Array of five cities using join().
let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);


// Output:
// My favourite cities are Delhi, Mumbai, Pune, Surat and Jaipur.


// Q6. Create an order summary.
let order = {
    customerName: "Rahul",
    product: "Laptop",
    quantity: 2
};

let price = 40000;
let total = price * order.quantity;

console.log(`Customer: ${order.customerName}
Product: ${order.product}
Quantity: ${order.quantity}
Total Price: Rs. ${total}`);


// Output:
// Customer: Rahul
// Product: Laptop
// Quantity: 2
// Total Price: Rs. 80000


// Q7. Array of three student objects.
let students = [
    { name: "Rahul", branch: "CSE", marks: 80 },
    { name: "Ananya", branch: "IT", marks: 88 },
    { name: "Priya", branch: "AI/ML", marks: 90 }
];

let student = students[1];

console.log(`Student Name: ${student.name}
Branch: ${student.branch}
Marks: ${student.marks}`);


// Output:
// Student Name: Ananya
// Branch: IT
// Marks: 88


// 7. Common Mistakes in Template Literals
// Q1. Which symbol is used to create template literals?
// Answer: Backticks (`) are used to create template literals.

// Single and double quotes don't support $DIL24 interpolation.

// Example:
// let name = "Rahul";

// console.log(`Hello $DIL25`);


// Q2. Predict the output.
let name = "Rohit";

console.log(`Hello name`);
console.log(`Hello $DIL26`);


// Output:
// Hello name
// Hello Rohit


// Q3. Find and correct the error.
let price = 500;

console.log(`The price is $DIL27`);


// Output:
// The price is 500


// Q4. Correct syntax to insert courseName.
let courseName = "JavaScript";

console.log(`My course is $DIL28`);


// Q5. Find and correct all mistakes.
// let name = "Sneha";
// let age = 21;

// let message = `My name is $DIL29
// I am $DIL30 years old.`;

// console.log(message);


// Output:
// My name is Sneha
// I am 21 years old.


// Q6. Student expects Total: 100.
// Correct code:
let a = 40;
let b = 60;

console.log(`Total: $DIL31`);


// Output:
// Total: 100


// Mistake: a + b ko $DIL32 ke andar likhna chahiye.
// Q7. Display product details.
let product = "Headphones";
let quantity = 2;
let price = 1500;

let total = quantity * price;

let message = `Product: $DIL33
Quantity: $DIL34
Price per item: Rs. $DIL35
Total Amount: Rs. $DIL36`;

console.log(message);


// Output:
// Product: Headphones
// Quantity: 2
// Price per item: Rs. 1500
// Total Amount: Rs. 3000