// Section 5: Adding New Properties
// 01]Create an object with two properties and then add a third property to it.
// 02]Add a property whose key contains a space to an existing object.
// 03]Start with an empty object and add four properties one by one.
// 04]Create a student object and add both a normal property and a property with a space in the key.
// 05]Add multiple properties to an object using both dot notation and bracket notation in the same program.
// 01] Create an object with two properties and then add a third property to it

let person = {
    name: "Rahul",
    age: 20
};

person.city = "Delhi";

console.log(person);


// 02] Add a property whose key contains a space to an existing object

let student = {
    name: "Amit",
    age: 21
};

student["full name"] = "Amit Sharma";

console.log(student);


// 03] Start with an empty object and add four properties one by one

let employee = {};

employee.name = "John";
employee.age = 25;
employee.salary = 30000;
employee.city = "Mumbai";

console.log(employee);


// 04] Create a student object and add both a normal property and a property with a space in the key

let student1 = {
    name: "Priya",
    age: 22
};

student1.course = "JavaScript";
student1["college name"] = "ABC College";

console.log(student1);


// 05] Add multiple properties using both dot notation and bracket notation

let car = {};

car.brand = "Toyota";
car.model = "Fortuner";

car["car color"] = "Black";
car["car price"] = 3500000;

car.year = 2024;

console.log(car);