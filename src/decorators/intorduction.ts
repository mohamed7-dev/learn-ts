//decorators add both annotation and meta programming syntax for class declarations and members.
//we need to enable experimentalDecorators.
//it uses @expression() syntax.

//decorators is written like this
function sealed(target: any) {
  // do something with 'target' ...
}

/*#################
Decorator Factories
#################*/

//it's a function that returns the expression which will be called by the decorator at runtime.
//simply, it's a function that can accept parameters.
function color(value: string) {
  // this is the decorator factory, it sets up
  // the returned decorator function
  return function (target: any) {
    // this is the decorator
    // do something with 'target' and 'value'...
  };
}

/*###################
Decorator Composition
###################*/

//multiple decorators can be applied to a declaration.
//two syntaxes can be used:
// @f @g x
/* multi-line
@f
@g
x
*/

//multiple decorators are handled the same way as the function composition is maths so the resulting composite (f ∘ g)(x) is equivalent to f(g(x)).

/*steps done when evaluating multiple decorators on a single declration:
1 -> The expressions for each decorator are evaluated top-to-bottom.
2 -> The results are then called as functions from bottom-to-top.
*/

function first() {
  console.log("first(): factory evaluated");
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    console.log("first(): called");
  };
}

function second() {
  console.log("second(): factory evaluated");
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    console.log("second(): called");
  };
}

class ExampleClass {
  @first()
  @second()
  method() {}
}

/*##################
Decorator Evaluation
##################*/

/*order in which decorators are applied on various declarations in a class:
1 -> Parameter Decorators, followed by Method, Accessor, or Property Decorators are applied for each instance member.
2 -> Parameter Decorators, followed by Method, Accessor, or Property Decorators are applied for each static member.
3 -> Parameter Decorators are applied for the constructor.
4 -> Class Decorators are applied for the class.
*/
