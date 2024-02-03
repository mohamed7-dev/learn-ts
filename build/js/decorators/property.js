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
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
//property decorators declared just before the property.
//it can't be used in a declaration file or a declare class.
/*At runtime the decorator will be called with 2 arguemnts:
# Either the constructor function of the class for a static member, or the prototype of the class for an instance member.
# The name of the member.
*/
const formatMetadataKey = Symbol("format");
//this is a factory decorator, when called with the format string it adds a metadata entry for the propery.
//then, we retrieve the metadata in getFormat function.
function format(format) {
    return Reflect.metadata(formatMetadataKey, format);
}
function getFormat(target, propertyKey) {
    return Reflect.getMetadata(formatMetadataKey, target, propertyKey);
}
class Greete4 {
    constructor(message) {
        this.greeting = message;
    }
    greet() {
        let formatString = getFormat(this, "greeting");
        return formatString.replace("%s", this.greeting);
    }
}
__decorate([
    format("Hello, %s"),
    __metadata("design:type", String)
], Greete4.prototype, "greeting", void 0);
const greet4 = new Greete4("mohamed");
console.log(greet4.greet());
