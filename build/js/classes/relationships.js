"use strict";
//in ts classes are compared structurally, the same as other types.
class Point6 {
    constructor() {
        this.x = 0;
        this.y = 0;
    }
}
class Point7 {
    constructor() {
        this.x = 0;
        this.y = 0;
    }
}
// OK, two classes can substitute each other
const p2 = new Point7();
class Person5 {
}
class Employee5 {
}
// OK, Person is a subclass of the Employee, however they can substitute each other even if there is no inheritance
const p3 = new Employee5();
//in structural type system, empty class is a supertype of anything else
//anything can substitute it
//don't ever declare an empty class
class Empty {
}
function fn(x) {
    // can't do anything with 'x', so I won't
}
// All OK!
fn(window);
fn({});
fn(fn);
