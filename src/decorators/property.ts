import "reflect-metadata";
//property decorators declared just before the property.
//it can't be used in a declaration file or a declare class.

/*At runtime the decorator will be called with 2 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
*/
const formatMetadataKey = Symbol("format");

//this is a factory decorator, when called with the format string it adds a metadata entry for the propery.
//then, we retrieve the metadata in getFormat function.
function format(format: string) {
  return Reflect.metadata(formatMetadataKey, format);
}
function getFormat(target: any, propertyKey: string) {
  return Reflect.getMetadata(formatMetadataKey, target, propertyKey);
}
class Greete4 {
  @format("Hello, %s")
  greeting: string;
  constructor(message: string) {
    this.greeting = message;
  }
  greet() {
    let formatString = getFormat(this, "greeting");
    return formatString.replace("%s", this.greeting);
  }
}

const greet4 = new Greete4("mohamed");
console.log(greet4.greet());
