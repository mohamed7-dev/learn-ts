"use strict";
//ts introduces utilities which can be used to transform types.
//utilities are available globally.
function updateTodo(todo, fieldsToUpdate) {
    return { ...todo, ...fieldsToUpdate };
}
const todo1 = {
    title: "organize desk",
    description: "clear clutter",
};
const todo2 = updateTodo(todo1, {
    description: "throw out trash",
});
const obj1 = { a: 5 };
const obj3 = { a: 5 };
const todo3 = {
    title: "Delete inactive users",
};
todo3.title = "Hello";
const cats = {
    miffy: { age: 10, breed: "Persian" },
    boris: { age: 5, breed: "Maine Coon" },
    mordred: { age: 16, breed: "British Shorthair" },
};
cats.boris;
const todo = {
    title: "Clean room",
    completed: false,
};
todo;
const todo4 = {
    title: "Clean room",
    completed: false,
    createdAt: 1615544252770,
};
class C4 {
    constructor(a, b) { }
}
/*##############
InstanceOf<Type>
##############*/
//Constructs a type consisting of the instance type of a constructor function.
class C5 {
    constructor() {
        this.x = 0;
        this.y = 0;
    }
}
/*#####################
ThisParameterType<Type>
#####################*/
//extract the type of this parameter of a fcuntion.
//it infers unknown if the function has no this parameter.
function toHex() {
    return this.toString(16);
}
function numberToString(n) {
    return toHex.apply(n);
}
/*#####################
OmitThisParameter<Type>
#####################*/
//removes the type of this param from Type.
//If Type has no explicitly declared this parameter, the result is simply Type.
//Otherwise, a new function type with no this parameter is created from Type.
//Generics are erased and only the last overload signature is propagated into the new function type.
function toHex1() {
    return this.toString(16);
}
const fiveToHex = toHex.bind(5);
console.log(fiveToHex());
