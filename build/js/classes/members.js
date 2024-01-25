"use strict";
/*###############
Class Expressions
###############*/
//in js classes can be defined without a name, however we can refer to them via whatever identifier they ended up bound to
const someClass = class {
    constructor(value) {
        this.content = value;
    }
};
const m2 = new someClass("Hello, world");
/*######
Fields
#######*/
//field declaration creates a public, writable property on class.
//type annotation is optional, with default any type.
class Point {
}
const pt = new Point();
pt.x = 0;
pt.y = 0;
//fields can have initializers, type inferred from from it.
class Point1 {
    constructor() {
        this.x = 0;
        this.y = 0;
    }
}
const pt1 = new Point1();
// Prints 0, 0
console.log(`${pt1.x}, ${pt1.y}`);
//--strictPropertyInitialization controls whether class fields needs to be initialized in the constructor.
//if true, we must initialize the field in the constructor.
class GoodGreeter {
    constructor() {
        this.name = "hello";
    }
}
//if we need to initialize the field using means other than constructors, we can use the definite assignment assertion operator.
class OKGreeter {
}
/*######
readonly
#######*/
//fields can be prefixed with readonly to prevent assignability to the field outside the constructor.
class Greeter {
    constructor(otherName) {
        this.name = "world";
        if (otherName !== undefined) {
            this.name = otherName;
        }
    }
    err() {
        this.name = "not ok";
    }
}
const g = new Greeter();
g.name = "also not ok";
/*###########
Constructors
############*/
//they are similar to the normal functions except:
// they can not have a return type annotation,the class instance type is always what’s returned
// they can not have type params, only the outer class could have those.
class Point2 {
    // Normal signature with defaults
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
}
//could have overloads
class Point3 {
    constructor(xs, y) {
        // TBD
    }
}
//ts will warn us if we tried to access field from an extended class without using super()
class Base {
    constructor() {
        this.k = 4;
    }
}
class Derived extends Base {
    constructor() {
        // Prints a wrong value in ES5; throws exception in ES6
        console.log(this.k);
        super();
    }
}
/*#####
Methods
######*/
//they are similar to normal functions.
class Point4 {
    constructor() {
        this.x = 10;
        this.y = 10;
    }
    scale(n) {
        this.x *= n;
        this.y *= n;
    }
}
//if we tried to access a field without <this.>, js will look for it in the enclosing scope
let x = 0;
class C {
    constructor() {
        this.x = "hello";
    }
    m() {
        // This is trying to modify 'x' from line 1, not the class property
        x = "world";
    }
}
/*#############
Getters/Setters
###############*/
//in js world, accessors are not needed unless we intend to modify params before setting them.
/*TS Inference Rules For Accessors:
$ if get exists without set, the prop will be readonly.
$ if they type of the setter parameter is not specified, it is inferred from the return type of get.
$ Getters and Setters must have the same member visibility.
*/
//ts made it possible for get/set to have different types.
class Thing {
    constructor() {
        this._size = 0;
    }
    get size() {
        return this._size;
    }
    set size(value) {
        let num = Number(value);
        // Don't allow NaN, Infinity, etc
        if (!Number.isFinite(num)) {
            this._size = 0;
            return;
        }
        this._size = num;
    }
}
/*#############
Index Signature
###############*/
// it is recommended to define index signatures outside the class instance as it also needs to capture the types of methods.
class MyClass {
    check(s) {
        return this[s];
    }
}
/*##################
Parameter Properties
###################*/
//ts offers an alternative syntax to create class props with the same name and value from a constructor params.
class Params {
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        // No body necessary
    }
}
const a5 = new Params(1, 2, 3);
console.log(a5.x);
console.log(a5.z);
