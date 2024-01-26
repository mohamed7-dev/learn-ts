"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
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
function required(target, propertyKey, parameterIndex) {
    let existingRequiredParameters = Reflect.getOwnMetadata(requiredMetadataKey, target, propertyKey) || [];
    existingRequiredParameters.push(parameterIndex);
    Reflect.defineMetadata(requiredMetadataKey, existingRequiredParameters, target, propertyKey);
}
//it wraps the existing print method in a function that validates the arguments before invoking the original method.
function validate(target, propertyName, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function () {
        let requiredParameters = Reflect.getOwnMetadata(requiredMetadataKey, target, propertyName);
        if (requiredParameters) {
            for (let parameterIndex of requiredParameters) {
                if (parameterIndex >= arguments.length ||
                    arguments[parameterIndex] === undefined) {
                    throw new Error("Missing required argument.");
                }
            }
        }
        return originalMethod?.apply(this, arguments);
    };
}
class BugReport3 {
    constructor(t) {
        this.type = "report";
        this.title = t;
    }
    print(verbose, isDone) {
        if (verbose) {
            return `type: ${this.type}\ntitle: ${this.title}`;
        }
        else {
            return this.title;
        }
    }
}
__decorate([
    validate,
    __param(0, required),
    __param(1, required),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean, Boolean]),
    __metadata("design:returntype", void 0)
], BugReport3.prototype, "print", null);
console.log(Reflect.getOwnMetadata(requiredMetadataKey, BugReport3.prototype, "print"));
