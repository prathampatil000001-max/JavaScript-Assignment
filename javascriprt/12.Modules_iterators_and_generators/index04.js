// // Class => Blueprint to create multiple objects;
// // class className {
// //   constructor() {
// //   }
// //   method() {
// //   }
// // }

// class Student {
//   constructor(name, age, city) { // constructor => Initialize the obj prop
//     this.name = name;
//     this.age = age;
//     this.city = city;
//   }
//   introduce(){
//     console.log(`hii, I am ${this.name}`)
//   }
// }
// let s1=new Student("Vinod ");
// console.log(s1);
// console.log(s1.name);
// s1.introduce(); 

class Book {
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  applyDiscount() {
    this.price = this.price - (this.price * 10) / 100;
    console.log(`${this.title} - Updated Price: ₹${this.price}`);
  }
}

const b1 = new Book("Atomic Habits", "James Clear", 500);
const b2 = new Book("The Alchemist", "Paulo Coelho", 300);

b1.applyDiscount(); // Atomic Habits - Updated Price: ₹450
b2.applyDiscount(); // The Alchemist - Updated Price: ₹270