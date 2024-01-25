//accessor decorators declared just before an accessor declaration.
//the decorator is applied to the property descriptor for the accessor to observe, modify or replace an accessor definition.
//it can't be used in a declaration file or a declare class.

/*At runtime the decorator will be called with 3 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
# The Property Descriptor for the member.
*/

//if the decorator returns any value this value will be used as the describtor of the member.
//ts doesn't allow decorating both get/set accessor for a single member. 

class Point9 {
  private _x: number;
  private _y: number;
  constructor(x: number, y: number) {
    this._x = x;
    this._y = y;
  }
  @configurable(true)
  get x() {
    return this._x;
  }

  @configurable(false)
  get y() {
    return this._y;
  }
}

function configurable(value: boolean) {
  return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    console.log("target: ", target);
    console.log("propertyKey: ", propertyKey);
    descriptor.configurable = value;
    console.log("descriptor: ", descriptor);
  };
}
