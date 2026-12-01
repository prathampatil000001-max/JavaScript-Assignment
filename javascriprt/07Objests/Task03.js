// Section 4: Accessing Object Properties
// 01]Access and print the name and age of a student object using dot notation.
// 02]Access a property that has a space in its key using bracket notation.
// 03]Store a property name in a variable and access its value using that variable.
// 04]Create an object with five properties and print all values using both dot and bracket notation.
// 05]Write code that correctly accesses a property when the key is stored in a variable (show both correct and incorrect ways).

// 01] Access and print the name and age of a student object using dot notation

let student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

console.log(student.name);
console.log(student.age);


// 02] Access a property that has a space in its key using bracket notation

let person = {
    "full name": "Amit Sharma",
    age: 22
};

console.log(person["full name"]);


// 03] Store a property name in a variable and access its value using that variable

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black"
};

let property = "brand";

console.log(car[property]);


// 04] Create an object with five properties and print all values using both dot and bracket notation

let employee = {
    name: "John",
    age: 25,
    city: "Mumbai",
    salary: 30000,
    department: "IT"
};

// Using Dot Notation
console.log(employee.name);
console.log(employee.age);
console.log(employee.city);
console.log(employee.salary);
console.log(employee.department);

// Using Bracket Notation
console.log(employee["name"]);
console.log(employee["age"]);
console.log(employee["city"]);
console.log(employee["salary"]);
console.log(employee["department"]);


// 05] Access a property when the key is stored in a variable
// Correct and Incorrect Ways

let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208
};

let key = "title";

// Correct Way
console.log(book[key]);

// Incorrect Way
console.log(book.key);