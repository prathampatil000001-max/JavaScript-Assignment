// Section 5: Copying Objects & Arrays
// Practical Questions

// 01]Create an object s1 with name and marks. Create a copy using Object.assign(). Change the marks in the copy and print both objects.

// 02]Create an object and make a copy using the spread operator. Change the name in the copy and print both.

// 03]Create an array arr1 = [10, 20, 30]. Create a copy using slice(). Add 40 to the copy and print both arrays.

// 04]Create an array and make a copy using the spread operator. Change the first element of the copy and print both arrays.

// Code-Based Questions

// 05] Predict the output:
// var obj1 = { x: 10 };
// var obj2 = Object.assign({}, obj1);
// obj2.x = 20;
// console.log(obj1.x);
// console.log(obj2.x);
// 06] Predict the output:
// var a = [1, 2, 3];
// var b = [...a];
// b.push(4);
// console.log(a);
// console.log(b);
// Theory Question

// 07] What is the difference between copying an object using assignment (=) and using Object.assign() or spread operator?

// 01]
let s1 = { name: "Chetan", marks: 85 };
let s2 = Object.assign({}, s1);
s2.marks = 95;
console.log(s1);
console.log(s2);

// 02]
let originalObj = { name: "Chetan", age: 21 };
let copiedObj = { ...originalObj };
copiedObj.name = "Ankit";
console.log(originalObj);
console.log(copiedObj);

// 03]
let arr1 = [10, 20, 30];
let arr2 = arr1.slice();
arr2.push(40);
console.log(arr1);
console.log(arr2);

// 04]
let originalArray = [1, 2, 3];
let copiedArray = [...originalArray];
copiedArray[0] = 100;
console.log(originalArray);
console.log(copiedArray);

// 05]
var obj1 = { x: 10 };
var obj2 = Object.assign({}, obj1);
obj2.x = 20;
console.log(obj1.x);
console.log(obj2.x);

// 06]
var a = [1, 2, 3];
var b = [...a];

b.push(4);
console.log(a);
console.log(b);

// 07]
// The difference between copying an object using assignment (=) and using Object.assign() or the spread operator is that assignment creates a reference to the original object, meaning changes to the new variable will affect the original object. In contrast, Object.assign() and the spread operator create a shallow copy of the object, so changes to the new object do not affect the original object.
