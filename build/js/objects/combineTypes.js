"use strict";
/*
Extending Types
*/
const cc1 = {
    color: "red",
    radius: 42,
};
//both getPermission are merged so we need to use typeof operator to narrow down the param type.
const AdminStaff = {
    getPermission: (id) => {
        return (typeof id === "string" ? "admin" : ["admin"]);
    },
};
// In the example below, the name property for the extended type Staff becomes never, since it can’t be both string and number at the same time:
const Harry = { name: "Harry" };
