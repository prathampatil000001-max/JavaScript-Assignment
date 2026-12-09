// Section 4: Useful Object Built-in Methods
// Practical Questions

//01] Create an object student with three properties. Use Object.keys() and print all property names.

//02] Create an object and use Object.values() to print all values.

//03] Create an object and use Object.entries() to print all key-value pairs using a loop.

//04] Create two objects. Use Object.assign() to copy properties from both into a new empty object and print the result.

// Code-Based Questions

//05] Predict the output:
// var car = {
//     brand: "Tata",
//     model: "Nexon",
//     info: function() {
//         console.log(this.brand + " " + this.model);
//     }
// };
// car.info();
// 06] Predict the output:
// var user = { name: "Rohan", age: 22 };
// console.log("name" in user);
// console.log("city" in user);
// Theory Question

// 07] What is the use of this keyword inside an object method? Explain with a small example.
// 01]
let student = {
    name: "Chetan",
    age: 21,
    marks: 85
};
console.log(Object.keys(student));

// 02]
let myObject = {
    name: "John",
    age: 25,
    isStudent: true
};
console.log(Object.values(myObject));

// 03]
let person = {
    name: "Rahul",
    age: 22,
    isStudent: true
};
for (let [key, value] of Object.entries(person)) {
    console.log(key + ": " + value);
}

// 04]
let obj1 = { name: "Chetan", age: 21 };
let obj2 = { city: "Pune", country: "India" };
let mergedObj = Object.assign({}, obj1, obj2);
console.log(mergedObj);

// 05]
var car = {
    brand: "Tata",
    model: "Nexon",
    info: function() {  
        console.log(this.brand + " " + this.model);
    }
};
car.info();

// 06]
var user = { name: "Rohan", age: 22 };
console.log("name" in user);
console.log("city" in user);

// 07]
// The this keyword inside an object method refers to the object itself. It allows access to the object's properties and methods. For example:
let employee = {
    name: "Amit",
    greet: function() {
        console.log("Hello, " + this.name);
    }
};
employee.greet();
