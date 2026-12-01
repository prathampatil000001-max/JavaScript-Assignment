// Section 14: Checking Properties & Getting Keys / Values
// Check whether a property named "age" exists in an object using the in operator.
// Use Object.keys() to print all keys of an object.
// Use Object.values() and Object.entries() on the same object and print both results.
// Write code that prints the value of a property only if it exists, otherwise prints “Not found”.
// Create an object and write a program that prints the number of properties it has using Object.keys().
// 01] Check whether a property named "age" exists using the in operator

let student = {
    name: "Rahul",
    age: 20,
    city: "Pune"
};

console.log("age" in student);


// 02] Use Object.keys() to print all keys of an object

let person = {
    name: "Amit",
    age: 22,
    city: "Mumbai",
    course: "JavaScript"
};

console.log(Object.keys(person));


// 03] Use Object.values() and Object.entries() on the same object

let employee = {
    name: "John",
    age: 25,
    salary: 30000
};

console.log("Object Values:");
console.log(Object.values(employee));

console.log("Object Entries:");
console.log(Object.entries(employee));


// 04] Print the value of a property only if it exists, otherwise print "Not found"

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black"
};

if ("model" in car) {
    console.log(car.model);
} else {
    console.log("Not found");
}


// 05] Print the number of properties using Object.keys()

let product = {
    name: "Laptop",
    price: 50000,
    brand: "Dell",
    color: "Silver",
    quantity: 5
};

let totalProperties = Object.keys(product).length;

console.log("Total Properties: " + totalProperties);