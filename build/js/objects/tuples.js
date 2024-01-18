"use strict";
/*
# tuples are arrays knows exactly how many elements it contains, the position of each item.
# it has not representation in runtime, but it is important to the type system.
*/
function doSomething1(pair) {
    const a = pair[0];
    const b = pair[1];
    // ...
}
doSomething1(["hello", 42]);
doSomething1(["hello", "world"]);
//if we tried to access item that does not exist an error will be emitted
const namesAndStatus = ["moahmed", "ahmed", true];
console.log(namesAndStatus[3]);
//tuples can be destructured
function doSomething(stringHash) {
    const [inputString, hash] = stringHash;
    console.log(inputString);
    console.log(hash);
}
function setCoordinate(coord) {
    const [x, y, z] = coord;
    console.log(`Provided coordinates had ${coord.length} dimensions`);
}
//ts uses tuples to correspond them to the param lists.
//this comes handy when a function needs to accept variable number of params with minimum required ones.
function readButtonInput(...args) {
    const [name, version, ...input] = args;
    // ...
}
/*##############
Readonly Tuples
###############*/
function doSomething3(pair) {
    pair[0] = "hello!";
}
//tuples are meant to be un-modified throughout the code, so annotating it with readonly is a good default.
//ts does that when asserting array as const
let point = [3, 4];
//in this example, the function expects the tuple to be of a mutable type, but the point is inferred as a literal readonly tuple type.
function distanceFromOrigin([x, y]) {
    return Math.sqrt(x ** 2 + y ** 2);
}
distanceFromOrigin(point);
