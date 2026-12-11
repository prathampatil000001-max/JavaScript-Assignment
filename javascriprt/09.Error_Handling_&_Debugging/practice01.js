// you are given employee records .Group the employees by their department and calculate the average salary for each department.To group employees by their department and calculate the average salary for each department, you can use the following JavaScript code:```javascript

const employees = [
    { name: 'Alice', department: 'HR', salary: 50000 },
    { name: 'Bob', department: 'Engineering', salary: 70000 },
    { name: 'Charlie', department: 'HR', salary: 60000 },
    { name: 'David', department: 'Engineering', salary: 80000 },
    { name: 'Eve', department: 'Sales', salary: 55000 },
    { name: 'Frank', department: 'Sales', salary: 60000 },
];

const groupedByDepartment = employees.reduce((acc, employee) => {
    const { department, salary } = employee;

    if (!acc[department]) {
        acc[department] = {
            totalSalary: 0,
            count: 0
        };
    }

    acc[department].totalSalary += salary;
    acc[department].count += 1;

    return acc;
}, {});

const averageSalaryByDepartment = Object.entries(groupedByDepartment).map(
    ([department, { totalSalary, count }]) => {
        return {
            department,
            averageSalary: totalSalary / count
        };
    }
);

console.log(averageSalaryByDepartment);
// Output:
// [
//   { department: 'HR', averageSalary: 55000 },
//   { department: 'Engineering', averageSalary: 75000 },
//   { department: 'Sales', averageSalary: 57500 }
// ]


