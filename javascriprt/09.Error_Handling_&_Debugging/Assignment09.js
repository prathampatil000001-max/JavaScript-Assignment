// Section 9: Common Beginner Mistakes
// What will be the output or error of this code?
// let userName = "Aarav";
// console.log(username);
// output:- ReferenceError: username is not defined

// 02]List the most common mistakes beginners make in JavaScript and explain why each one causes a problem.

// ===>>>>1. **Variable Name Typos**: Beginners often make small spelling mistakes when typing variable names, leading to ReferenceErrors.
// 2. **Forgetting to Declare Variables**: Beginners might try to use a variable without declaring it first, causing a ReferenceError.
// 3. **Using the Wrong Comparison Operator**: Using `=` instead of `===` can lead to unexpected behavior due to type coercion.
// 4. **Not Understanding Scope**: Beginners might try to access a variable outside its scope, leading to a ReferenceError.
// 5. **Incorrect Use of `this`**: Beginners might misuse the `this` keyword, especially in methods and event handlers, leading to unexpected behavior.\


// 03] Correct the following code and write the working version:

let firstName = "Aarav";
console.log(firstName);

// 04] Fix the loop so it prints every element correctly. Show both the wrong and the corrected versions:
// let scores = [70, 80, 90];
// for (let i = 1; i <= scores.length; i++) {
//   console.log(scores[i]);
// }

// Wrong version
let scores = [70, 80, 90];
for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}

// Corrected version
for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}

// 05] Write a short program that contains two common mistakes (one spelling mistake and one missing bracket). First show the broken version, then write the fully corrected version that runs without errors.

// Broken version
let name = "Aarav";
console.log(name);

// Corrected version
let firstName = "Aarav";
console.log(firstName);


