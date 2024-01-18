/*#############
Generic Objects
##############*/

/*
# generic object types act as a template where Type is a placeholder that will get replaced with some other type.
*/

//this means A Box of <Type> is something whoose content have type <Type>
interface IBox<Type> {
  contents: Type;
}

//also, type alias can be generic
type Box<Type> = {
  contents: Type;
};

//type aliases can be used to create generic helper types
type OrNull<Type> = Type | null;
type OneOrMany<Type> = Type | Type[];
type OneOrManyOrNull<Type> = OrNull<OneOrMany<Type>>;
type OneOrManyOrNullStrings = OneOrManyOrNull<string>;

//instead of defining overloads for each box Type, we could combine them with a generic function
function setContents<Type>(box: Box<Type>, newContents: Type) {
  box.contents = newContents;
}

/*########
Array
#########*/

//array type annotation in ts is a generic object type

function doSomething(value: Array<string>) {
  // ...
}
//string[] is the same as Array<string>
let myArray3: string[] = ["hello", "world"];
// either of these work!
doSomething(myArray3);
doSomething(new Array("hello", "world"));

/*#############
Readonly Array
##############*/

/*
# this is a special type that describes arrays that shouldn't be changed.
# it deson't imply any meaning in runtime, it tells us we’re not meant to change the contents at all.
*/

//readonly string[] is the same as ReadonlyArray<string>
function doStuff(values: ReadonlyArray<string>) {
  // We can read from 'values'...
  const copy = values.slice();
  console.log(`The first value is ${values[0]}`);
  // ...but we can't mutate 'values'.
  values.push("hello!");
}

//readonly arrays unlike the readonly modifier, assignability is not bi-directional between regular arrays and ReadonlyArrays
let x1: readonly string[] = [];
let y1: string[] = [];

x1 = y1;
y1 = x1;
