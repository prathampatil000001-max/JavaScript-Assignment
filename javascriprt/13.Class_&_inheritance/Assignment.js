// 1. What is a Class in JavaScript?
// Q1. Debug the code & Guess the output
// Errors:
// - this.brand and this.ram use nahi kiya.
// - Object create karte waqt new keyword missing hai.
// Corrected Code:
class Laptop {
    constructor(brand, ram) {
        this.brand = brand;
        this.ram = ram;
    }

    showSpecs() {
        console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
    }
}

const l1 = new Laptop("HP", 16);
// l1.showSpecs();


// Output:
// Brand: HP, RAM: 16GB


// Q2. Debug the code & Guess the output
// Error: Method toFahrenheit() ke baad parentheses missing hain.

// Corrected Code:
class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }

    toFahrenheit() {
        return (this.celsius * 9 / 5) + 32;
    }
}

const t = new Temperature(25);
console.log(t.toFahrenheit());


// Output:
// 77


// Q3. Theoretical
// Difference between Class and Object:
// - Class: A blueprint or template used to create objects.
// - Object: An instance of a class that contains actual values.
// Constructor: A special method that automatically runs when an object is created. It initializes object properties.

// Why are methods shared?

// Methods defined inside a JavaScript class are stored in the class's prototype. All objects of that class can use the same method instead of creating separate copies.
// Q4. Practical – MovieTicket
class MovieTicket {
    constructor(movieName, seatNumber, price) {
        this.movieName = movieName;
        this.seatNumber = seatNumber;
        this.price = price;
    }

    printTicket() {
        console.log("Movie:", this.movieName);
        console.log("Seat:", this.seatNumber);
        console.log("Price:", this.price);
        console.log("----------------");
    }
}

const t1 = new MovieTicket("Avatar", "A1", 200);
const t2 = new MovieTicket("Pushpa", "B2", 250);
const t3 = new MovieTicket("KGF", "C3", 300);

t1.printTicket();
t2.printTicket();
t3.printTicket();


// Output:
// Movie: Avatar
// Seat: A1
// Price: 200
// ----------------
// Movie: Pushpa
// Seat: B2
// Price: 250
// ----------------
// Movie: KGF
// Seat: C3
// Price: 300
// ----------------


// Q5. Practical – WaterBottle
class WaterBottle {
    constructor(brand, capacityInLitres) {
        this.brand = brand;
        this.capacityInLitres = capacityInLitres;
    }

    isReusable() {
        return this.capacityInLitres > 1;
    }
}

const b1 = new WaterBottle("Milton", 2);
const b2 = new WaterBottle("Cello", 0.5);

console.log(b1.brand, b1.isReusable());
console.log(b2.brand, b2.isReusable());


// Output:
// Milton true
// Cello false


// 2. What is Inheritance?
// Q1. Debug the code & Guess the output
// Error: Child class ke constructor mein name pass nahi kiya gaya. Parent constructor ko call karne ke liye super() use karna hoga.

// Corrected Code:
class Appliance {
    constructor(name) {
        this.name = name;
    }

    turnOn() {
        console.log(`${this.name} is now ON`);
    }
}

class Fan extends Appliance {
    constructor(name) {
        super(name);
    }

    rotate() {
        console.log(`${this.name} is rotating`);
    }
}

const f = new Fan("Fan");
f.turnOn();
f.rotate();


// Output:
// Fan is now ON
// Fan is rotating


// Q2. Debug the code & Guess the output
// Error: Child constructor mein super(type) missing hai. Parent class ka constructor call karna zaroori hai.

// Corrected Code:
class Instrument {
    constructor(type) {
        this.type = type;
    }
}

class Guitar extends Instrument {
    constructor(type) {
        super(type);
    }

    play() {
        console.log(`Playing the ${this.type}`);
    }
}

const g = new Guitar("Acoustic");

g.play();
console.log(g.type);


// Output:
// Playing the Acoustic
// Acoustic


// Q3. Theoretical
// What is Inheritance?

// Inheritance is a feature in JavaScript that allows one class to acquire the properties and methods of another class.
// - Parent class: The class whose properties are inherited.
// - Child class: The class that inherits properties.
// - extends: Keyword used to inherit a parent class.
// Example:
class Animal {
    eat() {
        console.log("Animal is eating");
    }
}

class Dog extends Animal {
    bark() {
        console.log("Dog is barking");
    }
}

const d = new Dog();

d.eat();
d.bark();


// Output:
// Animal is eating
// Dog is barking


// Q4. Practical – Furniture and Chair
class Furniture {
    materialInfo() {
        console.log("Made of wood");
    }
}

class Chair extends Furniture {
    hasArmrest() {
        console.log("Chair has armrest");
    }
}

const c = new Chair();

c.materialInfo();
c.hasArmrest();


// Output:
// Made of wood
// Chair has armrest


// Q5. Practical – Account and PremiumAccount
class Account {
    constructor(username, email) {
        this.username = username;
        this.email = email;
    }
}

class PremiumAccount extends Account {
    constructor(username, email, subscriptionPlan) {
        super(username, email);
        this.subscriptionPlan = subscriptionPlan;
    }
}

const user = new PremiumAccount(
    "Prathmesh",
    "user@gmail.com",
    "Premium"
);

console.log(user.username);
console.log(user.email);
console.log(user.subscriptionPlan);


// Output:
// Prathmesh
// user@gmail.com
// Premium


// 3. What is super() in JavaScript?
// Q1. Debug the code & Guess the output
// Error: Child constructor mein super(brand) missing hai. Parent constructor call karna zaroori hai.

// Corrected Code:
class Device {
    constructor(brand) {
        this.brand = brand;
    }
}

class Smartphone extends Device {
    constructor(brand, os) {
        super(brand);
        this.os = os;
    }

    info() {
        console.log(`${this.brand} runs on ${this.os}`);
    }
}

const s = new Smartphone("OnePlus", "Android");
s.info();


// Output:
// OnePlus runs on Android


// Q2. Debug the code & Guess the output
// Error: super() mein name pass nahi kiya gaya.

// Corrected Code:
class Food {
    constructor(name) {
        this.name = name;
    }
}

class Pizza extends Food {
    constructor(name, size) {
        super(name);
        this.size = size;
    }

    order() {
        console.log(`Ordered ${this.size} ${this.name}`);
    }
}

const p = new Pizza("Margherita", "Large");
p.order();


// Output:
// Ordered Large Margherita


// Q3. Theoretical
// What is super()?

// super() is used to call the constructor of the parent class from a child class.

// Why must super() be called first?
// - It initializes the parent class properties.
// - It allows us to use this in the child constructor.
// - Without calling super() in a derived class constructor, JavaScript gives a ReferenceError when this is accessed.
// Q4. Practical – Course and OnlineCourse
class Course {
    constructor(title, duration) {
        this.title = title;
        this.duration = duration;
    }
}

class OnlineCourse extends Course {
    constructor(title, duration, platform) {
        super(title, duration);
        this.platform = platform;
    }

    showCourseInfo() {
        console.log("Title:", this.title);
        console.log("Duration:", this.duration);
        console.log("Platform:", this.platform);
    }
}

const c = new OnlineCourse("JavaScript", "3 Months", "YouTube");

c.showCourseInfo();


// Output:
// Title: JavaScript
// Duration: 3 Months
// Platform: YouTube


// Q5. Practical – VehiclePart and Engine
class VehiclePart {
    constructor(partName, cost) {
        this.partName = partName;
        this.cost = cost;
    }
}

class Engine extends VehiclePart {
    constructor(partName, cost, horsePower) {
        super(partName, cost);
        this.horsePower = horsePower;
    }

    showInfo() {
        console.log("Part:", this.partName);
        console.log("Cost:", this.cost);
        console.log("Horse Power:", this.horsePower);
    }
}

const e = new Engine("Engine", 50000, 150);

e.showInfo();


// Output:
// Part: Engine
// Cost: 50000
// Horse Power: 150


// 4. Method Overriding
// Q1. Debug the code & Guess the output
// Error: play method ke baad parentheses () missing hain.

// Corrected Code:
class MediaPlayer {
    play() {
        console.log("Playing media...");
    }
}

class VideoPlayer extends MediaPlayer {
    play() {
        console.log("Playing video with subtitles");
    }
}

const v = new VideoPlayer();
v.play();


// Output:
// Playing video with subtitles


// Q2. Debug the code & Guess the output
// Error: super.send ko function ki tarah call nahi kiya gaya. super.send() hona chahiye.

// Corrected Code:
class NotificationService {
    send() {
        console.log("Sending notification");
    }
}

class PushNotification extends NotificationService {
    send() {
        super.send();
        console.log("Push notification delivered");
    }
}

const n = new PushNotification();
n.send();


// Output:
// Sending notification
// Push notification delivered


// Q3. Theoretical
// What is Method Overriding?

// Method overriding means creating a method in a child class with the same name as a method in the parent class.

// The child class method replaces the parent method when called on the child object.

// How to call the parent method?

// We use super.methodName().

// Example:
class Animal {
    sound() {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal {
    sound() {
        super.sound();
        console.log("Dog barks");
    }
}

const d = new Dog();
d.sound();


// Output:
// Animal makes sound
// Dog barks


// Use: It allows different child classes to provide their own implementation of the same method.
// Q4. Practical – Transport, Train and Airplane
class Transport {
    move() {
        console.log("Transport is moving");
    }
}

class Train extends Transport {
    move() {
        console.log("Train runs on railway tracks");
    }
}

class Airplane extends Transport {
    move() {
        console.log("Airplane flies in the sky");
    }
}

const t = new Train();
const a = new Airplane();

t.move();
a.move();


// Output:
// Train runs on railway tracks
// Airplane flies in the sky


// Q5. Practical – Report, PDFReport and ExcelReport
class Report {
    generate() {
        console.log("Generating report");
    }
}

class PDFReport extends Report {
    generate() {
        super.generate();
        console.log("PDF report generated");
    }
}

class ExcelReport extends Report {
    generate() {
        super.generate();
        console.log("Excel report generated");
    }
}

const p = new PDFReport();
const e = new ExcelReport();

p.generate();
e.generate();


// Output:
// Generating report
// PDF report generated
// Generating report
// Excel report generated


// 5. Types of Inheritance in JavaScript
// Q1. Debug the code & Guess the output
// Error: JavaScript classes multiple inheritance directly support nahi karti. extends X, Y invalid syntax hai.

// Corrected Code:
class X {
    showX() {
        console.log("X");
    }
}

class Y extends X {
    showY() {
        console.log("Y");
    }
}

class Z extends Y {
    showZ() {
        console.log("Z");
    }
}

const obj = new Z();

obj.showX();


// Output:
// X


// Q2. Guess the output
// Code:
class Machine {
    power() {
        console.log("Power ON");
    }
}

class Computer extends Machine {
    boot() {
        console.log("Booting OS");
    }
}

class Laptop extends Computer {
    fold() {
        console.log("Laptop folded");
    }
}

const l = new Laptop();

l.power();
l.boot();
l.fold();


// Output:
// Power ON
// Booting OS
// Laptop folded


// Q3. Theoretical
// Types of Inheritance in JavaScript:
// 1. Single Inheritance
// 2. Multilevel Inheritance
// 3. Hierarchical Inheritance
// Why is multiple inheritance not directly supported?

// JavaScript does not allow a class to extend multiple classes because it can create ambiguity when parent classes have methods with the same name.

// How can we achieve similar behaviour?
// - Using Mixins.
// - Using Composition.
// Q4. Practical – Multilevel Inheritance
// Structure: Gadget → Phone → SmartPhone
class Gadget {
    gadgetInfo() {
        console.log("This is a Gadget");
    }
}

class Phone extends Gadget {
    phoneInfo() {
        console.log("This is a Phone");
    }
}

class SmartPhone extends Phone {
    smartInfo() {
        console.log("This is a SmartPhone");
    }
}

const s = new SmartPhone();

s.gadgetInfo();
s.phoneInfo();
s.smartInfo();


// Output:
// This is a Gadget
// This is a Phone
// This is a SmartPhone


// Q5. Practical – Hierarchical Inheritance
class Document {
    open() {
        console.log("Document is opening");
    }
}

class PDF extends Document {
    readPDF() {
        console.log("Reading PDF file");
    }
}

class Word extends Document {
    editWord() {
        console.log("Editing Word file");
    }
}

const p = new PDF();
const w = new Word();

p.open();
p.readPDF();

w.open();
w.editWord();


// Output:
// Document is opening
// Reading PDF file
// Document is opening
// Editing Word file


// 6. Class vs Object
// Q1. Debug the code & Guess the output
// Errors:
// - new keyword missing.
// - Property name is megaPixels, not megapixels.
// Corrected Code:
class Camera {
    constructor(megapixels) {
        this.megapixels = megapixels;
    }
}

const c1 = new Camera(48);

console.log(c1.megapixels);


// Output:
// 48


// Q2. Debug the code & Guess the output
// Error: Object ko spread operator [...] se copy nahi kar sakte. Object copy karne ke liye {...p1} use karte hain.

// Corrected Code:
class Pen {
    constructor(color) {
        this.color = color;
    }
}

const p1 = new Pen("Blue");
const p2 = { ...p1 };

p2.color = "Black";

console.log(p1.color);
console.log(p2.color);


// Output:
// Blue
// Black


// Q3. Theoretical
// Difference between Class and Object:
// Class	Object
// Blueprint or template	Instance of a class
// Defines properties and methods	Contains actual property values
// Created using class keyword	Created using new keyword
// Defines the structure	Has its own state
// Memory allocation:

// Objects have their own instance properties. Methods defined in a class are generally stored on its prototype and shared by instances.

// Can multiple objects have different values?

// Yes. Multiple objects of the same class can have different property values.

// Example:
class Student {
    constructor(name) {
        this.name = name;
    }
}

const s1 = new Student("Rahul");
const s2 = new Student("Aman");

console.log(s1.name);
console.log(s2.name);


// Output:
// Rahul
// Aman


// Q4. Practical – Watch
class Watch {
    constructor(brand, type) {
        this.brand = brand;
        this.type = type;
    }

    showDetails() {
        console.log("Brand:", this.brand);
        console.log("Type:", this.type);
    }
}

const w1 = new Watch("Titan", "Analog");
const w2 = new Watch("Apple", "Digital");
const w3 = new Watch("Fastrack", "Analog");

w1.showDetails();
w2.showDetails();
w3.showDetails();


// Output:
// Brand: Titan
// Type: Analog
// Brand: Apple
// Type: Digital
// Brand: Fastrack
// Type: Analog


// Q5. Practical – Scoreboard
class Scoreboard {
    constructor() {
        this.score = 0;
    }

    addPoints(points) {
        this.score += points;
    }

    getScore() {
        return this.score;
    }
}

const s1 = new Scoreboard();
const s2 = new Scoreboard();

s1.addPoints(50);
s2.addPoints(100);

console.log("Player 1:", s1.getScore());
console.log("Player 2:", s2.getScore());


// Output:
// Player 1: 50
// Player 2: 100