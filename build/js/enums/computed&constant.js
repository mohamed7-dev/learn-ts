"use strict";
//value associated with enum member have to be either a constant or computed.
//values are considered constants if:
//1 -> the first member and has no initializer, it will be assigned 0
var E;
(function (E) {
    E[E["X"] = 0] = "X";
})(E || (E = {}));
//2 -> all members have no initializer
var E1;
(function (E1) {
    E1[E1["X"] = 0] = "X";
    E1[E1["Y"] = 1] = "Y";
    E1[E1["Z"] = 2] = "Z";
})(E1 || (E1 = {}));
//3 -> It does not have an initializer and the preceding enum member was a numeric constant.
var E2;
(function (E2) {
    E2[E2["A"] = 1] = "A";
    E2[E2["B"] = 2] = "B";
    E2[E2["C"] = 3] = "C";
})(E2 || (E2 = {}));
//4 -> enum members initialized with a constant enum expression which is a subset of TypeScript expressions that can be fully evaluated at compile time:
/*what are the enum expressions allowed?
- literal string or numeric enum
- a parenthesized constant enum expression
- reference to previously defined constant enum members.
- one of the +, -, ~ unary operators applied to constant enum expression.
- +, -, *, /, %, <<, >>, >>>, &, |, ^ binary operators with constant enum expressions as operands
*/
//it's a compile time error if an expression is evaluated to NaN or Infinity.
//anything else is considered a computed enum
var FileAccess;
(function (FileAccess) {
    // constant members
    FileAccess[FileAccess["None"] = 0] = "None";
    FileAccess[FileAccess["Read"] = 2] = "Read";
    FileAccess[FileAccess["Write"] = 4] = "Write";
    FileAccess[FileAccess["ReadWrite"] = 6] = "ReadWrite";
    // computed member
    FileAccess[FileAccess["G"] = "123".length] = "G";
})(FileAccess || (FileAccess = {}));
