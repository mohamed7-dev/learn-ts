/*######
Excess Property Checks
########*/

/*
# in ts where and how we define the object is type annotated can make difference in the type system.
# object literals are undergo excess property checking when they are assigned to a new variable or passing them as an arguments.
# if the object literal has a prop that the target type does not have, ts will emit an error.
*/

interface SquareConfig {
    color?: string;
    width?: number;
}

function createSquare(config: SquareConfig): { color: string; area: number } {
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
let mySquare1 = createSquare({ width: 100, opacity: 0.5 } as SquareConfig);

//or a better approach would be to declare index signature on the interface
//this tells ts to ignore the type checking of props other than color and width.
interface SquareConfig {
    color?: string;
    width?: number;
    [propName: string]: any;
}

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
