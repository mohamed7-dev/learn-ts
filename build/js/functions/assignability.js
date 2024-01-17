"use strict";
/*
# Contextual typing with a return type of void does not force functions to not return something.
# function with void type can return any value but they will be ignored
*/
const func = () => {
    return true;
};
const func2 = () => true;
const func3 = function () {
    return true;
};
//when we assign return value to a variable, they will retain the same void type
const v1 = func();
const v2 = func2();
const v3 = func3();
//this behavior exists to permit Array.prototype.push with return type of number to be passed as a callback to Array.prototype.forEach which expects a callback to return void.
const src = [1, 2, 3];
const dst = [0];
src.forEach((el) => dst.push(el)); //valid
// when a literal function definition has a void return type, that function must not return anything.
// [@ts-expect-error] supresses the error
function f2() {
    // @ts-expect-error
    return true;
}
