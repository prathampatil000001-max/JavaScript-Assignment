// Section 1: Reference Datatype & Value Datatype
// Practical Questions

// 01]Create a number variable score with value 85. Assign it to another variable newScore. Change newScore to 95. Print both variables and observe the result.

// 02]Create an object student with properties name: "Chetan" and age: 21. Assign it to another variable temp. Change the name using temp. Print both variables.

// 03]Create an array marks = [70, 80, 90]. Assign it to another variable copyMarks. Add 95 to copyMarks using push(). Print both arrays.

// 04]Create a string variable city = "Pune". Assign it to another variable newCity. Change newCity to "Mumbai". Print both variables.

// Code-Based Questions

// 05]Predict the output of the following code and explain the reason:
// var a = 40;
// var b = a;
// b = 60;
// console.log(a);
// console.log(b);
// 06]Predict the output of the following code:
// var obj1 = { name: "Priya" };
// var obj2 = obj1;
// obj2.name = "Sneha";
// console.log(obj1.name);
// Theory Question

// 07]What is the main difference between Value Datatype and Reference Datatype in JavaScript? Explain with one example of each.
// 01]
let score = 85;
let newScore = score;

newScore = 95;

console.log(score);
console.log(newScore);


// 02]
let student = { name: "Chetan", age: 21 };
let temp = student;

temp.name = "Ankit";

console.log(student.name);
console.log(temp.name);

// 03]
let marks = [70, 80, 90];
let copyMarks = marks;

copyMarks.push(95);

console.log(marks);
console.log(copyMarks);

// 04]
let city = "Pune";
let newCity = city;

newCity = "Mumbai";

console.log(city);
console.log(newCity);

// 05]
var a = 40;
var b = a;
b = 60;
console.log(a);
console.log(b);

// 06]
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name);

// 07]
// What is the main difference between Value Datatype and Reference Datatype in JavaScript? Explain with one example of each.
// Value Datatype: When a value of a value datatype is assigned to another variable, a copy of the value is created.
// Example: let a = 5; let b = a; b = 10; console.log(a); // Output: 5
// Reference Datatype: When an object of a reference datatype is assigned to another variable, a reference to the original object is created.
// Example: let obj1 = { name: "Priya" }; let obj2 = obj1; obj2.name = "Sneha"; console.log(obj1.name); // Output: "Sneha"
