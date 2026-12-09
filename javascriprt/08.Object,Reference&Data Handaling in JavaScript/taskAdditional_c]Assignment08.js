// c. Objects Inside Objects and Arrays
// Practical Questions

// 01] Create a library object that contains name and an array of books. Each book should have title and author. Print the author of the second book.

// 02]Given the following data, print the city of the second customer.

// var store = {
//     name: "Tech World",
//     customers: [
//         { name: "Ravi", city: "Delhi" },
//         { name: "Sneha", city: "Jaipur" },
//         { name: "Harsh", city: "Mumbai" }
//     ]
// };
// 03]Given this complex structure, update the price of the second item and then print the complete items array.
// var shop = {
//     shopName: "Gadget Hub",
//     items: [
//         { name: "Mouse", price: 800 },
//         { name: "Keyboard", price: 1500 },
//         { name: "Monitor", price: 12000 }
//     ]
// };
// 04]Code-Based Questions

// Predict the output:
// var college = {
//     name: "Code Institute",
//     batches: [
//         { id: "A1", strength: 30 },
//         { id: "B1", strength: 25 }
//     ]
// };
// college.batches[1].strength = 28;
// console.log(college.batches[1].id);
// console.log(college.batches[1].strength);
// 05]Predict the output:
// var platform = {
//     name: "LearnHub",
//     courses: [
//         { title: "Python", duration: 40 },
//         { title: "Java", duration: 50 },
//         { title: "C++", duration: 45 }
//     ]
// };
// var total = 0;
// for (var i = 0; i < platform.courses.length; i++) {
//     total += platform.courses[i].duration;
// }
// console.log(total);
// Extra Mixed Questions (Focus on Filtering & Sorting)

// 06]From the given array of products, filter the products whose price is less than 20000 and then sort the filtered products in ascending order of price.
// var products = [
//     { name: "Headphones", price: 2500 },
//     { name: "Smartwatch", price: 8000 },
//     { name: "Speaker", price: 3500 },
//     { name: "Camera", price: 22000 },
//     { name: "Powerbank", price: 1500 }
// ];
// 07]Given an array of movies, sort them in descending order of rating. Then create a new array that contains only the titles of movies with rating greater than or equal to 8.
// var movies = [
//     { title: "Avatar", rating: 7.8 },
//     { title: "Endgame", rating: 8.4 },
//     { title: "Joker", rating: 8.4 },
//     { title: "Tenet", rating: 7.4 },
//     { title: "Dune", rating: 8.0 }
// ];

// 01]
var library = {
    name: "City Library",
    books: [
        { title: "JavaScript Basics", author: "John Doe" },
        { title: "Advanced CSS", author: "Jane Smith" },
        { title: "HTML5 Guide", author: "Emily Johnson" }
    ]
};
console.log(library.books[1].author);


// 02]
var store = {
    name: "Tech World",
    customers: [
        { name: "Ravi", city: "Delhi" },
        { name: "Sneha", city: "Jaipur" },
        { name: "Harsh", city: "Mumbai" }
    ]
};
console.log(store.customers[1].city);

// 03]
var shop = {
    shopName: "Gadget Hub",
    items: [
        { name: "Mouse", price: 800 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 12000 }
    ]
};
shop.items[1].price = 1600;
console.log(shop.items);

// 04]
var college = {
    name: "Code Institute",
    batches: [
        { id: "A1", strength: 30 },
        { id: "B1", strength: 25 }
    ]
};
college.batches[1].strength = 28;
console.log(college.batches[1].id);
console.log(college.batches[1].strength);

// 05]
var platform = {
    name: "LearnHub",
    courses: [
        { title: "Python", duration: 40 },
        { title: "Java", duration: 50 },
        { title: "C++", duration: 45 }
    ]
};
var total = 0;
for (var i = 0; i < platform.courses.length; i++) {
    total += platform.courses[i].duration;
}
console.log(total);

// 06]
var products = [
    { name: "Headphones", price: 2500 },
    { name: "Smartwatch", price: 8000 },
    { name: "Speaker", price: 3500 },
    { name: "Camera", price: 22000 },
    { name: "Powerbank", price: 1500 }
];
var filteredProducts = products.filter(product => product.price < 20000);
filteredProducts.sort((a, b) => a.price - b.price);
console.log(filteredProducts);

// 07]
var movies = [
    { title: "Avatar", rating: 7.8 },
    { title: "Endgame", rating: 8.4 },
    { title: "Joker", rating: 8.4 },
    { title: "Tenet", rating: 7.4 },
    { title: "Dune", rating: 8.0 }
];
movies.sort((a, b) => b.rating - a.rating);
var highRatedMovies = movies.filter(movie => movie.rating >= 8);
var movieTitles = highRatedMovies.map(movie => movie.title);
console.log(movieTitles);
