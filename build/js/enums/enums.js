"use strict";
/*##############
Enums At Runtime
##############*/
//enums are real objects that exists at runtime
var E3;
(function (E3) {
    E3[E3["X"] = 0] = "X";
    E3[E3["Y"] = 1] = "Y";
    E3[E3["Z"] = 2] = "Z";
})(E3 || (E3 = {}));
function f(obj) {
    return obj.X;
}
//enum can be passed as object
f(E3);
/*##################
Enum At Compile Time
##################*/
//even though enums are exist at runtime, when using keyof it doesn't behave as objects so we need to use <keyof typeof>
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["ERROR"] = 0] = "ERROR";
    LogLevel[LogLevel["WARN"] = 1] = "WARN";
    LogLevel[LogLevel["INFO"] = 2] = "INFO";
    LogLevel[LogLevel["DEBUG"] = 3] = "DEBUG";
})(LogLevel || (LogLevel = {}));
/*##############
Reverse Mapping
##############*/
//only numeric enums can be reversed from enum values to enum names.
var Enum;
(function (Enum) {
    Enum[Enum["A"] = 0] = "A";
})(Enum || (Enum = {}));
let a4 = Enum.A;
let nameOfA = Enum[a4]; // "A"
let directions = [
    0 /* Direction4.Up */,
    1 /* Direction4.Down */,
    2 /* Direction4.Left */,
    3 /* Direction4.Right */,
];
const ODirection = {
    Up: 0,
    Down: 1,
    Left: 2,
    Right: 3,
};
0 /* EDirection.Up */;
ODirection.Up;
// Using the enum as a parameter
function walk(dir) { }
function run(dir) { }
walk(2 /* EDirection.Left */);
run(ODirection.Right);
