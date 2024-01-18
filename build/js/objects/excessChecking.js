"use strict";
/*######
Excess Property Checks
########*/
function createSquare(config) {
    return {
        color: config.color || "red",
        area: config.width ? config.width * config.width : 20,
    };
}
//in js this will fail silently.
let mySquare = createSquare({ colour: "red", width: 100 });
/*@@@@@
the following workarounds are not recommended, as a better approach refactor some of the type declarations.
@@@@@@@*/
//as a workaround, assert the object literal type (when we know better than ts)
let mySquare1 = createSquare({ width: 100, opacity: 0.5 });
//or assign the object literal to a new variable
//this will not undergo excess checking as long as the object has a prop in common with the target type.
/*$$$$$$$$$$$
not recommended
$$$$$$$$$$$$$*/
let squareOptions = { colour: "red", width: 100 };
let mySquare2 = createSquare(squareOptions);
let squareOptions2 = { colour: "red" };
//this should emit an error
let mySquare3 = createSquare(squareOptions2);
