/*##########
Function Overloads
############*/

/*
# In TypeScript, we can specify a function that can be called in different ways by writing overload signatures.
# always, define 2 or more overload signatures above implementation signatures.
*/

//this is called overload signatures
function makeDate(timestamp: number): Date;
function makeDate(day: number, month: number, year: number): Date;
//this is called implementation signature
function makeDate(mOrTimeStamp: number, d?: number, y?: number): Date {
    if (d !== undefined && y !== undefined) {
        return new Date(y, mOrTimeStamp, d);
    } else {
        return new Date(mOrTimeStamp)
    }
}
makeDate(12345667);
makeDate(7, 10, 2023);
makeDate(1, 2); //overload signatures expects either 1 or 3 arguments


function fn1(x: string): void;
function fn1() {
    // ...
}
//the signature used to write the function body can’t be “seen” from the outside.
fn1();

/*
# the overload signatures must be match the implementation signature.
*/

// [1] => Argument type isn't right
function fn2(x: boolean): void;
// Argument type isn't right
function fn2(x: string): void;
function fn2(x: boolean) { }

// [2] => Return type isn't right
function fn3(x: string): string;
// Return type isn't right
function fn3(x: number): boolean;
function fn3(x: string | number) {
    return "oops";
}

/*
Writing a good overloaded functions
*/

function len(s: string): number;
function len(arr: any[]): number;
function len(x: any) {
    return x.length;
}

len(""); // OK
len([0]); // OK

// this function can not be called with an argument that can be an array or string as ts can only resolve a function call to a single overload.
len(Math.random() > 0.5 ? "hello" : [0]);

//this can be re-written to union type
function len1(x: string | any[]) {
    return x.length;
}
len1(Math.random() > 0.5 ? "hello" : [0]); //OK
