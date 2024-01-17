"use strict";
/*##########
Function Overloads
############*/
//this is called implementation signature
function makeDate(mOrTimeStamp, d, y) {
    if (d !== undefined && y !== undefined) {
        return new Date(y, mOrTimeStamp, d);
    }
    else {
        return new Date(mOrTimeStamp);
    }
}
makeDate(12345667);
makeDate(7, 10, 2023);
makeDate(1, 2); //overload signatures expects either 1 or 3 arguments
function fn1() {
    // ...
}
//the signature used to write the function body can’t be “seen” from the outside.
fn1();
function fn2(x) { }
function fn3(x) {
    return "oops";
}
function len(x) {
    return x.length;
}
len(""); // OK
len([0]); // OK
// this function can not be called with an argument that can be an array or string as ts can only resolve a function call to a single overload.
len(Math.random() > 0.5 ? "hello" : [0]);
//this can be re-written to union type
function len1(x) {
    return x.length;
}
len1(Math.random() > 0.5 ? "hello" : [0]); //OK
