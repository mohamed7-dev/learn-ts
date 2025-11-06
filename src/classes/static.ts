/*#############
Static Members
##############*/

//static members can be accessed on the class constructor object itself and associated with instances.
//static members can be modified interms of visibility.
class MyClass1 {
  protected static x = 0;
  public static printX() {
    console.log(MyClass1.x);
  }
}
console.log(MyClass1.x);
MyClass1.printX();

//static members can be inherited
class Base9 {
  static getGreeting() {
    return "Hello world";
  }
}
class Derived9 extends Base9 {
  myGreeting = Derived9.getGreeting();
}

/*
Special static names
*/

//classes in js are just functions which can be called with new keyword.
//so classes can't have static members with the same property names on the function prototype.

/*Not Allowed
# Name
# Length
# Call
*/

class S {
  static name = "S!";
}

/*
Why no Static Classes?
*/

//in js/ts static classes are not needed, classes with single instance would be created using object/top level functions.
//in C# this kind of construct exists as this language force all data and functions to be inside the class.

// Unnecessary "static" class
class MyStaticClass {
  static doSomething() {}
}

// Preferred (alternative 1)
function doSomething4() {}

// Preferred (alternative 2)
const MyHelperObject = {
  dosomething() {},
};

/*
Static Blocks in Class
*/

//using this code, we can write initialization code with all the capabilities of writing statements,
//no leakage of variables, and full access to our class’s internals.
class Foo {
  static #count = 0;

  get count() {
    return Foo.#count;
  }

  static {
    try {
      const lastInstances = loadLastInstances();
      Foo.#count += lastInstances.length;
    } catch {}
  }
}
