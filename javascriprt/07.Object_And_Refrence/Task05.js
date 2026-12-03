// Section 5: Real Life Example (CodingGita)
// 01]Create a student profile object with name, course, and marks. Create a second variable that holds a reference to the same profile (as if it is used for display). Update the marks through the display variable and print both the original profile and the display variable.

// 02]Simulate a CodingGita system where the same student profile is accessed from two places. Change the course name from one place and the marks from the other place. Print the final profile to show that both places see the latest data.

// 03]Create a profile object. Make two additional references to it. Change the name through the first reference and the marks through the second reference. Print the original profile and confirm both updates are visible.

// 04]Write a short scenario: a student’s marks are updated from a “result display” screen that holds only a reference to the main profile. Show with code that the main profile also reflects the new marks, and explain why this happens in one sentence.
// 01]
let studentProfile = {
    name: "Rahul",
    course: "JavaScript",
    marks: 80
};

let display = studentProfile;

display.marks = 95;

console.log(studentProfile);
console.log(display);


// 02]
let student = {
    name: "Amit",
    course: "Python",
    marks: 75
};
let dashboard = student;
let resultPage = student;

dashboard.course = "Full Stack Development";
resultPage.marks = 90;

console.log(student);


// 03]
let profile = {
    name: "Rahul",
    course: "Java",
    marks: 80
};

let ref1 = profile;
let ref2 = profile;

ref1.name = "Arvind";
ref2.marks = 95;

console.log(profile);

// 04]
let mainProfile = {
    name: "Pratham",
    course: "JavaScript",
    marks: 70
};

let resultDisplay = mainProfile;

resultDisplay.marks = 98;

console.log("Main Profile:", mainProfile);
console.log("Result Display:", resultDisplay);