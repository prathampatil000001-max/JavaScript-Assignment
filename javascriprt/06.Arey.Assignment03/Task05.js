// Section 5: Real Life Example (CodingGita)
// Create a student profile object with name, course, and marks. Create a second variable that holds a reference to the same profile (as if it is used for display). Update the marks through the display variable and print both the original profile and the display variable.

// Simulate a CodingGita system where the same student profile is accessed from two places. Change the course name from one place and the marks from the other place. Print the final profile to show that both places see the latest data.

// Create a profile object. Make two additional references to it. Change the name through the first reference and the marks through the second reference. Print the original profile and confirm both updates are visible.

// Write a short scenario: a student’s marks are updated from a “result display” screen that holds only a reference to the main profile. Show with code that the main profile also reflects the new marks, and explain why this happens in one sentence.

// 1. Create a student profile and a second reference for display

let studentProfile = {
    name: "Rahul",
    course: "JavaScript",
    marks: 85
};

let display = studentProfile;

// Update marks through display variable
display.marks = 95;

console.log("Original Profile:", studentProfile);
console.log("Display Profile:", display);

// Explanation: Both variables refer to the same object, so updating marks through display also updates the original profile.


// 2. Simulate a CodingGita system where the same profile is accessed from two places

let student = {
    name: "Amit",
    course: "Web Development",
    marks: 80
};

// Two different places accessing the same profile
let courseSection = student;
let resultSection = student;

// Change course from one place
courseSection.course = "Full Stack Development";

// Change marks from another place
resultSection.marks = 95;

console.log("Final Student Profile:", student);

// Explanation: Both sections access the same object, so changes made in one place are visible in the other.


// 3. Create a profile with two additional references

let profile = {
    name: "Rohit",
    course: "Python",
    marks: 75
};

let reference1 = profile;
let reference2 = profile;

// Change name through first reference
reference1.name = "Vikram";

// Change marks through second reference
reference2.marks = 98;

console.log("Original Profile:", profile);

// Explanation: Both updates are visible in the original profile because all three variables refer to the same object.


// 4. Real-life scenario: Result Display Screen

let mainProfile = {
    name: "Arjun",
    course: "JavaScript",
    marks: 70
};

// Result display holds a reference to the main profile
let resultDisplay = mainProfile;

// Update marks from the result display screen
resultDisplay.marks = 92;

// Print both profiles
console.log("Main Profile:", mainProfile);
console.log("Result Display:", resultDisplay);

// Explanation: The main profile also reflects the updated marks because both variables point to the same object in memory.