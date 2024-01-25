"use strict";
/*
# typeof is a js operator used to return the data type in the context of expressions.
*/
console.log(typeof "Hello world");
//ts has a typeof operator that can be used in type context
//typeof is useful when combined with other type operators.
function f() {
    return { x: 6, y: 10 };
}
/*what is ReturnType utility?
# this utility is used to resolve types from the return value of a function.
*/
/*Limitation
# ts limits the sorts of expressions you can use typeof on, only on variable names or their props.
# this prevents confusion, when we think something is executing when it is not.
*/
function msgbox(q) {
    return q;
}
//when we do this we think it is executing,
let shouldContinue;
("Are you sure you want to continue?");
