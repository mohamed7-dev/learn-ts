"use strict";
//abstract methods/fields are those which do not have an implementation provided.
//the rule is that abstract classes can not be instantiated, they act as a base class for subclasses.
//when a class does not have an abstract members, it's a concrete class.
class Base10 {
    printName() {
        console.log("Hello, " + this.getName());
    }
}
const b10 = new Base10();
//we can make subclasses from the abstract class
class Derived10 extends Base10 {
    getName() {
        return "world";
    }
}
const d10 = new Derived10();
d10.printName();
//we have to implement all abstract methods on Base10
class Derived11 extends Base10 {
}
/*##########################
Abstract Construct Signatures
###########################*/
//if we have a function which accpets a constructor param, and it creates an instance of it.
function greet(ctor) {
    //abstract classes can not be instantiated
    const instance = new ctor();
    instance.printName();
}
//we have to make type checking at the param level
function greet1(ctor) {
    const instance = new ctor();
    instance.printName();
}
greet(Derived11);
greet(Base10); //it must error here as it is an abstract class
