// JS is Sync(line by line) & single Threaded(one task at one time)
// lang by default;

console.log("step-1");
// console.log("step-2")
for (let i = 0; i <= 1000000000; i++) {} // heavy blocking loop (screen par abhi incomplete hai)
console.log("step-3");