/*###########################
instanceof operator narrowing
############################*/

/*
# instanceof operator is used to check if a value is a prototype of another value, does the chain of prototypes of value.prototype contains the Date.prototype for instance.
# this useful when we want to check values created by new keyword.
*/
function logValue(x: Date | string) {
  if (x instanceof Date) {
    console.log(x.toUTCString());
  } else {
    console.log(x.toUpperCase());
  }
}
