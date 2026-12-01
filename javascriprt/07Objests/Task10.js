// Section 11: Nested Objects
// 01]Create a student object that contains an address object with city and pincode.
// 02]Access and print the city from a nested address object.
// 03]create a company object with a nested address and an array of employees.
// 04]Use a for...in loop to print all properties of a nested object.
// 05]Create a deeply nested object (object inside object inside object) and access the innermost value.
// 01] Create a student object that contains an address object with city and pincode

let student = {
    name: "Rahul",
    age: 20,
    address: {
        city: "Pune",
        pincode: 411001
    }
};

console.log(student);


// 02] Access and print the city from a nested address object

let person = {
    name: "Amit",
    address: {
        city: "Mumbai",
        pincode: 400001
    }
};

console.log(person.address.city);


// 03] Create a company object with a nested address and an array of employees

let company = {
    name: "TCS",
    address: {
        city: "Pune",
        state: "Maharashtra",
        country: "India"
    },
    employees: ["Rahul", "Amit", "Priya", "John"]
};

console.log(company);


// 04] Use a for...in loop to print all properties of a nested object

let employee = {
    name: "Rahul",
    age: 25,
    address: {
        city: "Delhi",
        pincode: 110001
    }
};

for (let key in employee.address) {
    console.log(key + ": " + employee.address[key]);
}


// 05] Create a deeply nested object and access the innermost value

let school = {
    name: "ABC School",
    department: {
        science: {
            subject: {
                name: "Physics",
                teacher: "Mr. Sharma"
            }
        }
    }
};

console.log(school.department.science.subject.name);
console.log(school.department.science.subject.teacher);