"use strict";
/*literal enum members are those with no initialized value or with values initialized to:
- string literal
- numeric literal
- a unary minus applied to any numeric literal (e.g. -1, -100)
*/
//when all enum members are literal, they become types as well
var ShapeKind;
(function (ShapeKind) {
    ShapeKind[ShapeKind["Circle"] = 0] = "Circle";
    ShapeKind[ShapeKind["Square"] = 1] = "Square";
})(ShapeKind || (ShapeKind = {}));
let c = {
    kind: ShapeKind.Square,
    radius: 100,
};
//enum types become a union of all enum members, so ts can catch bugs:
var E;
(function (E) {
    E[E["Foo"] = 0] = "Foo";
    E[E["Bar"] = 1] = "Bar";
})(E || (E = {}));
//E will be of type Foor | Bar
//we first checked whether x was not E.Foo. If that check succeeds, then our || will short-circuit, and the body of the ‘if’ will run.
//if the check didn’t succeed, then x can only be E.Foo, so it doesn’t make sense to see whether it’s not equal to E.Bar.
function f(x) {
    if (x !== E.Foo || x !== E.Bar) {
        //
    }
}
