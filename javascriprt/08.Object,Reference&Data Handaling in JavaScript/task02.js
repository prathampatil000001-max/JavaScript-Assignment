// Section 2: Call by Value & Call by Reference (Call by Sharing)
// Practical Questions

// 01]Write a function updateNumber that takes a number and sets it to 100 inside the function. Call the function with a variable and print the variable after calling.

// 02]Write a function updateStudent that takes a student object and changes its marks to 95. Call the function and print the original object.

// 03]  Create a function that receives an array and adds a new element "JavaScript" to it. Call the function and print the original array.

// 04]Write a function that receives an object and tries to reassign a completely new object to the parameter. Check whether the original variable changes or not.

// Code-Based Questions

// 05]Predict the output:
// function change(x) {
//     x = 200;
// }
// var num = 50;
// change(num);
// console.log(num);
// 06]Predict the output:
// function update(obj) {
//     obj.city = "Delhi";
// }
// var person = { city: "Jaipur" };
// update(person);
// console.log(person.city);
// Theory Question

// 07]Why do we say that JavaScript has only “Call by Value” even when working with objects? What is meant by Call by Sharing?
// 01]
function updateNumber(num) {
    num = 100;
}
let num = 50;
updateNumber(num);
console.log(num);

// 02]
function updateStudent(student) {
    student.marks = 95;
}
let student = { name: "Chetan", marks: 85 };
updateStudent(student);
console.log(student.marks);

// 03]
function addElement(arr) {
    arr.push("JavaScript");
}
let languages = ["Python", "Java"];
addElement(languages);
console.log(languages);

// 04]
function reassignObject(obj) {
    obj = { name: "New Object" };
}
let originalObj = { name: "Original Object" };
reassignObject(originalObj);
console.log(originalObj.name);

// 05]
function change(x) {
    x = 200;
}
var num = 50;
change(num);
console.log(num);

// 06]
function update(obj) {
    obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city);

// 07]
// JavaScript has only "Call by Value" because when we pass a variable to a function, a copy of the value is made. For primitive types (like numbers, strings, booleans), this means that changes made to the parameter inside the function do not affect the original variable.
// However, for objects and arrays (which are reference types), the value that is copied is the reference to the object. This means that while we cannot change the reference itself (i.e., reassign the parameter to a new object), we can modify the properties of the object that the reference points to. This behavior is often referred to as "Call by Sharing," where the function shares access to the same object in memory, allowing modifications to its properties. 
