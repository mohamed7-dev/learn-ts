"use strict";
//starting from es6 and above symbols are a primitive data type.
//they can be called using Symbol constructor
/* Symbols are:
# unique
# immutable
# valid as object keys.
# valid for naming dynamic class members.
*/
//example 1 -> symbols are unique, they can't be comparable
let sym2 = Symbol("key");
let sym3 = Symbol("key");
console.log(sym2 === sym3); //false
//example 2 -> symbols as object keys
const sym = Symbol();
let obj5 = {
    [sym]: "value",
};
console.log(obj5[sym]); // "value"
//Example 3 -> computed class members
const getClassNameSymbol = Symbol();
class C6 {
    [getClassNameSymbol]() {
        return "C";
    }
}
let c6 = new C6();
let className = c6[getClassNameSymbol](); // "C"
/*############
unique symbols
############*/
/* declare unique symbol using on of:
# Symbol()
# Symbol.for()
# explicit type declaration using <unique symbol>
*/
//unique symbol is only allowed on const declarations and readonly static properties.
let sym4 = Symbol();
let sym6 = sym5;
// Also works.
class C7 {
}
C7.StaticSymbol = Symbol();
