"use strict";
//using declaration is similar to const declarartion, but it couples the lifetime of a value to the declaration with the scope of the value.
var __addDisposableResource = (this && this.__addDisposableResource) || function (env, value, async) {
    if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose;
        if (async) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            dispose = value[Symbol.asyncDispose];
        }
        if (dispose === void 0) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            dispose = value[Symbol.dispose];
        }
        if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
        env.stack.push({ value: value, dispose: dispose, async: async });
    }
    else if (async) {
        env.stack.push({ async: true });
    }
    return value;
};
var __disposeResources = (this && this.__disposeResources) || (function (SuppressedError) {
    return function (env) {
        function fail(e) {
            env.error = env.hasError ? new SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
            env.hasError = true;
        }
        function next() {
            while (env.stack.length) {
                var rec = env.stack.pop();
                try {
                    var result = rec.dispose && rec.dispose.call(rec.value);
                    if (rec.async) return Promise.resolve(result).then(next, function(e) { fail(e); return next(); });
                }
                catch (e) {
                    fail(e);
                }
            }
            if (env.hasError) throw env.error;
        }
        return next();
    };
})(typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
});
//when control exits the block containing the using declaration, the [Symbol.dispose]() method of the declared value gets called to perform cleanup.
//using declaration must be initialized with either an object with a '[Symbol.dispose]()' method, or be 'null' or 'undefined'.
class C8 {
    [Symbol.dispose]() {
        console.log("cleaned up");
    }
}
function f() {
    const env_4 = { stack: [], error: void 0, hasError: false };
    try {
        const x = __addDisposableResource(env_4, new C8(), false);
    }
    catch (e_4) {
        env_4.error = e_4;
        env_4.hasError = true;
    }
    finally {
        __disposeResources(env_4);
    }
} // `x[Symbol.dispose]()` is called
//at runtime the prev code has equivalent effect to:
function f() {
    const x = new C8();
    try {
        //   doSomethingWith(x);
    }
    finally {
        x[Symbol.dispose]();
    }
}
//using declarations are useful when working with file handlers to avoid memory leaks:
//unlike var, let or const using declaration can't be destructured.
//when the value of the using declaration is either null or undefined, no dispose will be executed.
{
    const env_1 = { stack: [], error: void 0, hasError: false };
    try {
        const x = __addDisposableResource(env_1, b ? new C8() : null, false);
    }
    catch (e_1) {
        env_1.error = e_1;
        env_1.hasError = true;
    }
    finally {
        __disposeResources(env_1);
    }
}
// usage:
class TraceActivity {
    constructor(name) {
        this.name = name;
        console.log(`Entering: ${name}`);
    }
    [Symbol.dispose]() {
        console.log(`Exiting: ${name}`);
    }
}
function f() {
    const env_5 = { stack: [], error: void 0, hasError: false };
    try {
        const _activity = __addDisposableResource(env_5, new TraceActivity("f"), false);
        console.log("Hello world!");
    }
    catch (e_5) {
        env_5.error = e_5;
        env_5.hasError = true;
    }
    finally {
        __disposeResources(env_5);
    }
}
f();
// interface AsyncDisposable {
//     [Symbol.asyncDispose]: PromiseLike<void>;
//   }
// usage:
class DatabaseTransaction {
    constructor(db) {
        this.success = false;
        this.db = db;
    }
    static async create(db) {
        await db.execAsync("BEGIN TRANSACTION");
        return new DatabaseTransaction(db);
    }
    async [Symbol.asyncDispose]() {
        if (this.db) {
            const db = this.db;
            this.db = undefined;
            if (this.success) {
                await db.execAsync("COMMIT TRANSACTION");
            }
            else {
                await db.execAsync("ROLLBACK TRANSACTION");
            }
        }
    }
}
async function transfer(db, account1, account2, amount) {
    const env_6 = { stack: [], error: void 0, hasError: false };
    try {
        const tx = __addDisposableResource(env_6, await DatabaseTransaction.create(db), true);
        // if (await debitAccount(db, account1, amount)) {
        //   await creditAccount(db, account2, amount);
        // }
        // if an exception is thrown before this line, the transaction will roll back
        tx.success = true;
    }
    catch (e_6) {
        env_6.error = e_6;
        env_6.hasError = true;
    }
    finally {
        const result_1 = __disposeResources(env_6);
        if (result_1)
            await result_1;
    }
}
/*#################################################
using and await using in for and for..of statements
#################################################*/
//x here is scoped to the entire for statement.
//and is only disposed when control leaves the loop due to break, return, throw, or when the loop condition is false.
function getReader(data) {
    let currentIndex = 0;
    const reader = {
        eof: false,
        next() {
            if (currentIndex < data.length) {
                const currentElement = data[currentIndex++];
                // Process the current element if needed
                console.log(`Processing element: ${currentElement}`);
                return currentElement;
            }
            else {
                this.eof = true;
                return undefined;
            }
        },
        [Symbol.dispose]() {
            console.log('Disposing the reader');
            // Add any cleanup logic specific to the reader here
        }
    };
    return reader;
}
{
    const env_2 = { stack: [], error: void 0, hasError: false };
    try {
        const x = __addDisposableResource(env_2, getReader([1, 2, 3, 4]), false);
        for (; !x.eof; x.next()) {
            console.log(x);
        }
    }
    catch (e_2) {
        env_2.error = e_2;
        env_2.hasError = true;
    }
    finally {
        __disposeResources(env_2);
    }
}
//both declarations can also be used in for..of statements
//x is disposed at the end of each iteration of the loop, and is then reinitialized with the next value. This is especially useful when consuming resources produced one at a time by a generator.
function* disposableObjectGenerator() {
    let id = 1;
    while (id <= 5) {
        const disposableObject = {
            id: id++,
            [Symbol.dispose]: function () {
                console.log(`Disposing object with id: ${this.id}`);
                // Add your cleanup logic here
            },
        };
        yield disposableObject;
    }
}
for (const x_1 of disposableObjectGenerator()) {
    const env_3 = { stack: [], error: void 0, hasError: false };
    try {
        const x = __addDisposableResource(env_3, x_1, false);
        console.log(x);
    }
    catch (e_3) {
        env_3.error = e_3;
        env_3.hasError = true;
    }
    finally {
        __disposeResources(env_3);
    }
}
