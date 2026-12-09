// Assignment – Objects in JavaScript

// Section 1: What Is an Object?
// Create an object named book with three properties: title, author, and pages.
// Create an object that stores a string, a number, and a boolean value.
// Create an object named person that contains a string, a number, a boolean, an array, and a nested object.
// Create an object that includes all six types of values: string, number, boolean, array, nested object, and a method.
// Write an object named student that has a method returning a greeting message using the student’s name.
// Section 1: What Is an Object?

// 1. Create an object named book with three properties
let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208
};

console.log(book);


// 2. Create an object that stores a string, a number, and a boolean
let myObject = {
    name: "John",
    age: 25,
    isStudent: true
};

console.log(myObject);


// 3. Create an object named person with string, number, boolean, array, and nested object
let person = {
    name: "Rahul",
    age: 22,
    isStudent: true,
    hobbies: ["Reading", "Coding", "Gaming"],
    address: {
        city: "Pune",
        country: "India"
    }
};

console.log(person);


// 4. Create an object with all six types of values
let employee = {
    name: "Amit",
    age: 28,
    isEmployed: true,
    skills: ["JavaScript", "HTML", "CSS"],
    address: {
        city: "Mumbai",
        country: "India"
    },
    greet: function() {
        return "Hello, welcome!";
    }
};

console.log(employee);
console.log(employee.greet());


// 5. Create a student object with a greeting method
let student = {
    name: "Priya",

    greet: function() {
        return "Hello, my name is " + this.name;
    }
};

console.log(student.greet());


const order = [
    {
        orderId: 1,
        product: [
            { name: "Laptop", price: 50000, quantity: 1 },
            { name: "Mouse", price: 500, quantity: 2 }
        ]
    },
    {
        orderId: 2,
        product: [
            { name: "Mobile", price: 20000, quantity: 2 },
            { name: "Headphone", price: 2000, quantity: 1 }
        ]
    }
];

// Calculate total of each order
order.forEach((item) => {
    let total = item.product.reduce((sum, p) => {
        return sum + (p.price * p.quantity);
    }, 0);

    console.log("Order ID:", item.orderId);
    console.log("Total:", total);
});
