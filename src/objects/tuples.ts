/*
# tuple is an array which knows exactly how many elements it contains, the position of each item.
# it has not representation in runtime, but it is important to the type system.
*/

type Pair = [string, number];
function doSomething1(pair: Pair) {
  const a = pair[0];
  const b = pair[1];
  // ...
}

doSomething1(["hello", 42]);
doSomething1(["hello", "world"]);

//if we tried to access item that does not exist an error will be emitted
const namesAndStatus: [string, string, boolean] = ["moahmed", "ahmed", true];
console.log(namesAndStatus[3]);

//tuples can be destructured

function doSomething(stringHash: [string, number]) {
  const [inputString, hash] = stringHash;
  console.log(inputString);
  console.log(hash);
}

//simple tuples are just arrays that declare properties for specific indexes,
//and that declare length with a numeric literal type.

interface StringNumberPair {
  // specialized properties
  length: 2;
  0: string;
  1: number;

  // Other 'Array<string | number>' members...
  slice(start?: number, end?: number): Array<string | number>;
}

//tuples can have an optional element which comes after required ones.
//optional elements affect the length
type Either2dOr3d = [number, number, number?];

function setCoordinate(coord: Either2dOr3d) {
  const [x, y, z] = coord;
  console.log(`Provided coordinates had ${coord.length} dimensions`);
}

//tuples can have rest elements of type array/tuple
type StringNumberBooleans = [string, number, ...boolean[]];
type StringBooleansNumber = [string, ...boolean[], number];
type BooleansStringNumber = [...boolean[], string, number];

//ts uses tuples to correspond them to the param lists.
//this comes handy when a function needs to accept variable number of params with minimum required ones.
function readButtonInput(...args: [string, number, ...boolean[]]) {
  const [name, version, ...input] = args;
  // ...
}

/*##############
Readonly Tuples
###############*/

function doSomething3(pair: readonly [string, number]) {
  pair[0] = "hello!";
}

//tuples are meant to be un-modified throughout the code, so annotating it with readonly is a good default.
//ts does that when asserting array as const
let point = [3, 4] as const;

//in this example, the function expects the tuple to be of a mutable type,
//but the point is inferred as a literal readonly tuple type.

function distanceFromOrigin([x, y]: [number, number]) {
  return Math.sqrt(x ** 2 + y ** 2);
}

distanceFromOrigin(point);
