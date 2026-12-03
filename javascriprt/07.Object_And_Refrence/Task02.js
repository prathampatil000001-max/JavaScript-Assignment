// Section 2: Objects Are Stored by Reference
// 01]Create an object that stores a student’s name and age. Assign the object to a second variable. Print both variables. Then write one sentence explaining what each variable actually holds in memory.

// 02]Create an object with three properties. Assign it to two more variables so that three variables point to the same object. Change one property using the third variable and print the object using the first variable. Explain why the change is visible.

// 03]Draw (or clearly describe in text) the memory situation after this code runs:

// var student = { name: "Vikram", age: 19 };
// var temp = student;
// Show what lives in the variable and what lives in the actual memory location.

// 04]Create an object and three different variables that all refer to it. Change different properties through different variables and print the final state of the object from any one of the variables.


// 01]
let student = {
    name: "Rahul",
    age: 20
};

let student2 = student;

console.log(student);
console.log(student2);

// 02]
let student = {
    name: "Amit",
    age: 21,
    city: "Delhi"
};

let a = student;
let b = student;

b.age = 25;

console.log(student);

// 03]
var student = {
    name: "Vikram",
    age: 19
};

var temp = student;


// 04]

let person = {
    name: "Rahul",
    age: 20,
    city: "Mumbai"
};

let a = person;
let b = person;

a.name = "Amit";
b.age = 25;
person.city = "Delhi";

console.log(a);