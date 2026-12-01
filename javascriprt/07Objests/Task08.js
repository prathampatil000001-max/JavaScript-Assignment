// Section9: Methods & the this Keyword
// 01]Create an object with a method that prints a simple message.
// 02]Create an object with a method that uses this to access the object’s name.
// 03]Create a student object with a method getDetails that returns name and marks using this.
// 04]Write a method that checks whether a student has passed (marks >= 40) using this.
// 05]Create an object with two methods: one returns the full name and the other checks adult status using this.
// 01] Create an object with a method that prints a simple message

let person = {
    greet: function() {
        console.log("Hello! Welcome to JavaScript.");
    }
};

person.greet();


// 02] Create an object with a method that uses this to access the object's name

let student = {
    name: "Rahul",

    showName: function() {
        console.log("My name is " + this.name);
    }
};

student.showName();


// 03] Create a student object with a method getDetails that returns name and marks using this

let student1 = {
    name: "Amit",
    marks: 85,

    getDetails: function() {
        return "Name: " + this.name + ", Marks: " + this.marks;
    }
};

console.log(student1.getDetails());


// 04] Write a method that checks whether a student has passed (marks >= 40) using this

let student2 = {
    name: "Priya",
    marks: 75,

    checkResult: function() {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
};

console.log(student2.name);
console.log(student2.checkResult());


// 05] Create an object with two methods: one returns the full name and the other checks adult status using this

let person1 = {
    firstName: "Rahul",
    lastName: "Sharma",
    age: 22,

    getFullName: function() {
        return this.firstName + " " + this.lastName;
    },

    isAdult: function() {
        return this.age >= 18;
    }
};

console.log("Full Name: " + person1.getFullName());
console.log("Is Adult: " + person1.isAdult());