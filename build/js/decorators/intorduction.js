"use strict";
//decorators add both annotation and meta programming syntax for class declarations and members.
//we need to enable experimentalDecorators.
//it uses @expression() syntax.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
//decorators is written like this
function sealed(target) {
    // do something with 'target' ...
}
/*#################
Decorator Factories
#################*/
//it's a function that returns the expression which will be called by the decorator at runtime.
//simply, it's a function that can accept parameters.
function color(value) {
    // this is the decorator factory, it sets up
    // the returned decorator function
    return function (target) {
        // this is the decorator
        // do something with 'target' and 'value'...
    };
}
/*###################
Decorator Composition
###################*/
//multiple decorators can be applied to a declaration.
//two syntaxes can be used:
// @f @g x
/* multi-line
@f
@g
x
*/
//multiple decorators are handled the same way as the function composition is maths so the resulting composite (f ∘ g)(x) is equivalent to f(g(x)).
/*steps done when evaluating multiple decorators on a single declration:
1 -> The expressions for each decorator are evaluated top-to-bottom.
2 -> The results are then called as functions from bottom-to-top.
*/
function first() {
    console.log("first(): factory evaluated");
    return function (target, propertyKey, descriptor) {
        console.log("first(): called");
    };
}
function second() {
    console.log("second(): factory evaluated");
    return function (target, propertyKey, descriptor) {
        console.log("second(): called");
    };
}
class ExampleClass {
    method() { }
}
__decorate([
    first(),
    second(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ExampleClass.prototype, "method", null);
/*##################
Decorator Evaluation
##################*/
/*order in which decorators are applied on various declarations in a class:
1 -> Parameter Decorators, followed by Method, Accessor, or Property Decorators are applied for each instance member.
2 -> Parameter Decorators, followed by Method, Accessor, or Property Decorators are applied for each static member.
3 -> Parameter Decorators are applied for the constructor.
4 -> Class Decorators are applied for the class.
*/
