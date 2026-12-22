// JS is Sync(line by line) & single Threaded(one task at one time)
// lang by default;

console.log("step-1");
// console.log("step-2")
for (let i = 0; i <= 1000000000; i++) {} // heavy blocking loop (screen par abhi incomplete hai)
console.log("step-3");

// console.log("step-3")

// Async => Asynchronous execution allows JavaScript
// to start a time-consuming task and continue executing
// other code without waiting for that task to finish.

// console.log("Step-1");
// let start = Date.now();
// while (Date.now() - start < 5000) {
//   if (Date.now() - start == 5000) {
//     console.log("Step-2");
//   }
// }
// console.log("step-3");
// Q2. Write a program using a for loop that prints numbers from 1 to 10. Observe whether the statement after the loop executes before or after all iterations are completed.

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

console.log("Loop finished!");



console.log("Program Started");

setTimeout(() => {
  console.log("Task Completed");
}, 3000);

console.log("Program Ended");