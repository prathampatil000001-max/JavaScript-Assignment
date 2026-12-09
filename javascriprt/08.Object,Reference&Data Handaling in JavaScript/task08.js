// Section 8: Nested Objects, Arrays of Objects & Complex Structures
// Practical Questions

// 01] Create a nested object for a student containing name and an address object (with city and pincode). Print the city.

// 02] Create an array of 3 student objects (each with name and marks). Print the name of the second student.

// 03] Add a new student object to the array using push(). Then update the marks of the first student.

// 04] Create a batch object that contains batchName and an array of student objects. Print the name of the first student.

// Code-Based Questions

// 05] Predict the output:
// var student = {
//     name: "Rohan",
//     address: { city: "Pune", pincode: 411001 }
// };
// console.log(student.address.city);
// student.address.city = "Mumbai";
// console.log(student.address.city);
// 06] Predict the output:
// var students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 }
// ];
// students.push({ name: "Ananya", marks: 92 });
// console.log(students[2].name);
// 07] Theory Question

// What is a nested object? How is an array of objects useful in real-life applications? Give one example.

// 01]
let student = {
    name: "Rohan",
    address: { city: "Pune", pincode: 411001 }
};
console.log(student.address.city);

// 02]
let students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 },
    { name: "Ananya", marks: 92 }
];
console.log(students[1].name);

// 03]
students.push({ name: "Chetan", marks: 85 });
students[0].marks = 90;
console.log(students);

// 04]
let batch = {
    batchName: "JavaScript Batch",
    students: [
        { name: "Meera", marks: 88 },
        { name: "Kabir", marks: 76 },
        { name: "Ananya", marks: 92 }
    ]
};
console.log(batch.students[0].name);

// 05]
var student = {
    name: "Rohan",
    address: { city: "Pune", pincode: 411001 }  

};
console.log(student.address.city);
student.address.city = "Mumbai";
console.log(student.address.city);

// 06]
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 }
];
students.push({ name: "Ananya", marks: 92 });
console.log(students[2].name);

// 07] A nested object is an object that contains another object as one of its properties. It allows for organizing related data in a hierarchical structure. An array of objects is useful in real-life applications for managing collections of similar entities, such as a list of students, products, or employees. For example, in a school management system, an array of student objects can be used to store and manage information about all students in a class, including their names, grades, and contact details.