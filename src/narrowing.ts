/*##########
Narrowing & type guard
############*/

/*
# ts overlays type analysis on js runtime control flow like if/else - ternaies - loops - truthiness check.
# for instance, within if/else we use typeof operator, ts understands that this is a type guard.
# the process of refining types to more specific ones is called narrowing.
*/

//this is called control flow analysis
function padLeft(padding: number | string, input: string) {
  if (typeof padding === "number") {
    return " ".repeat(padding) + input; //type: number
  }
  return padding + input; //type: string
}

/*##########
narrowing -> typeof operator
############*/

/*
# typeof operator returns basic info about data types such as string, number, boolean, undefined, object, function, symbol and bigint. notice that typeof operator does not have null type as null is of object type in js.
# to check for the null value we need to do what is called truthiness narrowing.
*/

function printAll(strs: string | string[] | null) {
  if (typeof strs === "object") {
    for (const s of strs) {
      //strs could be null
      console.log(s);
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  } else {
    // do nothing
  }
}

/*##########
narrowing -> truthinness narrowing
############*/

/*
# in js any condition expression gets coerced to boolean first.
# falsy values -> 0 , "" , undefined , null , NaN , 0n
# any other values gets coerced to true.
*/

function getUsersOnlineMessage(numUsersOnline: number) {
  //js coerce the number before evaluation
  if (numUsersOnline) {
    return `There are ${numUsersOnline} online now!`;
  }
  return "Nobody's here. :(";
}

function printAllNoError(strs: string | string[] | null) {
  if (strs && typeof strs === "object") {
    for (const s of strs) {
      console.log(s);
    }
  } else if (typeof strs === "string") {
    console.log(strs);
  }
}

/*
# to coerce data to boolean we have two methods:
@@Boolean() -> this narrows the data type to a generic boolean.
@@!! -> this has the advantage of narrowing the data type to a boolean literal.
*/

Boolean("hello"); //type: boolean,  value: true
!!"hello"; //type: true, value: true

/*
# truthiness checking on primitives can often be error prone. looking at the printAllBad function below will reveal some issues, first we are not handling the empty string state and ts does not have does not error at all because value is not handled in this case. linter could help in this situation.
*/

function printAllBad(strs: string | string[] | null) {
  // !!!!!!!!!!!!!!!!
  //  DON'T DO THIS!
  //   KEEP READING
  // !!!!!!!!!!!!!!!!
  if (strs) {
    if (typeof strs === "object") {
      for (const s of strs) {
        console.log(s);
      }
    } else if (typeof strs === "string") {
      console.log(strs);
    }
  }
}

/*
# Boolean negations with ! filter out from negated branches.
*/
function multiplyAll(
  values: number[] | undefined,
  factor: number
): number[] | undefined {
  if (!values) {
    return values; //since ! is used to check the truthinness -> type is inferred as undefined(falsy state).
  } else {
    return values.map((x) => x * factor);
  }
}

/*##########
Equality narrowing
############*/

/*
# ts uses equality operaotors to narrow down types.
# the equality narrowing works also for literal types.
*/

function example(x: string | number, y: string | boolean) {
  //if x equal to y in value, they should be equal in type as well, that is why the type inferred as string as it is the common data type in both of them.
  if (x === y) {
    // We can now call any 'string' method on 'x' or 'y'.
    x.toUpperCase(); //type: string

    y.toLowerCase();
  } else {
    console.log(x); //type: string | number

    console.log(y);
  }
}

/*
# when using loose equality, checking for null values will not only check for nullish values but also for undefined values and this also applies to the == undefined.
*/

interface Container {
  value: number | null | undefined;
}

function multiplyValue(container: Container, factor: number) {
  // Remove both 'null' and 'undefined' from the type.
  if (container.value != null) {
    console.log(container.value);

    // Now we can safely multiply 'container.value'.
    container.value *= factor;
  }
}

/*##########
in operator narrowing
############*/

/*
# in operator is used to check if an object or its prototype chain has a specific property.
# ts uses in operator to narrow down types.
*/

type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    return animal.swim();
  }

  return animal.fly();
}

/*
# optional props will exist on both sides of narrowing
*/

type Human = { swim?: () => void; fly?: () => void };

function moveHuman(animal: Fish | Bird | Human) {
  if ("swim" in animal) {
    animal;
  } else {
    animal;
  }
}

/*##########
instanceof operator narrowing
############*/

/*
# instanceof operator is used to check if a value is a prototype of another value, does the chain of prototypes of value.prototype contains the Date.prototype for instance.
# this useful when we want to check values created by new keyword.
*/
function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toUTCString());
  } else {
    console.log(x.toUpperCase());
  }
}

/*##########
Assignment operator narrowing
############*/

/*
# when we assign to any variables, ts looks at the right side of the assignment and narrow the left side appropriately.
# assignability always checked agianst the declared type (the type that the variable started with).
*/

let m = Math.random() < 0.5 ? 10 : "hello world!"; //type: string | number
m = 1;
console.log(m); //type: number
m = "goodbye!";
console.log(m); //type: string
m = true; //error: initial type was string | number

/*##########
Type predicates narrowing
############*/

/*
# type predicates is useful when we need full control over how types change throughout the code.
# syntax -> <parameter> is <type>
*/

//use defined type guard
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

let pet = getSmallPet();
//everytime isFish is used, ts will narrow down the type of the variable to the predifned type predication.
if (isFish(pet)) {
  pet.swim();
} else {
  pet.fly();
}

//use isFish to filter an array
const zoo: (Fish | Bird)[] = [getSmallPet(), getSmallPet(), getSmallPet()];
const underWater1: Fish[] = zoo.filter(isFish);
// or, equivalently
const underWater2: Fish[] = zoo.filter(isFish) as Fish[];

// The predicate may need repeating for more complex examples
const underWater3: Fish[] = zoo.filter((pet): pet is Fish => {
  if (pet.name === "sharkey") return false;
  return isFish(pet);
});

/*##########
Disciminated union
############*/

/*
# When every type in a union contains a common property with literal types, TypeScript considers that to be a discriminated union, and can narrow out the members of the union
*/

interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

type Shape = Circle | Square;

function getArea(shape: Shape) {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius ** 2;
  }
}
//the same check works with switch statement
function getArea2(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;

    case "square":
      return shape.sideLength ** 2;
  }
}

/*##########
Never type
############*/

/*
# when narrowing, reducing the options of a union to the level where there is nothing left, the type will be never to represent the state that shouldn't exist.
# never type is assiganable to any type but no type is assignable to never (except never itself).
# using with never with narrowing is useful in checking exhaustive checking in switch statments.
*/

//when assigning the shape variable to never, no error will be emerged if all cases are handled.
function getArea3(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

//but this will throw an error
interface Triangle {
  kind: "triangle";
  sideLength: number;
}

type Shape2 = Circle | Square | Triangle;
function getArea4(shape: Shape2) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

/*##########
Control Flow Analysis
############*/

/*
# the analysis of code based on rechability is called control flow analysis.
# ts uses this flow analysis to narrow types as it encounters type guards and assignments. When a variable is analyzed, control flow can split off and re-merge over and over again.
*/

function example2() {
  let x: string | number | boolean;

  x = Math.random() < 0.5;

  console.log(x); //type: boolean

  if (Math.random() < 0.5) {
    x = "hello";
    console.log(x); //type: string
  } else {
    x = 100;
    console.log(x); //type: number
  }

  return x; //type: string | number
}
