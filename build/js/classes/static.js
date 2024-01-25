"use strict";
/*#############
Static Members
##############*/
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _a, _Foo_count;
//static members can be accessed on the class constructor object itself and associated with instances.
//static members can be modified interms of visibility.
class MyClass1 {
    static printX() {
        console.log(MyClass1.x);
    }
}
MyClass1.x = 0;
console.log(MyClass1.x);
MyClass1.printX();
//static members can be inherited
class Base9 {
    static getGreeting() {
        return "Hello world";
    }
}
class Derived9 extends Base9 {
    constructor() {
        super(...arguments);
        this.myGreeting = Derived9.getGreeting();
    }
}
/*
Special static names
*/
//classes in js are just functions which can be called with new keyword.
//so classes can't have static members with the same property names on the function prototype.
/*Not Allowed
# Name
# Length
# Call
*/
class S {
}
S.name = "S!";
/*
Why no Static Classes?
*/
//in js/ts static classes are not needed, classes with single instance would be created using object/top level functions.
//in C# this kind of construct exists as this language force all data and functions to be inside the class.
// Unnecessary "static" class
class MyStaticClass {
    static doSomething() { }
}
// Preferred (alternative 1)
function doSomething4() { }
// Preferred (alternative 2)
const MyHelperObject = {
    dosomething() { },
};
/*
Static Blocks in Class
*/
//using this code, we can write initialization code with all the capabilities of writing statements, no leakage of variables, and full access to our class’s internals.
class Foo {
    get count() {
        return __classPrivateFieldGet(_a, _a, "f", _Foo_count);
    }
}
_a = Foo;
_Foo_count = { value: 0 };
(() => {
    var _b;
    try {
        const lastInstances = loadLastInstances();
        __classPrivateFieldSet(_b = _a, _a, __classPrivateFieldGet(_b, _a, "f", _Foo_count) + lastInstances.length, "f", _Foo_count);
    }
    catch { }
})();
