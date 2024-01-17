/*
# void, object, unknown, function, never => can be used any where but they are commonly used in the context of functions.
*/

/*######
Void
#######*/

/*
# void is explicitly returned when the function does not return anything. 
# void is not undefined in the context of ts.
*/

// the inferred type is void
function noop() {
    return;
}

/*######
object
#######*/

/*
# in ts object type represents any non-primitive value.
# it is not the same as Object global type which is never used.
# it is not the same as empty object {}.
*/

/*
# functions are of type object in js, they have Object.ProtoType in their prototype chain and they have props so in ts functions are of type object, too.
*/

/*######
unknown
#######*/

/*
# unknown type represents any value.
# similar to any type, but it can not permit any operation on the unknown value.
*/

function f1(a: any) {
    a.b(); // OK
}

function f2(a: unknown) {
    //   'a' is of type 'unknown'.
    a.b();
}

// unknown can be used to describe a return value of unknown type.

function safeParse(s: string): unknown {
    return JSON.parse(s);
}

// Need to be careful with 'obj'!
const obj2 = safeParse(someRandomString);


/*######
never
#######*/

/*
# never is returned when throwing an exception that terminates the app.
# also, it is inferred when narrowing down a union to the level of no other types are left
*/

function fail(msg: string): never {
    throw new Error(msg);
}

function fn(x: string | number) {
    if (typeof x === "string") {
        // do something
    } else if (typeof x === "number") {
        // do something else
    } else {
        x; // has type 'never'!
    }
}

/*######
Function
#######*/

/*
# this type is used to describe methods available on all function values in js.
# it is better avoided as the function is untyped and the return value is any so use type expression or any other way.
# to accept an arbitrary function but don’t intend to call it () => void is much safer.
*/