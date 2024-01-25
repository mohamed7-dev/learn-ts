"use strict";
/*
# ts uses the same js template literal syntax.
*/
const person = makeWatchedObject({
    firstName: "Saoirse",
    lastName: "Ronan",
    age: 26,
});
person.on("firstNameChanged", () => { });
person.on("firstName", () => { });
person.on("frstNameChanged", () => { });
const person1 = makeWatchedObject1({
    firstName: "Saoirse",
    lastName: "Ronan",
    age: 26,
});
person1.on("firstNameChanged", (newName) => {
    console.log(`new name is ${newName.toUpperCase()}`);
});
person1.on("ageChanged", (newAge) => {
    if (newAge < 0) {
        console.warn("warning! negative age");
    }
});
/*Notes
1- in the prev example, we made on() a generic method.
2- when use calls with string "firstNameChanged", ts will try to infer the right type for the <key>.
3- to do that, ts will match the key against the content before changed and infer the string "firstName".
4- once ts figures that out, on() method can fetch the type of firstName on the original object.
5- then it annotate the type with string.
*/
