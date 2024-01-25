"use strict";
//classes are the same as interfaces, they can have type parameters which are inferred when the class instantiated.
class Box3 {
    constructor(value) {
        this.contents = value;
    }
}
const b3 = new Box3("hello!");
//static members can not refer to the type params.
class Box4 {
}
//why?
/*#####################
Class Types in Generics
#####################*/
//when creating factory function in ts using generics we have to type annotate the class with its constructor function type.
function create(c) {
    return new c();
}
//this is useful if we need to constraint the constructor function and the instance side of the class type
class BeeKeeper {
    constructor() {
        this.hasMask = true;
    }
}
class ZooKeeper {
    constructor() {
        this.nametag = "Mikle";
    }
}
class Animal1 {
    constructor() {
        this.numLegs = 4;
    }
}
class Bee extends Animal1 {
    constructor() {
        super(...arguments);
        this.numLegs = 6;
        this.keeper = new BeeKeeper();
    }
}
class Lion extends Animal1 {
    constructor() {
        super(...arguments);
        this.keeper = new ZooKeeper();
    }
}
//param c must be of type Animal1 or one of its subclasses whoose prototype chain has the Animal1 property
function createInstance(c) {
    return new c();
}
createInstance(Lion).keeper.nametag;
createInstance(Bee).keeper.hasMask;
createInstance(Animal1);
