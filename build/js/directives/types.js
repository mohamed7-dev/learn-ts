"use strict";
/// <reference types="lodash" />
/*
# this directive instructs ts compiler to include all types and declarations from a package called lodash.
# must be at the beggining of the file.
*/
const lodash = require("lodash");
const numbers1 = [1, 2, 3, 4, 5];
const sum1 = lodash.sum(numbers1);
console.log(sum1);
