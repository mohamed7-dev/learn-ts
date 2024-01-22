/*
# indexed access types used to look up specific property on another type.
*/

type Person = { age: number; name: string; alive: boolean };
type Age = Person["age"];

//indexing type is a type itself, so we can combine it with keyof, union types or other types entirely.
type I1 = Person["name" | "age"];
type I2 = Person[keyof Person];
type AliveOrName = "alive" | "name"
type I3 = Person[AliveOrName];

//if we tried to index a prop that does not exist, ts will throw an error 
type I4 = Person["race"]

//we can arbitarily index an array element using number, combined with typeof operator captures the literal types of the element
const MyArray = [
    { name: "Alice", age: 15 },
    { name: "Bob", age: 23 },
    { name: "Eve", age: 38 },
];

type PersonObj = typeof MyArray[number]

type Age2 = typeof MyArray[number]["age"]
//or
type Age3 = PersonObj["age"]

//idexing are only allowed when using types
type Key1 = "age";
type Age4 = PersonObj[Key1]
//using const is not allowed.
const key2 = "age";
type Age5 = PersonObj[key2]
