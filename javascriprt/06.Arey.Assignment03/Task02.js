// Section 2: Objects Are Stored by Reference
// Create an object that stores a student’s name and age. Assign the object to a second variable. Print both variables. Then write one sentence explaining what each variable actually holds in memory.

// Create an object with three properties. Assign it to two more variables so that three variables point to the same object. Change one property using the third variable and print the object using the first variable. Explain why the change is visible.

// Draw (or clearly describe in text) the memory situation after this code runs:

// var student = { name: "Vikram", age: 19 };
// var temp = student;
// Show what lives in the variable and what lives in the actual memory location.

// Create an object and three different variables that all refer to it. Change different properties through different variables and print the final state of the object from any one of the variables.

// 1. Create a student object and assign it to a second variable

let student = {
    name: "Rahul",
    age: 20
};

let student2 = student;

console.log("First variable:", student);
console.log("Second variable:", student2);

// Explanation: Both variables hold a reference to the same object in memory, not separate copies of the object.


// 2. Three variables pointing to the same object

let studentA = {
    name: "Amit",
    age: 21,
    course: "JavaScript"
};

let studentB = studentA;
let studentC = studentA;

studentC.age = 25;

console.log("Student object:", studentA);

// Explanation: The change is visible because all three variables refer to the same object in memory.


// 3. Memory situation

var student = {
    name: "Vikram",
    age: 19
};

var temp = student;

console.log("Student:", student);
console.log("Temp:", temp);

// Memory Diagram:
//
// Variables              Actual Object in Memory
//
// student  -------------> { name: "Vikram",
//                           age: 19 }
// temp     ------------->
//
// Explanation:
// The student variable holds a reference to the object.
// The temp variable holds a copy of the same reference.
// Both variables point to the same object in memory.


// 4. Three different variables referring to the same object

let person1 = {
    name: "Rohit",
    age: 22,
    city: "Pune"
};

let person2 = person1;
let person3 = person1;

// Change properties using different variables
person1.name = "Amit";
person2.age = 25;
person3.city = "Mumbai";

// Print final object
console.log("Final Object:", person1);

// Explanation: All three variables refer to the same object.
// Changes made through any variable are reflected in the final object.
