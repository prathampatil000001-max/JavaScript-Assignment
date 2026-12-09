// b. Arrays of Objects
// Practical Questions

// 01] Create an array of 4 book objects. Each book should have title and price. Print the title of the third book.

// 02]Given the following array, add a new product and then update the price of the first product to 55000.

// var products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];
// 03]Given this array of movies, create a new array of movies whose rating is 8 or above and sort an array in descending order.
// var movies = [
//     { title: "Interstellar", rating: 8.6 },
//     { title: "Inception", rating: 8.8 },
//     { title: "Tenet", rating: 7.5 },
//     { title: "Dunkirk", rating: 7.8 },
//     { title: "Gravity", rating: 8.7 }
// ];
// 04]Sort the following array of cars in ascending order of price and print the sorted array.
// var cars = [
//     { brand: "Hyundai", price: 900000 },
//     { brand: "Tata", price: 750000 },
//     { brand: "Honda", price: 1100000 },
//     { brand: "Maruti", price: 650000 }
// ];
// 05]From the given array of courses, calculate the total fees of all courses and also find the average fee.
// var courses = [
//     { name: "HTML", fees: 3000 },
//     { name: "CSS", fees: 2500 },
//     { name: "JavaScript", fees: 5000 },
//     { name: "React", fees: 7000 }
// ];
// Code-Based Questions

// 06] Predict the output:
// var books = [
//     { title: "Atomic Habits", price: 400 },
//     { title: "Deep Work", price: 350 }
// ];
// books.push({ title: "Ikigai", price: 300 });
// books[0].price = 450;
// console.log(books[2].title);
// console.log(books[0].price);
// 07] Predict the output:
// var orders = [
//     { id: 1, amount: 1500 },
//     { id: 2, amount: 2200 },
//     { id: 3, amount: 1800 }
// ];
// var result = [];
// for (var i = 0; i < orders.length; i++) {
//     if (orders[i].amount > 1600) {
//         result.push(orders[i]);
//     }
// }
// console.log(result.length);

// 01]
let books = [
    { title: "Book 1", price: 200 },
    { title: "Book 2", price: 250 },
    { title: "Book 3", price: 300 },
    { title: "Book 4", price: 350 }
];
console.log(books[2].title);


// 02]
var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];
products.push({ name: "Headphones", price: 3000 });
products[0].price = 55000;
console.log(products);

// 03]
var movies = [
    { title: "Interstellar", rating: 8.6 },
    { title: "Inception", rating: 8.8 },
    { title: "Tenet", rating: 7.5 },
    { title: "Dunkirk", rating: 7.8 },
    { title: "Gravity", rating: 8.7 }
];
var highRatedMovies = movies.filter(movie => movie.rating >= 8);
highRatedMovies.sort((a, b) => b.rating - a.rating);
console.log(highRatedMovies);

// 04]
var cars = [
    { brand: "Hyundai", price: 900000 },
    { brand: "Tata", price: 750000 },
    { brand: "Honda", price: 1100000 },
    { brand: "Maruti", price: 650000 }
];
cars.sort((a, b) => a.price - b.price);
console.log(cars);

// 05]
var courses = [
    { name: "HTML", fees: 3000 },
    { name: "CSS", fees: 2500 },
    { name: "JavaScript", fees: 5000 },
    { name: "React", fees: 7000 }
];
var totalFees = courses.reduce((total, course) => total + course.fees, 0);
var averageFees = totalFees / courses.length;
console.log("Total Fees:", totalFees);
console.log("Average Fees:", averageFees);

// 06]
var books = [
    { title: "Atomic Habits", price: 400 },
    { title: "Deep Work", price: 350 }
];
books.push({ title: "Ikigai", price: 300 });
books[0].price = 450;
console.log(books[2].title);
console.log(books[0].price);

// 07]
var orders = [
    { id: 1, amount: 1500 },
    { id: 2, amount: 2200 },
    { id: 3, amount: 1800 }
];
var result = [];
for (var i = 0; i < orders.length; i++) {
    if (orders[i].amount > 1600) {
        result.push(orders[i]);
    }
}
console.log(result.length);

