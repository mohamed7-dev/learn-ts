"use strict";
/*
# indexed access types used to look up specific property on another type.
*/
//we can arbitarily index an array element using number, combined with typeof operator captures the literal types of the element
const MyArray = [
    { name: "Alice", age: 15 },
    { name: "Bob", age: 23 },
    { name: "Eve", age: 38 },
];
//using const is not allowed.
const key2 = "age";
