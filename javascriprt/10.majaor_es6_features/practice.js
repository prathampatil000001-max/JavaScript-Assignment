// // var student = ["Arjun", 18, "CSE"];

// // var name = student[0];
// // var age = student[1];
// // var branch = student[2];

// // var arr = ["Mahir", 19, "CSE"];

// // var [name, age, branch] = arr;

// // console.log(name);   // Mahir
// // console.log(age);    // 19
// // console.log(branch); // CSE

// let subjects=["HTML","CSS", "JS","Python"]
// let [sub1,sub2,sub3,sub4]=subjects;
// console.log(sub1,sub2)

// // let marks=[95,88,53]
// // let [math,chemistry,physics]=marks
// // console.log(math,chemistry,physics)

// var marks = [90, 85, 78, 92];

// var [first,  ,third] = marks;//skip method 

// console.log(first); // 90
// console.log(third); // 78

// var arr = ["Krishna"];

// var [name, age = 18] = arr;

// console.log(name); // Krishna
// console.log(age);  // 18 (default)

// var a = 10;
// var b = 20;

// [a, b] = [b, a];

// console.log(a, b); // 20 10


// let c=50;
// let d=90;
// [c,d]=[d,c];
// console.log(d,b);

// var students = ["Jenil", "Arjun", "Krishna", "Yashvi","Yashika","Yashomati"];

// var [first, second, ...others] = students;

// console.log(first);   // Jenil
// console.log(second);  // Arjun
// console.log(others);  // ["Krishna", "Yashvi"]


// const student=["ved","het","dev","aditya","Aman"]
// let =[sub1,sub2,...lab3]=student
// console.log(lab3,sub1,sub2)

// var students = { name: "Yashvi" };

// var { name, branch = "CSE" } = students;

// console.log(branch); // CSE (default)

// var studentss = {
//     name: "Jenil",
//     marks: {
//         math: 90,
//         physics: 88
//     }
// };

// var { name, marks: { math, physics } } = studentss;

// console.log(math, physics); // 90 88

// let m1=90;
// let m2=99;
// let total=m1+m2
// console.log(`the first student marks is ${m1} and the second student marks is${m2} and the total marks is ${total}`)

// var students = {
//     name: "Priyesha",
//     age: 19,
//     scores: {
//         html: 88,
//         css: 92,
//         js: 94
//     },
//     hobbies: ["Reading", "Coding", "Music"]
// };

// console.log(studentss)

// let isAdmin=true;
// console.log(`The Admin panel is ${isAdmin ?`accessible`:`not accesseable`}`)



// let html = ["HTML", "Tags"];
// let css = ["CSS", "Selectors"];
// let topics = [...html, ...css];  // ["HTML", "Tags", "CSS", "Selectors"]

// let arrrey = [1, 2, 3];
// let result = [0, ...arrrey, 4];     // [0, 1, 2, 3, 4]
// console.log(result)

// let names = "Krishna";
// let letters = [...names];         // ["K", "r", "i", "s", "h", "n", "a"]
// console.log(letters)


// let coders = { name: "Arjun", age: 18 };
// let newStudent = { ...coders };

// console.log(students)


// // 2. Property Shorthand
// // When the variable name and the property name are the same, you can omit the value.

// // Before ES6:

// // const name = "Arjun";
// // const age = 19;

// // const students = {
// //   name: name,
// //   age: age
// // };

// // const user={
// //     name :username,
// //     age,
// //     city:address.split(",")[0]
// // } 
// // console.log(user)

// //   ======================================  Property shorthand    ============================
// /*
// const name = "Krishna";
// const age = 19;
// const city="varanasi"

// // const student = {
// //   name: name,
// //   age: age,
// //   city:city
// // };

// // or 

// // const student = {
// //   name,
// //   age,
// //   city,
// // };

// // or  

// let student={name,age,city}
// console.log(student)

// let username="anjalee"
// let age=21
// let address="Rajatalab,Varanasi"
// let user={
//     name:username,
//     age,     //prop shorthand
//     city:address.split(",")[0]
// }
// console.log(user)
// */
// function creatCars(brand,model,type){
//     return {brand,model,type}
// }
// let car1=creatCars("Toyato","fortunar","Petrol")
// let car2=creatCars("Tata","Nexon","Diesel")
// console.log(car1,car2)
// // ======================================   Method Shorthand  ============================

// // const user={
// //     name:"Krishna",
// //     userInfo:function(){
// //         return `Hi I am ${this.name}`
// //     }
// // }
// // or
// const user1={
//     name:"Krishna",
//     userInfo(){
//         return `Hi I am ${this.name}`
//     }
// }
// console.log(userInfo())

let n=1;
let cafe={
    ["manu_no_"+(n)]:"burger,",
     ["manu_no_"+(n+1)]:"Pizaa",
     ["manu_no_"+(n+2)]:"Pasta,",
}

console.log(cafe)


const name = "Arjun";
const age = 19;
const subject = "Maths";

const student = {
  name,                // Property shorthand
  age,
  [subject]: 90,       // Computed property
  greet() {            // Method shorthand
    console.log(`Hi, I am ${this.age}year old`);
  }
};

student.greet(); // Hi, I am Arjun