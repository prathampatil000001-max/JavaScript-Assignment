// Section 8: Objects Can Store Anything
// 01]Create an object that contains an array as one of its properties.
// 02]Create an object that contains another object inside it.
// 03]Create a product object that has an array of colors and a nested manufacturer object.
// 04]Add a method to an object that returns information using other properties of the same object.
// 05]Create one object that contains a string, number, array, nested object, and a method. Call the method and print selected values.

// 01] Create an object that contains an array as one of its properties

let student = {
    name: "Rahul",
    age: 20,
    subjects: ["JavaScript", "HTML", "CSS"]
};

console.log(student);


// 02] Create an object that contains another object inside it

let person = {
    name: "Amit",
    age: 22,
    address: {
        city: "Pune",
        state: "Maharashtra",
        country: "India"
    }
};

console.log(person);


// 03] Create a product object with an array of colors and a nested manufacturer object

let product = {
    name: "Laptop",
    price: 50000,
    colors: ["Black", "White", "Silver"],
    manufacturer: {
        name: "Dell",
        country: "USA"
    }
};

console.log(product);


// 04] Add a method that returns information using other properties of the same object

let employee = {
    name: "Rahul",
    age: 25,
    salary: 30000,

    getInfo: function() {
        return "My name is " + this.name +
               ", my age is " + this.age +
               " and my salary is " + this.salary;
    }
};

console.log(employee.getInfo());


// 05] Create one object containing string, number, array, nested object, and method

let student1 = {
    name: "Priya",
    age: 21,
    subjects: ["JavaScript", "Python", "Java"],

    address: {
        city: "Mumbai",
        country: "India"
    },

    greet: function() {
        return "Hello, my name is " + this.name;
    }
};

// Call the method
console.log(student1.greet());

// Print selected values
console.log(student1.name);
console.log(student1.age);
console.log(student1.subjects);
console.log(student1.address.city);