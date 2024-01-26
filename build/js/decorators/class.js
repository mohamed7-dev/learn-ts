"use strict";
//class decorators declared just before the class.
//it is applied to the constrcutor of the class to observe, modify or even replace the class definition.
//decorators can't be declared on an ambient context(such as declare class) or in a declaration file.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
/*At runtime
# js will pass a constructor function(target) to the decorator function.
*/
//example1 -> seal the class constructor and prototype
let BugReport = class BugReport {
    constructor(t) {
        this.type = "report";
        this.title = t;
    }
};
BugReport = __decorate([
    sealed,
    __metadata("design:paramtypes", [String])
], BugReport);
//it prevents any further modification to the class.
//this decorator prevents accessing BugReport.prototype.
//and defining properties on the class instance.
//sealing a class doesn't prevent subclassing it
function sealed(constrcutor) {
    Object.seal(constrcutor);
    Object.seal(constrcutor.prototype);
}
//example2 -> override the constructor and add new defaults
let BugReport2 = class BugReport2 {
    constructor(t) {
        this.type = "report";
        this.title = t;
    }
};
BugReport2 = __decorate([
    reportableClassDecorator,
    __metadata("design:paramtypes", [String])
], BugReport2);
const bug = new BugReport2("Needs dark mode.");
console.log(bug.title);
console.log(bug.type);
//decorators don't change ts types so that it is unknown.
console.log(bug.reportingURL);
function reportableClassDecorator(constrcutor) {
    return class extends constrcutor {
        constructor() {
            super(...arguments);
            this.reportingURL = "http://...";
        }
    };
}
