// Q1. setTimeout()
// Question: Print "Exam Starts Now" after 4 seconds.
setTimeout(() => {
    console.log("Exam Starts Now");
}, 4000);


// Output (after 4 seconds):
// Exam Starts Now


// Q2. indexOf()
// Question: Find the position of 42.
const nums = [15, 28, 9, 42, 33, 7];

console.log(nums.indexOf(42));


// Output:
// 3


// Q3. reduce()
// Question: Find the sum of all elements.
const nums = [15, 28, 9, 42, 33, 7];

let sum = nums.reduce((total, n) => total + n, 0);

console.log(sum);


// Output:
// 134


// Q4. find()
// Question: Find the first number greater than 30.
const nums = [15, 28, 9, 42, 33, 7];

let result = nums.find(n => n > 30);

console.log(result);


// Output:
// 42


// Q5. some()
// Question: Check if any number is less than 10.
const nums = [15, 28, 9, 42, 33, 7];

let result = nums.some(n => n < 10);

console.log(result);


// Output:
// true


// Q6. join()
// Question: Convert the array into a string separated by " - ".
const nums = [15, 28, 9, 42, 33, 7];

console.log(nums.join(" - "));


// Output:
// 15 - 28 - 9 - 42 - 33 - 7


// Q7. Arrow Function – GST
// Question: Calculate the price after adding 18% GST.
const product = {
    name: "Laptop",
    price: 45000,
    brand: "Dell"
};

const gst = (price) => price + (price * 18 / 100);

console.log(gst(product.price));


// Output:
// 53100


// Q8. Template Literal
// Question: Print product name and brand.
const product = {
    name: "Laptop",
    price: 45000,
    brand: "Dell"
};

console.log(`${product.name} is from ${product.brand}`);


// Output:
// Laptop is from Dell


// Q9. Spread Operator
// Question: Add 100 and 200 at the end of a new array.
const nums = [15, 28, 9, 42, 33, 7];

let newNums = [...nums, 100, 200];

console.log(newNums);


// Output:
// [15, 28, 9, 42, 33, 7, 100, 200]


// Q10. Destructuring
// Question: Extract name, price and default inStock value.
const product = {
    name: "Laptop",
    price: 45000,
    brand: "Dell"
};

const {
    name,
    price,
    inStock = true
} = product;

console.log(name, price, inStock);


// Output:
// Laptop 45000 true


// Q11. Predict the Output – let
function demo() {
    console.log(item);
    let item = "Pen";
    console.log(item);
}

demo();


// Output:
// ReferenceError: Cannot access 'item' before initialization


// Reason: let variables are in the Temporal Dead Zone (TDZ) until their declaration is initialized.

// The second console.log() will not execute.
// Q12. Dot and Bracket Notation
const scores = {
    Ankit: 78,
    Priya: 92,
    Rohan: 65,
    Neha: 88
};

console.log(scores.Ankit);
console.log(scores["Priya"]);


// Output:
// 78
// 92


// Q13. for...in Loop
// Question: Count students scoring more than 80.
const scores = {
    Ankit: 78,
    Priya: 92,
    Rohan: 65,
    Neha: 88
};

let count = 0;

for (let name in scores) {
    if (scores[name] > 80) {
        count++;
    }
}

console.log(count);


// Output:
// 2


// Q14. Object.keys()
// Question: Find the number of students.
const scores = {
    Ankit: 78,
    Priya: 92,
    Rohan: 65,
    Neha: 88
};

console.log(Object.keys(scores).length);


// Output:
// 4


// Q15. Object.values() and Math.max()
// Question: Find the highest score.
const scores = {
    Ankit: 78,
    Priya: 92,
    Rohan: 65,
    Neha: 88
};

let highest = Math.max(...Object.values(scores));

console.log(highest);


// Output:
// 92


// Q16. Object.entries()
// Question: Print names of students scoring less than 70.
const scores = {
    Ankit: 78,
    Priya: 92,
    Rohan: 65,
    Neha: 88
};

for (let [name, marks] of Object.entries(scores)) {

    if (marks < 70) {
        console.log(name);
    }
}


// Output:
// Rohan


// Q17. includes()
// Question: Check whether Mumbai exists in the array.
const cities = ["Pune", "Delhi", "Mumbai", "Chennai", "Kolkata"];

console.log(cities.includes("Mumbai"));


// Output:
// true


// Q18. findIndex()
// Question: Find the index of Chennai.
const cities = ["Pune", "Delhi", "Mumbai", "Chennai", "Kolkata"];

console.log(cities.findIndex(city => city === "Chennai"));


// Output:
// 3


// Q19. every()
// Question: Check whether all city names have more than 3 letters.
const cities = ["Pune", "Delhi", "Mumbai", "Chennai", "Kolkata"];

let result = cities.every(city => city.length > 3);

console.log(result);


// Output:
// true


// Q20. push() and shift()
// Question: Add Hyderabad and remove the first city from a copy.
const cities = ["Pune", "Delhi", "Mumbai", "Chennai", "Kolkata"];

let newCities = [...cities];

newCities.push("Hyderabad");

newCities.shift();

console.log(newCities);


// Output:
// ["Delhi", "Mumbai", "Chennai", "Kolkata", "Hyderabad"]