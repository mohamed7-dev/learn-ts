//in ts classes are compared structurally, the same as other types.

class Point6 {
  x = 0;
  y = 0;
}

class Point7 {
  x = 0;
  y = 0;
}

// OK, two classes can substitute each other
const p2: Point6 = new Point7();

class Person5 {
  name: string;
  age: number;
}

class Employee5 {
  name: string;
  age: number;
  salary: number;
}

// OK, Person is a subclass of the Employee, however they can substitute each other even if there is no inheritance
const p3: Person5 = new Employee5();

//in structural type system, empty class is a supertype of anything else
//anything can substitute it

//don't ever declare an empty class
class Empty {}

function fn(x: Empty) {
  // can't do anything with 'x', so I won't
}

// All OK!
fn(window);
fn({});
fn(fn);
