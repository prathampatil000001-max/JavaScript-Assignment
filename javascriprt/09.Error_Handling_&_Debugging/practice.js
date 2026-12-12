try {
  // Code that might cause an error
} catch (error) {
  // Code that runs only if an error happens
}

try {
  console.log(studentName);
} catch (error) {
  console.log("Something went wrong!");
}

try {
  let num = null;
  console.log(num.toFixed(2));
} catch (error) {
  console.log("Error message:", error.message);
}

function test() {
  try {
    console.log("Inside try");
    return "Returning from try";
  } catch (error) {
    console.log("Error occurred");
  } finally {
    console.log("Finally still runs");
  }
}

console.log(test());

// try {
//   console.log(studentName);          // Error here
// } catch (error) {
//   console.log("Caught the error");
//   throw error;                      // Re-throw the error
// } finally {
//   console.log("Finally still runs");
// }

// function greet(){
//   console.log("GOOD AFTERNOON..!!")

// }
// let greet=function(){

// }
// const greet = () => {
//     console.log("Hello Students!");
// };

// greet();

// const add = (a, b) => {
//     console.log(a + b);
// };

// add(10, 20);



const greet = () => {
    console.log("Hello Students!");
};

greet();

const square = num => {
    console.log(num * num);
};

square(5);

let add=(a,b) =>{
  console.log(a+b)
}
add(10,20);

const sayHi=name=>"hii"+name;
console.log(sayHi(" kartik"))

// let arr=[1,2,3,4,7]
// arr.forEach(()=>{})

// // const numbers = [10, 20, 30, 40];

// // numbers.forEach(num => {
// //     console.log(num);
// // });

// const numbers = [1, 2, 3, 4];

// const squares = numbers.map(num => num * num);

// console.log(squares);

let arr=[1,2,3,4,5]
arr.forEach((num)=>console.log(num**(1/2)));

let prices=[100,200,300,400]
prices.forEach((e,i,arr)=>{
  arr[i]=e-e*0.10

})
console.log(prices)

let colors=["red","green","blue"]
colors.forEach((color)=>{
  console.log(color.toUpperCase())
})


const numbers = [1, 2, 3, 4];

const squares = numbers.map(num => num * num);

console.log(squares);

let students = ["Aman", "Kartik", "Rohit", "Sakshi"];
let upperCaseStudents = students.map((student) =>  student.toUpperCase());
console.log(upperCaseStudents);

let cart = [
  { item: "Shirt", price: 500,rating:4.5 },
  { item: "Pants", price: 800,rating:4.0 },
  { item: "Shoes", price: 1200,rating:4.8 }
];

const discountedCart = cart.map((product) => {
  return {
    ...product,
    discountedPrice: product.price - product.price * 0.10
  };
});

console.log(discountedCart);

// let promt=require("promt-sync")();
const numberss = [10, 20, 30, 40];

const total = numberss.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);

let nums=[77.88,99,45];
let max=nums.reduce((acc,curr)=>{
    return curr>acc?curr:acc;
},nums[0]);
console.log(max)


// let cart ={
//   product:[
//     {name:"Samsung TV",Price:25000,rating:4.5},
//     {name:"Redmii SmartPhone",price:13000,rating:4.1},
//   ]
// }
