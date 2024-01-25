"use strict";
//accessor decorators declared just before an accessor declaration.
//the decorator is applied to the property descriptor for the accessor to observe, modify or replace an accessor definition.
//it can't be used in a declaration file or a declare class.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
/*At runtime the decorator will be called with 3 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
# The Property Descriptor for the member.
*/
//if the decorator returns any value this value will be used as the describtor of the member.
//ts doesn't allow decorating both get/set accessor for a single member. 
class Point9 {
    constructor(x, y) {
        this._x = x;
        this._y = y;
    }
    get x() {
        return this._x;
    }
    get y() {
        return this._y;
    }
}
__decorate([
    configurable(true)
], Point9.prototype, "x", null);
__decorate([
    configurable(false)
], Point9.prototype, "y", null);
function configurable(value) {
    return (target, propertyKey, descriptor) => {
        console.log("target: ", target);
        console.log("propertyKey: ", propertyKey);
        descriptor.configurable = value;
        console.log("descriptor: ", descriptor);
    };
}
