/*
# conditional types help in describing the relation between inputs and outputs.
*/

//simple example
type Person = {
  name: string;
};

type Example1 = Person extends object ? Person : never;

//conditional types are powerfull when using them with generics

//[1]using overloaded functions
interface IdLabel {
  id: number /* some fields */;
}
interface NameLabel {
  name: string /* other fields */;
}

function createLabel(id: number): IdLabel;
function createLabel(name: string): NameLabel;
function createLabel(nameOrId: string | number): IdLabel | NameLabel;
function createLabel(nameOrId: string | number): IdLabel | NameLabel {
  throw "unimplemented";
}

//[2]using conditional types + generics
type NameOrId<T extends number | string> = T extends number
  ? IdLabel
  : NameLabel;

function createLabel1<T extends number | string>(param: T): NameOrId<T> {
  throw "unimplemented";
}

createLabel1(1);
createLabel1("ali");
createLabel1(Math.random() ? "hello" : 0);

/*############################
Conditional Types Constraints
############################*/

//by default, checking in conditional types will constraint types, just like the type guards.

type MessageOf<T> = T["message"]; //no gurantee that T param is indexed with a prop called message

//we could constraint the type param
type MessageOf1<T extends { message: unknown }> = T["message"];

//if we want to return never if the T param does not have the message prop,
// we need to extract the constraint out and do conitional types checking.
type MessageOf2<T> = T extends { message: unknown } ? T["message"] : never;

interface Email {
  message: string;
}

interface Dog {
  bark(): void;
}

type EmailMessage = MessageOf2<Email>;
type DogMessage = MessageOf2<Dog>;

//Example 2 -> flattening an array
//if the T param is of array type extract the elemnts type using the number indexed access otherwise the return the T param
type Flatten<T> = T extends any[] ? T[number] : T;

type Str = Flatten<string[]>;
type Num = Flatten<number>;

/*############################
Inferring Within Conditional Types
############################*/

/*
# we can use the keyword infer to introduce a new genric param declaratively
# instead of having to digging through the structure of types.
*/

//flatten type can be re-written to
type Flatten1<T> = T extends Array<infer Item> ? Item : T;

//this explains how ReturnType operator works
type GetReturnType<T> = T extends (...args: never[]) => infer Return
  ? Return
  : never;

type Num1 = GetReturnType<() => number>;
type Str1 = GetReturnType<(x: string) => string>;
type bools = GetReturnType<(x: boolean, y: boolean) => boolean[]>;
type void1 = GetReturnType<(x: string, y: string) => void>;

//when inferring from a type with multiple call signatures (overloaded functions), inference is made from the last signature.
declare function stringOrNum(x: string): number;
declare function stringOrNum(x: number): string;
declare function stringOrNum(x: string | number): string | number;

type T1 = ReturnType<typeof stringOrNum>;

/*############################
Distributive Conditional Types
############################*/

//when working with genrics, conditional types become ditributive if we give the generic a union type.
type ToArray<T> = T extends any ? T[] : never;

//ToArray maps over each member
type StrArrOrNumArr = ToArray<string | number>; //type: string[] | number[]

//we can prevent this behavior -> by wrapping both sides of extend in []
type ToArray1<T> = [T] extends [any] ? T[] : never;
type StrArrOrNumArr1 = ToArray1<string | number>; //type: (string | number)[]
