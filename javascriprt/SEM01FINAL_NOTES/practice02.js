// Q1. setTimeout()
setTimeout(() => {
    console.log("Exam Starts Now");
}, 2000);


// Output (after 2 seconds):
// Exam Starts Now


// Explanation: setTimeout() given time ke baad function execute karta hai. 2000 milliseconds = 2 seconds.
// Q2. slice() and sum
const productPrices = [450, 780, 320, 900, 550, 670];

let arr = productPrices.slice(1, 4);

let sum = arr[0] + arr[1] + arr[2];

console.log(arr);
console.log("Sum =", sum);


// Output:
// [780, 320, 900]
// Sum = 2000


// Explanation: slice(1, 4) index 1 se 3 tak elements deta hai. Index 4 include nahi hota.
// Q3. Rest operator
function getScores(...scores) {
    return scores.filter(score => score > 80);
}

console.log(getScores(75, 88, 92, 60, 85));


// Output:
// [88, 92, 85]


// Explanation: ...scores multiple arguments ko ek array mein collect karta hai.
// Q4. forEach() – Total and Minimum
const productPrices = [450, 780, 320, 900, 550, 670];

let total = 0;
let min = productPrices[0];

productPrices.forEach(price => {
    total += price;

    if (price < min) {
        min = price;
    }
});

console.log("Total =", total);
console.log("Minimum =", min);


// Output:
// Total = 3670
// Minimum = 320


// Q5. Class and Constructor
class Car {
    constructor(model, year) {
        this.model = model;
        this.year = year;
    }

    details() {
        return `Model: ${this.model}, Year: ${this.year}`;
    }
}

let c1 = new Car("City", 2022);

console.log(c1.details());


// Output:
// Model: City, Year: 2022


// Q6. filter() and reverse()
const productPrices = [450, 780, 320, 900, 550, 670];

let result = productPrices.filter(price => price < 600);

result.reverse();

console.log(result);


// Output:
// [550, 320, 450]


// Q7. Copy, sort and push
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];

let copy = [...cities];

copy.sort().reverse();

copy.push("Gandhinagar");

console.log(copy.join("-"));


// Output:
// Vadodara-Surat-Rajkot-Jamnagar-Gandhinagar-Bhavnagar


// Q8. if-else
let num = 0;

if (num === 0) {
    console.log("Zero");
} else {
    console.log("Non-zero");
}


// Output:
// Zero


// Q9. setInterval() and clearInterval()
let count = 0;

let timer = setInterval(() => {
    console.log("Processing...");

    count++;

    if (count === 4) {
        clearInterval(timer);
    }
}, 1000);


// Output (every 1 second):
// Processing...
// Processing...
// Processing...
// Processing...


// Explanation: setInterval() repeatedly executes the function. clearInterval() stops it.
// Q10. splice()
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];

let copy = [...cities];

copy.splice(0, 2, "Ahmedabad", "Mehsana");

console.log(copy.join(","));


// Output:
// Ahmedabad,Mehsana,Vadodara,Bhavnagar,Jamnagar


// Q11. Enhanced Object Literals
let title = "Clean Code";
let author = "Robert";

let book = {
    title,
    author,

    info() {
        return `${this.title} by ${this.author}`;
    }
};

console.log(book.info());


// Output:
// Clean Code by Robert


// Q12. splice() and concat()
const productPrices = [450, 780, 320, 900, 550, 670];

let copy = [...productPrices];

copy.splice(-3, 3);

let result = copy.concat([1100, 1300]);

console.log(result);


// Output:
// [450, 780, 320, 1100, 1300]


// Q13. Reverse for loop and continue
for (let i = 10; i >= 1; i--) {
    if (i % 3 === 0) {
        continue;
    }

    console.log(i);
}


// Output:
// 10
// 8
// 7
// 5
// 4
// 2
// 1


// Q14. filter() – City length
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];

let result = cities.filter(city => city.length > 7);

console.log(result.join(" | "));


// Output:
// Vadodara | Bhavnagar | Jamnagar


// Q15. Arrow function – Discount
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };

const discount = () => laptop.price * 0.80;

console.log(discount());


// Output:
// 44000


// Section 2: Classes, Objects & Array Methods
// Q16. Inheritance
class Person {
    constructor(name) {
        this.name = name;
    }
}

class Employee extends Person {
    constructor(name, salary) {
        super(name);
        this.salary = salary;
    }
}

let emp = new Employee("Neha", 42000);

console.log(`Name: ${emp.name}, Salary: ${emp.salary}`);


// Output:
// Name: Neha, Salary: 42000


// Explanation: extends inheritance ke liye aur super() parent constructor call karne ke liye use hota hai.
// Q17. map() – Uppercase
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];

let result = cities.map(city => city.toUpperCase() + " City");

console.log(result);


// Output:
// [
//   "SURAT City",
//   "RAJKOT City",
//   "VADODARA City",
//   "BHAVNAGAR City",
//   "JAMNAGAR City"
// ]


// Q18. var Hoisting
console.log(x);
var x = 10;
console.log(x);


// Output:
// undefined
// 10
// Reason: var declaration hoist hoti hai, lekin initialization apni original position par hoti hai.
// Q19. Template Literal
const brand = "Dell";
const model = "Inspiron";
const price = 55000;

console.log(`${brand} ${model} is priced at ${price}`);


// Output:
// Dell Inspiron is priced at 55000


// Q20. while loop – Cubes
let i = 1;

while (i <= 4) {
    console.log(i * i * i);
    i++;
}


// Output:
// 1
// 8
// 27
// 64


// Q21. Spread Operator – Object Copy
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };

let newLaptop = {
    ...laptop,
    color: "black",
    ram: "16GB"
};

console.log(newLaptop);


// Output:
// {
//   brand: "Dell",
//   price: 55000,
//   model: "Inspiron",
//   color: "black",
//   ram: "16GB"
// }


// Q22. Object Destructuring with Default Value
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };

const { brand, model, warranty = 1 } = laptop;

console.log(brand, model, warranty);


// Output:
// Dell Inspiron 1


// Q23. const with Array
const arr = [10, 20, 30];

arr.push(40);

console.log(arr);

try {
    arr = [50, 60];
} catch (error) {
    console.log(error.name);
}


// Output:
// [10, 20, 30, 40]
// TypeError


// Explanation: const array ke elements modify ho sakte hain, lekin poore variable ko reassign nahi kar sakte.
// Q24. Dot and Bracket Notation
const product = {
    name: "Keyboard",
    "product brand": "Logitech",
    prices: { base: 1299, sale: 999, bulk: 850 }
};

console.log(product.name);
console.log(product["product brand"]);


// Output:
// Keyboard
// Logitech


// Q25. Rest Parameters – Product
function multiply(first, ...numbers) {
    let result = 1;

    numbers.forEach(num => {
        result *= num;
    });

    return result;
}

console.log(multiply(2, 4, 5, 3));

// Output:
// 60

// Explanation: first mein 2 store hoga. Rest array mein [4, 5, 3] aayega.
// Q26. for...in – Average Price
const prices = { base: 1299, sale: 999, bulk: 850 };

let sum = 0;
let count = 0;

for (let key in prices) {
    sum += prices[key];
    count++;
}

let average = sum / count;

console.log(average);

// Output:
// 1049.3333333333333


// Q27. reduce() – Sum of Squares
const numbers = [12, 25, 8, 40, 15, 30];

let sum = numbers.reduce((total, num) => {
    return total + num * num;
}, 0);

console.log(sum);

// Output:
// 3278




// Q28. Computed Property Name
let prop = "status";

let obj = {
    [prop]: "Active",

    check() {
        return "Active";
    }
};

console.log(obj);


// Output:
//  { status: 'Active', check: [Function: check] }

// Q29. find() – First Divisible by 5
const numbers = [12, 25, 8, 40, 15, 30];

let result = numbers.find(num => num % 5 === 0);

console.log(result);


// Output:
// 25
// Q30. if-else if-else
let temp = 32;

if (temp >= 35) {
    console.log("Hot");
} else if (temp >= 25) {
    console.log("Warm");
} else {
    console.log("Cool");
}
// Output:
// Warm
// Section 3: Objects, Conditions & Array Methods
// Q31. Object.keys():-
const prices = { base: 1299, sale: 999, bulk: 850 };

let result = Object.keys(prices);

console.log(result.join(" - "));

// Output:
// base - sale - bulk
// Explanation: Object.keys() object ki saari keys return karta hai.
// Q32. includes()
const numbers = [12, 25, 8, 40, 15, 30];

console.log(numbers.includes(15));

// Output:
// true
// Explanation: includes() check karta hai ki given value array mein available hai ya nahi.
// Q33. Method Overriding
class Shape {
    area() {
        return 0;
    }
}
class Rectangle extends Shape {
    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }

    area() {
        return this.length * this.width;
    }
}
let r = new Rectangle(8, 6);
console.log(r.area());

// Output:
// 48
// Explanation: Child class parent ke area() method ko override karti hai.
// Q34. Object.values() – Lowest Price
const prices = { base: 1299, sale: 999, bulk: 850 };

let values = Object.values(prices);

let lowest = Math.min(...values);

console.log(lowest);


// Output:
// 850


// Q35. do...while loop
let i = 5;

do {
    console.log(i);
    i += 5;
} while (i <= 20);


// Output:
// 5
// 10//
// 15
// 20


// Explanation: do...while mein loop body minimum ek baar execute hoti hai.
// Q36. indexOf()
const numbers = [12, 25, 8, 40, 15, 30];

console.log(numbers.indexOf(40));


// Output:
// 3


// Explanation: indexOf() element ka index return karta hai. Array indexing 0 se start hoti hai.
// Q37. Object.entries()
const prices = { base: 1299, sale: 999, bulk: 850 };

let entries = Object.entries(prices);

entries.forEach(([key, value]) => {
    if (value < 1000) {
        console.log(key, ":", value);
    }
});

// Output:
// sale : 999
// bulk : 850

// Explanation: Object.entries() key-value pairs ko arrays ke form mein return karta hai.
// Q38. Logical Operators
let x = 8, y = 3;

console.log(x ** y > 500 && x % y === 2);


// Output:
// true

// Explanation:
// - 8 ** 3 = 512
// - 512 > 500 is true.
// - 8 % 3 = 2
// - Dono conditions true hain, isliye && ka result true hai.
// Q39. Template Literal
const place = {
    name: "Junagadh",
    state: "Gujarat",
    famous: "Gir"
};

console.log(`${place.name} in ${place.state} is famous for ${place.famous}`);


// Output:
// Junagadh in Gujarat is famous for Gir


// Q40. Spread Operator – Array
const numbers = [12, 25, 8, 40, 15, 30];

let newArray = [...numbers, 100, 200];

console.log(newArray);


// Output:
// [12, 25, 8, 40, 15, 30, 100, 200]


// Section 4: Rest, Destructuring, Classes & Loops
// Q41. Rest Parameters – Reverse Array
function reverseValues(first, ...values) {
    return values.reverse();
}

console.log(reverseValues("start", 10, 20, 30));


// Output:
// [30, 20, 10]


// Q42. Destructuring with Rest
const numbers = [12, 25, 8, 40, 15, 30];

const [...reversed] = [...numbers].reverse();

const [last, ...othersReversed] = reversed;

const others = othersReversed.reverse();

console.log("Last =", last);
console.log("Others =", others);


// Output:
// Last = 30
// Others = [12, 25, 8, 40, 15]


// Explanation: Pehle array reverse kiya, phir destructuring se last element alag kiya.
// Q43. let Hoisting
function demo() {
    console.log(typeof value);
    let value = 100;
}

demo();


// Output:
// ReferenceError


// Reason: let variable initialization se pehle access nahi kar sakte. Is period ko Temporal Dead Zone (TDZ) kehte hain.
// Q44. Private Counter Class
class Counter {
    #count = 0;

    increment() {
        this.#count++;
    }

    getCount() {
        return this.#count;
    }
}
let c = new Counter();
c.increment();
c.increment();
c.increment();
console.log(c.getCount());


// Output:
// 3



// Explanation: #count JavaScript ka private class field hai.
// Q45. Object.keys() – Count Properties
const staff = {
    id: 205,
    name: "Pooja",
    dept: "HR"
};

let keys = Object.keys(staff);

console.log(keys.length);


// Output:
// 3



// Q46. Nested for Loop – Star Pattern
for (let i = 1; i <= 3; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "* ";
    }

    console.log(row);
}


// Output:
// *
// * *
// * * *
// Explanation: Outer loop rows control karta hai aur inner loop stars print karta hai.
//Q47. Object.entries() – String Values
const staff = {
    id: 205,
    name: "Pooja",
    dept: "HR"
};

Object.entries(staff).forEach(([key, value]) => {
    if (typeof value === "string") {
        console.log(key, ":", value);
    }
});


// Output:
// name : Pooja
// dept : HR


// Q48. Logical Operators – Divisibility
let n = 45;

if (n % 5 === 0 && n % 9 === 0) {
    console.log("Divisible");
} else {
    console.log("Not Divisible");
}


// Output:
// Divisible


// Explanation: && tabhi true hota hai jab dono conditions true hon.
// Q49. Enhanced Object Literals – Method Shorthand
const obj = {
    double(n) {
        return n * 2;
    }
};

console.log(obj.double(15));


// Output:
// 30


// Q50. switch Statement – Month
let month = 11;

switch (month) {
    case 1:
        console.log("January");
        break;

    case 2:
        console.log("February");
        break;

    case 3:
        console.log("March");
        break;

    case 4:
        console.log("April");
        break;

    case 5:
        console.log("May");
        break;

    case 6:
        console.log("June");
        break;

    case 7:
        console.log("July");
        break;

    case 8:
        console.log("August");
        break;

    case 9:
        console.log("September");
        break;

    case 10:
        console.log("October");
        break;

    case 11:
        console.log("November");
        break;

    case 12:
        console.log("December");
        break;

    default:
        console.log("Invalid Month");
}


//// Output:
// November

let cities=["surat","Rajkot","Vadodra","Bhavnagar","Jamnagar"]
let copy=[...cities]
 copy.sort().reverse();
 copy.push("Gandhinagar");
 console.log(copy.join("-"))


let num=0;
if (num===0){
    console.log("Zero")
}else{
    console.log("Non-Zero")

}


let count=0;

let timer=setInterval(()=>{
    console.log("Processing...");
    count++;

    if(conut===4){
        clearInterval(timer);
    }
},1000)

const cities=["Surat","rajkot","Vadodra","Bhavnagar","Jamnagar"]

let copy=[...cities]

copy.splice(0,2,"Ahemdabad","Mehsana ")

console.log(copy.join(","));

let title="Clean";
let author="Robert"

let book={
    title,
    author,

    info()}{
        return`${this.title}by ${this.author}`;
    }
},
console.log(book.info());






