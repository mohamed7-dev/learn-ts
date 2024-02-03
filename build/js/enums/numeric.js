"use strict";
/*What is enums?
# enums allow developers to define set of constants.
*/
//numeric enums are incremented automatically.
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction[Direction["Left"] = 3] = "Left";
    Direction[Direction["Right"] = 4] = "Right";
})(Direction || (Direction = {}));
//if we don't specify an initializer, it increments from 0
var Direction2;
(function (Direction2) {
    Direction2[Direction2["Up"] = 0] = "Up";
    Direction2[Direction2["Down"] = 1] = "Down";
    Direction2[Direction2["Left"] = 2] = "Left";
    Direction2[Direction2["Right"] = 3] = "Right";
})(Direction2 || (Direction2 = {}));
//using enum
console.log(Direction.Up);
//enum can declare a type.
const val = Direction.Up;
//numeric members need to be first or have to come after numeric initialized with numeric constants or other constant enum members.
//not allowed
var E;
(function (E) {
    E[E["A"] = getSomeValue()] = "A";
    E[E["B"] = void 0] = "B";
})(E || (E = {}));
