// Section 9: Common Mistakes
// 01]Write code that makes the common mistake of assuming var a = b creates a new independent object. Then correct the same code by creating a true independent copy and show the difference in behavior.

// 02]Create an array and assign it to a second variable. Modify the array through the second variable (this is the common mistake). Then create a correct independent copy of the original array by manually pushing each element into a new array and prove the two arrays are now separate.

// 03]Create two different objects that happen to have the same property values. Compare them using === and print the result. Explain in one sentence why the comparison returns false.

// 04]Write a function that receives an object and changes one of its properties. Call the function with a student object and then print the original object outside the function. Explain why the original object shows the change even though it was not returned from the function.\
// 01]
var a = { name: "Pratham", age: 20 };
var b = a;

b.name = "Rahul";

console.log(a);
console.log(b);
// 02]
var arr1 = [10, 20, 30, 40];

var arr2 = [];

for (var i = 0; i < arr1.length; i++) {
    arr2.push(arr1[i]);
}

arr2.push(50);

console.log("Original Array:", arr1);
console.log("Copied Array:", arr2);

// 03]
var obj1 = {
    name: "Pratham",
    age: 20
};

var obj2 = {
    name: "Pratham",
    age: 20
};

console.log(obj1 === obj2);
// 04]
var student = {
    name: "Pratham",
    marks: 85
};

function updateStudent(obj) {
    obj.marks = 95;
}

updateStudent(student);

console.log("Original Student:", student);