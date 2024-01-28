/*literal enum members are those with no initialized value or with values initialized to:
- string literal
- numeric literal
- a unary minus applied to any numeric literal (e.g. -1, -100)
*/

//when all enum members are literal, they become types as well

enum ShapeKind {
  Circle,
  Square,
}

interface Circle1 {
  kind: ShapeKind.Circle;
  radius: number;
}

interface Square1 {
  kind: ShapeKind.Square;
  sideLength: number;
}

let c: Circle1 = {
  kind: ShapeKind.Square,
  radius: 100,
};

//enum types become a union of all enum members, so ts can catch bugs:
enum E {
  Foo,
  Bar,
}
//E will be of type Foor | Bar
//we first checked whether x was not E.Foo. If that check succeeds, then our || will short-circuit, and the body of the ‘if’ will run.
//if the check didn’t succeed, then x can only be E.Foo, so it doesn’t make sense to see whether it’s not equal to E.Bar.

function f(x: E) {
  if (x !== E.Foo || x !== E.Bar) {
    //
  }
}
