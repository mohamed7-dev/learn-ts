"use strict";
/// <reference path="helper.ts" />
/*
# this directive instructs ts compiler to include all types and declarations from helper.ts file.
# must be at the beggining of the file.
*/
const Helper = require("./helper");
function greet() {
    const helper = new Helper();
    const message = helper.getMessage();
    console.log(message);
}
greet();
