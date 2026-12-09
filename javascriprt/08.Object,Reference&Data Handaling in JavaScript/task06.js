// Section 6: JSON
// Practical Questions

// 01] Create a JavaScript object with name, age, and city. Convert it into a JSON string using JSON.stringify() and print it.

// Take the JSON string from the previous question and convert it back to an object using JSON.parse(). Print the name.

// 03] Create an object, convert it to JSON, and then parse it back. Change one property in the parsed object and print both.

// 04] Write a JSON string manually (with name and marks) and convert it into a JavaScript object. Print the marks.

// Code-Based Questions

// 05] Predict the output:
// var student = { name: "Sneha", marks: 91 };
// var str = JSON.stringify(student);
// console.log(str);
// 06] Predict the output:
// var jsonStr = '{"name":"Ravi","age":23}';
// var obj = JSON.parse(jsonStr);
// console.log(obj.name);
// Theory Question

// 07] What is the main difference between a JavaScript object and JSON? Why can’t we store functions in JSON?
// 01]
let person = { name: "Chetan", age: 21, city: "Pune" };
let jsonString = JSON.stringify(person);
console.log(jsonString);

// 02]
let parsedObject = JSON.parse(jsonString);
console.log(parsedObject.name);

// 03]

let originalObj = { name: "Ankit", age: 22 };
let jsonStr = JSON.stringify(originalObj);
let parsedObj = JSON.parse(jsonStr);
parsedObj.age = 25;
console.log(originalObj);
console.log(parsedObj);

// 04]

let jsonStringManual = '{"name":"Chetan","marks":85}';
let jsObject = JSON.parse(jsonStringManual);
console.log(jsObject.marks);

// 05]
var student = { name: "Sneha", marks: 91 };
var str = JSON.stringify(student);
console.log(str);


// 06]

var jsonStr = '{"name":"Ravi","age":23}';
var obj = JSON.parse(jsonStr);
console.log(obj.name);

// 07]
// The main difference between a JavaScript object and JSON is that a JavaScript object is a data structure used in JavaScript to store key-value pairs, while JSON (JavaScript Object Notation) is a lightweight data interchange format that represents data as a string. JSON is used for transmitting data between a server and a web application.
