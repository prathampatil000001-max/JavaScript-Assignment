// input:
// var course="javascript";
// const scores=[40,75,60]

// a)write an arrow function that total of scores.at
// output:175

var course = "javascript";
const scores = [40, 75, 60];

const getTotal = () => scores.reduce((total, score) => total + score, 0);

console.log(getTotal());

// b)use a template litral to print the course and number of scores.
// output:Javascript has 3 scores
const formattedCourse = course[0].toUpperCase() + course.slice(1);
console.log(`${formattedCourse} has ${scores.length} scores`);

// c)Use the spread opretor to create a new array with 90 added
// output:[40,75,60,90]
const updatedScores = [...scores, 90];

console.log(updatedScores);

// d)Use destructuring and rest to sepret the first score from the others
// out:first=40|othres=[75,60]
const [firstScore, ...otherScores] = scores;

console.log(`first=${firstScore}|othres=${JSON.stringify(otherScores)}`);

// e)predict the output of this code and give a one line reason
// Output:
// python
// javascript
// Reason: The var inside show() is function-scoped, so it does not change the global course.
function show() {
    var course = "python";
    console.log(course);
}

show();
console.log(course);

