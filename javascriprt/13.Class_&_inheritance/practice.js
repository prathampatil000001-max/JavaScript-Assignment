class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`My name is ${this.name}`);
        console.log(`My age is ${this.age}`);
    }
}

// Creating objects
const s1 = new Student("Rahul", 21);
const s2 = new Student("Priya", 22);

s1.introduce();
s2.introduce();
//