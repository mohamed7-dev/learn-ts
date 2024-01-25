//class decorators declared just before the class.
//it is applied to the constrcutor of the class to observe, modify or even replace the class definition.
//decorators can't be declared on an ambient context(such as declare class) or in a declaration file.

/*At runtime
# js will pass a constructor function(target) to the decorator function.
*/

//example1 -> seal the class constructor and prototype
@sealed
class BugReport {
  type = "report";
  title: string;
  constructor(t: string) {
    this.title = t;
  }
}
//it prevents any further modification to the class.
//this decorator prevents accessing BugReport.prototype.
//and defining properties on the class instance.
//sealing a class doesn't prevent subclassing it
function sealed(constrcutor: Function) {
  Object.seal(constrcutor);
  Object.seal(constrcutor.prototype);
}

//example2 -> override the constructor and add new defaults
@reportableClassDecorator
class BugReport2 {
  type = "report";
  title: string;
  constructor(t: string) {
    this.title = t;
  }
}
const bug = new BugReport2("Needs dark mode.");
console.log(bug.title);
console.log(bug.type);
//decorators don't change ts types so that it is unknown.
console.log(bug.reportingURL);

function reportableClassDecorator<T extends { new (...args: any[]): {} }>(
  constrcutor: T
) {
  return class extends constrcutor {
    reportingURL = "http://...";
  };
}
