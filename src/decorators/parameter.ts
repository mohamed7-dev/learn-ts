import "reflect-metadata";

//parameter decorators declared just before the parameter.
//the decorator is applied to the function for a class constructor or method declaration.
//it can't be used in a declaration file or a declare class.

/*At runtime the decorator will be called with 3 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
# The ordinal index of the parameter in the function's parameter list.
*/

const requiredMetadataKey = Symbol("required");
//The @required decorator adds a metadata entry that marks the parameter as required
function required(
  target: Object,
  propertyKey: string | symbol,
  parameterIndex: number
) {
  let existingRequiredParameters: number[] =
    Reflect.getOwnMetadata(requiredMetadataKey, target, propertyKey) || [];
  existingRequiredParameters.push(parameterIndex);
  Reflect.defineMetadata(
    requiredMetadataKey,
    existingRequiredParameters,
    target,
    propertyKey
  );
}

//it wraps the existing print method in a function that validates the arguments before invoking the original method.
function validate(
  target: any,
  propertyName: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value!;
  descriptor.value = function () {
    let requiredParameters: number[] = Reflect.getOwnMetadata(
      requiredMetadataKey,
      target,
      propertyName
    );
    if (requiredParameters) {
      for (let parameterIndex of requiredParameters) {
        if (
          parameterIndex >= arguments.length ||
          arguments[parameterIndex] === undefined
        ) {
          throw new Error("Missing required argument.");
        }
      }
    }
    return originalMethod?.apply(this, arguments);
  };
}
class BugReport3 {
  type = "report";
  title: string;

  constructor(t: string) {
    this.title = t;
  }

  @validate
  print(@required verbose: boolean, @required isDone: boolean) {
    if (verbose) {
      return `type: ${this.type}\ntitle: ${this.title}`;
    } else {
      return this.title;
    }
  }
}

console.log(
  Reflect.getOwnMetadata(requiredMetadataKey, BugReport3.prototype, "print")
);
