// class Student {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     introduce() {
//         console.log(`My name is ${this.name}`);
//         console.log(`My age is ${this.age}`);
//     }
// }

// // Creating objects
// const s1 = new Student("Rahul", 21);
// const s2 = new Student("Priya", 22);

// s1.introduce();
// s2.introduce();


// class product{
//     constructor(name,price){
//         this.name =name;
//         this.price=price;
//     }
//     displayDeatls(){
//         console.log(`The Product ${this.name} is of the price  ${this.price}`)
//     }

// }
// let product1 = new product("Vivo V80 FE",51000)
// console.log(product1)
// product1.displayDeatls()

// // Parent class
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     introduce() {
//         console.log(`Name: ${this.name}`);
//         console.log(`Age: ${this.age}`);
//     }
// }

// // Child class
// class Student extends Person {
//     study() {
//         console.log(`${this.name} is studying`);
//     }
// }

// // Creating object
// const s1 = new Student("Rahul", 21);

// s1.introduce();
// s1.study();

// class BankAccount{
//     constructor(accHolder,balance){
//         this.accHolder=accHolder
//         this.balance=balance
//     }
// }
// deposite(amount){
//        this.balance=amount
 
// }
// withdraw(amount){
//     if (this.balance>=0 && amount<=this.balance){
//         this.balance-=amount;

//     }
//     else{
//         console.log("Insufficent Balance")

//     }
//     checkBalance(){
//         return this.balance;
//     }
// }
// let BankAccount=new BankAccount("vinod",5000)
// console.log(BankAccount.accHolder,balance)

class Vehicle {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }

  start() {
    console.log(`${this.brand} ${this.model} is starting.`);
  }
}

class Car extends Vehicle {
  drive() {
    console.log(`${this.brand} ${this.model} is driving.`);
  }
}

// Example usage
const myCar = new Car("Toyota", "Camry");
myCar.start(); // Toyota Camry is starting.
myCar.drive(); // Toyota Camry is driving.


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    constructor(name, age, course) {

        super(name, age);

        this.course = course;
    }

    display() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.course);
    }
}

const s1 = new Student("Rahul", 21, "BTech CSE");

s1.display();

class Employee {
  constructor(name, employeeId, department) {
    this.name = name;
    this.employeeId = employeeId;
    this.department = department;
  }

  displayDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Employee ID: ${this.employeeId}`);
    console.log(`Department: ${this.department}`);
  }
}

class Manager extends Employee {
  constructor(name, employeeId, department, teamSize) {
    super(name, employeeId, department);
    this.teamSize = teamSize;
  }

  displayDetails() {
    super.displayDetails();
    console.log(`Team Size: ${this.teamSize}`);
  }
}

const manager1 = new Manager("Aniket", 101, "IT", 10);
manager1.displayDetails();

class Animal {
  makeSound() {
    console.log("Some generic animal sound");
  }
}

class Dog extends Animal {
  makeSound() {
    console.log("Barking");
  }
}

class Cat extends Animal {
  makeSound() {
    console.log("Meowing");
  }
}

const dog = new Dog();
const cat = new Cat();

dog.makeSound(); // Barking
cat.makeSound(); // Meowing

class Payment {
  processPayment() {
    console.log("Processing a generic payment...");
  }
}

class UPI extends Payment {
  processPayment() {
    super.processPayment(); // Parent class ka message call karega
    console.log("Payment processed via UPI.");
  }
}

class CreditCard extends Payment {
  processPayment() {
    super.processPayment();
    console.log("Payment processed via Credit Card.");
  }
}

class NetBanking extends Payment {
  processPayment() {
    super.processPayment();
    console.log("Payment processed via Net Banking.");
  }
}

const upiPayment = new UPI();
const cardPayment = new CreditCard();
const netBankingPayment = new NetBanking();

upiPayment.processPayment();
cardPayment.processPayment();
netBankingPayment.processPayment();


// Single Inheritance => one child inherits from one parent
class Notifications {
  send() {
    console.log("Notifications processing...");
  }
}

class EmailNotifications extends Notifications {
  send() {
    super.send();
    console.log("Email notifications send...");
  }
}

new EmailNotifications().send();

// b] Multilevel Inheritance => One class inherits from child class
class Person {
  info() {
    console.log("Hi, I am Person");
  }
}

class Employee extends Person {
  details() {
    console.log("Hi, I am Employee");
  }
}

class Manager extends Employee {
  introduce() {
    console.log("Hi, I am Manager");
  }
}

const managers = new Manager();
manages.info();      // Hi, I am Person
manages.details();   // Hi, I am Employee
managers.introduce(); // Hi, I am Manager


class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getPersonInfo() {
    console.log(`Person: ${this.name}, Age: ${this.age}`);
  }
}

class Employee extends Person {
  constructor(name, age, employeeId, salary) {
    super(name, age);
    this.employeeId = employeeId;
    this.salary = salary;
  }

  getEmployeeDetails() {
    console.log(`Employee ID: ${this.employeeId}, Salary: ${this.salary}`);
  }
}

class Manager extends Employee {
  constructor(name, age, employeeId, salary, teamSize) {
    super(name, age, employeeId, salary);
    this.teamSize = teamSize;
  }

  getManagerDetails() {
    console.log(`Manager Team Size: ${this.teamSize}`);
  }
}

const manager = new Manager("Aarav", 32, "EMP101", 85000, 10);

manager.getPersonInfo();      // Person: Aarav, Age: 32
manager.getEmployeeDetails(); // Employee ID: EMP101, Salary: 85000
manager.getManagerDetails();  // Manager Team Size: 10


class Shape {
  calculateArea() {
    console.log("Calculating area...");
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    const area = Math.PI * this.radius * this.radius;
    console.log(`Circle Area: ${area}`);
    return area;
  }
}

class Rectangle extends Shape {
  constructor(length, breadth) {
    super();
    this.length = length;
    this.breadth = breadth;
  }

  calculateArea() {
    const area = this.length * this.breadth;
    console.log(`Rectangle Area: ${area}`);
    return area;
  }
}

const circle = new Circle(5);
const rectangle = new Rectangle(10, 4);

circle.calculateArea();    // Circle Area: 78.53981633974483
rectangle.calculateArea(); // Rectangle Area: 40