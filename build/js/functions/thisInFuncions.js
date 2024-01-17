"use strict";
/*
# ts infers what this means in a function via code flow analysis.
*/
//in this context, this refers to the object user
const user = {
    id: 123,
    admin: false,
    becomeAdmin: function () {
        this.admin = true;
    },
};
const db = getDB();
//the callback function needs to be a function style not an arrow style
const admins = db.filterUsers(function () {
    return this.admin;
});
