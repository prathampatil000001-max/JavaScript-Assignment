// Section 4: Changes Through Any Reference Affect the Same Object
// Create an object and two references to it. Change the name property through the first reference and the marks property through the second reference. Print the object once and confirm both changes are present.

// Start with this code and complete it so that both variables end up showing the updated values:

// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// Then change two different properties using the two different variables and print the final object.

// Create three variables that all refer to the same student object. Update the name using the first variable, the course using the second variable, and the marks using the third variable. Print the object from any variable to show the combined result.

// Create an object, make a second reference, and then change a property through the second reference. Immediately after that, re-assign a brand new object to the second reference. Print both variables and explain which changes affected the original object.
// 1. Create an object and two references to it

let student1 = {
    name: "Rahul",
    marks: 80
};

let student2 = student1;

// Change name through first reference
student1.name = "Amit";

// Change marks through second reference
student2.marks = 95;

console.log("Final Object:", student1);

// Explanation: Both changes are present because both variables refer to the same object in memory.


// 2. Complete the given code

var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;

// Change two different properties
s1.name = "Vikram";
s2.marks = 90;

console.log("Final Student Object:", s1);
console.log("Student 2:", s2);

// Explanation: Both variables show the updated values because they point to the same object.


// 3. Three variables referring to the same student object

let studentA = {
    name: "Rohit",
    course: "Java",
    marks: 75
};

let studentB = studentA;
let studentC = studentA;

// Update different properties using different variables
studentA.name = "Amit";
studentB.course = "JavaScript";
studentC.marks = 95;

console.log("Final Student Object:", studentA);

// Explanation: All three variables refer to the same object, so all changes are visible through any variable.


// 4. Create an object, make a second reference, change a property,
// and then assign a brand new object to the second reference.

let person1 = {
    name: "Rahul",
    age: 20
};

let person2 = person1;

// Change property through second reference
person2.age = 25;

// Assign a completely new object to second reference
person2 = {
    name: "Amit",
    age: 22
};

console.log("Person 1:", person1);
console.log("Person 2:", person2);

// Explanation:
// The age change to 25 affected the original object because both variables
// initially referred to the same object.
// After reassignment, person2 points to a new object.
// The original object remains unchanged with age 25.