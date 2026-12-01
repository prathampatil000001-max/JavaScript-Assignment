// Section 13: Objects vs Arrays
// 01]Write one example where an object is the correct choice.
// 02]Write one example where an array is the correct choice.
// 03]Create one object representing a single book and one array containing three books.
// 04]Explain the main difference between an object and an array in one or two lines with examples.
// 05]given a real-world situation (list of employees vs details of one employee), decide whether to use an object or an array and justify.
// 01] Create an array of three student objects and print the name of the first student

let students = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 75 },
    { name: "Priya", marks: 90 }
];

console.log(students[0].name);


// 02] Loop through an array of student objects and print name and marks of each

let studentList = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 75 },
    { name: "Priya", marks: 90 }
];

for (let student of studentList) {
    console.log("Name: " + student.name);
    console.log("Marks: " + student.marks);
}


// 03] Create an array of product objects and print the names of all products

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 2000 }
];

for (let product of products) {
    console.log(product.name);
}


// 04] Find and print the student with the highest marks

let studentData = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 75 },
    { name: "Priya", marks: 95 },
    { name: "John", marks: 80 }
];

let highestStudent = studentData[0];

for (let student of studentData) {
    if (student.marks > highestStudent.marks) {
        highestStudent = student;
    }
}

console.log("Highest Marks Student:");
console.log(highestStudent);


// 05] Create an array of five student objects and calculate average marks

let studentMarks = [
    { name: "Rahul", marks: 80 },
    { name: "Amit", marks: 70 },
    { name: "Priya", marks: 90 },
    { name: "John", marks: 85 },
    { name: "Neha", marks: 75 }
];

let total = 0;

for (let student of studentMarks) {
    total = total + student.marks;
}

let average = total / studentMarks.length;

console.log("Total Marks: " + total);
console.log("Average Marks: " + average);