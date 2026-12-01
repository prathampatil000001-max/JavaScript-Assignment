// Section 10: Looping Through an Object
// 01]Use a for...in loop to print all keys of an object.
// 02]Use a for...in loop to print all values of an object.
// 03]Write a for...in loop that prints both key and value in the format key: value.
// 04]Count the total number of properties in an object using a for...in loop.
// 05]Write a loop that prints only those properties whose values are numbers.
// 01] Use a for...in loop to print all keys of an object

let student = {
    name: "Rahul",
    age: 20,
    city: "Pune",
    marks: 85
};

for (let key in student) {
    console.log(key);
}


// 02] Use a for...in loop to print all values of an object

let person = {
    name: "Amit",
    age: 22,
    city: "Mumbai",
    isStudent: true
};

for (let key in person) {
    console.log(person[key]);
}


// 03] Print both key and value in key: value format

let employee = {
    name: "John",
    age: 25,
    salary: 30000,
    department: "IT"
};

for (let key in employee) {
    console.log(key + ": " + employee[key]);
}


// 04] Count the total number of properties using a for...in loop

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black",
    year: 2024,
    price: 3500000
};

let count = 0;

for (let key in car) {
    count++;
}

console.log("Total Properties: " + count);


// 05] Print only those properties whose values are numbers

let product = {
    name: "Laptop",
    price: 50000,
    quantity: 5,
    available: true,
    brand: "Dell"
};

for (let key in product) {
    if (typeof product[key] === "number") {
        console.log(key + ": " + product[key]);
    }
}