// Section 2: Why Do We Need Objects?
// 01]Convert these three variables into one object: name = "Rahul", age = 20, city = "Delhi".
// 02]Create one object to store details of a product (name, price, and availability).
// 03]Explain in one or two lines why using an object is better than using many separate variables.
// 04]Create objects for a student and a book. Show how related data is grouped together.
// 05]Given five separate variables about a car, convert them into a single well-structured object.

// 01] Convert three variables into one object

let person = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};

console.log(person);


// 02] Create an object to store product details

let product = {
    name: "Laptop",
    price: 50000,
    availability: true
};

console.log(product);


// 03] Why using an object is better than using many separate variables?

// Objects store related data together in one place.
// They make code more organized, readable, and easier to manage.


// 04] Create objects for a student and a book

let student = {
    name: "Amit",
    age: 21,
    course: "JavaScript",
    city: "Pune"
};

let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208,
    price: 300
};

console.log(student);
console.log(book);


// 05] Convert five separate car variables into one object

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black",
    year: 2024,
    price: 3500000
};

console.log(car);