// const person = {
//     name: "John",                    // String
//     age: 25,                         // Number
//     isStudent: true,                 // Boolean
//     hobbies: ["reading", "coding"],  // Array
//     address: {                       // Nested object
//         city: "Delhi",
//         pincode: 110001
//     },
//     greet: function() {              // Method (function)
//         return "Hello, " + this.name;
//     }
// };

// console.log(person.name);        // John
// console.log(person.hobbies[0]);  // reading
// console.log(person.address.city);// Delhi
// console.log(person.greet());     // Hello, John

// // Create an object named car that contains three properties: brand (string), model (string), and year (number). After creating the object, use console.log() to print the entire object.
// const car = {
//     brand: "Toyota",
//     model: "Camry",
//     year: 2020
// };

// console.log(car);

// // Create one object named employee that uses all of the following value types: a string, a number, a boolean, an array, a nested object, and a method. Print the object and also call the method.
// const employee = {
//     name: "Alice",
//     age: 30,
//     isManager: true,
//     skills: ["JavaScript", "Python"],
//     contact: {
//         email: "alice@example.com",
//         phone: "123-456-7890"
//     },
//     introduce: function() {
//         return "Hi, I'm " + this.name + ", and I'm a " + (this.isManager ? "manager" : "developer") + ".";
//     }
// };

// console.log(employee);
// console.log(employee.introduce());

// const student = {
//     name: "Michael",
//     age: 18,
//     marks: 88
// };
// console.log (student)

// const student = {
//     name :"Michel",
//     age :18,
//     Marks:37
// };
// console.log(student)


// const student = {
//     name: "Pratham patil ",
//     age: 18,
//     marks: 92
// };

// console.log(student)

// const student = new Object();
// student.name = "Rahul";
// student.age = 19;
// student.marks = 85;

// console.log(student)

// function Student(name, age, marks) {
//     this.name = name;
//     this.age = age;
//     this.marks = marks;
// }

// const student1 = new Student("Priya", 18, 90);
// const student2 = new Student("John", 19, 87);

// console.log(student1);
// console.log(student2);

// function Student( name,age,marks){
//       this.name+name;
//       this.age=age;
//       this.marks=marks;
// };
// const student1=new Student("Ram",16,67)
// const student2=new Student("Pratham",19,99)

// console.log(student1);
// // console.log(student2);

// // Create a constructor function named Book that accepts two parameters: title and author. Using this constructor, create two book objects and print both objects.
// // function Book(title, author) {  
// //     this.title = title;
// //     this.author = author;
// // }

// // const book1 = new Book("1984", "George Orwell");
// // const book2 = new Book("To Kill a Mockingbird", "Harper Lee");

// // console.log(book1);
// // console.log(book2);

// // let student=new Object()
// // student.name="Arnav";
// // student.age=22;
// // student.course="CSE"
// // console.log(student)

// //  const student={
// //     name:"Wlliam",
// //     age:22,
// //     city:"Delhi"

// //  };
// //  console.log(student.city,student.age)


// //  console.log(student["age"]);                 // 18
// // console.log(student["favorite subject"]);    // Mathematics

// // // When the key comes from a variable
// // const key = "name";
// // console.log(student[key]);                   

// // const student = {
// //     name: "Meera",
// //     greet: function() {
// //         return "Hi, I am " + this.name;
// //     }
// // };

// // console.log(student.greet());   // Hi, I am Meera

// // function Car(brand,model){
// //     this.brand=brand;
// //     this.model=model;
// // };
// // const car1=new Car("Suzuki","Maruti");
// // const car2=new Car ("Suzuki,","Swift")
// // console.log(car1,car2)

// // // Create an object named car that contains three properties: brand (string), model (string), and year (number). After creating the object, use console.log() to print the entire object.
// // const car = {
// //     brand: "Toyota",
// //     model: "Camry",
// //     year: 2020
// // };

// // console.log(car);

// // // Add a property whose key contains a space (for example "full name") to the same object and print the object again.
// // car["full name"] = "John Doe";
// // console.log(car);


// // // const student = {
// // //     name: "David",
// // //     age: 18,
// // //     course: "CSE"
// // // };

// // // student.age = 19;
// // // student["name"] = "David Miller";

// // // console.log(student);

// // // Create a student object with name, age, and course. Update the age using dot notation and update the name using bracket notation. Print the object before and after the updates.
// // // Create a student object
// // let student = {
// //     name: "Rahul",
// //     age: 20,
// //     course: "Computer Science"
// // };

// // // Print object before updates
// // console.log("Before updates:");
// // console.log(student);

// // // Update age using dot notation
// // student.age = 21;

// // // Update name using bracket notation
// // student["name"] = "Amit";

// // // Print object after updates
// // console.log("After updates:");
// // console.log(student);

// // // Change the value of the course property to a different course and verify the change by printing only that property.
// // // Update the course property
// // student.course = "Information Technology";

// // // Print only the updated course property
// // console.log("Updated Course:", student.course);

// // const student = {
// //     name: "Sneha",
// //     age: 18,
// //     course: "CSE"
// // };

// // delete student.age;
// // console.log(student);   // age is removed

// // Create a student object with at least three properties. Delete one property using the delete operator and print the object to confirm it was removed.
// // Create a student object with at least three properties
// // let student = {
// //     name: "Rahul",
// //     age: 20,
// //     grade: "A",
// //     city: "Pune"
// // };

// // // Delete one property using the delete operator
// // delete student.age;
// // delete student.grade;

// // Print the object
// // console.log(student);

// const course = {
//     title: "JavaScript",
//     duration: 30,
//     topics: ["Basics", "Functions", "Scope", "Arrays"],
//     instructor: {
//         name: "Vikram",
//         experience: 12
//     },
//     getInfo: function() {
//         return this.title + " by " + this.instructor.name;
//     }
// };

// console.log(course.getInfo());

// // Create a product object
// // let product = {
// //     name: "Laptop",
// //     colors: ["Black", "Silver", "White"],
// //     manufacturer: {
// //         name: "Dell",
// //         country: "USA"
// //     }
// // };

// // Print the manufacturer's country
// // console.log(product.manufacturer.country);
// // Create a person object with properties firstName and lastName. Add a method called getFullName that returns the full name using this. Call the method and print the result.
// let person = {
//     firstName: "John",
//     lastName: "Doe",
//     getFullName: function() {
//         return this.firstName + " " + this.lastName;
//     }
// };
// console.log(person.getFullName());

// // Add another method named isAdult that checks whether this.age is 18 or above and returns true or false. Test the method with different age va

// let person2 = {
//     firstName: "Alice",
//     lastName: "Smith",
//     age: 20,
//     isAdult: function() {
//         return this.age >= 18;
//     }
// };
// console.log(person2.isAdult());


// // Create a student object with at least four properties. Use a for...in loop to print only the values (not the keys) of all properties.
// // let student = {
// //     name: "Rahul",
// //     age: 20,
// //     grade: "A",
// //     city: "Pune"
// // };

// // for (let key in student) {
// //     console.log(student[key]);
// // }

// // const student = {
// //     name: "Karan",
// //     age: 18,
// //     course: "CSE"
// // };

// // // Using for...in
// // for (let key in student) {
// //     console.log(key + ":", student[key]);
// // }

// // Write a for...in loop that counts how many properties the object has and prints the total count at the end.
// // let propertyCount = 0;
// // for (let key in student) {
// //     propertyCount++;
// // }
// // console.log("Total properties:", propertyCount);


// // const student = {
// //     name: "Robert",
// //     address: {
// //         city: "Mumbai",
// //         pincode: 400001
// //     }
// // };

// // console.log(student.address.city);   // Mumbai

// // // Looping through the nested object
// // for (let key in student.address) {
// //     console.log(key + ":", student.address[key]);
// // }


// // Create a product object that contains: name, an array of available colors, and a nested manufacturer object with name and country. Print the manufacturer’s country.
// // let product = {
// //     name: "Laptop",
// //     colors: ["Black", "Silver", "White"],
// //     manufacturer: {
// //         name: "Dell",
// //         country: "USA"
// //     }
// // };
// // console.log(product.colors[1]);
// // Add a method named getDetails to the product object that returns a string combining the product name and manufacturer name. Call the method and print the result.
// // product.getDetails = function() {
// //     return this.name + " by " + this.manufacturer.name;
// // };
// // console.log(product.getDetails());

// // let student =


// // let student={
// //     name:"abc"
// //     age:22
// // }

// var a = 10;
// var b = a;   

// b = 20;

// console.log(a); 
// console.log(b); 

// var x=50;
// var y=x;
// y=100;
// x=200;
// x=500;
// console.log(x)
// console.log(y)



let a=10;
let b=a;
b=15
console.log(a)

// Create an object with your own name and age. Then create another variable and assign the first object to it. Do both variables point to the same object in memory?
// Create an object
let person1 = {
    name: "Pratham",
    age: 18
};

// Assign first object to another variable
let person2 = person1;

console.log(person1);
console.log(person2);

// Check whether both point to the same object
console.log(person1 === person2);

let student1 = {
    name: "Pratham",
    age: 18
};

let student2 = student1;

// Change student2 name
student2.name = "Rahul";

console.log(student1.name);
console.log(student2.name);

var profile = {
    name: "Chirag",
    course: "CSE",
    marks: 90
};

var displayData = profile;   // Only reference is copied

displayData.marks = 95;

// var person1 = { city: "Ahmedabad" };
// var person2 = person1;
// person2.city = "Surat";
// console.log(person1.city);

const countrise1=["India","USA","UK","UAE"]
const countrise2=countrise1
console.log(countrise2)

let s1={
    name:"gautam"
}
let s2={}
s2.name="pratham"
console.log(s1)


// const test=function(arr){
//     arr[1]=99;
//     arr.push(100)

// }
// let nums =[10,20,30]
// test(nums)

let greetMsg="Hello"
greetMsg[0]="h"
console.log(greetMsg)

let pet='CAT'
let loud=pet.toUpperCase();
console.log(pet,loud)

var target = { a: 1 };
Object.assign(target, { b: 2 }, { c: 3 });
console.log(target);   // { a: 1, b: 2, c: 3 }

var arr1 = [10, 20, 30];
var arr2 = arr1.slice();
arr2.push(40);
consolog(arr1);       

// var students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 },
//     { name: "Ananya", marks: 92 }
// ];
// let sortedArr=students.sort(functuion(a,b)){
//     return a.marks-b.marks
// });