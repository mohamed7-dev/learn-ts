//object is considered iterable if it has implementation of Symbol.iterator method.
//when it's called it returns values to iterate on.

/*################
Iterable Interface
################*/

//Iterable is an interface which we can use to annotate array, string, map, set, Int32Array, Uint32Array.
function toArray<X>(xs: Iterable<X>): X[] {
  return [...xs];
}

/*###############
for..of statement
###############*/
//it can be used to iterate on iterable objects to return values by invoking Symbol.iterator
let someArray = [1, "string", false];
for (let entry of someArray) {
  console.log(entry); // 1, "string", false
}

/*###############
for..in statement
###############*/
//it can be used to iterate on any iterable object returning its keys.

let list = [4, 5, 6];
//if for..in used with arrays, it returns the numeric index of the array.
for (let i in list) {
  console.log(i); // "0", "1", "2",
}
for (let i of list) {
  console.log(i); // 4, 5, 6
}

/*#############
Code Generation
#############*/
//when we set the target to es5 and earlier engines, using for..of statement on a non Array type is not allowed so this code:
let numbers = [1, 2, 3];
for (let num of numbers) {
  console.log(num);
}

//will be generated as
for (var _i = 0; _i < numbers.length; _i++) {
  var num = numbers[_i];
  console.log(num);
}
