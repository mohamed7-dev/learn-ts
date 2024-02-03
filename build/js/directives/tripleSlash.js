"use strict";
/*
# Triple-slash directives in TypeScript are special comments that are used to provide instructions to the TypeScript compiler (tsc) or the IDE (Integrated Development Environment) about how to process a TypeScript file.
# These directives start with three forward slashes (///).
# they are typically placed at the top of a TypeScript file.
# they can be used for two purposes either Reference directives or Module system directives.
*/
/*Reference directives
# These directives are used to specify dependencies between TypeScript files.
*/
/*
#<reference path="" />: This directive is used to reference another TypeScript file and make its declarations and types available in the current file.
#<reference types="" />: This directive is used to reference the type declarations for a specific package or module.
#<reference lib="" />: This directive is used to include a specific library during compilation.
#<reference no-default-lib="true" />: This directive is used to exclude the default TypeScript library during compilation.
*/
/*Module system directives
# These directives are used to control how modules are resolved and loaded in a TypeScript file
*/
/*
# <amd-module name=”…” />: This directive is used to specify the name of an AMD (Asynchronous Module Definition) module. It helps the compiler generate the appropriate code for AMD module loading.
# <amd-dependency path=”…” />: This directive is used to specify dependencies on AMD modules. It informs the compiler that the current module depends on the specified AMD module.
*/
/*Note
Triple-slash directives are less commonly used in modern TypeScript projects, as the preferred way to manage dependencies and module resolution is through module bundlers like Webpack or using ES modules with Node.js. However, triple-slash directives can still be useful in certain scenarios, especially when working with legacy code or older JavaScript libraries that do not have proper TypeScript declarations.
*/
