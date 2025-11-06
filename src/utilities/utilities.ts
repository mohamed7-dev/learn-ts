//ts introduces utilities which can be used to transform types.
//utilities are available globally.

/*###########
Awaited<Type>
###########*/
//it it used to model operations like await in async functions, then() or promises, the way that they recursively unwrap Promises.

type A1 = Awaited<Promise<string>>;

type B = Awaited<Promise<Promise<number>>>;

type C1 = Awaited<boolean | Promise<number>>;

/*###########
Partial<Type>
###########*/

//it is used to construct a new type with all props set to optional.
interface ITodo {
  title: string;
  description: string;
}

function updateTodo(todo: ITodo, fieldsToUpdate: Partial<ITodo>) {
  return { ...todo, ...fieldsToUpdate };
}

const todo1 = {
  title: "organize desk",
  description: "clear clutter",
};

const todo2 = updateTodo(todo1, {
  description: "throw out trash",
});

/*###########
Required<Type>
###########*/
//it is used to construct a new type with all props set to required.
interface Props {
  a?: number;
  b?: string;
}

const obj1: Props = { a: 5 };

const obj3: Required<Props> = { a: 5 };

/*###########
Readonly<Type>
###########*/
//it is used to construct a new type with all props set to readonly, preventing assignability.
interface Todo1 {
  title: string;
}

const todo3: Readonly<Todo1> = {
  title: "Delete inactive users",
};

todo3.title = "Hello";
//this utility is useful for type annotating a freezed object created using object.freeze()
declare function freeze2<Type>(obj: Type): Readonly<Type>;

/*###############
Record<Keys,Type>
###############*/
//it is used to construct a new object type whoose keys are the <Keys> and whoose values are <Type>.
//it is useful when we need to map a type to another type.
interface CatInfo {
  age: number;
  breed: string;
}

type CatName = "miffy" | "boris" | "mordred";

const cats: Record<CatName, CatInfo> = {
  miffy: { age: 10, breed: "Persian" },
  boris: { age: 5, breed: "Maine Coon" },
  mordred: { age: 16, breed: "British Shorthair" },
};

cats.boris;

/*#############
Pick<Type,Keys>
#############*/

//it is used to construct a new type by picking the set of props <Keys> from Type.
//Keys can be of type string literal or union
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

type TodoPreview = Pick<Todo, "title" | "completed">;

const todo: TodoPreview = {
  title: "Clean room",
  completed: false,
};
todo;

/*#############
Omit<Type,Keys>
#############*/

//it is used to construct a new type by selecting all props from <Type> except the <Keys>.
//Keys can be of type string literal or union
interface Todo {
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
}

type TodoPreview1 = Omit<Todo, "description">;

const todo4: TodoPreview1 = {
  title: "Clean room",
  completed: false,
  createdAt: 1615544252770,
};

/*##################################
Exclude<Union Type,Excluded Memebrs>
##################################*/
//it is used to construct a new type by excluding <Excluded Memebrs> from <Union Type>.
type T2 = Exclude<string | number | (() => void), Function>;
type Shape12 =
  | { kind: "circle"; radius: number }
  | { kind: "square"; x: number }
  | { kind: "triangle"; x: number; y: number };

type T3 = Exclude<Shape12, { kind: "circle" }>;

/*###################
Extract<Type, Union>
###################*/
//it is used to construct a new type by extracting <Union Types> from <Type>.
type T4 = Extract<string | number | (() => void), Function>;

type Shape13 =
  | { kind: "circle"; radius: number }
  | { kind: "square"; x: number }
  | { kind: "triangle"; x: number; y: number };

type T5 = Extract<Shape13, { kind: "circle" }>;

/*################
NonNullable<Type>
################*/
//it is used to construct a new type excluding null, undefined from it.
type T6 = NonNullable<string | number | undefined>;

type T7 = NonNullable<string[] | null | undefined>;

/*#############
Parameters<Type>
#############*/
//Constructs a tuple type from the types used in the parameters of a function type.
//for overloaded functions, type inference will be on the last signature.

type T8 = Parameters<() => string>;
type T9 = Parameters<(s: string) => void>;
type T10 = Parameters<<T>(s: T) => T>;
declare function f1(arg: { a: number; b: string }): void;
type T11 = Parameters<typeof f1>;
type T12 = Parameters<any>;
type T13 = Parameters<never>;
type T14 = Parameters<string>;
type T15 = Parameters<Function>;

/*#########################
ConstructorParameters<Type>
##########################*/
//Constructs a tuple or array type from the types used in the parameters of a constructor function type.
//for overloaded functions, type inference will be on the last signature.

type T16 = ConstructorParameters<ErrorConstructor>;
type T17 = ConstructorParameters<FunctionConstructor>;
type T18 = ConstructorParameters<RegExpConstructor>;
class C4 {
  constructor(a: number, b: string) {}
}
type T19 = ConstructorParameters<typeof C4>;

type T20 = ConstructorParameters<any>;

type T21 = ConstructorParameters<Function>;

/*##############
ReturnType<Type>
##############*/
//Constructs a type consisting of the return type of function.
//for overloaded functions, type inference will be on the last signature.
declare function f2(): { a: number; b: string };
type T22 = ReturnType<typeof f2>;
type T23 = ReturnType<string>;
type T24 = ReturnType<Function>;

/*##############
InstanceOf<Type>
##############*/
//Constructs a type consisting of the instance type of a constructor function.
class C5 {
  x = 0;
  y = 0;
}

type T25 = InstanceType<typeof C5>;

/*#####################
ThisParameterType<Type>
#####################*/
//extract the type of this parameter of a fcuntion.
//it infers unknown if the function has no this parameter.
function toHex(this: Number) {
  return this.toString(16);
}

function numberToString(n: ThisParameterType<typeof toHex>) {
  return toHex.apply(n);
}

/*#####################
OmitThisParameter<Type>
#####################*/
//removes the type of this param from Type.
//If Type has no explicitly declared this parameter, the result is simply Type.
//Otherwise, a new function type with no this parameter is created from Type.
//Generics are erased and only the last overload signature is propagated into the new function type.
function toHex1(this: Number) {
  return this.toString(16);
}

const fiveToHex: OmitThisParameter<typeof toHex1> = toHex.bind(5);

console.log(fiveToHex());

/*#################################
Intrinsic String Manipulation Types
##################################*/

//Uppercase<StringType>
type Greeting = "Hello, world";
type ShoutyGreeting = Uppercase<Greeting>;

type ASCIICacheKey<Str extends string> = `ID-${Uppercase<Str>}`;
type MainID = ASCIICacheKey<"my_app">;

//Lowercase<StringType>
type Greeting1 = "Hello, world";
type QuietGreeting = Lowercase<Greeting>;

type ASCIICacheKey1<Str extends string> = `id-${Lowercase<Str>}`;
type MainID1 = ASCIICacheKey1<"MY_APP">;

//Capitalize<StringType>
type LowercaseGreeting = "hello, world";
type Greeting2 = Capitalize<LowercaseGreeting>;

//Uncapitalize<StringType>
type UppercaseGreeting = "HELLO WORLD";
type UncomfortableGreeting = Uncapitalize<UppercaseGreeting>;
