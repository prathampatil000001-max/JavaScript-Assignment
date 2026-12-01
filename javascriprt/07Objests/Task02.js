// Section 3: Creating Objects
// 01]Create a student object using object literal syntax.
// 02]Create an empty object using new Object() and add three properties to it.
// 03]Create a constructor function named Car that accepts brand and model, then create two car objects using it.
// 04]Create the same employee data once using object literal and once using a constructor function.
// 05]Create three student objects using a constructor function and store them in an array.
// 01] Create a student object using object literal syntax

let student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

console.log(student);


// 02] Create an empty object using new Object() and add three properties

let person = new Object();

person.name = "Amit";
person.age = 22;
person.city = "Pune";

console.log(person);


// 03] Create a constructor function named Car and create two car objects

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

let car1 = new Car("Toyota", "Fortuner");
let car2 = new Car("BMW", "X5");

console.log(car1);
console.log(car2);


// 04] Create the same employee data using object literal and constructor function

// Using Object Literal
let employee1 = {
    name: "John",
    age: 25,
    salary: 30000
};

console.log(employee1);


// Using Constructor Function
function Employee(name, age, salary) {
    this.name = name;
    this.age = age;
    this.salary = salary;
}

let employee2 = new Employee("John", 25, 30000);

console.log(employee2);


// 05] Create three student objects using a constructor function and store them in an array

function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
}

let students = [
    new Student("Rahul", 20, "JavaScript"),
    new Student("Priya", 21, "Python"),
    new Student("Amit", 22, "Java")
];

console.log(students);