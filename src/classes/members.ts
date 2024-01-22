/*###############
Class Expressions
###############*/

//in js classes can be defined without a name, however we can refer to them via whatever identifier they ended up bound to
const someClass = class<Type> {
  content: Type;
  constructor(value: Type) {
    this.content = value;
  }
};

const m2 = new someClass("Hello, world");

/*######
Fields
#######*/

//field declaration creates a public, writable property on class.
//type annotation is optional, with default any type.
class Point {
  x: number;
  y: number;
}

const pt = new Point();
pt.x = 0;
pt.y = 0;

//fields can have initializers, type inferred from from it.
class Point1 {
  x = 0;
  y = 0;
}

const pt1 = new Point1();
// Prints 0, 0
console.log(`${pt1.x}, ${pt1.y}`);

//--strictPropertyInitialization controls whether class fields needs to be initialized in the constructor.
//if true, we must initialize the field in the constructor.
class GoodGreeter {
  name: string;

  constructor() {
    this.name = "hello";
  }
}

//if we need to initialize the field using means other than constructors, we can use the definite assignment assertion operator.
class OKGreeter {
  // Not initialized, but no error
  name!: string;
}

/*######
readonly
#######*/
//fields can be prefixed with readonly to prevent assignability to the field outside the constructor.
class Greeter {
  readonly name: string = "world";
  constructor(otherName?: string) {
    if (otherName !== undefined) {
      this.name = otherName;
    }
  }
  err() {
    this.name = "not ok";
  }
}
const g = new Greeter();
g.name = "also not ok";

/*###########
Constructors
############*/

//they are similar to the normal functions except:
// they can not have a return type annotation,the class instance type is always what’s returned
// they can not have type params, only the outer class could have those.
class Point2 {
  x: number;
  y: number;

  // Normal signature with defaults
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }
}
//could have overloads
class Point3 {
  // Overloads
  constructor(x: number, y: string);
  constructor(s: string);
  constructor(xs: any, y?: any) {
    // TBD
  }
}

//ts will warn us if we tried to access field from an extended class without using super()
class Base {
  k = 4;
}
class Derived extends Base {
  constructor() {
    // Prints a wrong value in ES5; throws exception in ES6
    console.log(this.k);
    super();
  }
}

/*#####
Methods
######*/

//they are similar to normal functions.
class Point4 {
  x = 10;
  y = 10;

  scale(n: number): void {
    this.x *= n;
    this.y *= n;
  }
}

//if we tried to access a field without <this.>, js will look for it in the enclosing scope
let x: number = 0;

class C {
  x: string = "hello";
  m() {
    // This is trying to modify 'x' from line 1, not the class property
    x = "world";
  }
}

/*#############
Getters/Setters
###############*/

//in js world, accessors are not needed unless we intend to modify params before setting them.

/*TS Inference Rules For Accessors:
$ if get exists without set, the prop will be readonly.
$ if they type of the setter parameter is not specified, it is inferred from the return type of get.
$ Getters and Setters must have the same member visibility.
*/

//ts made it possible for get/set to have different types.
class Thing {
  _size = 0;

  get size(): number {
    return this._size;
  }

  set size(value: string | number | boolean) {
    let num = Number(value);
    // Don't allow NaN, Infinity, etc
    if (!Number.isFinite(num)) {
      this._size = 0;
      return;
    }
    this._size = num;
  }
}

/*#############
Index Signature
###############*/

// it is recommended to define index signatures outside the class instance as it also needs to capture the types of methods.
class MyClass {
  [s: string]: boolean | ((s: string) => boolean);

  check(s: string) {
    return this[s] as boolean;
  }
}

/*##################
Parameter Properties
###################*/

//ts offers an alternative syntax to create class props with the same name and value from a constructor params.

class Params {
  constructor(
    public readonly x: number,
    protected y: number,
    private z: number
  ) {
    // No body necessary
  }
}
const a5 = new Params(1, 2, 3);
console.log(a5.x);

console.log(a5.z);
