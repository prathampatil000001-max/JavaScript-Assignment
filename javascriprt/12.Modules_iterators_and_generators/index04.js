// Class => Blueprint to create multiple objects;
// class className {
//   constructor() {
//   }
//   method() {
//   }
// }

class Student {
  constructor(name, age, city) { // constructor => Initialize the obj prop
    this.name = name;
    this.age = age;
    this.city = city;
  }
  introduce(){
    console.log(`hii, I am ${this.name}`)
  }
}