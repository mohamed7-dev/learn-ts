//how to write types that describe functions

/*##########
Function Type Expression
############*/

/*
# the simplest way to describe any function.
# it uses a syntax similar to arrow function.
# the param name is required, otherwise string means a param named string with any value.
# we can type alias the type expression.
*/

type FuncEx = (a: string) => void;
function greeter(fn: (a: string) => void) {
  fn("Hello, World");
}

function printToConsole(s: string) {
  console.log(s);
}

greeter(printToConsole);

/*##########
Function call signatures
############*/

/*
# functions in js can have props in addition to being callable.
# the type expression syntax does not support declaring props.
# call signatures in object type can solve this issue.
# syntax is different from type expression, it uses : between params and the return value.
*/

type DescribableFunction = {
  description: string;
  (someArg: number): boolean;
};

function doSomething2(fn: DescribableFunction) {
  console.log(fn.description + " returned " + fn(6));
}

function myFunc(someArg: number) {
  return someArg > 3;
}
myFunc.description = "default description";

doSomething2(myFunc);

/*##########
Function Construct Signatures
############*/

/*
# function in js can be called using new, this will create a new object that is why ts called it constructors.
# the syntax uses new keyword infront of the call signature.
*/

//SomeObject is the object returned from the ctor function call.
type SomeConstructor = {
  new (s: string): {
    name: string;
    id: number | string;
  };
};

function fn(ctor: SomeConstructor) {
  return new ctor("hello");
}

//Date object in js can be called using new or without so call and construct signatures can be used to express that.

type DateType = {
  (n: number): string;
  new (s: string): Date;
};
