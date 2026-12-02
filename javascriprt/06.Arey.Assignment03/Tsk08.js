// Section 9: Common Mistakes
// Write code that makes the common mistake of assuming var a = b creates a new independent object. Then correct the same code by creating a true independent copy and show the difference in behavior.

// Create an array and assign it to a second variable. Modify the array through the second variable (this is the common mistake). Then create a correct independent copy of the original array by manually pushing each element into a new array and prove the two arrays are now separate.

// Create two different objects that happen to have the same property values. Compare them using === and print the result. Explain in one sentence why the comparison returns false.

// Write a function that receives an object and changes one of its properties. Call the function with a student object and then print the original object outside the function. Explain why the original object shows the change even though it was not returned from the function.
// 1. Common mistake: Assuming = creates a new independent object

let a = {
    name: "Rahul",
    marks: 80
};

let b = a;

// Modify object through b
b.marks = 95;

console.log("After Reference Copy:");
console.log("Object a:", a);
console.log("Object b:", b);

// Correction: Create a true independent copy manually

let c = {
    name: a.name,
    marks: a.marks
};

c.marks = 100;

console.log("After Independent Copy:");
console.log("Original Object a:", a);
console.log("Copied Object c:", c);

// Explanation: Using = copies the reference, while manual copying creates a separate object.


// 2. Array assignment and independent array copy

let arr1 = [10, 20, 30];

let arr2 = arr1;

// Modify array through second variable
arr2.push(40);

console.log("After Reference Copy:");
console.log("Array 1:", arr1);
console.log("Array 2:", arr2);

// Correct independent copy by manually pushing elements

let arr3 = [];

arr1.forEach(function(element) {
    arr3.push(element);
});

// Modify independent array
arr3.push(50);

console.log("After Independent Copy:");
console.log("Original Array:", arr1);
console.log("Copied Array:", arr3);

// Explanation: arr3 is a separate array, so changes to it do not affect arr1.


// 3. Compare two different objects using ===

let student1 = {
    name: "Amit",
    marks: 90
};

let student2 = {
    name: "Amit",
    marks: 90
};

console.log("Are both objects equal?", student1 === student2);

// Explanation: The comparison returns false because both objects have different memory references, even though their properties are the same.


// 4. Function that changes an object's property

function updateMarks(student) {
    student.marks = 95;
}

let student = {
    name: "Rohit",
    marks: 75
};

// Call the function
updateMarks(student);

// Print original object outside the function
console.log("Updated Student:", student);

// Explanation: The function receives a reference to the same object, so changing its marks also changes the original object.