// Section 7: Shallow Copy vs Deep Copy
// Practical Questions

// 01] Create an object with a nested address object. Make a shallow copy using Object.assign(). Change the city in the copy and print the original object.

// 02] Create the same nested object. Make a deep copy using JSON.parse(JSON.stringify()). Change the city in the deep copy and print the original.

// 03]   Create an object containing an array. Make a shallow copy and push a new element into the array through the copy. Check the original.

// 04] Create a nested object and make both shallow and deep copies. Modify both copies and compare the effect on the original.

// Code-Based Questions

//05] Predict the output:
// var original = { name: "Priya", address: { city: "Surat" } };
// var shallow = Object.assign({}, original);
// shallow.address.city = "Ahmedabad";
// console.log(original.address.city);
// 06] Predict the output:
// var original = { name: "Priya", address: { city: "Surat" } };
// var deep = JSON.parse(JSON.stringify(original));
// deep.address.city = "Rajkot";
// console.log(original.address.city);
// Theory Question

// 07] What is the difference between Shallow Copy and Deep Copy? When should we prefer a deep copy?

// 01]
let original = { name: "Priya", address: { city: "Surat" } };
let shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city);

// 02]
let original2 = { name: "Priya", address: { city: "Surat" } };
let deep = JSON.parse(JSON.stringify(original2));
deep.address.city = "Rajkot";
console.log(original2.address.city);

// 03]
let original3 = { name: "Priya", hobbies: ["reading", "swimming"] };
let shallowCopy = Object.assign({}, original3);
shallowCopy.hobbies.push("coding");
console.log(original3.hobbies);

// 04]
let original4 = { name: "Priya", address: { city: "Surat" } };
let shallowCopy2 = Object.assign({}, original4);
let deepCopy = JSON.parse(JSON.stringify(original4));

shallowCopy2.address.city = "Ahmedabad";
deepCopy.address.city = "Rajkot";
console.log(original4.address.city);


// 05]
var original = { name: "Priya", address: { city: "Surat" } };
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city);

// 06]
var original = { name: "Priya", address: { city: "Surat" } };
var deep = JSON.parse(JSON.stringify(original));
deep.address.city = "Rajkot";
console.log(original.address.city);

// 07]
// Shallow Copy: Creates a new object with the same properties as the original object. However, if the original object has nested objects, the nested objects are not copied; instead, references to the same nested objects are used.
// Deep Copy: Creates a new object with all properties and nested objects recursively copied. This ensures that changes to the copy do not affect the original object.
