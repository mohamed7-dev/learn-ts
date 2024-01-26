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
/*The problem
languages such as C# supports reflection meaning that object can be used to obtain types info at runtime, but in js such feature isn't available, so Reflection API can be used to get those features working, using it we can examine an object at runtime, retrieve info such as entity name, type and implemented interfaces, property types and names and constructor argument names and types.
*/
/*
JS recently added reflection methods such as Object.getOwnPropertyDescriptor() and Object.keys(), but for advanced use cases this is not sufficient.
*/
/*Why do we need Reflect?
# It provides a way to add metadata to properties or methods, which can improve the code’s readability.
# add metadata-based validation. By using decorators to define validation rules for properties or methods, and using the Reflect API to retrieve and apply those validation rules, you can ensure data integrity and consistency in your application.
# A common application of decorators and metadata is for implementing metadata-based security or access control.
*/
//define decorator
function myDecorator(metadata) {
    return (target, propertyKey) => {
        //use defineMetadata to set the metadata for the decorated property or method.
        Reflect.defineMetadata("my-decorator", metadata, target, propertyKey);
    };
}
class MyClass {
    method() { }
}
__decorate([
    myDecorator("some metadata"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MyClass.prototype, "method", null);
//retrieve the metadata for the decorator
const metadata = Reflect.getMetadata("my-decorator", MyClass.prototype, "method");
console.log(metadata);
/*###########
Real Scenario
###########*/
// Define a decorator to add a role to a user
function Role(role) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            // check for permission here
            //   if (!checkRole(role)) {
            //     throw new Error("Access Denied");
            //   }
            Reflect.defineMetadata("role", role, target, propertyKey);
            return originalMethod.apply(this, args);
        };
    };
}
class User {
    constructor(username, password) {
        this._username = username;
        this._password = password;
    }
    getUsername() {
        return this._username;
    }
    setPassword(password) {
        this._password = password;
    }
    changePassword(oldPassword, newPassword) {
        if (this._password === oldPassword) {
            this._password = newPassword;
        }
        else {
            throw new Error("Invalid password");
        }
    }
}
__decorate([
    Role("admin"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], User.prototype, "getUsername", null);
__decorate([
    Role("admin"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], User.prototype, "setPassword", null);
__decorate([
    Role("user"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], User.prototype, "changePassword", null);
//retireve info about the decorator
const user = new User("JohnDoe", "password123");
const role = Reflect.getMetadata("role", user);
console.log(role); // "admin"
const role2 = Reflect.getMetadata("role", user);
console.log(role, role2); // "user"
/*##################
Dependency Injection
##################*/
//in ts decorators can be used to supply info about the dependencies a class needs to operate correctly, then a framework such as nestjs can utilize these metadata to inject those dependencies to the class.
function injectable() {
    return (target) => {
        Reflect.defineMetadata("injectable", true, target);
    };
}
//now, MyService class is injectable.
//the injection happens through the constructor functions.
let MyService = class MyService {
    constructor(_dependency) {
        this._dependency = _dependency;
    }
    doSomething() {
        this._dependency.doSomething();
    }
};
MyService = __decorate([
    injectable(),
    __metadata("design:paramtypes", [MyDependency])
], MyService);
class MyDependency {
    doSomething() {
        console.log("MyDependency is doing something");
    }
}
//then the DependencyInjection class can use metadata to instantiate dependencies
class DependencyInjection {
    static get(target) {
        const isInjectable = Reflect.getMetadata("injectable", target);
        if (!isInjectable) {
            throw new Error("Target is not injectable");
        }
        const dependencies = Reflect.getMetadata("design:paramtypes", target) || [];
        const instances = dependencies.map((dep) => DependencyInjection.get(dep));
        return new target(...instances);
    }
}
const myService = DependencyInjection.get(MyService);
myService.doSomething(); // "MyDependency is doing something"
