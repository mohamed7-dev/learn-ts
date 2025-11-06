/*###############
Implement clauses
###############*/

//it checks if a class satisfies an interface.

interface Pingable {
  ping(): void;
}

class Sonar implements Pingable {
  ping() {
    console.log("ping!");
  }
}

class Ball implements Pingable {
  pong() {
    console.log("pong!");
  }
}

//class can implement multiple interfaces separated by ,

/*Caution
# ts only checks if a class satisfies an interface but it doesn't change any of the type of the class methods or fields.
*/

interface Checkable {
  check(name: string): boolean;
}
//here we may expect param s to be influenced by the interface,
//It is not - implements clauses don’t change how the class body is checked or its type inferred.
class NameChecker implements Checkable {
  check(s) {
    // Notice no error here
    return s.toLowerCase() === "ok";
  }
}

//if there is an optional property on the interface, it will not created on the class.
interface A {
  x: number;
  y?: number;
}
class D implements A {
  x = 0;
}
const d = new D();
d.y = 10;

/*###############
Extends clauses
###############*/

//extends keyword allows creating a derived class from a base class, inheriting fields and methods from it.
class Animal {
  move() {
    console.log("Moving along!");
  }
}
class Dog extends Animal {
  woof(times: number) {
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
  greet(name?: string) {
    if (name === undefined) {
      super.greet();
    } else {
      console.log(`Hello, ${name.toUpperCase()}`);
    }
  }
}
const d1 = new Derived1();
d1.greet();
d1.greet("reader");

//if the derived class follows the contract of the base class, it is always valid to alias the instance of
//the derived class through the reference of the base class.
const b1: Base1 = d1;
b1.greet(); //type: Base1

//if the derived class does not follow the contract of the base class, the compiler will error
class Base2 {
  greet() {
    console.log("Hello, world!");
  }
}

class Derived2 extends Base2 {
  greet(name: string) {
    console.log(`Hello, ${name.toUpperCase()}`);
  }
}

//after compilation
const b: Base2 = new Derived2();
// Crashes because "name" will be undefined
b.greet();

/*
Type-only field declarations
*/

//in es2022 and above, class fields are initialized after its parent constructor completes,
//this behavior leads to overriting the values in the parent class. this is a problem
//when we only want to declare a more specific types without affecting values,
//so we can use declare to tell ts that no runtime effect on this field.

interface Animal1 {
  dateOfBirth: any;
}

interface Dog1 extends Animal1 {
  breed: any;
}

class AnimalHouse {
  resident: Animal1;
  constructor(animal: Animal1) {
    this.resident = animal;
  }
}

class DogHouse extends AnimalHouse {
  // Does not emit JavaScript code,
  // only ensures the types are correct
  declare resident: Dog1;
  constructor(dog: Dog1) {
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
  name = "base";
  constructor() {
    console.log("My name is " + this.name);
  }
}

class Derived3 extends Base3 {
  name = "derived";
}

// Prints "base", not "derived"
// the base class saw its name during constructor, but derived constructor never runs.
const d3 = new Derived3();
