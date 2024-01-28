//value associated with enum member have to be either a constant or computed.

//values are considered constants if:

//1 -> the first member and has no initializer, it will be assigned 0
enum E {
  X,
}

//2 -> all members have no initializer
enum E1 {
  X,
  Y,
  Z,
}

//3 -> It does not have an initializer and the preceding enum member was a numeric constant.
enum E2 {
  A = 1,
  B,
  C,
}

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
enum FileAccess {
  // constant members
  None,
  Read = 1 << 1,
  Write = 1 << 2,
  ReadWrite = Read | Write,
  // computed member
  G = "123".length,
}
