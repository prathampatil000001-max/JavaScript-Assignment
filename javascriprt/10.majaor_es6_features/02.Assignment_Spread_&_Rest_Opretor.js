// Assignment - Spread(...) & Rest(...) operator in JS(ES6)
// Spread with Arrays
//01] Create a new array that is an exact copy of [10, 20, 30] using the spread operator. Then add the number 40 at the end of the new array without changing the original.

// 02]You have two arrays:
// let frontend = ["HTML", "CSS"]
// let backend = ["Node", "MongoDB"]
// Merge them into a single array called fullStack using spread.

// 03]Given the array let scores = [45, 67, 89, 32, 90], create a new array that contains 0 at the beginning, all the scores in the middle, and 100 at the end. Also convert the string "JavaScript" into an array of individual characters using spread.

// Spread with Objects
// 01]Make a shallow copy of this object using spread:
// let student = { name: "Arjun", age: 19 }

// 02]Merge these two objects into one:
// let personal = { name: "Krishna", city: "Ahmedabad" }
// let academic = { branch: "CSE", year: 2 }

// 03]Start with this object:
// let user = { name: "Jenil", age: 20, city: "Surat" }
// Create a new object that keeps all existing properties, changes the age to 21, and adds a new property college: "CodingGita". Make sure the original object remains unchanged.

// Spread in Function Calls
// 01]Write a function multiply(a, b, c) that returns the product of three numbers. Then call it by spreading the array [2, 4, 5].

// 02]Use the spread operator with Math.max() to find the highest number from the array [78, 92, 65, 88, 95].

// 03]Create a function introduce(name, age, city) that prints a sentence using the three parameters. Call this function by spreading an array that contains a name, age, and city. Also demonstrate what happens if the array has more or fewer than 3 elements.

// Rest in Function Parameters
// 01]Write a function sumAll(...numbers) that accepts any number of arguments and returns their total sum.

// 02]Create a function showDetails(firstName, ...otherInfo) that prints the first name separately and the remaining values as an array.

// 03]Write a function calculateAverage(...marks) that takes any number of marks, calculates their average, and returns it. If no marks are passed, return 0. Also handle the case where only one mark is given.

// Rest in Array Destructuring
// 01]From the array ["HTML", "CSS", "JavaScript", "React"], extract the first element into a variable called first and put the remaining elements into an array called rest.

// 02]Given let colors = ["Red", "Green", "Blue", "Yellow", "Purple"], extract the first two colors into separate variables and collect the rest into a new array.

// 03]You have an array of student names: ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"]. Extract the first name as monitor, the second name as viceMonitor, and put all remaining names into an array called students. Then write a small function that accepts any number of extra names using rest and adds them to the students array.

// Rest in Object Destructuring
// 01]From this object:
// let student = { name: "Arjun", age: 19, branch: "CSE" }
// Extract the name into a variable and put the remaining properties into a new object called details.

// 02]Given:
// let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
// Extract title and price into separate variables and collect the rest of the properties into an object called info.

// 03]Start with this object:
// let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
// Extract name and skills. Put everything else into a new object called profile. Then create a function that accepts any number of additional skills using rest and returns a new skills array that combines the original skills with the new ones.


// 1. Spread with Arrays
// Q1. Create a copy of an array and add 40 without changing original.
// Answer:
let numbers = [10, 20, 30];

let newNumbers = [...numbers, 40];

console.log(numbers);
console.log(newNumbers);


// Output:
// [10, 20, 30]
// [10, 20, 30, 40]


// Q2. Merge two arrays into fullStack.
// Answer:
let frontend = ["HTML", "CSS"];
let backend = ["Node", "MongoDB"];

let fullStack = [...frontend, ...backend];

console.log(fullStack);


// Output:
// ["HTML", "CSS", "Node", "MongoDB"]


// Q3. Add 0 at beginning and 100 at end. Convert string into array.
// Answer:
let scores = [45, 67, 89, 32, 90];

let newScores = [0, ...scores, 100];

let language = [..."JavaScript"];

console.log(newScores);
console.log(language);


// Output:
// [0, 45, 67, 89, 32, 90, 100]

// ["J", "a", "v", "a", "S", "c", "r", "i", "p", "t"]


// 2. Spread with Objects
// Q1. Make a shallow copy of student object.
// Answer:
let student = {
    name: "Arjun",
    age: 19
};

let newStudent = { ...student };

console.log(newStudent);


// Output:
// {name: "Arjun", age: 19}


// Q2. Merge two objects into one.
// Answer:
let personal = {
    name: "Krishna",
    city: "Ahmedabad"
};

let academic = {
    branch: "CSE",
    year: 2
};

let student = { ...personal, ...academic };

console.log(student);


// Output:
// {
//   name: "Krishna",
//   city: "Ahmedabad",
//   branch: "CSE",
//   year: 2
// }


// Q3. Update age and add college without changing original.
// Answer:
let user = {
    name: "Jenil",
    age: 20,
    city: "Surat"
};

let newUser = {
    ...user,
    age: 21,
    college: "CodingGita"
};

console.log(user);
console.log(newUser);


// Output:
// {
//   name: "Jenil",
//   age: 20,
//   city: "Surat"
// }

// {
//   name: "Jenil",
//   age: 21,
//   city: "Surat",
//   college: "CodingGita"
// }


// 3. Spread in Function Calls
// Q1. Multiply three numbers using spread.
// Answer:
function multiply(a, b, c) {
    return a * b * c;
}

let numbers = [2, 4, 5];

console.log(multiply(...numbers));


// Output:
// 40


// Q2. Find the highest number using Math.max().
// Answer:
let numbers = [78, 92, 65, 88, 95];

console.log(Math.max(...numbers));


// Output:
// 95


// Q3. Create introduce() function and demonstrate more or fewer elements.
// Answer:
function introduce(name, age, city) {
    console.log(name + " is " + age + " years old and lives in " + city);
}

let person = ["Rahul", 20, "Surat"];

introduce(...person);

let person2 = ["Amit", 21, "Ahmedabad", "India"];

introduce(...person2);

let person3 = ["Neha", 19];

introduce(...person3);


// Output:
// Rahul is 20 years old and lives in Surat

// Amit is 21 years old and lives in Ahmedabad

// Neha is 19 years old and lives in undefined


// Explanation:
// - More than 3 elements: Extra arguments are ignored.
// - Fewer than 3 elements: Missing parameters become undefined.
// 4. Rest in Function Parameters
// Q1. Create sumAll() function to calculate total sum.
// Answer:
function sumAll(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum = sum + num;
    }

    return sum;
}

console.log(sumAll(10, 20, 30, 40));


// Output:
// 100


// Q2. Create showDetails() function.
// Answer:
function showDetails(firstName, ...otherInfo) {
    console.log(firstName);
    console.log(otherInfo);
}

showDetails("Rahul", 20, "Surat", "Developer");


// Output:
// Rahul
// [20, "Surat", "Developer"]


// Q3. Calculate average of any number of marks.
// Answer:
function calculateAverage(...marks) {
    if (marks.length === 0) {
        return 0;
    }

    let sum = 0;

    for (let mark of marks) {
        sum = sum + mark;
    }

    return sum / marks.length;
}

console.log(calculateAverage(80, 90, 70));
console.log(calculateAverage(85));
console.log(calculateAverage());


// Output:
// 80
// 85
// 0


// 5. Rest in Array Destructuring
// Q1. Extract first element and remaining elements.
// Answer:
let languages = ["HTML", "CSS", "JavaScript", "React"];

let [first, ...rest] = languages;

console.log(first);
console.log(rest);


// Output:
// HTML
// ["CSS", "JavaScript", "React"]


// Q2. Extract first two colors and collect remaining colors.
// Answer:
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

let [first, second, ...rest] = colors;

console.log(first);
console.log(second);
console.log(rest);


// Output:
// Red
// Green
// ["Blue", "Yellow", "Purple"]


// Q3. Extract student names and add extra names using rest.
// Answer:
let names = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"];

let [monitor, viceMonitor, ...students] = names;

function addStudents(...newNames) {
    students.push(...newNames);
}

addStudents("Rahul", "Amit");

console.log(monitor);
console.log(viceMonitor);
console.log(students);


// Output:
// Arjun
// Mahir
// ["Krishna", "Jenil", "Aryan", "Dev", "Rahul", "Amit"]


// 6. Rest in Object Destructuring
// Q1. Extract name and remaining properties into details.
// Answer:
let student = {
    name: "Arjun",
    age: 19,
    branch: "CSE"
};

let { name, ...details } = student;

console.log(name);
console.log(details);


// Output:
// Arjun
// {age: 19, branch: "CSE"}


// Q2. Extract title and price. Collect remaining properties.
// Answer:
let product = {
    id: 101,
    title: "Laptop",
    price: 45000,
    brand: "Dell",
    rating: 4.5
};

let { title, price, ...info } = product;

console.log(title);
console.log(price);
console.log(info);


// Output:
// Laptop
// 45000
// {
//   id: 101,
//   brand: "Dell",
//   rating: 4.5
}


// Q3. Extract name and skills, collect remaining properties and add new skills.
// Answer:
let user = {
    name: "Krishna",
    age: 20,
    city: "Ahmedabad",
    skills: ["HTML", "CSS", "JS"],
    college: "CodingGita"
};

let { name, skills, ...profile } = user;

function addSkills(...newSkills) {
    return [...skills, ...newSkills];
}

console.log(name);
console.log(skills);
console.log(profile);

let updatedSkills = addSkills("React", "Node");

console.log(updatedSkills);


// Output:
// Krishna

// ["HTML", "CSS", "JS"]

// {
//   age: 20,
//   city: "Ahmedabad",
//   college: "CodingGita"
// }

// ["HTML", "CSS", "JS", "React", "Node"]