// Section 6: Arrays Behave the Same Way
// Create an array of three numbers. Assign it to a second variable. Add a new number using the second variable and print both arrays. Write one sentence stating what this proves about arrays.

// Create an array and a second reference to it. Change the value at index 0 through the second reference. Print the original array and explain why the change appears there.

// Start with an array. Create a second variable by assignment. Use push on one variable and pop on the other. Print the final array from both variables and state how many arrays actually exist in memory.

// Create two variables that point to the same array. Modify the array using both variables in different ways (index change and adding an element). Print the array once at the end and confirm all changes are present.
// 01]
let arr1 = [10, 20, 30];

let arr2 = arr1;

arr2.push(40);

console.log(arr1);
console.log(arr2);

// 02]
let arr1 = [10, 20, 30];

let arr2 = arr1;

arr2[0] = 100;

console.log(arr1);
console.log(arr2);

// 03]
let arr1 = [1, 2, 3];

let arr2 = arr1;

arr1.push(4);
arr2.pop();

console.log(arr1);
console.log(arr2);

// 04]
let arr1 = [10, 20, 30];

let arr2 = arr1;

arr1[0] = 100;

arr2.push(40);

console.log(arr1);