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
let s1=new Student("Vinod ");
console.log(s1);
console.log(s1.name);
s1.introduce(); 