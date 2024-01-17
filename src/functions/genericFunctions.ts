/*##########
Function Generics
############*/

/*
# when the input and the output have something in common, for instance the input is an array of strings and the output will be an item of type string, in this case we need a way to link them together that is what generics are used for.
# [1] => generics are used to create a link between the input and the output data types.
# [2] => generics are used to create a link bewteen different params.
*/

//this function works fine but it returns any.
function firstElement(arr: any[]) {
    return arr[0];
}

//for more specific type inference use generics instead.
function firstElementGenerics<Type>(arr: Type[]): undefined | Type {
    return arr[0];
}
firstElementGenerics(["name"]);
firstElementGenerics([1]);
firstElementGenerics([]);

//we can use more than one generic type
function map<I, O>(arr: I[], func: (item: I) => O): O[] {
    return arr.map(func)
}
map(["1", "2", "3"], (item) => parseInt(item))

/*
# generics can be constrained to a specific subset of values to limit the kind of types that a type param can accept.
# use extend to constrain the type param to only accept values with length prop on them.
*/
function longest<T extends { length: number }>(a: T, b: T): T {
    if (a.length >= b.length) {
        return a;
    } else {
        return b;
    }
}
longest([1, 2], [2, 3])
longest("ahmed", "ali")
longest(5, 6) //error

//this function promises that the return type is of the same type as the object param but in the else statement it changes.
function minimumLength<Type extends { length: number }>(
    obj: Type,
    minimum: number
): Type {
    if (obj.length >= minimum) {
        return obj;
    } else {
        return { length: minimum };
    }
}

const arr = minimumLength([1, 2, 3], 6) //return : {length: 6}
console.log(arr.slice(0)); //the returned object is not array so slice method is not available on it.

/*
# we can specify the types of the arguments passed to the genric params when calling the function. this is called type arguments.
*/

function combine<Type>(arr1: Type[], arr2: Type[]): Type[] {
    return arr1.concat(arr2);
}
//both arrays must be of the same type matching the Type param
const arr1 = combine([1, 2, 3], ["hello"]);

//instead, specify the type arguments
const arr2 = combine<string | number>([1, 2, 3], ["hello"]);

/*
How to Write a Good Generics
*/

// [1] => when possible, use Type parameter itself rather than constraining it.

function firstElement1<Type>(arr: Type[]) {
    return arr[0];
}

function firstElement2<Type extends any[]>(arr: Type) {
    return arr[0];
}
// a: number (good)
const a = firstElement1([1, 2, 3]);
// b: any (bad) => ts trying to constrain the first element to the any type instead of waiting to resolve the type during a call.
const b = firstElement2([1, 2, 3]);


// [2] => use fewer type parameters

function filter1<Type>(arr: Type[], func: (arg: Type) => boolean): Type[] {
    return arr.filter(func);
}

//type parameter Func doesn’t relate two values so it is not needed
function filter2<Type, Func extends (arg: Type) => boolean>(
    arr: Type[],
    func: Func
): Type[] {
    return arr.filter(func);
}

// [3] => type parameters should appear twice

function greet<Str extends string>(s: Str) {
    console.log("Hello, " + s);
}

//the above function could simply be re-written as type parameters meant to relate types of multiple values
function greetSimple(s: string) {
    console.log("Hello, " + s);
}