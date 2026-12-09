// Section 3: Immutability & Mutability
// Practical Questions

// 01]Create an object user with name: "Meera". Change the name to "Ananya" and print the object to show it is mutable.

// 02]Create an array colors = ["Red", "Blue"]. Add "Green" using push() and print the array.

// 03]Create an object student with name and marks. Use Object.freeze() on it. Try to change the marks and add a new property city. Print the object.

// 04]Create an array numbers = [10, 20, 30]. Freeze it using Object.freeze(). Try to push 40 and change the first element. Print the array.

// Code-Based Questions

// 05]Predict the output:
// var str = "Hello";
// str[0] = "h";
// console.log(str);
// 06]Predict the output:
// var book = { title: "JS" };
// Object.freeze(book);
// book.title = "JavaScript";
// book.pages = 300;
// console.log(book);
// Theory Question

// 07]What is the difference between mutable and immutable data? How can we make an object immutable in JavaScript?

// 01]
let user = { name: "Meera" };
user.name = "Ananya";
console.log(user);

// 02]
let colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors);

// 03]
let student = { name: "Chetan", marks: 85 };
Object.freeze(student);
student.marks = 95;
student.city = "Pune";
console.log(student);

// 04]
let numbers = [10, 20, 30];
Object.freeze(numbers);
numbers.push(40);
numbers[0] = 100;
console.log(numbers);

// 05]
var str = "Hello";
str[0] = "h";
console.log(str);
// 06]
var book = { title: "JS" };
Object.freeze(book);
book.title = "JavaScript";
book.pages = 300;
console.log(book);
// 07]
// The difference between mutable and immutable data is that mutable data can be changed after it is created, while immutable data cannot be changed. In JavaScript, we can make an object immutable using Object.freeze().