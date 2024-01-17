/*Rest Params
# we can define functions that take an unbounded number of arguments using rest parameters.
# the syntax is ...
# type annotation must be in on of these forms Array<T>, T[] or tuple
*/

//by default, rest params are inferred as any[]
function multiply(n: number, ...m: number[]) {
    return m.map((x) => n * x);
}
// 'a' gets value [10, 20, 30, 40]
const result = multiply(10, 1, 2, 3, 4);



/*Rest arguments
# we can provide a variable number of arguments from an iterable object (for example, an array) using the spread syntax.
*/

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
array1.push(...array2);

/*Note
# ts assumes that the arrays are mutable.
*/

const args = [8, 5]; //type: number[]
//math.atan2() expects args to be literal numbers not numbers[]
const angle = Math.atan2(...args);

//to solve this assert args with const to transform number[] into a tuple
const args2 = [8, 5] as const;
const angle2 = Math.atan2(...args2);


/*
Parameter Destructuring
*/
type ABC = { a: number; b: number; c: number };
function sum({ a, b, c }: ABC) {
    console.log(a + b + c);
}
sum({ a: 10, b: 3, c: 9 });
