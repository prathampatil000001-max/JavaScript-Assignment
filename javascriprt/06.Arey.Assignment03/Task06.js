// Section 6: Arrays Behave the Same Way
// Create an array of three numbers. Assign it to a second variable. Add a new number using the second variable and print both arrays. Write one sentence stating what this proves about arrays.

// Create an array and a second reference to it. Change the value at index 0 through the second reference. Print the original array and explain why the change appears there.

// Start with an array. Create a second variable by assignment. Use push on one variable and pop on the other. Print the final array from both variables and state how many arrays actually exist in memory.

// Create two variables that point to the same array. Modify the array using both variables in different ways (index change and adding an element). Print the array once at the end and confirm all changes are present.
// 1. Create an array and assign it to a second variable

let arr1 = [10, 20, 30];

let arr2 = arr1;

// Add a new number using the second variable
arr2.push(40);

console.log("First Array:", arr1);
console.log("Second Array:", arr2);

// Explanation: Both arrays show the same values because arrays are reference types in JavaScript.


// 2. Change the value at index 0 through the second reference

let numbers1 = [10, 20, 30];

let numbers2 = numbers1;

// Change index 0 through second reference
numbers2[0] = 100;

console.log("Original Array:", numbers1);
console.log("Second Array:", numbers2);

// Explanation: The change appears in the original array because both variables refer to the same array in memory.


// 3. Use push on one variable and pop on the other

let fruits1 = ["Apple", "Banana", "Mango"];

let fruits2 = fruits1;

// Add an element using first variable
fruits1.push("Orange");

// Remove the last element using second variable
fruits2.pop();

console.log("First Array:", fruits1);
console.log("Second Array:", fruits2);

// Explanation: Only ONE array exists in memory because both variables hold a reference to the same array.


// 4. Modify the same array using two different variables

let colors1 = ["Red", "Green", "Blue"];

let colors2 = colors1;

// Change an element using first variable
colors1[0] = "Yellow";

// Add an element using second variable
colors2.push("Black");

// Print final array
console.log("Final Array:", colors1);

// Explanation: All changes are visible because both variables point to the same array in memory.
// 1. Create an array and assign it to a second variable

let arr1 = [10, 20, 30];

let arr2 = arr1;

// Add a new number using the second variable
arr2.push(40);

console.log("First Array:", arr1);
console.log("Second Array:", arr2);

// Explanation: Both arrays show the same values because arrays are reference types in JavaScript.


// 2. Change the value at index 0 through the second reference

let numbers1 = [10, 20, 30];

let numbers2 = numbers1;

// Change index 0 through second reference
numbers2[0] = 100;

console.log("Original Array:", numbers1);
console.log("Second Array:", numbers2);

// Explanation: The change appears in the original array because both variables refer to the same array in memory.


// 3. Use push on one variable and pop on the other

let fruits1 = ["Apple", "Banana", "Mango"];

let fruits2 = fruits1;

// Add an element using first variable
fruits1.push("Orange");

// Remove the last element using second variable
fruits2.pop();

console.log("First Array:", fruits1);
console.log("Second Array:", fruits2);

// Explanation: Only ONE array exists in memory because both variables hold a reference to the same array.


// 4. Modify the same array using two different variables

let colors1 = ["Red", "Green", "Blue"];

let colors2 = colors1;

// Change an element using first variable
colors1[0] = "Yellow";

// Add an element using second variable
colors2.push("Black");

// Print final array
console.log("Final Array:", colors1);

// Explanation: All changes are visible because both variables point to the same array in memory.