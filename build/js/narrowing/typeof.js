"use strict";
/*#########################
narrowing -> typeof operator
##########################*/
/*
# typeof operator returns basic info about data types such as string, number, boolean, undefined, object, function, symbol and bigint. notice that typeof operator does not have null type as null is of object type in js.
# to check for the null value we need to do what is called truthiness narrowing.
*/
function printAll(strs) {
    if (typeof strs === "object") {
        for (const s of strs) {
            //strs could be null
            console.log(s);
        }
    }
    else if (typeof strs === "string") {
        console.log(strs);
    }
    else {
        // do nothing
    }
}
