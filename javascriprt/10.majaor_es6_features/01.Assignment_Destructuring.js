// Destructuring in JavaScript (ES6) – Assignment
// Instructions: Solve all the following questions using JavaScript. Read each question carefully and write the required code wherever necessary.

// 1. Array Destructuring
// What is array destructuring in JavaScript? Why do we use it?

// Array destructuring is an ES6 feature in JavaScript that allows us to store array elements into separate variables easily.

// Example:
let fruits = ["Apple", "Banana", "Mango"];

let [a, b, c] = fruits;

console.log(a);
console.log(b);
console.log(c);
// Output:
// Apple
// Banana
// Mango
// Why do we use it?
// 1. To extract array values easily.
// 2. To store multiple values in separate variables.
// 3. To write shorter and cleaner code.
// 4. To avoid accessing elements using indexes like fruits[0].
// In simple words: Array destructuring helps us take values from an array and assign them to variables in one line.

// 02]Predict the output of the following code:
let employee = ["Riya", 25, "Developer"];

let [names, age, role] = employee;

console.log(names);
console.log(age);
console.log(role);

// output:-
// Riya
// 25
// Developer


// 03]Find and correct the error in the following code:
// let colors = ["Red", "Green", "Blue"];

// let {first, second, third} = colors;

// console.log(first, second, third);


let colors = ["Red", "Green", "Blue"];

let [first, second, third] = colors;//[ ] add a list 

console.log(first, second, third);

//04] Create an array containing a product's name, price, and quantity. Use array destructuring to store these values in separate variables and print them.

let product = ["Laptop", 50000, 2];

let [name, price, quantity] = product;

console.log("Product Name:", name);
console.log("Price:", price);
console.log("Quantity:", quantity);

// 05]Given an array of five programming languages, use array destructuring to extract the first three languages into separate variables. Display them.

let languages = ["Python", "JavaScript", "Java", "C++", "PHP"];

let [first, second, third] = languages;

console.log(first);
console.log(second);
console.log(third);

// output:-
// Python
// JavaScript
// Java

//06] Consider the following array:
// let employee = ["Karan", "IT", 25000, "Ahmedabad"];
// Use array destructuring to extract the employee's name, salary, and city into separate variables without directly accessing array indexes.

let employee = ["Karan", "IT", 25000, "Ahmedabad"];

let [name, , salary, city] = employee;

console.log("Name:", name);
console.log("Salary:", salary);
console.log("City:", city);

// 07]Create an array containing the details of a book: title, author, price, and publication year. Use array destructuring to extract all four values and display them in a meaningful sentence.

let book = ["The Alchemist", "Paulo Coelho", 350, 1988];

let [title, author, price, year] = book;

console.log(`The book "${title}" is written by ${author}. Its price is ₹${price} and it was published in ${year}.`);


// output:-
// The book "The Alchemist" is written by Paulo Coelho. Its price is ₹350 and it was published in 1988.


// 2. Skip Values in Array Destructuring
// 01]How can we skip elements while using array destructuring? Explain with an example.
let colors = ["Red", "Green", "Blue", "Yellow"];

let [first, , third] = colors;

console.log(first);
console.log(third);


// outpu-
// Red
// Blue

// 02]Predict the output:
let numbers = [10, 20, 30, 40, 50];

let [first, , third, , fifth] = numbers;

console.log(first);
console.log(third);
console.log(fifth);

// 10
// 30
// 50

// 03]Find and correct the mistake in the following code to extract the first and third elements:
// let fruits = ["Apple", "Mango", "Orange"];

// let [first, third] = fruits;

// console.log(first);
// console.log(third);

let fruits = ["Apple", "Mango", "Orange"];

let [first, , third] = fruits;

console.log(first);
console.log(third);

// 04]given the following array, extract only the first and fourth elements using destructuring:
// let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
let subjects = ["Maths", "Science", "English", "Computer", "Physics"];

let [first, , , fourth] = subjects;

console.log(first);
console.log(fourth);

// output:-
// Maths
// Computer

// Q5. Extract name, city and profession.
let person = ["Rahul", 22, "Male", "Surat", "Developer"];

let [name, , , city, profession] = person;

console.log(name, city, profession);


// Output:
// Rahul Surat Developer


// Q6. Extract product name, brand and category.
let details = ["Laptop", 45000, "Dell", 2, "Electronics"];

let [name, , brand, , category] = details;

console.log(name);
console.log(brand);
console.log(category);


// Output:
// Laptop
// Dell
// Electronics


// Q7. Extract first, third, fifth and seventh days.
let days = ["Monday", "Tuesday", "Wednesday", "Thursday",
"Friday", "Saturday", "Sunday"];

let [a, , c, , e, , g] = days;

console.log(a, c, e, g);


// Output:
// Monday Wednesday Friday Sunday


// 3. Default Values in Array Destructuring
// Q1. What are default values in array destructuring?

// Answer: Default values are used when an array element is missing or its value is undefined.

// Example:
let [name, age = 20] = ["Rahul"];

console.log(name);
console.log(age);


// Output:
// Rahul
// 20


// Q2. Predict the output.
let employee = ["Amit"];

let [name, department = "IT"] = employee;

console.log(name);
console.log(department);


// Output:
// Amit
// IT


// Q3. Find and correct the mistake.
let product = ["Mobile"];

let [name, price = 15000] = product;

console.log(name);
console.log(price);


// Output:
// Mobile
// 15000


// Explanation: The given code is already correct. The default price is used because the second array value is missing.

// Q4. Extract name, age and city with default values.
let person = ["Rahul"];

let [name, age = 20, city = "Surat"] = person;

console.log(name);
console.log(age);
console.log(city);


// Output:
// Rahul
// 20
// Surat


// Q5. Extract laptop details with default values.
let laptop = ["HP", 55000];

let [brand, price, ram = "8GB", storage = "512GB"] = laptop;

console.log(brand);
console.log(price);
console.log(ram);
console.log(storage);


// Output:
// HP
// 55000
// 8GB
// 512GB


// Q6. Predict the output.
let data = ["JavaScript", undefined, null];

let [language, version = "ES6", category = "Programming"] = data;

console.log(language);
console.log(version);
console.log(category);


// Output:
// JavaScript
// ES6
// null


// Explanation: Default values are used for undefined or missing elements, but not for null.

// Q7. Extract student name, marks and grade.
let student = ["Amit", 85];

let [name, marks, grade = "Not Assigned"] = student;

console.log(name);
console.log(marks);
console.log(grade);


// Output:
// Amit
// 85
// Not Assigned


// 4. Swap Variables Using Destructuring
// Q1. What is variable swapping?

// Answer: Variable swapping means exchanging the values of two variables. We can swap values using array destructuring without using a third variable.

// Example:
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b);


// Output:
// 20 10


// Q2. Predict the output.
let x = 50;
let y = 100;

[x, y] = [y, x];

console.log(x);
console.log(y);


// Output:
// 100
// 50


// Q3. Find and correct the error.
let a = 15;
let b = 25;

[a, b] = [b, a];

console.log(a, b);


// Output:
// 25 15


// Q4. Swap firstName and lastName.
let firstName = "Rahul";
let lastName = "Patel";

[firstName, lastName] = [lastName, firstName];

console.log(firstName);
console.log(lastName);


// Output:
// Patel
// Rahul


// Q5. Rotate values of three variables.
// let a = 10;
let b = 20;
let c = 30;

[a, b, c] = [c, a, b];

console.log(a, b, c);


// Output:
// 30 10 20


// Q6. Swap x and z without changing y.
let x = 5;
let y = 10;
let z = 15;

[x, z] = [z, x];

console.log(x, y, z);


// Output:
// 15 10 5


// Q7. Rotate scores of three players.
let player1 = 50;
let player2 = 60;
let player3 = 70;

[player1, player2, player3] = [player3, player1, player2];

console.log(player1);
console.log(player2);
console.log(player3);


// Output:
// 70
// 50
// 60


// 5. Rest Operator (...) in Array Destructuring
// Q1. What is the rest operator?

// Answer: The rest operator (...) collects the remaining elements of an array into a new array.

// Example:
let numbers = [10, 20, 30, 40];

let [a, ...remaining] = numbers;

console.log(a);
console.log(remaining);


// Output:
// 10
// [20, 30, 40]


// Q2. Predict the output.
let numbers = [5, 10, 15, 20, 25];

let [first, second, ...remaining] = numbers;

console.log(first);
console.log(second);
console.log(remaining);


// Output:
// 5
// 10
// [15, 20, 25]


// Q3. Find and correct the error.
let subjects = ["Maths", "English", "Science", "Computer"];

let [first, ...remaining] = subjects;

console.log(first);
console.log(remaining);


// Output:
// Maths
// ["English", "Science", "Computer"]


// Explanation: Rest operator must always be the last element in destructuring.

// Q4. Extract first two cities and remaining cities.
let cities = ["Surat", "Ahmedabad", "Rajkot", "Vadodara", "Pune", "Mumbai"];

let [city1, city2, ...remaining] = cities;

console.log(city1);
console.log(city2);
console.log(remaining);


// Output:
// Surat
// Ahmedabad
// ["Rajkot", "Vadodara", "Pune", "Mumbai"]


Q5. Extract first mark and remaining marks.
let marks = [85, 90, 78, 92, 88, 95];

let [first, ...remaining] = marks;

console.log(first);
console.log(remaining);


// Output:
// 85
// [90, 78, 92, 88, 95]


// Q6. Extract first three students and remaining students.
let students = ["Amit", "Rahul", "Neha", "Priya",
"Karan", "Meena", "Ravi", "Jay"];

let [a, b, c, ...remaining] = students;

console.log(a, b, c);
console.log(remaining);


// Output:
// Amit Rahul Neha
// ["Priya", "Karan", "Meena", "Ravi", "Jay"]


// Q7. Extract products using rest operator.
let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];

let [mainProduct, secondaryProduct, ...otherProducts] = products;

console.log(mainProduct);
console.log(secondaryProduct);
console.log(otherProducts);


// Output:
// Laptop
// Mobile
// ["Tablet", "Keyboard", "Mouse", "Monitor"]


// 6. Object Destructuring
// Q1. What is object destructuring? How is it different from array destructuring?

// Answer: Object destructuring allows us to extract properties from an object and store them in variables.

// Difference:
// - Array destructuring uses square brackets [] and follows position.
// - Object destructuring uses curly brackets {} and follows property names.
// Q2. Predict the output.
let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};

let { brand, model, year } = car;

console.log(brand);
console.log(model);
console.log(year);


// Output:
// Toyota
// Fortuner
// 2024


// Q3. Find and correct the error.
let employee = {
    name: "Rohan",
    salary: 35000,
    department: "Sales"
};

let { name: employeeName, salary, department } = employee;

console.log(employeeName, salary, department);


// Output:
// Rohan 35000 Sales


// Explanation: The original property is name, so we rename it as employeeName.

// Q4. Create a mobile object and extract all properties.
let mobile = {
    brand: "Samsung",
    model: "S24",
    price: 50000,
    color: "Black"
};

let { brand, model, price, color } = mobile;

console.log(brand, model, price, color);


// Output:
// Samsung S24 50000 Black


// Q5. Extract name and city.
let person = {
    name: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India"
};

let { name, city } = person;

console.log(name, city);


// Output:
// Neha Vadodara


// Q6. Extract courseName, fees and mode.
let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};

let { courseName, fees, mode } = course;

console.log(courseName, fees, mode);


// Output:
// Full Stack Development 30000 Online


// Q7. Create a movie object and display details.
let movie = {
    name: "3 Idiots",
    director: "Rajkumar Hirani",
    rating: 9,
    releaseYear: 2009
};

let { name, director, rating, releaseYear } = movie;

console.log(name + " directed by " + director +
" has rating " + rating + " and released in " + releaseYear);


// Output:
// 3 Idiots directed by Rajkumar Hirani has rating 9 and released in 2009


// 7. Rename Variables in Object Destructuring
// Q1. What is variable renaming?

// Answer: Variable renaming allows us to extract an object property and store it using a different variable name.

// Syntax:
// let { name: userName } = user;


// Q2. Predict the output.
let user = {
    name: "Dhruv",
    age: 24
};

let { name: userName, age: userAge } = user;

console.log(userName);
console.log(userAge);


// Output:
// Dhruv
// 24


// Q3. Find and correct the error.
let product = {
    name: "Keyboard",
    price: 1200
};

let { name: productName, price } = product;

console.log(productName);
console.log(price);


// Output:
// Keyboard
// 1200


// Explanation: After renaming name to productName, we must use productName in console.log.

// Q4. Extract customer details with renamed variables.
let customer = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};

let { name: customerName, city: customerCity } = customer;

console.log(customerName);
console.log(customerCity);


// Output:
// Priya
// Rajkot


// Q5. Create a teacher object with renamed variables.
let teacher = {
    name: "Amit",
    subject: "Python",
    experience: 5
};

let {
    name: teacherName,
    subject: subjectName,
    experience: yearsOfExperience
} = teacher;

console.log(teacherName);
console.log(subjectName);
console.log(yearsOfExperience);


// Output:
// Amit
// Python
// 5


// Q6. Extract laptop details with renamed variables.
let laptop = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};

let {
    brand: laptopBrand,
    price: laptopPrice,
    processor: cpu,
    ram: memory
} = laptop;

console.log(laptopBrand, laptopPrice, cpu, memory);


// Output:
// Lenovo 65000 Intel i7 16GB


// Q7. Extract student and teacher names.
let student = {
    name: "Rahul"
};

let teacher = {
    name: "Amit"
};

let { name: studentName } = student;
let { name: teacherName } = teacher;

console.log(studentName);
console.log(teacherName);


// Output:
// Rahul
// Amit


// 8. Default Values in Object Destructuring
// Q1. What are default values in object destructuring?

// Answer: Default values are used when an object property is missing or its value is undefined.

// Q2. Predict the output.
let employee = {
    name: "Kunal"
};

let { name, salary = 25000 } = employee;

console.log(name);
console.log(salary);


// Output:
// Kunal
// 25000


// Q3. Find and correct the mistake.
let user = {
    username: "admin"
};

let { username, role = "Admin" } = user;

console.log(username);
console.log(role);


// Output:
// admin
// Admin


// Explanation: The expected default value is "Admin", not "User".

// Q4. Extract student details with default semester.
let student = {
    name: "Rahul",
    branch: "AI/ML"
};

let { name, branch, semester = 3 } = student;

console.log(name);
console.log(branch);
console.log(semester);


// Output:
// Rahul
// AI/ML
// 3


// Q5. Extract order details with default delivery status.
let order = {
    product: "Headphones",
    quantity: 2
};

let {
    product,
    quantity,
    deliveryStatus = "Pending"
} = order;

console.log(product);
console.log(quantity);
console.log(deliveryStatus);


// Output:
// Headphones
// 2
// Pending


// Q6. Predict the output.
let user = {
    name: "Aarav",
    city: null
};

let { name, city = "Ahmedabad", country = "India" } = user;

console.log(name);
console.log(city);
console.log(country);


// Output:
// Aarav
// null
// India


// Explanation:
// - city is null, so default value is not used.
// - country is missing, so "India" is used.
// Q7. Create an event object with default values.
let event = {
    eventName: "Tech Fest",
    location: "Ahmedabad"
};

let {
    eventName,
    location,
    date = "Not Announced",
    organizer = "College Committee"
} = event;

console.log(eventName);
console.log(location);
console.log(date);
console.log(organizer);


// Output:
// Tech Fest
// Ahmedabad
// Not Announced
// College Committee


// 9. Nested Object Destructuring
// Q1. What is nested object destructuring?

// Answer: Nested object destructuring means extracting properties from objects inside another object.

// It is useful when working with complex objects.

// Q2. Predict the output.
let employee = {
    name: "Mehul",
    address: {
        city: "Surat",
        state: "Gujarat"
    }
};

let { address: { city, state } } = employee;

console.log(city);
console.log(state);


// Output:
// Surat
// Gujarat


// Q3. Find and correct the error.
let company = {
    name: "Tech Solutions",
    location: {
        city: "Pune",
        country: "India"
    }
};

let { location: { city } } = company;

console.log(city);


// Output:
// Pune


// Q4. Extract employee street and city.
let employee = {
    name: "Ravi",
    address: {
        street: "MG Road",
        city: "Ahmedabad"
    }
};

let { address: { street, city } } = employee;

console.log(street);
console.log(city);


// Output:
// MG Road
// Ahmedabad


// Q5. Create a school object with nested destructuring.
let school = {
    schoolName: "ABC School",
    principal: {
        name: "Amit",
        experience: 10
    },
    location: {
        city: "Surat",
        state: "Gujarat"
    }
};

let {
    principal: { name },
    location: { city }
} = school;

console.log(name);
console.log(city);


// Output:
// Amit
// Surat


// Q6. Extract product specifications.
let product = {
    name: "Smart TV",
    specifications: {
        screen: "55 inches",
        resolution: "4K",
        connectivity: {
            wifi: true,
            bluetooth: true
        }
    }
};

let {
    name,
    specifications: {
        screen,
        resolution,
        connectivity: { wifi, bluetooth }
    }
} = product;

console.log(name);
console.log(screen);
console.log(resolution);
console.log(wifi);
console.log(bluetooth);


// Output:
// Smart TV
// 55 inches
// 4K
// true
// true


// Q7. Create a college object and extract all details.
let college = {
    collegeName: "ABC College",
    department: {
        departmentName: "Computer Science",
        hod: "Mr. Patel"
    },
    contact: {
        email: "abc@gmail.com",
        phone: "9876543210"
    }
};

let {
    collegeName,
    department: { departmentName, hod },
    contact: { email, phone }
} = college;

console.log(collegeName);
console.log(departmentName);
console.log(hod);
console.log(email);
console.log(phone);


// Output:
// ABC College
// Computer Science
// Mr. Patel
// abc@gmail.com
// 9876543210


// 10. Destructuring in Function Parameters
// Q1. What is destructuring in function parameters?

// Answer: Destructuring in function parameters allows us to extract object properties directly inside function parameters.

// It makes functions shorter and easier to understand.

Q2. Predict the output.
function display({ name, city }) {
    console.log(`${name} lives in ${city}`);
}

display({
    name: "Ishita",
    city: "Mumbai"
});


// Output:
// Ishita lives in Mumbai


// Q3. Find and correct the error.
function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
}

showProduct({
    name: "Laptop",
    price: 50000
});


// Output:
// Laptop
// 50000


// Explanation: The function expects one object, not two separate arguments.

// Q4. Create showEmployee() function.
function showEmployee({ name, department, salary }) {
    console.log(name);
    console.log(department);
    console.log(salary);
}

showEmployee({
    name: "Rahul",
    department: "IT",
    salary: 30000
});


// Output:
// Rahul
// IT
// 30000


// Q5. Create displayBook() function.
function displayBook({ title, author, price }) {
    console.log(title);
    console.log(author);
    console.log(price);
}

displayBook({
    title: "JavaScript",
    author: "John",
    price: 500
});


// Output:
// JavaScript
// John
// 500


// Q6. Calculate final bill after discount.
function calculateBill({ price, quantity, discount }) {
    let total = price * quantity;
    let finalBill = total - discount;

    console.log(finalBill);
}

calculateBill({
    price: 1000,
    quantity: 2,
    discount: 200
});


// Output:
// 1800


// Explanation:
// - Price = 1000
// - Quantity = 2
// - Total = 2000
// - Discount = 200
// - Final bill = 1800
// Q7. Create displayStudent() with nested destructuring.
function displayStudent({
    name,
    branch,
    address: { city, state }
}) {
    console.log(name);
    console.log(branch);
    console.log(city);
    console.log(state);
}

displayStudent({
    name: "Rahul",
    branch: "AI/ML",
    address: {
        city: "Ahmedabad",
        state: "Gujarat"
    }
});


// Output:
// Rahul
// AI/ML
// Ahmedabad
// Gujarat

