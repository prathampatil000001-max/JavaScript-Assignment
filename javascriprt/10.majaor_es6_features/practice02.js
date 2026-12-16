
let coders = { name: "Arjun", age: 18 };
let newStudent = { ...coders };

console.log(coders)

let info = { name: "Mahir" };
let marks = { html: 90, css: 88 };
let student = { ...info, ...marks };

console.log(student)

function sum(a, b, c) {
  return a + b + c;
}

let nums = [10, 20, 30];
console.log(sum(...nums));     // 60

console.log(Math.max(...[85, 92, 78]));  // 92

let students = { name: "Jenil", age: 19 };
let updated = { ...students, age: 20, branch: "CSE" };
// age becomes 20, branch is added
console.log(updated)

function sum(a, b, c) {
  return a + b + c;
}

let numbers = [10, 20, 30];
console.log(sum(...numbers));     // 60

console.log(Math.min(...[85, 92, 78]));  // 92

console.log(Math.max(...[85, 92, 78])); 

let studentss=["darshit","daksh","darsh","dev","om"]
let [s1,s2,s3, ...others]=studentss
console.log(others,s1,s2,s3)
