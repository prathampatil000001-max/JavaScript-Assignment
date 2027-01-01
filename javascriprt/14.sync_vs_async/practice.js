// // JS is Sync(line by line) & single Threaded(one task at one time)
// // lang by default;

// console.log("step-1");
// // console.log("step-2")
// for (let i = 0; i <= 1000000000; i++) {} // heavy blocking loop (screen par abhi incomplete hai)
// console.log("step-3");

// // console.log("step-3")

// // Async => Asynchronous execution allows JavaScript
// // to start a time-consuming task and continue executing
// // other code without waiting for that task to finish.

// // console.log("Step-1");
// // let start = Date.now();
// // while (Date.now() - start < 5000) {
// //   if (Date.now() - start == 5000) {
// //     console.log("Step-2");
// //   }
// // }
// // console.log("step-3");
// // Q2. Write a program using a for loop that prints numbers from 1 to 10. Observe whether the statement after the loop executes before or after all iterations are completed.

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// console.log("Loop finished!");



// console.log("Program Started");

// setTimeout(() => {
//   console.log("Task Completed");
// }, 3000);

// console.log("Program Ended");

// // Sync => execute the code line by line.
// // JS is sync & single-threaded (one task at one time) by default.

// console.log("Program Started");

// setTimeout(() => {
//   console.log("Task Completed");
// }, 3000);

// console.log("Program Ended");

// // output:-
// // Program Started
// // Program Ended
// // Task Completed

// // Async => allows JS to start time-consuming tasks without blocking the main thread.

// console.log(1)
// setTimeout(()=>{
// console.log(2)
// },3000)
// console.log(3)

// // output:-
// // 1
// // 3//yaha pr code 3 sec late chalega kyu ki time 3000 matlb 3 sec he toh pehle 3 output hoga phir 2 ayega .
// // 2


// // JavaScript
// // Sync => execute the code line by line.
// // JS is sync & single-threaded (one task at one time) by default.

// // console.log(1);
// // let start = Date.now();
// // while (Date.now() - start < 3000) {
// // }
// // console.log(3);

// // Async => allows JS to start time-consuming tasks without blocking the main thread.
// // 
// console.log("Program Started");

// setTimeout(() => {
//   console.log("Task Completed");
// }, 3000);

// console.log("Program Ended");


// // Q1. Write a program that prints "Start", then uses a while loop to block execution for 5 seconds, and finally prints "End".
// console.log("Start");

// let start = Date.now();
// while (Date.now() - start < 5000) {
//   // 5 seconds (5000 ms) tak main thread block rahega
// }

// console.log("End");

// // Sync => functions, loops;
// // Async => setTimeout, setInterval, Promises, Async-Await, fetch

// console.log("A")

// setTimeout(()=>{
//   console.log("B")
// },2000)
// console.log("c")

// setTimeout(()=>{
//   console.log("D")
// },1000);

// console.log("E")
// //A--C--E---D---B

// console.log("program started");
// setTimeout(() => {
//   console.log("Task Completed");
// }, 0);
// console.log("Program Ended");


// // Write a simple program using setTimeout() to simulate fetching student details after 3 seconds. Print "Loading student details..." immediately and display "Student details received" after the delay.
// console.log("Loading student details...");

// setTimeout(() => {
//   console.log("Student details received");
// }, 3000);


// // A. setTimeout()
// // Executes a callback function after a specified delay.
// setTimeout(() => {
//   console.log("Hello Students");
// }, 2000);

// setInterval(()=>{
//   console.log("Hii..!!")
// },3000)
// console.log("Pratham ")

// // output:-
// // Pratham
// // Hii..!! 
// // Hii..!! 
// // Hii..!! 
// // Hii..!! 
// // Hii..!! 
// // Hii..!! 2sec Complete hone tak chalega 


// // Create a digital timer using setInterval() that starts counting from 1, displays the count automatically when the count reaches 10 using clearInterval().


// let count = 1;
// const timer = setInterval(() => {
//   console.log(count);

//   if (count === 10) {
//     clearInterval(timer);
//   }

//   count++;
// }, 1000);


// // let count = 10;
// // const timer = setInterval(() => {
// //   console.log(count);

// //   if (count === 0) {
// //     clearInterval(timer);
// //   }

// //   count--;
// // }, 1000);

// setTimeout(() => {
//   console.log("Exam Starts Now");
// }, 4000);



// const marks = [78, 28, 92, 35, 19, 64, 85, 41, 33, 56];

// const avg = marks.reduce((a, b) => a + b, 0) / marks.length;
// const pass = marks.filter(m => m >= 35).length;
// const fail = marks.length - pass;
// const aboveAvg = marks.filter(m => m > avg);

// console.log({ pass, fail, avg, aboveAvg });


// let fizz = 0, buzz = 0, fizzbuzz = 0;

// for (let i = 1; i <= 100; i++) {
//   if (i % 15 === 0) {
//     console.log("FizzBuzz");
//     fizzbuzz++;
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//     fizz++;
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//     buzz++;
//   } else {
//     console.log(i);
//   }
// }

// console.log({ fizz, buzz, fizzbuzz });

// let u = 550;
// let bill = 50 + Math.min(u, 100) * 4 + Math.max(0, Math.min(u - 100, 100)) * 6 + Math.max(0, u - 200) * 8;
// console.log(bill); // 3850

// callback => It is a func which passed as an argument to another function;

function greet(name, callback) {
    console.log("Hello", name + "!");
    callback();
}

function afterGreet() {
    console.log("bye");
}

greet("Ayush", afterGreet); // afterGreet is cb func


// Create a function called processName that takes a name and a callback.Create
// Print a greeting and then callback.
// Pass a callback that print "Welcome"
function processName(name, callback) {
    console.log("Hello, " + name + "!");
    callback();
}

function showWelcome() {
    console.log("Welcome!");
}

processName("Pratham", showWelcome);

function A(){
    let start = Date.now();
    while(Date.now()-start<=3000){

    }
    console.log("Welcome!")
}

function B(cb){
    console.log("Good morning");
    cb()
}

B(A)

function processName(name, callback){
    console.log("Good Morning,",name+"!")
    callback();
}
processName("Aniket", function(){
    console.log("Welcome!")
})

// Types of Callbacks=>

//1. Sync Callback => The callback which executes immediately or almost immediately
//is called Sync Cb;

//example => forEach, map ,filter ,useReducer;
// [1,2,3,4].forEach(function(ele){
//   console.log(ele**2)
// })

// const nums = [1, 2, 3, 4];
// const squares = nums.map((ele) => ele ** 2);

// console.log(squares); // [1, 4, 9, 16]

const nums = [1, 2, 3, 4, 5, 6];
const evens = nums.filter((ele) => ele % 2 === 0);

console.log(evens); // [2, 4, 6]

// callback => It is a func which passed as an argument to another function;
// let newArr=[1,2,3,4].map((ele)=> ele*2)
// console.log(newArr);

// Async Callback => the cb func which runs after some delay;
// example => setTimeout, setInterval, addEventListener, fs.readFile();

setTimeout(function(){
  console.log("Hi folk!! ,Good morning")
},3000);

const id = setInterval(function () {
    console.log("Hello");
}, 1000); // har 1 sec mein chalega

// Rokne ke liye:
 clearInterval(id);

// const btn = document.querySelector("#btn");

// btn.addEventListener("click", function () {
//     console.log("Button clicked!");
// });

// A function that takes another function as an argument (or returns a function) is called a Higher-Order Function.

// Most functions that accept callbacks are higher-order functions.
function calculate(a, b, operation) {//higher order function
  return operation(a, b);
}
function add(x, y) { //callback function 
  return x + y;
}
function multiply(x, y) {//callback function
  return x * y;
}
console.log(calculate(5, 3, add));       // 8
console.log(calculate(5, 3, multiply));  // 15

let filArr=['a','e','c','o'].filter(function(char){
  if (char =="a"||char=="e"||char=="i"||char=="o"||char=="u"){
    return char
  }
})
console.log(filArr)

function calculate(a, b, operation) {//higher order function
  return operation(a, b);
}
function division(x, y) { //callback function 
  return x / y;
}
function subtraction(x, y) {//callback function
  return x - y;
}
console.log(calculate(5, 3, division));       // 8
console.log(calculate(5, 3, subtraction));  // 15

// 1. What is a Promise?
// Imagine you order food online.
// You get an order confirmation (a “promise”) that the food will arrive later.

// While waiting → Pending
// Food arrives → Fulfilled (success)
// Something goes wrong → Rejected (failure)
// In JavaScript, a Promise is an object that represents a value that will be available in the future (after some time-consuming work finishes).

// Why do we need Promises?
// Older code used nested callbacks (callback hell), which becomes hard to read. Promises make asynchronous code cleaner and easier to manage.

// callback => It is a func which passed as an argument to another function;
//   }));
//   }});
//   }});

// 1. Promises;
// 2. Async - Await;

// What is a Promise?=> It is a object in JS that given a value in future;

//3.stages of promise=>
  //Pending ,fullfill(sucess!!),Reject

// How to create a promise in JS=>

// How to create a promise in JS=>

new Promise(function(resolve, reject){

    resolve("Success Message or Value")

    reject("Err message")
})

// Example =>

// let orderFood = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let isFoodPrepared = true;
//     if (isFoodPrepared) {
//       resolve("Your Pizza is READY!!!");
//     } else {
//       reject("Pizza is not prepared");
//     }
//   }, 3000);
// });
// console.log(orderFood)

let orderFood = new Promise((resolve, reject) => {
  setTimeout(() => {
    let isFoodPrepared = true;

    if (isFoodPrepared) {
      resolve("Food is ready!!!");
    } else {
      reject("Food order is denied from Restaurant");
    }
  }, 1500);
});

orderFood
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error);
  });



  // Create a Promise that resolves with your name after 1 second. (Just write the Promise - you don't need to use it yet.)
  let myNamePromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Pratham");
  }, 1000);
});


let fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    let isdataAvailable = true;

    if (isdataAvailable) {
      resolve("Data Fetched Successfully!!!");
    } else {
      reject("Error: Something went wrong on server side!!!");
    }
  }, 2000);
});

fetchData
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });


  // Take the orderFood Promise above and add a .then() that prints "Enjoy your meal!" after the success message.
  orderFood
  .then((message) => {
    console.log(message);
    return message;
  })
  .then(() => {
    console.log("Enjoy your meal!");
  })
  .catch((error) => {
    console.error(error);
  });

  // 4. Promise Chaining => Connect multiple .then functions;

new Promise((resolve) => {
  resolve("Promise is Resolved!!");
})
  .then((res) => {
    console.log(res);
    return res.toUpperCase();
  })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });//


// Write a Promise that resolves successfully, then throw an error inside the first .then(). Catch the error and print "Oops! Something went wrong."
  
  new Promise((resolve) => {
  resolve("Step 1 complete");
})
  .then((res) => {
    console.log(res);
    throw new Error("Something went wrong!");
  })
  .catch((err) => {
    console.log("Oops! Something went wrong.");
  });


let p1 = new Promise((resolve) => setTimeout(() => { resolve("Succeded promise 1") }, 3000));
let p2 = new Promise((reject) => setTimeout(() => { reject("Failed promise 2") }, 2000));
let p3 = new Promise((reject) => setTimeout(() => { reject("Failed promise 3") }, 2000));
let p4 = new Promise((resolve) => setTimeout(() => { resolve("Succeded promise 4") }, 1000));

Promise.all([p1, p2, p3, p4])
  .then(res => console.log(res))
  .catch(err => console.log(err));


let t1 = new Promise((resolve) => setTimeout(() => { resolve("Succeded promise 1") }, 3000));
let t2 = new Promise((reject) => setTimeout(() => { reject("Failed promise 2") }, 2000));
let t3 = new Promise((reject) => setTimeout(() => { reject("Failed promise 3") }, 500));
let t4 = new Promise((resolve) => setTimeout(() => { resolve("Succeded promise 4") }, 1000));

Promise.race([t1, t2, t3, t4])
  .then(res => console.log(res))
  .catch(err => console.log(err));


  const fail1 = Promise.reject("Error 1");
const success = new Promise(resolve => setTimeout(() => resolve("I won!"), 800));
const fail2 = Promise.reject("Error 2");

Promise.any([fail1, success, fail2])
  .then(result => console.log(result))     // "I won!"
  .catch(err => console.log("All failed"));



const s1 = Promise.resolve("Success");
const s2 = Promise.reject("Failed");
const s3 = Promise.resolve("Also success");

Promise.allSettled([s1, s2, s3])
  .then(results => console.log(results));
/* Output:
[
  { status: "fulfilled", value: "Success" },
  { status: "rejected", reason: "Failed" },
  { status: "fulfilled", value: "Also success" }
]
*/