//method decorators declared just before the method.
//the decorator is applied to the property descriptor for method to observe, modify or replace a method definition.
//it can't be used in a declaration file or a declare class.

/*At runtime the decorator will be called with 3 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
# The Property Descriptor for the member.
*/

//if the decorator returns any value this value will be used as the describtor of the method.

//example
class Greeter2 {
  greeting: string;
  constructor(message: string) {
    this.greeting = message;
  }
  @enumerable(true)
  greet() {
    return "Hello, " + this.greeting;
  }
}
//this decorator is a decorator factory meaning that it accepts parameters. 
//when it is called it will modify the enumerable prop to true.
function enumerable(value: boolean) {
  return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    console.log("target: ", target);
    console.log("propertyKey: ", propertyKey);
    descriptor.enumerable = value;
    console.log("descriptor: ", descriptor);
  };
}
