// Section 5 => Implicit Return (Short Arrow Function)
// 01] Guess the output of the following code:
const double = num => num * 2;
console.log(double(12));

// output: 24

// 02] Debug the following code:
const add = (a, b) => { return a + b; };
console.log(add(10, 15));

// 03] What is implicit return in arrow functions? How is it different from using curly braces and the return keyword?

// Implicit return is a feature in arrow functions where the function body consists of a single expression, and the result of that expression is automatically returned without needing the return keyword.
// It's different from using curly braces and the return keyword because it allows for more concise code when the function body is a simple expression.


// 04]Convert the following arrow function into an implicit return (short) form:

const square = (num) => num * num;  
console.log(square(5)); // output: 25


// 05] Write an arrow function using implicit return that accepts two numbers and returns their average.
const average = (a, b) => (a + b) / 2;
console.log(average(10, 20)); // output: 15

////////////////////////////===============================///////////////////////////////////////////////////////////

// Section 6 => Returning an Object in Arrow Functions
// 01] Guess the output of the following code:
const getStudent = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudent()); // output: { name: "Rahul", age: 20 }

// 02] Debug the following code:
const getStudent = () => {
    name: "Rahul",
    age: 20
};

console.log(getStudent());

// 03]Why do we need to wrap an object in parentheses () when using implicit return in an arrow function?
const getStudent = () => {
    name: "Rahul",
    age: 20
};

console.log(getStudent());


//04] Write an arrow function named createBook that returns an object containing title and author properties.
const createBook = () => ({
    title: "The Alchemist",
    author: "Paulo Coelho"
});

console.log(createBook());

// 05]Convert the following function into an arrow function that returns an object using implicit return:

function getUser() {
    return {
        id: 101,
        name: "Krishna"
    };
}
console.log(getuser())


// Section 7 => Arrow Functions with Default Parameters
// 01]Guess the output of the following code:
const greet = (name = "Guest") => {
    console.log("Hello " + name);
};

greet();
greet("Arjun");
// Hello Guest
// Hello Arjun

// 02]Debug the following code:
const greet = (name = "Guest") {
    console.log("Hello " + name);
};

greet();

// 03]What are default parameters in an arrow function? When does the default value get used?
const greet = (name = "Guest") => {
    console.log("Hello " + name);
};

greet();
greet("Krishna");
// Hello Guest
// Hello Krishna

// 04]Write an arrow function named welcome that accepts a parameter name with a default value of "Student" and prints "Welcome, [name]!".
const welcome = (name = "Student") => {
    console.log("Welcome, " + name + "!");
};

welcome();
welcome("Krishna");

// Welcome, Student!
// Welcome, Krishna!

//05] Create an arrow function that accepts two parameters: a and b, where b has a default value of 10. The function should return the sum of a and b.
const sum = (a, b = 10) => {
    return a + b;
};

console.log(sum(5));
console.log(sum(5, 20));

// 15
// 25

// section 8 => Arrow Functions with Array Methods
// A. forEach()
// 01]Guess the output of the following code:
const numbers = [10, 20, 30, 40];

numbers.forEach(num => {
    console.log(num);
});
// 10
// 20
// 30
// 40

//02] Debug the following code:
const numbers = [5, 10, 15];

numbers.forEach(num (parameter) =>{
    console.log(num * 2);
});

// 03]What is the purpose of the forEach() method? Does it return a new array?

const numbers = [10, 20, 30];

numbers.forEach(num => {
    console.log(num);
});

// 10
// 20
// 30

// 04]Write a program using forEach() to print each element of the following array:

// const fruits = ["Apple", "Banana", "Mango"];

const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach(fruit => {
    console.log(fruit);
});

// 05]Use forEach() to print the square of every number in the array [2, 4, 6, 8].

const numbers = [2, 4, 6, 8];

numbers.forEach(num => {
    console.log(num * num);
});

// 4
// 16
// 36
// 64

// 06]Given the following array of students:

const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
// Use forEach() to print each student’s name along with their marks in this format:
// Jenil scored 85 marks

const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

students.forEach(student => {
    console.log(student.name + " scored " + student.marks + " marks");
});


// 07]Given the following cart data:
const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};

const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};

cart.items.forEach(item => {
    console.log("Product: " + item.product);
    console.log("Price: " + item.price);
    console.log("Quantity: " + item.quantity);
});



// ====================================//////////////////////////////////////////////===============================================
// B. map()
// 01]Guess the output of the following code:
const numbers = [1, 2, 3, 4];

const squares = numbers.map(num => num * num);

console.log(squares);
// [1, 4, 9, 16]

// 02]Debug the following code:
const numbers = [10, 20, 30];

const result = numbers.map(num => {
    num + 5;
});

console.log(result);

const numbers = [10, 20, 30];

const result = numbers.map(num => {
    num + 5;
});

console.log(result);


// 03]What is the difference between map() and forEach()?

// Both map() and forEach() are used to perform operations on array elements, but they work differently.
// map()	forEach()
// Returns a new array.	Does not return a new array.
// Used to transform array elements.	Used to perform an operation on each element.
// Original array remains unchanged.	Original array remains unchanged unless modified explicitly.
// Returns an array.	Returns undefined.
// Example of map()

const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(result);

// 04]Write a program using map() to create a new array where each number in [5, 10, 15, 20] is increased by 10.

const numbers = [5, 10, 15, 20];

const result = numbers.map(num => num + 10);

console.log(result);

// [15, 20, 25, 30]

//05] Use map() to convert the array of names ["rahul", "krishna", "arjun"] into an array of uppercase names.

const names = ["rahul", "krishna", "arjun"];

const result = names.map(name => name.toUpperCase());

console.log(result);

// ["RAHUL", "KRISHNA", "ARJUN"]

// 06]Given the following array of movies:

const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

// ======================================/////////////////////////////////////////////////////===========================================

// C. filter()
// 01]Guess the output of the following code:
const numbers = [10, 15, 20, 25, 30];

const result = numbers.filter(num => num >= 20);

console.log(result);


// 02]
const numbers = [5, 12, 18, 7, 25];

const result = numbers.filter(num => {
    return num > 10;
});

console.log(result);

// 03]What is the purpose of the filter() method? What does it return?

// The filter() method in JavaScript is used to filter elements from an array based on a given condition.

// It returns a new array containing only the elements that satisfy the condition. It does not change the original array.

const numbers = [5, 12, 18, 7, 25];

const result = numbers.filter(num => num > 10);

console.log(result);
