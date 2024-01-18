"use strict";
/*#############
Generic Objects
##############*/
//instead of defining overloads for each box Type, we could combine them with a generic function
function setContents(box, newContents) {
    box.contents = newContents;
}
/*########
Array
#########*/
//array type annotation in ts is a generic object type
function doSomething(value) {
    // ...
}
//string[] is the same as Array<string>
let myArray3 = ["hello", "world"];
// either of these work!
doSomething(myArray3);
doSomething(new Array("hello", "world"));
/*#############
Readonly Array
##############*/
/*
# this is a special type that describes arrays that shouldn't be changed.
# it deson't imply any meaning in runtime, it tells us we’re not meant to change the contents at all.
*/
//readonly string[] is the same as ReadonlyArray<string>
function doStuff(values) {
    // We can read from 'values'...
    const copy = values.slice();
    console.log(`The first value is ${values[0]}`);
    // ...but we can't mutate 'values'.
    values.push("hello!");
}
//readonly arrays unlike the readonly modifier, assignability is not bi-directional between regular arrays and ReadonlyArrays
let x1 = [];
let y1 = [];
x1 = y1;
y1 = x1;
