// input:
// const student={
//     name:Isha ,home city:"surat"
//     marks:{maths:80,science:70,english:90}};

// a)print the name using do notation and the home city using bracket notation 
// output:isha surat 

const student = {
    name: "Isha",
    "home city": "surat",
    marks: {
        maths: 80,
        science: 70,
        english: 90
    }
};

console.log(student.name.toLowerCase(), student["home city"]);

// b)use a for..in loop to print each sunject with its marks.
// output:math:80|science :70 |ennglish
const markEntries = [];

for (const subject in student.marks) {
    markEntries.push(`${subject}:${student.marks[subject]}`);
}

console.log(markEntries.join("|"));

// c)use Object.keys() tocount the properties of student
// output:3
console.log(Object.keys(student).length);

// d)Use Object.values() and a loop to find the total marks.
// output:240
let totalMarks = 0;

for (const mark of Object.values(student.marks)) {
    totalMarks += mark;
}

console.log(totalMarks);

// e)use Object.entries() to print sunject with 80 or more marks.Object
// output:math|english
const highMarkSubjects = Object.entries(student.marks)
    .filter(([, mark]) => mark >= 80)
    .map(([subject]) => subject);

console.log(highMarkSubjects.join("|"));
