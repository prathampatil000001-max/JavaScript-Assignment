// 1. What Are Enhanced Object Literals?
// Q1. Create a book object
const book = {
    title: "JavaScript Basics",
    author: "Rahul Sharma",
    price: 500,
    pages: 250
};

console.log(book);


// Output:
// {
//   title: 'JavaScript Basics',
//   author: 'Rahul Sharma',
//   price: 500,
//   pages: 250
// }


// Q2. Create Employee Function
function createEmployee(name, age, department, salary) {
    return {
        name,
        age,
        department,
        salary
    };
}

console.log(createEmployee("Rahul", 21, "IT", 30000));


// Output:
// {
//   name: 'Rahul',
//   age: 21,
//   department: 'IT',
//   salary: 30000
// }


// Q3. Create Product Function
function createProduct(name, price, category, rating) {
    return {
        name,
        price,

        discountPrice(discount) {
            return price - (price * discount / 100);
        },

        [category + "Rating"]: rating
    };
}

const product = createProduct("Laptop", 50000, "Electronics", 4.5);

console.log(product);
console.log(product.discountPrice(10));


// Output:
// {
//   name: 'Laptop',
//   price: 50000,
//   ElectronicsRating: 4.5,
//   discountPrice: [Function]
// }

// 45000


// 2. Property Shorthand
// Q1. Create Student Object
const name = "Rahul";
const age = 20;
const city = "Ahmedabad";

const student = {
    name,
    age,
    city
};

console.log(student);


// Output:
// { name: 'Rahul', age: 20, city: 'Ahmedabad' }


// Q2. Create Mobile Function
function createMobile(brand, model, price) {
    return {
        brand,
        model,
        price
    };
}

console.log(createMobile("Samsung", "S24", 60000));


// Output:
// {
//   brand: 'Samsung',
//   model: 'S24',
//   price: 60000
// }


// Q3. Create Employee Function
function createEmployee(name, age, salary, department, isPermanent = true) {
    const joiningYear = new Date().getFullYear();

    return {
        name,
        age,
        salary,
        department,
        isPermanent,
        joiningYear,
        annualSalary: salary * 12
    };
}

console.log(createEmployee("Rahul", 21, 30000, "IT"));


// Output (joining year depends on current year):
// {
//   name: 'Rahul',
//   age: 21,
//   salary: 30000,
//   department: 'IT',
//   isPermanent: true,
//   joiningYear: 2026,
//   annualSalary: 360000
// }


// 3. Method Shorthand
// Q1. Calculator Object
const calculator = {
    a: 10,
    b: 20,

    add() {
        console.log(this.a + this.b);
    }
};

calculator.add();


// Output:
// 30


// Q2. Student Object
const student = {
    name: "Rahul",
    age: 20,
    marks: 75,

    showDetails() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.marks);
    },

    checkResult() {
        if (this.marks >= 40) {
            console.log("Pass");
        } else {
            console.log("Fail");
        }
    }
};

student.showDetails();
student.checkResult();


// Output:
// Rahul
// 20
// 75
// Pass


// Q3. Bank Account Object
const bankAccount = {
    accountHolder: "Rahul",
    balance: 10000,
    accountNumber: 123456,

    deposit(amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
        } else {
            console.log("Insufficient Balance");
        }
    },

    checkBalance() {
        console.log("Balance:", this.balance);
    },

    transfer(amount, anotherAccount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            anotherAccount.balance += amount;
            console.log("Transfer Successful");
        } else {
            console.log("Insufficient Balance");
        }
    }
};

const account2 = {
    accountHolder: "Amit",
    balance: 5000
};

bankAccount.deposit(2000);
bankAccount.withdraw(1000);
bankAccount.transfer(3000, account2);

bankAccount.checkBalance();
console.log("Account 2 Balance:", account2.balance);


// Output:
// Deposited: 2000
// Withdrawn: 1000
// Transfer Successful
// Balance: 8000
// Account 2 Balance: 8000


// 4. Computed Property Names
// Q1. Dynamic Property
const key = "marks";

const student = {
    [key]: 95
};

console.log(student);


// Output:
// { marks: 95 }


// Q2. Student Marks
const subject1 = "Maths";
const subject2 = "Science";
const subject3 = "English";

const studentMarks = {
    [subject1]: 90,
    [subject2]: 85,
    [subject3]: 92
};

console.log(studentMarks);


// Output:
// {
//   Maths: 90,
//   Science: 85,
//   English: 92
// }


// Q3. Create Report Function
function createReport(studentName, year, marks) {
    return {
        name: studentName,
        year,

        ["marks_" + year]: marks,

        ["result_" + year]: marks >= 40 ? "Pass" : "Fail"
    };
}

console.log(createReport("Arjun", 2025, 85));


// Output:
// {
//   name: 'Arjun',
//   year: 2025,
//   marks_2025: 85,
//   result_2025: 'Pass'
// }


// 5. Combining All Three Features
// Q1. Student Object
const name = "Rahul";
const age = 20;
const subject = "Maths";

const student = {
    name,
    age,

    [subject]: 95,

    showDetails() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.Maths);
    }
};

student.showDetails();


// Output:
// Rahul
// 20
// 95


// Q2. Product Object
const name = "Laptop";
const price = 50000;
const quantity = 2;
const location = "Ahmedabad";

const product = {
    name,
    price,
    quantity,

    calculateTotal() {
        return this.price * this.quantity;
    },

    [location]: 100
};

console.log(product);
console.log("Total:", product.calculateTotal());


// Output:
// {
//   name: 'Laptop',
//   price: 50000,
//   quantity: 2,
//   Ahmedabad: 100,
//   calculateTotal: [Function]
// }

// Total: 100000


// Q3. Employee Function
function createEmployee(name, age, department, salary, joiningYear) {
    const currentYear = new Date().getFullYear();

    return {
        name,
        age,
        department,
        salary,
        joiningYear,

        ["experience_" + joiningYear]: currentYear - joiningYear,

        showDetails() {
            console.log("Name:", this.name);
            console.log("Age:", this.age);
            console.log("Department:", this.department);
            console.log("Salary:", this.salary);
            console.log("Joining Year:", this.joiningYear);
            console.log("Experience:", this["experience_" + joiningYear]);
        },

        calculateBonus() {
            return this.salary * 12 * 0.10;
        }
    };
}

const employee = createEmployee("Rahul", 21, "IT", 30000, 2022);

employee.showDetails();

console.log("Bonus:", employee.calculateBonus());


// Output (current year 2026):
// Name: Rahul
// Age: 21
// Department: IT
// Salary: 30000
// Joining Year: 2022
// Experience: 4
// Bonus: 36000


// 6. Practical Use Cases
// Q1. Returning Objects from Functions
function getStudent() {
    const name = "Rahul";
    const age = 20;
    const branch = "AI/ML";

    return {
        name,
        age,
        branch
    };
}

console.log(getStudent());


// Output:
// {
//   name: 'Rahul',
//   age: 20,
//   branch: 'AI/ML'
// }


// Q2. Dynamic Form Fields
function createFormData(fieldName, value) {
    return {
        [fieldName]: value
    };
}

console.log(createFormData("email", "student@gmail.com"));


// Output:
// {
//   email: 'student@gmail.com'
// }


// Q3. API Response Formatting
function sendResponse(statusCode, data, message) {
    return {
        statusCode,
        data,
        message,
        timestamp: Date.now(),

        ["http_" + statusCode]: statusCode < 400
    };
}

console.log(sendResponse(200, { name: "Rahul" }, "Success"));


// Output (timestamp changes every time):
// {
//   statusCode: 200,
//   data: { name: 'Rahul' },
//   message: 'Success',
//   timestamp: 1797600000000,
//   http_200: true
// }