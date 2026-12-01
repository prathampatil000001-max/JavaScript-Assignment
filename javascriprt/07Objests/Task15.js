// Section 16: Common Mistakes
// Show the wrong and correct way of accessing a property when the key is stored in a variable.
// Create an object that has a property with a space in its key and access it correctly.
// Explain why we should not depend on the order of properties in an object. Give a short example.
// Write code that incorrectly uses this and then correct it.
// Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).
// 01] Wrong and correct way of accessing a property
// when the key is stored in a variable

let student = {
    name: "Rahul",
    age: 20,
    city: "Pune"
};

let key = "name";

// Wrong Way
console.log(student.key);

// Correct Way
console.log(student[key]);


// 02] Create an object with a property having space in its key
// and access it correctly

let person = {
    "full name": "Amit Sharma",
    age: 22,
    city: "Mumbai"
};

// Correct Way
console.log(person["full name"]);


// 03] Why should we not depend on the order of properties in an object?

// Objects store data using key-value pairs.
// We should access properties using their keys instead of
// depending on their position or order.

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black"
};

// Correct Way
console.log(car.brand);
console.log(car.model);
console.log(car.color);


// 04] Incorrect use of this and its correct way

let student1 = {
    name: "Priya",

    greet: function() {
        // Wrong Way
        console.log("Hello " + name);
    }
};

// Correct Way
let student2 = {
    name: "Priya",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

student2.greet();


// 05] Identify and fix three common mistakes in object-related code

// Incorrect Code (Examples)

// Mistake 1: Wrong property access
// Mistake 2: Missing quotes around a property with space
// Mistake 3: Wrong variable key access

let person1 = {
    name: "Rahul",
    age: 20,
    "full name": "Rahul Sharma"
};

let property = "name";

// Corrected Code

// Fix 1: Use correct property name
console.log(person1.name);

// Fix 2: Use bracket notation for spaces
console.log(person1["full name"]);

// Fix 3: Use variable inside brackets
console.log(person1[property]);