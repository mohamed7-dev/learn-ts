"use strict";
/*#####
Public
######*/
//the default visibility of a class member, can be acessed anywhere.
class Greeter {
    greet() {
        console.log("hi!");
    }
}
const g = new Greeter();
g.greet();
/*#######
Protected
########*/
//member can be accessed from suclassees only.
class Greeter1 {
    greet() {
        console.log("Hello, " + this.getName());
    }
    getName() {
        return "hi";
    }
}
class SpecialGreeter extends Greeter1 {
    howdy() {
        // OK to access protected member here
        console.log("Howdy, " + this.getName());
    }
}
const g1 = new SpecialGreeter();
g1.greet(); // OK
g1.getName();
/*
Exposure of Protected Members
*/
//sub-classes can increase the visibility of the base class.
class Base5 {
    constructor() {
        this.m = 10;
    }
}
class Derived5 extends Base5 {
    constructor() {
        super(...arguments);
        // No modifier, so default is 'public'
        // make sure to declare protected if public is not intended.
        this.m = 15;
    }
}
const d5 = new Derived5();
console.log(d5.m); // OK
/*
Cross-hierarchy protected access
*/
//ts takes the side of the C++ and C# about whether it is legal to access protected members through base class reference.
class Base6 {
    constructor() {
        this.x = 1;
    }
}
class Derived1 extends Base6 {
    constructor() {
        super(...arguments);
        this.x = 5;
    }
}
class Derived2 extends Base6 {
    f1(other) {
        other.x = 10;
    }
    f2(other) {
        //only subclasses of derived1 can access x and derived 2 is not one of them.
        other.x = 10;
    }
}
/*#####
Private
######*/
//member can't be accessed from anywhere other than the class itself.
class Base7 {
    constructor() {
        this.x = 0;
    }
}
const b4 = new Base7();
// Can't access from outside the class
console.log(b4.x);
class Derived3 extends Base7 {
    showX() {
        // Can't access in subclasses
        console.log(this.x);
    }
}
//sub-classes can not increase the visibility of private members from base class.
class Base8 {
    constructor() {
        this.x = 0;
    }
}
class Derived4 extends Base8 {
    constructor() {
        super(...arguments);
        this.x = 1;
    }
}
/*
Cross-instance private access
*/
//ts takes the side of C++, C# and php about whether it is legal to let instances access private members of each other.
class A2 {
    constructor() {
        this.x = 10;
    }
    sameAs(other) {
        // No error
        return other.x === this.x;
    }
}
/*
Caveats
*/
/*
# ts private fields are soft private meaning that they do not restrict access during runtime, the only purpose is for type checking.
# js # private fields are hard private.
*/
class MySafe {
    constructor() {
        this.secretKey = 12345;
    }
}
const s = new MySafe();
// ts offers bracket notation syntax to access the private field for testing purposes.
console.log(s["secretKey"]);
