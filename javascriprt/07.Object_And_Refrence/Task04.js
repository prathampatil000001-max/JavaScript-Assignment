// Section 4: Changes Through Any Reference Affect the Same Object
// Create an object and two references to it. Change the name property through the first reference and the marks property through the second reference. Print the object once and confirm both changes are present.

// Start with this code and complete it so that both variables end up showing the updated values:

// var s1 = { name: "Arvind", marks: 78 };
// var s2 = s1;
// Then change two different properties using the two different variables and print the final object.

// Create three variables that all refer to the same student object. Update the name using the first variable, the course using the second variable, and the marks using the third variable. Print the object from any variable to show the combined result.

// Create an object, make a second reference, and then change a property through the second reference. Immediately after that, re-assign a brand new object to the second reference. Print both variables and explain which changes affected the original object.
// 01]
let student1 = {
    name: "Rahul",
    marks: 80
};

let student2 = student1;

student1.name = "Amit";
student2.marks = 95;

console.log(student1);

// 02]
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;

s1.name = "Rahul";
s2.marks = 90;

console.log(s1);
console.log(s2);

// 03]
let student1 = {
    name: "Amit",
    course: "Python",
    marks: 75
};

let student2 = student1;
let student3 = student1;

student1.name = "Rahul";
student2.course = "JavaScript";
student3.marks = 95;

console.log(student1);

// 04]
let student1 = {
    name: "Rahul",
    marks: 80
};

let student2 = student1;

student2.marks = 95;

student2 = {
    name: "Amit",
    marks: 90
};

console.log(student1);
console.log(student2);
