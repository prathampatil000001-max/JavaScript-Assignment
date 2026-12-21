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


class product{
    constructor(name,price){
        this.name =name;
        this.price=price;
    }
    displayDeatls(){
        console.log(`The Product ${this.name} is of the price  ${this.price}`)
    }

}
let product1 = new product("Vivo V80 FE",51000)
console.log(product1)
product1.displayDeatls()