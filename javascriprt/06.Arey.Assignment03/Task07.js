// Section 7: How to Truly Copy an Object
// Create a student object with name and marks. Manually create a second independent object by copying each property one by one. Change the marks in the second object and print both objects to prove they are separate.

// Write code that creates an object and then builds a true independent copy without using the assignment operator. After creating the copy, change two properties in the copy and show that the original object stays the same.

// Create an object. First make a reference copy using = and show that changing it affects the original. Then create a manual independent copy of the same original object and show that changing the manual copy leaves the original untouched.

// Write a small function that receives an object and returns a new object with the same property values (manual copy). Call the function, change a property in the returned object, and prove the original object was not modified.
// 1. Create a student object and manually copy its properties

let student1 = {
    name: "Rahul",
    marks: 85
};

// Create an independent object by copying properties
let student2 = {
    name: student1.name,
    marks: student1.marks
};

// Change marks in second object
student2.marks = 95;

console.log("Original Student:", student1);
console.log("Copied Student:", student2);

// Explanation: Both objects are separate, so changing marks in student2 does not affect student1.


// 2. Create a true independent copy without using assignment to copy the object

let person1 = {
    name: "Amit",
    age: 22,
    city: "Pune"
};

// Create an independent copy manually
let person2 = {
    name: person1.name,
    age: person1.age,
    city: person1.city
};

// Change two properties in the copied object
person2.name = "Vikram";
person2.city = "Mumbai";

console.log("Original Object:", person1);
console.log("Copied Object:", person2);

// Explanation: The original object stays unchanged because person2 is a completely separate object.


// 3. Compare reference copy and manual independent copy

let studentA = {
    name: "Rohit",
    marks: 80
};

// Reference copy using =
let studentB = studentA;

studentB.marks = 90;

console.log("After Reference Copy:");
console.log("Student A:", studentA);
console.log("Student B:", studentB);

// Manual independent copy
let studentC = {
    name: studentA.name,
    marks: studentA.marks
};

// Change manual copy
studentC.marks = 100;

console.log("After Manual Copy:");
console.log("Student A:", studentA);
console.log("Student C:", studentC);

// Explanation:
// studentB refers to the same object as studentA.
// studentC is a new independent object, so changing it does not affect studentA.


// 4. Create a function that returns a new independent object

function copyStudent(student) {
    return {
        name: student.name,
        marks: student.marks
    };
}

let originalStudent = {
    name: "Arjun",
    marks: 75
};

// Call the function to create a new object
let copiedStudent = copyStudent(originalStudent);

// Change property in returned object
copiedStudent.marks = 98;
copiedStudent.name = "Vikram";

console.log("Original Student:", originalStudent);
console.log("Copied Student:", copiedStudent);

// Explanation: The function creates and returns a new object, so changes in copiedStudent do not affect originalStudent.