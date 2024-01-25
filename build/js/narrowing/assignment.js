"use strict";
/*###########################
Assignment operator narrowing
###########################*/
/*
# when we assign to any variables, ts looks at the right side of the assignment and narrow the left side appropriately.
# assignability always checked agianst the declared type (the type that the variable started with).
*/
let m = Math.random() < 0.5 ? 10 : "hello world!"; //type: string | number
m = 1;
console.log(m); //type: number
m = "goodbye!";
console.log(m); //type: string
m = true; //error: initial type was string | number
