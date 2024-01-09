"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/* Primitive Types
# ts uses the same primitives used in js typeof operator.
*/
const myName = "mohamed";
const myAge = 23;
const isSmart = false;
/*Any
# ts has a special data type called Any, this type considered as an escape hatch.
# using Any will will stop type checking and defaults to the js behavior.
# it is not recommended to use this type unless we need it badly.
# enable noImplicitAny to let ts throw an error when ever we use the any type.
*/
let obj = { x: 0 };
obj.foo(); //no compile error
obj(); //no compile error
const n = obj; //no compile error
/*Type Annotation on Variables
# ts infers the type of a value from it is initializer so we do not need to explicitly annotate the variable unless we need it.
*/
let myFavColor = "blue";
/*Functions -> parameter type annotation
# type annotating the parameters will make ts check for data types of arguments.
# if we did not type annotate the params, they will be of any type by default and ts will only check the count of the arguments.
*/
function sum(num1, num2) {
    return num1 + num2;
}
sum(1, 2);
/*Functions -> return type annotation
# ts infers the return type by default so we do not need to explicitly specify it unless for documentation purpose or persona preference.
# when the function returns promises we need to use the Promise<dataType>;
*/
function getFavoriteNumber() {
    return 26;
}
function fetchNum() {
    return __awaiter(this, void 0, void 0, function* () {
        return 10;
    });
}
/*Functions -> Anonymous functions
# ts infers the type of parameters depending on the context, this is called contextual typing.
# we do not need to explicitly annotate the types of the params as ts will infer them for us.
*/
const myFriends = ["omar", "mohamed", "ahmed"];
myFriends.forEach((s) => {
    console.log(s.toLocaleUpperCase());
});
/*Objects
# if we do not specify the type of a prop, it will be inferred as any.
*/
function pointCoord(pt) {
    console.log(pt.x);
    console.log(pt.y);
}
pointCoord({ x: 10, y: 20 });
/*Objects -> optional props
# in js, accessing a prop that does not exist will return undefined without runtime error.
# we need to use type guarding to check for undefined before using any optional prop to avoid bugs.
*/
function printName(nameObj) {
    var _a;
    //this could crash when running this function if last is not defined
    console.log(nameObj.last);
    //type gurading -> first method
    if (nameObj.last !== undefined) {
        console.log(nameObj.last);
    }
    //type guarding -> second method
    console.log((_a = nameObj.last) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase());
}
printName({ first: "mohamed" });
printName({ first: "mohamed", last: "ahmed" });
/*Union Types
# ts allows building new types from existing ones using a large variety of operators.
# each type in the union is called a union member.
# the value must match one of the union members.
# ts will only allow an operation if it is valid on each member
*/
function printId(id) {
    console.log("Your ID is: " + id);
    console.log();
}
printId("202");
printId(202);
//printId({ x: "200" }); //Error
