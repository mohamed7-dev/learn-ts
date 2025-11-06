/* Primitive Types
# ts uses the same primitives used in js typeof operator.
*/
const myName: string = "mohamed";
const myAge: number = 23;
const isSmart: boolean = false;

/*Any
# ts has a special data type called Any, this type considered as an escape hatch.
# using Any will stop type checking and defaults to the js behavior.
# it is not recommended to use this type unless we need it badly.
# enable noImplicitAny to let ts throw an error when ever we use the any type.
*/
let obj: any = { x: 0 };
obj.foo(); //no compile error
obj(); //no compile error
const n: number = obj; //no compile error

/*Type Annotation on Variables
# ts infers the type of a value from it is initializer so we do not need to explicitly annotate the variable unless we need it.
*/

let myFavColor: string = "blue";

/*Functions -> parameter type annotation
# type annotating the parameters will make ts check for data types of arguments.
# if we did not type annotate the params, they will be of any type by default and ts will only check the count of the arguments.
*/
function sumNums(num1: number, num2: number) {
  return num1 + num2;
}
sumNums(1, 2);

/*Functions -> return type annotation
# ts infers the return type by default so we do not need to explicitly specify it unless for documentation purpose or persona preference.
# when the function returns promises we need to use the Promise<dataType>;
*/
function getFavoriteNumber(): number {
  return 26;
}
async function fetchNum(): Promise<number> {
  return 10;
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
function pointCoord(pt: { x: number; y: number }) {
  console.log(pt.x);
  console.log(pt.y);
}
pointCoord({ x: 10, y: 20 });

/*Objects -> optional props
# in js, accessing a prop that does not exist will return undefined without runtime error.
# we need to use type guarding to check for undefined before using any optional prop to avoid bugs.
*/
function printName(nameObj: { first: string; last?: string }) {
  //this could crash when running this function if last is not defined
  console.log(nameObj.last);
  //type gurading -> first method
  if (nameObj.last !== undefined) {
    console.log(nameObj.last);
  }
  //type guarding -> second method
  console.log(nameObj.last?.toLocaleLowerCase());
}
printName({ first: "mohamed" });
printName({ first: "mohamed", last: "ahmed" });

/*Union Types
# ts allows building new types from existing ones using a large variety of operators.
# each type in the union is called a union member.
# the value must match one of the union members.
# ts will only allow an operation if it is valid on each member.
# to solve this problem, use type narrowing.
*/
function printId(id: number | string | number[]) {
  //Error: operation must be valid on all members
  console.log(id.toUpperCase());
  //solution -> type narrowing
  if (typeof id === "string") {
    console.log(id.toUpperCase()); //id:string
  } else if (Array.isArray(id)) {
    console.log(id.join()); //id:number[]
  } else {
    console.log(id); //id:number
  }
}

printId("202");
printId(202);
printId({ x: "200" }); //Error

/*Type Alias
# type alias can be used to define types of props of an object.
# it is good for re-usability.
*/
type ID = string | number | number[];
type NameObj = { first: string; last: string };

/*Interface
# interfaces are much like type aliases.
# they can be extended.
# they can not be used to alias a union type or literal types
# use Interfaces untill we need type alias
*/

interface INameObj {
  first: string;
  last: string;
}

/*Type Assertion
# if we used type assertion, ts assumes we know more info, so there will not be null checking if the value is null.
# <angleBracketSyntax> is not valid in .tsx file.
# ts only allows type assertions which convert to a more specific or less specific version of a type, this prevents the impossible coercion.
# to escape this strict default, first, assert to any or unknown then, to the desired type.
*/

const myImage = document.getElementById("myImg") as HTMLImageElement;
const myImage1 = <HTMLImageElement>document.getElementById("myImg");

const x2 = "hello" as number; //Error -> impossible coercion
const y = "hello" as any as number; //escape

/*Literal Types
# literal types can be string , numbers , boolean.
# literal types can be combined with other types.
# literal types are not useful unless we combine them with union types.
*/
type hello = "hello";
let z: hello = "hello";
// OK
z = "hello";
// ...
z = "howdy";

type Alignment = "left" | "right" | "center";
interface IAligenment {
  side: Alignment;
}
type AlignStrOrObj = IAligenment | Alignment;
function printText(s: string, alignment: AlignStrOrObj) {
  console.log(s, alignment);
}
printText("Hello, world", "left");
printText("Hello, world", { side: "left" });
printText("G'day, mate", "centre"); //typo

/*Literal Inference
# when initializing a variable with an object, ts assumes that each prop could then be updated so the type inference is generic types like number or string not a literal type.
# types in ts determines the read and write of the variable.
*/
const counterObj = { counter: 0 };
const isIncrementing = true;
if (isIncrementing) {
  counterObj.counter = 1;
}

/*
# req.method is inferred as string not a literal type.
# ts does this to prevent possible re-assigning of the req.method between the req and the handleRequest().
# use either one of the solutions below to convert the object props into literal types.
# const -> converts all object props types to literal types.
*/
declare function handleRequest(url: string, method: "GET" | "POST"): void;
const req = { url: "https://example.com", method: "GET" };
handleRequest(req.url, req.method);
//solution 1
const req1 = { url: "https://example.com", method: "GET" as "GET" };
handleRequest(req.url, req1.method as "GET");
//solution 2
const req2 = { url: "https://example.com", method: "GET" } as const;
handleRequest(req.url, req2.method);

/*Non null assertion operator (!)
# when strictNullChecks is on, we need to explicitly check for null/undefined value.
# ts has its own operaotor to assert the value is not a null / undefined without explicit type checking.
*/
function liveDangerously(x?: number | null) {
  // No error
  console.log(x!.toFixed());
}

/* less commonly used types -> bigint , symbol
# bigint -> used to represent very large integers.
# symbol -> used to create a globally unique reference via the function Symbol().
*/

// Creating a bigint via the BigInt function
const oneHundred: bigint = BigInt(100);

// Creating a BigInt via the literal syntax
const anotherHundred: bigint = 100n;
