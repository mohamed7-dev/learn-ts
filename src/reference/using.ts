//using declaration is similar to const declarartion, but it couples the lifetime of a value to the declaration with the scope of the value.

//when control exits the block containing the using declaration, the [Symbol.dispose]() method of the declared value gets called to perform cleanup.

//using declaration must be initialized with either an object with a '[Symbol.dispose]()' method, or be 'null' or 'undefined'.

class C8 {
    [Symbol.dispose]() {
        console.log("cleaned up");
    }
}

function f() {
    using x = new C8();
    // doSomethingWith(x);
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
    using x = b ? new C8() : null;
    // ...
}

/*############################
Defining a disposable resource
############################*/
//we can indicate that the class or the object instance is disposable by implementing the Disposable interface.

// from the default lib:
interface Disposable {
    [Symbol.dispose](): void;
}
// usage:
class TraceActivity implements Disposable {
    readonly name: string;
    constructor(name: string) {
        this.name = name;
        console.log(`Entering: ${name}`);
    }
    [Symbol.dispose](): void {
        console.log(`Exiting: ${name}`);
    }
}
function f() {
    using _activity = new TraceActivity("f");
    console.log("Hello world!");
}
f();
// prints:
//   Entering: f
//   Hello world!
//   Exiting: f

/*######################
await using declarations
######################*/

//whenever we have an async operation that we need to cleanup asynchronously, await using can be used.
//await using doesn't await the value returned from the resource, but it awaits the value's [Symbol.asyncDispose]().
//it must be used in an async functions.

/*############################################
Defining an asynchronously disposable resource
############################################*/
// from the default lib:
type Database = {
    execAsync: (action: string) => void
}
// interface AsyncDisposable {
//     [Symbol.asyncDispose]: PromiseLike<void>;
//   }
// usage:
class DatabaseTransaction implements AsyncDisposable {
    public success = false;
    private db: Database | undefined;
    private constructor(db: Database) {
        this.db = db;
    }
    static async create(db: Database) {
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
type Account = {
    name: string
}
async function transfer(db: Database, account1: Account, account2: Account, amount: number) {
    await using tx = await DatabaseTransaction.create(db);
    // if (await debitAccount(db, account1, amount)) {
    //   await creditAccount(db, account2, amount);
    // }
    // if an exception is thrown before this line, the transaction will roll back
    tx.success = true;
    // now the transaction will commit
}


/*#################################################
using and await using in for and for..of statements
#################################################*/
//x here is scoped to the entire for statement.
//and is only disposed when control leaves the loop due to break, return, throw, or when the loop condition is false.
function getReader(data:(number | string)[]) {
    let currentIndex = 0;

    const reader = {
        eof: false,
        next() {
            if (currentIndex < data.length) {
                const currentElement = data[currentIndex++];
                // Process the current element if needed
                console.log(`Processing element: ${currentElement}`);
                return currentElement;
            } else {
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
for (using x = getReader([1, 2, 3, 4]); !x.eof; x.next()) {
    console.log(x);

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

for (using x of disposableObjectGenerator()) {
    console.log(x);
}
