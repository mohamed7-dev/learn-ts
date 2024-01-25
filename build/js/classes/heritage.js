"use strict";
/*###############
Implement clauses
###############*/
class Sonar {
    ping() {
        console.log("ping!");
    }
}
class Ball {
    pong() {
        console.log("pong!");
    }
}
//here we may expect param s to be influenced by the interface,
//It is not - implements clauses don’t change how the class body is checked or its type inferred.
class NameChecker {
    check(s) {
        // Notice no error here
        return s.toLowerCase() === "ok";
    }
}
class D {
    constructor() {
        this.x = 0;
    }
}
const d = new D();
d.y = 10;
/*###############
Extends clauses
###############*/
//it allows creating a derived class from a base class, inheriting fields and methods from it.
class Animal {
    move() {
        console.log("Moving along!");
    }
}
class Dog extends Animal {
    woof(times) {
        for (let i = 0; i < times; i++) {
            console.log("woof!");
        }
    }
}
const e = new Dog();
// Base class method
e.move();
// Derived class method
e.woof(3);
/*
Overridig Methods
*/
//derived classes can override fields and methods on the base class using super. syntax
//ts enforces that a derived class is always a sub-class of the base class.
class Base1 {
    greet() {
        console.log("Hello, world!");
    }
}
class Derived1 extends Base1 {
    greet(name) {
        if (name === undefined) {
            super.greet();
        }
        else {
            console.log(`Hello, ${name.toUpperCase()}`);
        }
    }
}
const d1 = new Derived1();
d1.greet();
d1.greet("reader");
//if the derived class follows the contract of the base class, it is always valid to alias the instance of the derived class through the reference of the base class.
const b1 = d1;
b1.greet(); //type: Base1
//if the derived class does not follow the contract of the base class, the compiler will error
class Base2 {
    greet() {
        console.log("Hello, world!");
    }
}
class Derived2 extends Base2 {
    greet(name) {
        console.log(`Hello, ${name.toUpperCase()}`);
    }
}
//after compilation
const b = new Derived();
// Crashes because "name" will be undefined
b.greet();
class AnimalHouse {
    constructor(animal) {
        this.resident = animal;
    }
}
class DogHouse extends AnimalHouse {
    constructor(dog) {
        super(dog);
    }
}
/*
Initialization Order
*/
/*JS classes Initialization Order
1- The base class fields are initialized.
2- The base class constructor runs
3- The derived class fields are initialized
4- The derived class constructor runs
*/
class Base3 {
    constructor() {
        this.name = "base";
        console.log("My name is " + this.name);
    }
}
class Derived3 extends Base3 {
    constructor() {
        super(...arguments);
        this.name = "derived";
    }
}
// Prints "base", not "derived"
// the base class saw its name during constructor, but derived constructor never runs.
const d3 = new Derived3();
