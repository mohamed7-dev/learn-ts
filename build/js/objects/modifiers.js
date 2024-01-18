"use strict";
/*#######
Property Modifiers
########*/
function paintShape(opts) {
    // ...
}
paintShape({ shape: "circle" });
paintShape({ shape: "circle", xPos: 100 });
paintShape({ shape: "circle", xPos: 100, yPos: 100 });
//in ts, if null checking is set to true, we need to handle the case of undefined
function paintShape2(opts) {
    let xPos = opts.xPos === undefined ? 0 : opts.xPos;
    let yPos = opts.yPos === undefined ? 0 : opts.yPos;
    // ...
}
//or provide a default value
function paintShape3({ shape, xPos = 0, yPos = 0 }) {
    console.log("x coordinate at", xPos);
    console.log("y coordinate at", yPos);
    // ...
}
function doSomething(obj) {
    // We can read from 'obj.prop'.
    console.log(`prop has the value '${obj.prop}'.`);
    // But we can't re-assign it.
    obj.prop = "hello";
}
function visitForBirthday(home) {
    // We can read and update properties from 'home.resident'.
    console.log(`Happy birthday ${home.resident.name}!`);
    home.resident.age++; //ts does not check the internal content accessibility
}
function evict(home) {
    // But we can't write to the 'resident' property itself on a 'Home'.
    home.resident = {
        name: "Victor the Evictor",
        age: 42,
    };
}
let writablePerson = {
    name: "Person McPersonface",
    age: 42,
};
const readonlyPerson = writablePerson;
console.log(readonlyPerson.age++);
console.log(readonlyPerson.age); //42
writablePerson.age++;
console.log(readonlyPerson.age); //43
const myArray = ["ahmed", "ali"];
const secondItem = myArray[1];
