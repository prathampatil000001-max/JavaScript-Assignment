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