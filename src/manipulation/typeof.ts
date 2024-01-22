/*
# typeof is a js operator used to return the data type in the context of expressions.
*/

console.log(typeof "Hello world");

//ts has a typeof operator that can be used in type context
//typeof is useful when combined with other type operators.

function f() {
    return { x: 6, y: 10 }
}
//f refers to a value not a type, typeof operator solves this issue.
type P = ReturnType<typeof f>

/*what is ReturnType utility?
# this utility is used to resolve types from the return value of a function.
*/

/*Limitation
# ts limits the sorts of expressions you can use typeof on, only on variable names or their props.
# this prevents confusion, when we think something is executing when it is not.
*/
function msgbox(q: string) {
    return q
}
//when we do this we think it is executing,
let shouldContinue: typeof msgbox("Are you sure you want to continue?");

//but, we mean this
type Msg = ReturnType<typeof msgbox>