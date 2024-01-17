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

//in js parameters can not be called this, so ts finds a workaround to type annotate <this> in function type.
type User = {
    id: number;
    admin: boolean
}
interface DB {
    filterUsers(filter: (this: User) => boolean): User[];
}

const db = getDB();
//the callback function needs to be a function style not an arrow style
const admins = db.filterUsers(function (this: User) {
    return this.admin;
});