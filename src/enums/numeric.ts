/*What is enums?
# enums allow developers to define set of constants.
*/

//numeric enums are incremented automatically.
enum Direction {
  Up = 1,
  Down,
  Left,
  Right,
}

//if we don't specify an initializer, it increments from 0
enum Direction2 {
  Up,
  Down,
  Left,
  Right,
}
//using enum
console.log(Direction.Up);
//enum can declare a type.
const val: Direction = Direction.Up;

//numeric members need to be first or have to come after numeric initialized with numeric constants or other constant enum members.
//not allowed
enum E {
  A = getSomeValue(),
  B,
}
