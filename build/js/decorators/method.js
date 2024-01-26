"use strict";
//method decorators declared just before the method.
//the decorator is applied to the property descriptor for method to observe, modify or replace a method definition.
//it can't be used in a declaration file or a declare class.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
/*At runtime the decorator will be called with 3 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
# The Property Descriptor for the member.
*/
//if the decorator returns any value this value will be used as the describtor of the method.
//example
class Greeter2 {
    constructor(message) {
        this.greeting = message;
    }
    greet() {
        return "Hello, " + this.greeting;
    }
}
__decorate([
    enumerable(true),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Greeter2.prototype, "greet", null);
//this decorator is a decorator factory meaning that it accepts parameters. 
//when it is called it will modify the enumerable prop to true.
function enumerable(value) {
    return (target, propertyKey, descriptor) => {
        console.log("target: ", target);
        console.log("propertyKey: ", propertyKey);
        descriptor.enumerable = value;
        console.log("descriptor: ", descriptor);
    };
}
