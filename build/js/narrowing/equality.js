"use strict";
/*################
Equality narrowing
#################*/
/*
# ts uses equality operaotors to narrow down types.
# the equality narrowing works also for literal types.
*/
function example(x, y) {
    //if x equal to y in value, they should be equal in type as well, that is why the type inferred as string as it is the common data type in both of them.
    if (x === y) {
        // We can now call any 'string' method on 'x' or 'y'.
        x.toUpperCase(); //type: string
        y.toLowerCase();
    }
    else {
        console.log(x); //type: string | number
        console.log(y);
    }
}
function multiplyValue(container, factor) {
    // Remove both 'null' and 'undefined' from the type.
    if (container.value != null) {
        console.log(container.value);
        // Now we can safely multiply 'container.value'.
        container.value *= factor;
    }
}
