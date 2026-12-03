// Section 7: How to Truly Copy an Object
// 01]Create a student object with name and marks. Manually create a second independent object by copying each property one by one. Change the marks in the second object and print both objects to prove they are separate.

// 02]Write code that creates an object and then builds a true independent copy without using the assignment operator. After creating the copy, change two properties in the copy and show that the original object stays the same.

// 03]Create an object. First make a reference copy using = and show that changing it affects the original. Then create a manual independent copy of the same original object and show that changing the manual copy leaves the original untouched.

// 04]Write a small function that receives an object and returns a new object with the same property values (manual copy). Call the function, change a property in the returned object, and prove the original object was not modified.

01]
let student1 = {
    name: "Pratham",
    marks: 85
};

let student2 = {
    name: student1.name,
    marks: student1.marks
};

student2.marks = 95;

console.log("Original Object:", student1);
console.log("Copied Object:", student2);


// 02]
let student = {
    name: "Rahul",
    course: "JavaScript",
    marks: 80
};

let copy = {
    name: student.name,
    course: student.course,
    marks: student.marks
};

copy.name = "Amit";
copy.marks = 95;

console.log("Original:", student);
console.log("Copy:", copy);

// 03]
let student = {
    name: "Pratham",
    marks: 85
};

let refCopy = student;

refCopy.marks = 90;

console.log("Original after reference copy:", student);

// Manual independent copy
let manualCopy = {
    name: student.name,
    marks: student.marks
};

manualCopy.marks = 100;

console.log("Original after manual copy:", student);
console.log("Manual Copy:", manualCopy);


// 04]
function copyObject(obj) {
    let newObj = {
        name: obj.name,
        course: obj.course,
        marks: obj.marks
    };

    return newObj;
}

let student1 = {
    name: "Pratham",
    course: "JavaScript",
    marks: 85
};

let student2 = copyObject(student1);

student2.marks = 100;

console.log("Original Object:", student1);
console.log("Copied Object:", student2);