/*
# generics are used to create re-usable components, so we can consume them with different types.
*/

/*#########
Hello world of generics
###########*/

//think of this function as what echo does, certainly, this is a generic function, but it is not giving info about the types.
function identity(arg: any): any {
  return arg;
}

//we need to capture the type of the arg and use it to denote the return type
function identity1<Type>(arg: Type): Type {
  return arg;
}

//we can call this function in two ways:
let output = identity1<string>("myString"); //better
//or -> type inference
let output1 = identity1("myString");

/*#########
Working with generics
###########*/

/*
# when using generics, the compiler enforce that we handle the generic type inside the function correctly,
# so we need to understand that the generic param could be of any type and all types.
*/

function loggingIdentity<Type>(arg: Type): Type {
  //some data types such as number does not have length prop
  console.log(arg.length);
  return arg;
}

//this would work if we constrained the generic type
function loggingIdentity1<Type>(arg: Type[]): Type[] {
  //now, arrays always have length prop
  console.log(arg.length);
  return arg;
}

/*############
Generic Types
#############*/

/*
# type annotating genric functions is similar to non-generic functions using type expression, call signature or interface
*/

//type expression
let myIdentity: <T>(arg: T[]) => T[] = loggingIdentity1;

//call signature
let myIdentity1: { <T>(arg: T[]): T[] } = loggingIdentity1;

//genric interface
interface ILoggingIdentityFunc {
  <T>(arg: T[]): T[];
}
let myIdentity2: ILoggingIdentityFunc = loggingIdentity1;

//we can move the type param to be the param of the whole interface
interface ILoggingIdentityFunc2<Type> {
  (arg: Type[]): Type[];
}
let myIdentity3: ILoggingIdentityFunc2<number> = loggingIdentity1;

/*############
Generic Constraint
#############*/

//by default, generic params expects any type and all types, sometimes we need to instruct
// the type param to only accepts a subset of types which satisfy the constraint.

interface Lengthwise {
  length: number;
}

function loggingIdentity3<Type extends Lengthwise>(arg: Type): Type {
  console.log(arg.length); // Now we know it has a .length property, so no more error
  return arg;
}
//number does not have .length prop
loggingIdentity3(3);
loggingIdentity3({ length: 10, value: 3 });

//we can use type params to constraint generics
function getProp<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

let x = { a: 1, b: 2, c: 3, d: 4 };

getProp(x, "a");
//type of key arg constrained to keys of object x
getProp(x, "m");

/*############
Generic Parameter Default
#############*/

//generic type params can have default types, this makes specifying type argument optional

function create<T extends HTMLElement = HTMLDivElement, U = T[]>(
  element?: T,
  children?: U,
) {
  return { element, children };
}

const div = create();

const p = create(new HTMLParagraphElement());
