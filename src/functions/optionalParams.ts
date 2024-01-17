/*##########
Function Optional Params
############*/

//optional x param has a type of undefined | number
function f(x?: number) {
    // ...
}


/*##########
Function Params Default
############*/

//now, x has a type of number only
function f1(x = 10) {
    // ...
}


/*##########
Optional Params in callbacks
############*/

//When writing a function type for a callback, never write an optional parameter unless you intend to call the function without passing that argument.

function myForEach(arr: any[], callback: (arg: any, index?: number) => void) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i], i);
    }
}
//when writing index?, the intended behavior is to accept both
myForEach([1, 2, 3], (a) => console.log(a));
myForEach([1, 2, 3], (a, i) => console.log(a, i));

//What this actually means is that callback might get invoked with one argument. In other words, the function definition says that the implementation might look like this:
function myForEach1(arr: any[], callback: (arg: any, index?: number) => void) {
    for (let i = 0; i < arr.length; i++) {
        // I don't feel like providing the index today
        callback(arr[i]);
    }
}

myForEach([1, 2, 3], (a, i) => {
    // 'i' is possibly 'undefined'.
    console.log(i.toFixed());
});

/*Note
# In JavaScript, if you call a function with more arguments than there are parameters, the extra arguments are simply ignored. TypeScript behaves the same way. Functions with fewer parameters (of the same types) can always take the place of functions with more parameters.
*/