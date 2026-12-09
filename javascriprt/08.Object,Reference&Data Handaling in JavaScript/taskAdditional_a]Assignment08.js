// a. Nested Objects
// Practical Questions

// 01]Create a nested object for a book that contains title and a publisher object (with name and year). Print the publisher name.

// 02]Given the following nested object, update the city to "Hyderabad" and add a new property landmark inside the address.

// var order = {
//     orderId: 101,
//     customer: {
//         name: "Kabir",
//         address: {
//             city: "Pune",
//             pincode: 411001
//         }
//     }
// };
// 03]Given this object, delete the pincode and print the complete object after deletion.
// var hotel = {
//     name: "Sea View",
//     location: {
//         city: "Goa",
//         pincode: 403001,
//         state: "Goa"
//     }
// };
// Code-Based Questions

// 04] Predict the output:
// var movie = {
//     title: "Inception",
//     details: {
//         director: "Nolan",
//         year: 2010
//     }
// };
// movie.details.year = 2010;
// movie.details.rating = 8.8;
// console.log(movie.details);
// 05] Predict the output:
// var product = {
//     id: 501,
//     info: {
//         brand: "Sony",
//         price: 45000
//     }
// };
// delete product.info.price;
// console.log(product.info.brand);
// console.log(product.info.price);

// 01]
let book = {
    title: "JavaScript Essentials",
    publisher: {
        name: "Tech Books",
        year: 2021
    }
};
console.log(book.publisher.name);

// 02]
var order = {
    orderId: 101,
    customer: {
        name: "Kabir",
        address: {
            city: "Pune",
            pincode: 411001
        }
    }
};
order.customer.address.city = "Hyderabad";
order.customer.address.landmark = "Near Central Park";
console.log(order);

// 03]
var hotel = {
    name: "Sea View",
    location: {
        city: "Goa",
        pincode: 403001,
        state: "Goa"
    }
};
delete hotel.location.pincode;
console.log(hotel);

// 04]
var movie = {
    title: "Inception",
    details: {

        director: "Nolan",
        year: 2010
    
};
movie.details.year = 2010;
movie.details.rating = 8.8;
console.log(movie.details);
// 05]
var product = {
    id: 501,
    info: {
        brand: "Sony",
        price: 45000
    }
};
delete product.info.price;
console.log(product.info.brand);
console.log(product.info.price);

// 07]
var student = { 
    name: "Rohan",
    address: { city: "Pune", pincode: 411001 }
};
console.log(student.address.city);
student.address.city = "Mumbai";
console.log(student.address.city);
