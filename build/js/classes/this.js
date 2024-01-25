"use strict";
//js has some peculiar runtime behaviors.
class MyClass4 {
    constructor() {
        this.name = "MyClass";
    }
    getName() {
        return this.name;
    }
}
const c = new MyClass4();
const obj4 = {
    name: "obj",
    getName: c.getName,
};
// Prints "obj", not "MyClass"
//in js this in functions gets its reference from the context it's called in.
//in this case it is called inside the object, not the class instance.
console.log(obj.getName());
/*Solution 1
# use arrow functions instead of methods if we know that the method will be called in a way that loses its this context.
*/
class MyClass5 {
    constructor() {
        this.name = "MyClass";
        this.getName = () => {
            return this.name;
        };
    }
}
const c2 = new MyClass5();
const g2 = c2.getName;
// Prints "MyClass" instead of crashing
console.log(g2());
/*trade-offs
#The this value is guaranteed to be correct at runtime, even for code not checked with TypeScript.
# This will use more memory, because each class instance will have its own copy of each function defined this way.
# You can’t use super.getName in a derived class, because there’s no entry in the prototype chain to fetch the base class method from.
*/
/*Solution 2
# use this parameter
*/
//this parameter in ts has a special meaning, it will be erased after compilation.
// TypeScript input with 'this' parameter
function fn(x) {
    /* ... */
}
//in js
function fn(x) {
    /* ... */
}
//we can add a this parameter to method definitions to statically enforce that the method is called correctly.
class MyClass6 {
    constructor() {
        this.name = "MyClass";
    }
    getName() {
        return this.name;
    }
}
const c4 = new MyClass6();
// OK
c4.getName();
// Error, would crash
const g3 = c4.getName;
console.log(g3());
/*trade-offs
# JavaScript callers might still use the class method incorrectly without realizing it.
# Only one function per class definition gets allocated, rather than one per class instance.
# Base method definitions can still be called via super.
*/
/*########
This type
#########*/
//classes have a special type called this, it dynamically refers to the current class.
class Box8 {
    constructor() {
        this.contents = "";
    }
    //ts inferred the return type as this
    set(value) {
        this.contents = value;
        return this;
    }
}
//even in subclasses
class ClearableBox extends Box8 {
    clear() {
        this.contents = "";
    }
}
const a2 = new ClearableBox();
//ts inferred the return type as ClearableBox
const b5 = a2.set("hello");
/*
this can be used to annotate a parameter.
*/
class Box9 {
    constructor() {
        this.content = "";
    }
    //other must be instance of the Box9 class
    sameAs(other) {
        return other.content === this.content;
    }
}
//if a sub-class created from Box9
class DerivedBox extends Box9 {
    constructor() {
        super(...arguments);
        this.otherContent = "?";
    }
}
const base = new Box9();
const derived = new DerivedBox();
//ts infers the type of other param of the sameAs method as DerviedBox so the argument must be on of its instances.
derived.sameAs(base);
/*##################
<This is >type guard
###################*/
//we can use <this is Type> combined with a narrow down method such as if/else to narrow down the type if the instance object.
class FileSystemObject {
    isFile() {
        return this instanceof FileRep;
    }
    isDirectory() {
        return this instanceof Directory;
    }
    isNetworked() {
        return this.networked;
    }
    constructor(path, networked) {
        this.path = path;
        this.networked = networked;
    }
}
class FileRep extends FileSystemObject {
    constructor(path, content) {
        super(path, false);
        this.content = content;
    }
}
class Directory extends FileSystemObject {
}
const fso = new FileRep("foo/bar.txt", "foo");
if (fso.isFile()) {
    fso.content; //type: FileRep
}
else if (fso.isDirectory()) {
    fso.children; //type: Directory
}
else if (fso.isNetworked()) {
    fso.host; //type: Networked & FileSystemObject
}
/*lazy validate a field
common use case for a this-based type guard is to allow for lazy validation of a particular field. For example, this case removes an undefined from the value held inside box when hasValue has been verified to be true.
*/
class Box10 {
    hasValue() {
        return this.value !== undefined;
    }
}
const box = new Box10();
box.value = "Gameboy";
box.value;
if (box.hasValue()) {
    box.value;
}
