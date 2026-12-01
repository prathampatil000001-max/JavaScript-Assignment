// Section 6: Updating Property Values
// 01]Update the age of a student object and print the object.
// 02]Update one property using dot notation and another using bracket notation.
// 03]Create an object, print it, update two properties, and print it again to show the changes.
// 04]Change the value of a property that was originally a number into a string and observe the result.
// 05]Write a small program that updates properties of an object based on user-defined new values.
// 01] Update the age of a student object and print the object

let student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

student.age = 21;

console.log(student);


// 02] Update one property using dot notation and another using bracket notation

let person = {
    name: "Amit",
    age: 22,
    city: "Pune"
};

person.name = "Rahul";
person["city"] = "Delhi";

console.log(person);


// 03] Create an object, print it, update two properties, and print it again

let employee = {
    name: "John",
    age: 25,
    salary: 30000
};

console.log("Before Update:");
console.log(employee);

employee.age = 28;
employee.salary = 40000;

console.log("After Update:");
console.log(employee);


// 04] Change the value of a property from a number into a string

let product = {
    name: "Laptop",
    price: 50000
};

console.log("Before Update:");
console.log(product);

product.price = "50000 Rupees";

console.log("After Update:");
console.log(product);


// 05] Update properties of an object based on user-defined new values

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black",
    price: 3500000
};

let newColor = "White";
let newPrice = 4000000;

car.color = newColor;
car.price = newPrice;

console.log("Updated Car Details:");
console.log(car);