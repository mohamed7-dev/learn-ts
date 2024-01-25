"use strict";
/*#################################
narrowing -> truthinness narrowing
#################################*/
/*
# in js any condition expression gets coerced to boolean first.
# falsy values -> 0 , "" , undefined , null , NaN , 0n
# any other values gets coerced to true.
*/
function getUsersOnlineMessage(numUsersOnline) {
    //js coerce the number before evaluation
    if (numUsersOnline) {
        return `There are ${numUsersOnline} online now!`;
    }
    return "Nobody's here. :(";
}
function printAllNoError(strs) {
    if (strs && typeof strs === "object") {
        for (const s of strs) {
            console.log(s);
        }
    }
    else if (typeof strs === "string") {
        console.log(strs);
    }
}
/*
  # to coerce data to boolean we have two methods:
  @@Boolean() -> this narrows the data type to a generic boolean.
  @@!! -> this has the advantage of narrowing the data type to a boolean literal.
  */
Boolean("hello"); //type: boolean,  value: true
!!"hello"; //type: true, value: true
/*
  # truthiness checking on primitives can often be error prone. looking at the printAllBad function below will reveal some issues, first we are not handling the empty string state and ts does not have does not error at all because value is not handled in this case. linter could help in this situation.
  */
function printAllBad(strs) {
    // !!!!!!!!!!!!!!!!
    //  DON'T DO THIS!
    //   KEEP READING
    // !!!!!!!!!!!!!!!!
    if (strs) {
        if (typeof strs === "object") {
            for (const s of strs) {
                console.log(s);
            }
        }
        else if (typeof strs === "string") {
            console.log(strs);
        }
    }
}
/*
  # Boolean negations with ! filter out from negated branches.
  */
function multiplyAll(values, factor) {
    if (!values) {
        return values; //since ! is used to check the truthinness -> type is inferred as undefined(falsy state).
    }
    else {
        return values.map((x) => x * factor);
    }
}
