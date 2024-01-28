/*##############
Enums At Runtime
##############*/
//enums are real objects that exists at runtime

enum E3 {
  X,
  Y,
  Z,
}
function f(obj: { X: number }) {
  return obj.X;
}
//enum can be passed as object
f(E3);

/*##################
Enum At Compile Time
##################*/
//even though enums are exist at runtime, when using keyof it doesn't behave as objects so we need to use <keyof typeof>
enum LogLevel {
  ERROR,
  WARN,
  INFO,
  DEBUG,
}

/**
 * This is equivalent to:
 * type LogLevelStrings = 'ERROR' | 'WARN' | 'INFO' | 'DEBUG';
 */
type LogLevelStrings = keyof typeof LogLevel;

/*##############
Reverse Mapping
##############*/
//only numeric enums can be reversed from enum values to enum names.
enum Enum {
  A,
}

let a4 = Enum.A;
let nameOfA = Enum[a4]; // "A"

/*#########
Constant Enums
#########*/
//constant enums are those which only accepts constant enum expressions.
//unlike regular enums, they get removed during compiling time.
//Const enum members are inlined at use sites. This is possible since const enums cannot have computed members.
//they have pitfalls, so better avoid them
const enum Direction4 {
  Up,
  Down,
  Left,
  Right,
}

let directions = [
  Direction4.Up,
  Direction4.Down,
  Direction4.Left,
  Direction4.Right,
];

/*############
Ambient enums
############*/
//they are used to describe the shape of an already existing enum.
//unlike regular enums, if an enum member doesn't have an initializer is always considered computed.
declare enum Enum2 {
  A = 1,
  B,
  C = 2,
}

/*##############
Objects vs Enums
##############*/
//in modern ts objects asserted as const is equivalent to enums.
//using objects is favoured as it keeps code aligned with js state as enums aren't yet part of the js.
const enum EDirection {
  Up,
  Down,
  Left,
  Right,
}

const ODirection = {
  Up: 0,
  Down: 1,
  Left: 2,
  Right: 3,
} as const;

EDirection.Up;

ODirection.Up;

// Using the enum as a parameter
function walk(dir: EDirection) {}
// It requires an extra line to pull out the values
type Direction5 = (typeof ODirection)[keyof typeof ODirection];
function run(dir: Direction5) {}

walk(EDirection.Left);
run(ODirection.Right);
