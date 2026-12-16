
let coders = { name: "Arjun", age: 18 };
let newStudent = { ...coders };

console.log(coders)

let info = { name: "Mahir" };
let marks = { html: 90, css: 88 };
let student = { ...info, ...marks };

console.log(student)