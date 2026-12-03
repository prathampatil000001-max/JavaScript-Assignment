// Section 3: Copying Objects Does NOT Create a New Object
// Create an object with name and marks. Assign it to a second variable using =. Change the marks through the second variable and print both objects. Write one clear sentence stating whether a new object was created or not.

// Write code that starts with one object and creates a second variable by simple assignment. Modify a property through the new variable. Then answer: How many objects exist in memory after the assignment?

// Create two variables that point to the same object through assignment. Re-assign a completely new object to the second variable. Print both variables and explain what happened to the original object.

// Write a short comparison: show the result of assigning a number versus assigning an object. After both cases, state in one line what the assignment operator actually copies in each case.

// Assigning a number (primitive type)
let num1 = 5;
let num2 = num1;
num2 = 10;
console.log(num1); // 5
console.log(num2); // 10

// Assigning an object (reference type)
let obj1 = { name: "Alice", age: 20 };
let obj2 = obj1;
obj2.age = 25;
console.log(obj1); // { name: "Alice", age: 25 }
console.log(obj2); // { name: "Alice", age: 25 }

// 03]
let student1 = {
    name: "Rahul",
    marks: 85
};

let student2 = student1;

student2 = {
    name: "Amit",
    marks: 95
};

console.log(student1);
console.log(student2);

// 04]
// Number assignment
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20


// Object assignment
let obj1 = {
    name: "Rahul"
};

let obj2 = obj1;

obj2.name = "Amit";

console.log(obj1); // { name: "Amit" }
console.log(obj2); // { name: "Amit" }

