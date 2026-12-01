// Section 7: Deleting Properties
// 01]Delete one property from a student object and print the object.
// 02]Try deleting a property that does not exist and observe the result.
// 03]Create an object with four properties, delete two of them, and print the final object.
// 04]Write code that deletes a property only if it exists in the object.
// 05]Create an object, delete a property, and then try to access the deleted property. Explain what happens.
// 01] Delete one property from a student object and print the object

let student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

delete student.age;

console.log(student);


// 02] Try deleting a property that does not exist and observe the result

let person = {
    name: "Amit",
    age: 22
};

delete person.city;

console.log(person);


// 03] Create an object with four properties, delete two of them, and print the final object

let employee = {
    name: "John",
    age: 25,
    salary: 30000,
    city: "Mumbai"
};

delete employee.age;
delete employee.city;

console.log(employee);


// 04] Delete a property only if it exists in the object

let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black"
};

if ("model" in car) {
    delete car.model;
}

console.log(car);


// 05] Create an object, delete a property, and try to access the deleted property

let book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    pages: 208
};

delete book.author;

console.log(book);
console.log(book.author);