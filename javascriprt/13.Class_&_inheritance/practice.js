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