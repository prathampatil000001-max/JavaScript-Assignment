// Section 3: Copying Objects Does NOT Create a New Object
// Create an object with name and marks. Assign it to a second variable using =. Change the marks through the second variable and print both objects. Write one clear sentence stating whether a new object was created or not.

// Write code that starts with one object and creates a second variable by simple assignment. Modify a property through the new variable. Then answer: How many objects exist in memory after the assignment?

// Create two variables that point to the same object through assignment. Re-assign a completely new object to the second variable. Print both variables and explain what happened to the original object.

// Write a short comparison: show the result of assigning a number versus assigning an object. After both cases, state in one line what the assignment operator actually copies in each case.

// 1. Create an object with name and marks and assign it to a second variable

let student1 = {
    name: "Rahul",
    marks: 85
};

let student2 = student1;

student2.marks = 95;

console.log("First Object:", student1);
console.log("Second Object:", student2);

// Explanation: No new object was created because both variables point to the same object in memory.


// 2. Create a second variable using simple assignment

let person1 = {
    name: "Amit",
    age: 22
};

let person2 = person1;

person2.age = 25;

console.log("Person 1:", person1);
console.log("Person 2:", person2);

// Answer: Only ONE object exists in memory after the assignment because both variables refer to the same object.


// 3. Re-assign a completely new object to the second variable

let studentA = {
    name: "Rohit",
    marks: 80
};

let studentB = studentA;

// Assign a new object
studentB = {
    name: "Vikram",
    marks: 90
};

console.log("Student A:", studentA);
console.log("Student B:", studentB);

// Explanation: Student A still refers to the original object, while Student B now refers to a new object.
// The original object was not changed.


// 4. Comparison: Assigning a Number vs Assigning an Object

// Number assignment (Primitive)
let num1 = 10;
let num2 = num1;

num2 = 20;

console.log("Number 1:", num1);
console.log("Number 2:", num2);


// Object assignment (Reference)
let obj1 = {
    name: "Rahul",
    age: 20
};

let obj2 = obj1;

obj2.age = 25;

console.log("Object 1:", obj1);
console.log("Object 2:", obj2);

// Explanation:
// In number assignment, the actual primitive value is copied.
// In object assignment, the reference to the object is copied.